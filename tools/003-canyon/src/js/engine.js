/* 峡谷对决 · 游戏逻辑（纯数据模拟，不依赖 DOM；渲染见 render.js）。
   坐标系：战场宽 360、高 1760，我方（蓝方）在下方，敌方（红方）在上方。 */
(function (global) {
  'use strict';

  var CFG = global.CANYON_CONFIG;
  var W = CFG.world;
  var nextId = 1;

  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function rand(a, b) { return a + Math.random() * (b - a); }
  function d2(ax, ay, bx, by) { var dx = ax - bx, dy = ay - by; return dx * dx + dy * dy; }
  function angleTo(ax, ay, bx, by) { return Math.atan2(by - ay, bx - ax); }
  function fmtTime(sec) {
    sec = Math.max(0, Math.floor(sec));
    var m = Math.floor(sec / 60), s = sec % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }
  /* 两个单位表面之间的距离 */
  function edgeDist(a, b) { return Math.sqrt(d2(a.x, a.y, b.x, b.y)) - a.r - b.r; }
  /* 指向目标点的单位方向；距离小于 stop 时返回 0 向量 */
  function dirTo(src, gx, gy, stop) {
    var dx = gx - src.x, dy = gy - src.y, d = Math.sqrt(dx * dx + dy * dy);
    if (d < (stop || 0.001)) return { x: 0, y: 0 };
    return { x: dx / d, y: dy / d };
  }

  /* ---------- 实体 ---------- */

  function makeHero(team, heroIndex, statMul) {
    var hero = CFG.heroes[heroIndex];
    var hp = Math.round(hero.hp * statMul);
    return {
      id: nextId++, kind: 'hero', team: team, heroIndex: heroIndex, hero: hero, statMul: statMul,
      x: W.laneX, y: team === 0 ? W.h - 72 : 72, r: hero.r,
      facing: team === 0 ? -Math.PI / 2 : Math.PI / 2,
      level: 1, xp: 0, maxHp: hp, hp: hp, atk: hero.atk * statMul, range: hero.range,
      speed: hero.speed, interval: hero.interval, ranged: !!hero.ranged,
      atkTimer: 0, skillACd: 0, skillBCd: 0, alive: true, respawnT: 0, invulnT: 0, hurtT: 0,
      slowT: 0, slowMul: 1, speedT: 0, speedMul: 1, lastCombatT: -99, dashT: 0, dashVx: 0, dashVy: 0, walkT: 0, moving: false,
      kills: 0, deaths: 0, target: null,
      input: { mx: 0, my: 0, attackHeld: false, skillA: false, skillB: false },
      ai: { retreat: false, tick: 0, target: null, goalX: W.laneX, goalY: team === 0 ? W.h - 300 : 300, dashX: 0, dashY: 0 }
    };
  }

  function makeMinion(team, ranged, x, y, dir, mul) {
    var base = ranged ? CFG.minions.ranged : CFG.minions.melee;
    mul = mul || 1;
    return {
      id: nextId++, kind: 'minion', team: team, ranged: !!ranged, x: x, y: y, r: base.r, dir: dir,
      facing: dir < 0 ? -Math.PI / 2 : Math.PI / 2,
      hp: Math.round(base.hp * mul), maxHp: Math.round(base.hp * mul), atk: base.atk * mul, range: base.range, speed: base.speed, interval: base.interval,
      atkTimer: rand(0, 0.4), alive: true, deadT: 0, hurtT: 0, slowT: 0, slowMul: 1,
      walkT: rand(0, 6), moving: false, target: null, retarget: rand(0, 0.25), laneX: x
    };
  }

  function makeStructure(kind, team, tier, y) {
    var base = kind === 'tower' ? CFG.tower : CFG.crystal;
    var hp = kind === 'tower' && tier === 2 ? CFG.tower.hp2 : base.hp;
    return {
      id: nextId++, kind: kind, team: team, tier: tier, x: W.laneX, y: y, r: base.r,
      hp: hp, maxHp: hp, atk: base.atk, range: base.range, interval: base.interval,
      atkTimer: 0.5, alive: true, shielded: tier > 1, hurtT: 0
    };
  }

  /* ---------- 对局 ---------- */

  function Game(opts) {
    opts = opts || {};
    this.heroIndex = opts.heroIndex || 0;
    this.enemyHeroIndex = typeof opts.enemyHeroIndex === 'number' ? opts.enemyHeroIndex : -1;
    this.difficultyIndex = opts.difficultyIndex || 0;
    this.events = opts.events || {};
    this.reset();
  }

  Game.prototype.reset = function () {
    var g = this;
    g.time = 0;
    g.entities = [];
    g.projectiles = [];
    g.effects = [];
    g.texts = [];
    g.banner = null;
    g.shake = 0;
    g.result = null;
    g.sudden = false;
    g.dmgMul = 1;
    g.structMul = 1;
    g.lateStage = 0;
    g.waveTimer = CFG.minions.firstWaveAt;
    g.waveCount = 0;
    g.resultSent = false;
    g.stats = { towersDown: 0, towersLost: 0 };

    for (var team = 0; team < 2; team++) {
      var y1 = team === 0 ? W.h - CFG.tower.y1 : CFG.tower.y1;
      var y2 = team === 0 ? W.h - CFG.tower.y2 : CFG.tower.y2;
      var yc = team === 0 ? W.h - CFG.crystal.y : CFG.crystal.y;
      g.entities.push(makeStructure('tower', team, 1, y1));
      g.entities.push(makeStructure('tower', team, 2, y2));
      g.entities.push(makeStructure('crystal', team, 3, yc));
    }

    var diff = CFG.difficulties[g.difficultyIndex];
    if (g.enemyHeroIndex < 0 || g.enemyHeroIndex >= CFG.heroes.length) g.enemyHeroIndex = g.pickEnemyHero();
    g.player = makeHero(0, g.heroIndex, 1);
    g.enemy = makeHero(1, g.enemyHeroIndex, diff.statMul);
    g.entities.push(g.player);
    g.entities.push(g.enemy);
    g.setBanner('对战开始', '带兵推塔，摧毁敌方水晶', '#ffd166');
  };

  Game.prototype.pickEnemyHero = function () {
    var idx = Math.floor(Math.random() * CFG.heroes.length);
    if (CFG.heroes.length > 1 && idx === this.heroIndex) idx = (idx + 1) % CFG.heroes.length;
    return idx;
  };

  Game.prototype.emit = function (name, arg) {
    var fn = this.events[name];
    if (typeof fn === 'function') fn(arg, this);
  };

  Game.prototype.setBanner = function (text, sub, color, dur) {
    this.banner = { text: text, sub: sub || '', color: color || '#ffd166', t: 0, dur: dur || 2.2 };
  };

  Game.prototype.addEffect = function (type, x, y, opts) {
    if (this.effects.length > 60) this.effects.shift();
    opts = opts || {};
    this.effects.push({
      type: type, x: x, y: y, x2: opts.x2 || 0, y2: opts.y2 || 0, t: 0,
      dur: opts.dur || 0.4, r: opts.r || 30, color: opts.color || '#ffffff', angle: opts.angle || 0
    });
  };

  Game.prototype.addText = function (x, y, text, color, size) {
    if (this.texts.length > 40) this.texts.shift();
    this.texts.push({ x: x, y: y, text: text, color: color || '#fff', size: size || 11, t: 0, dur: 0.8 });
  };

  Game.prototype.structOf = function (team, kind, tier) {
    var list = this.entities;
    for (var i = 0; i < list.length; i++) {
      var e = list[i];
      if (e.team === team && e.kind === kind && e.tier === tier) return e;
    }
    return null;
  };

  Game.prototype.towerOf = function (team, tier) { return this.structOf(team, 'tower', tier); };
  Game.prototype.crystalOf = function (team) { return this.structOf(team, 'crystal', 3); };

  /* ---------- 目标选择 ---------- */

  Game.prototype.isAttackable = function (e, byTeam) {
    if (!e.alive || e.team === byTeam) return false;
    if (e.kind === 'tower' || e.kind === 'crystal') return !e.shielded;
    if (e.kind === 'hero' && e.invulnT > 0) return false;
    return true;
  };

  /* 最近的敌方目标；maxRange 为表面距离上限；unitsOnly 为 true 时不考虑建筑 */
  Game.prototype.nearestEnemy = function (src, maxRange, unitsOnly) {
    var best = null, bestD = maxRange, list = this.entities;
    for (var i = 0; i < list.length; i++) {
      var e = list[i];
      if (!this.isAttackable(e, src.team)) continue;
      if (unitsOnly && e.kind !== 'hero' && e.kind !== 'minion') continue;
      var d = Math.sqrt(d2(src.x, src.y, e.x, e.y)) - e.r;
      if (d <= bestD) { bestD = d; best = e; }
    }
    return best;
  };

  /* 半径内的敌方目标（可含建筑），按距离升序 */
  Game.prototype.enemiesWithin = function (src, radius, unitsOnly) {
    var out = [], list = this.entities;
    for (var i = 0; i < list.length; i++) {
      var e = list[i];
      if (!this.isAttackable(e, src.team)) continue;
      if (unitsOnly && e.kind !== 'hero' && e.kind !== 'minion') continue;
      var d = Math.sqrt(d2(src.x, src.y, e.x, e.y)) - e.r;
      if (d <= radius) out.push({ e: e, d: d });
    }
    out.sort(function (a, b) { return a.d - b.d; });
    return out;
  };

  /* ---------- 主循环 ---------- */

  Game.prototype.update = function (dt) {
    var g = this, i, e;
    g.time += dt;
    g.updateWaves(dt);
    g.thinkAI(dt);
    g.updateHero(g.player, dt);
    g.updateHero(g.enemy, dt);
    for (i = 0; i < g.entities.length; i++) {
      e = g.entities[i];
      if (e.kind === 'minion') {
        if (e.alive) g.updateMinion(e, dt);
        else e.deadT -= dt;
      } else if (e.alive) {
        g.updateStructure(e, dt);
      }
    }
    g.separateMinions();
    g.updateProjectiles(dt);
    g.updateFx(dt);
    if (g.shake > 0) g.shake = Math.max(0, g.shake - dt * 26);
    while (g.lateStage < CFG.lateStages.length && g.time >= CFG.lateStages[g.lateStage].at && !g.result) g.enterLateStage();
    if (!g.result && g.time >= CFG.maxTime) g.judgeByTime();
    g.entities = g.entities.filter(function (item) {
      return !(item.kind === 'minion' && !item.alive && item.deadT <= 0);
    });
    if (g.result && !g.resultSent) {
      g.resultSent = true;
      g.emit('end', g.summary());
    }
  };

  Game.prototype.updateWaves = function (dt) {
    this.waveTimer -= dt;
    if (this.waveTimer > 0) return;
    this.waveTimer = CFG.minions.waveInterval;
    this.waveCount++;
    /* 后期小兵逐渐变强，避免双方长时间僵持 */
    var mul = 1 + Math.max(0, this.waveCount - CFG.minionGrowthWave) * CFG.minionGrowth;
    for (var team = 0; team < 2; team++) {
      var dir = team === 0 ? -1 : 1;
      var baseY = team === 0 ? W.h - 96 : 96;
      var xs = [W.laneX - 30, W.laneX, W.laneX + 30];
      for (var i = 0; i < 3; i++) {
        this.entities.push(makeMinion(team, false, xs[i], baseY - dir * i * 20, dir, mul));
      }
      if (this.waveCount >= 2) this.entities.push(makeMinion(team, true, W.laneX, baseY - dir * 70, dir, mul));
    }
  };

  /* ---------- 英雄 ---------- */

  Game.prototype.updateHero = function (h, dt) {
    var g = this;
    if (!h.alive) {
      h.respawnT -= dt;
      if (h.respawnT <= 0) g.respawnHero(h);
      return;
    }
    h.atkTimer -= dt;
    if (h.skillACd > 0) h.skillACd = Math.max(0, h.skillACd - dt);
    if (h.skillBCd > 0) h.skillBCd = Math.max(0, h.skillBCd - dt);
    h.hurtT -= dt;
    h.invulnT -= dt;
    h.slowT -= dt;
    h.speedT -= dt;
    if (h.slowT <= 0) h.slowMul = 1;

    /* 回血：脱战后缓慢回复，在己方水晶附近快速回复 */
    if (g.time - h.lastCombatT > CFG.hero.combatMemory && h.hp < h.maxHp) {
      h.hp = Math.min(h.maxHp, h.hp + h.maxHp * CFG.hero.regen * dt);
    }
    var own = g.crystalOf(h.team);
    if (own && d2(h.x, h.y, own.x, own.y) < 150 * 150 && h.hp < h.maxHp) {
      h.hp = Math.min(h.maxHp, h.hp + h.maxHp * CFG.hero.baseRegen * dt);
    }

    var inp = h.input;
    var moving = false;
    if (h.dashT > 0) {
      h.x += h.dashVx * dt;
      h.y += h.dashVy * dt;
      h.dashT -= dt;
      moving = true;
    } else {
      var mx = inp.mx, my = inp.my;
      var mag = Math.sqrt(mx * mx + my * my);
      if (mag > 0.12) {
        if (mag > 1) { mx /= mag; my /= mag; mag = 1; }
        var sp = h.speed * h.slowMul * mag * (h.speedT > 0 ? h.speedMul : 1);
        h.x += mx * sp * dt;
        h.y += my * sp * dt;
        h.facing = Math.atan2(my, mx);
        moving = true;
      }
    }
    h.x = clamp(h.x, 14, W.w - 14);
    h.y = clamp(h.y, 14, W.h - 14);
    h.moving = moving;
    h.walkT = moving ? h.walkT + dt : 0;

    if (inp.skillA) { inp.skillA = false; g.castSkillA(h); }
    if (inp.skillB) { inp.skillB = false; g.castSkillB(h); }

    /* 普攻：按住攻击键会追打最近目标；原地不动时自动攻击范围内的目标 */
    if (inp.attackHeld) {
      var t = g.nearestEnemy(h, h.range + 4, true) || g.nearestEnemy(h, h.range + 4, false);
      if (t) {
        h.target = t;
        if (h.atkTimer <= 0) g.attack(h, t);
      } else {
        h.target = null;
        var near = g.nearestEnemy(h, 99999, false);
        if (near && !moving) {
          var a = angleTo(h.x, h.y, near.x, near.y);
          var dd = Math.sqrt(d2(h.x, h.y, near.x, near.y));
          if (dd > h.range * 0.9 + near.r) {
            h.x += Math.cos(a) * h.speed * 0.85 * dt;
            h.y += Math.sin(a) * h.speed * 0.85 * dt;
            h.facing = a;
            h.walkT += dt;
            h.moving = true;
          }
        }
      }
    } else if (!moving) {
      var auto = g.nearestEnemy(h, h.range, true) || g.nearestEnemy(h, h.range, false);
      if (auto && h.atkTimer <= 0) g.attack(h, auto);
    }
  };

  Game.prototype.attack = function (src, target) {
    var g = this;
    src.atkTimer = src.interval;
    src.facing = angleTo(src.x, src.y, target.x, target.y);
    src.lastCombatT = g.time;
    var dmg = src.atk * rand(0.92, 1.08) * g.dmgMul;
    var isRanged = src.kind === 'tower' || src.kind === 'crystal' || (src.kind === 'minion' && src.ranged) || (src.kind === 'hero' && src.ranged);
    if (isRanged) {
      var speed = src.kind === 'hero' ? 540 : (src.kind === 'minion' ? 420 : 600);
      g.projectiles.push({ x: src.x, y: src.y - 8, px: src.x, py: src.y - 8, tx: target.x, ty: target.y, target: target, speed: speed, dmg: dmg, src: src, team: src.team });
      if (src.kind === 'hero' && src.team === 0) g.emit('sfx', 'shoot');
    } else {
      g.damage(src, target, dmg);
      g.addEffect('slash', target.x, target.y, { color: src.team === 0 ? '#cfe6ff' : '#ffd0cc', r: target.r + 12, dur: 0.18, angle: src.facing });
      if (src.kind === 'hero' && src.team === 0) g.emit('sfx', 'slash');
    }
  };

  Game.prototype.damage = function (src, target, amount) {
    var g = this;
    if (!target.alive || g.result) return;
    if (target.kind === 'tower' || target.kind === 'crystal') {
      if (target.shielded) {
        if (Math.random() < 0.3) g.addText(target.x, target.y - target.r - 16, '护盾', '#9ad0ff', 11);
        return;
      }
      amount *= g.structMul;
    } else if (target.invulnT > 0) {
      return;
    }
    target.hp -= amount;
    target.hurtT = 0.12;
    if (target.kind === 'hero') target.lastCombatT = g.time;
    var color = src && src.team === 0 ? '#ffe98a' : '#ff9a94';
    if (src && src.kind === 'hero') color = src.team === 0 ? '#fff3a0' : '#ffb3ad';
    g.addText(target.x + rand(-8, 8), target.y - target.r - 6, String(Math.round(amount)), color, target.kind === 'hero' ? 13 : 10);
    if (target.hp <= 0) g.kill(target, src);
  };

  Game.prototype.kill = function (target, src) {
    var g = this;
    target.hp = 0;
    target.alive = false;
    var killer = src && src.kind === 'hero' && src.team !== target.team ? src : null;
    var opposingHero = target.team === 0 ? g.enemy : g.player;
    var nearOpposing = opposingHero.alive && d2(opposingHero.x, opposingHero.y, target.x, target.y) < 340 * 340;

    if (target.kind === 'minion') {
      target.deadT = 0.5;
      g.addEffect('puff', target.x, target.y, { color: target.team === 0 ? '#9ec2ff' : '#ffb3b0', r: 16, dur: 0.45 });
      if (killer === opposingHero || nearOpposing) g.gainXp(opposingHero, CFG.hero.xpMinion);
      return;
    }

    if (target.kind === 'hero') {
      target.deaths++;
      target.respawnT = CFG.hero.respawnBase + target.level * CFG.hero.respawnPerLevel;
      target.dashT = 0;
      target.target = null;
      target.ai.retreat = false;
      target.ai.target = null;
      g.addEffect('boom', target.x, target.y, { color: target.team === 0 ? '#6ea8ff' : '#ff6b6b', r: 64, dur: 0.55 });
      if (killer) {
        killer.kills++;
        g.gainXp(killer, CFG.hero.xpKill);
      }
      if (target.team === 1) {
        g.setBanner('击败敌方英雄！', killer ? '你拿下了这颗人头' : '敌方英雄已被击败', '#ffd166');
        g.emit('sfx', 'kill');
        g.emit('vibrate', 'medium');
      } else {
        g.setBanner('你被击败了', '重生倒计时 ' + Math.ceil(target.respawnT) + ' 秒', '#ff6b6b', 1.6);
        g.emit('sfx', 'death');
        g.emit('vibrate', 'heavy');
      }
      return;
    }

    if (target.kind === 'tower') {
      g.addEffect('boom', target.x, target.y, { color: target.team === 0 ? '#6ea8ff' : '#ff6b6b', r: 96, dur: 0.85 });
      g.shake = Math.max(g.shake, 10);
      var next = target.tier === 1 ? g.towerOf(target.team, 2) : g.crystalOf(target.team);
      var nextText = '';
      if (next) {
        next.shielded = false;
        g.addEffect('ring', next.x, next.y, { color: '#9ad0ff', r: 56, dur: 0.7 });
        nextText = next.kind === 'tower' ? '下一座防御塔已解除护盾' : '水晶护盾已解除';
      }
      if (killer === opposingHero || nearOpposing) g.gainXp(opposingHero, CFG.hero.xpTower);
      if (target.team === 1) {
        g.stats.towersDown++;
        g.setBanner('摧毁敌方防御塔！', nextText, '#ffd166');
      } else {
        g.stats.towersLost++;
        g.setBanner('我方防御塔被摧毁！', nextText, '#ff6b6b');
      }
      g.emit('sfx', 'tower');
      g.emit('vibrate', 'heavy');
      return;
    }

    if (target.kind === 'crystal') {
      g.addEffect('boom', target.x, target.y, { color: '#ffffff', r: 160, dur: 1.3 });
      g.shake = 16;
      g.result = target.team === 1 ? 'win' : 'lose';
      g.setBanner(g.result === 'win' ? '胜利！' : '失败', g.result === 'win' ? '敌方水晶已摧毁' : '我方水晶被摧毁', g.result === 'win' ? '#ffd166' : '#ff6b6b', 3);
      g.emit('sfx', g.result === 'win' ? 'win' : 'lose');
      g.emit('vibrate', 'long');
    }
  };

  Game.prototype.respawnHero = function (h) {
    h.alive = true;
    h.hp = h.maxHp;
    h.x = W.laneX;
    h.y = h.team === 0 ? W.h - 72 : 72;
    h.invulnT = CFG.hero.invulnOnSpawn;
    h.dashT = 0;
    h.slowT = 0;
    h.slowMul = 1;
    h.target = null;
    h.facing = h.team === 0 ? -Math.PI / 2 : Math.PI / 2;
    h.input.attackHeld = false;
    this.addEffect('ring', h.x, h.y, { color: h.team === 0 ? '#9ad0ff' : '#ffb3b0', r: 48, dur: 0.6 });
  };

  Game.prototype.gainXp = function (h, amount) {
    if (!h || h.kind !== 'hero') return;
    h.xp += amount;
    var levels = CFG.hero.xpLevels;
    while (h.level < levels.length && h.xp >= levels[h.level]) {
      h.level++;
      var hero = h.hero;
      h.maxHp = Math.round((hero.hp + hero.hpGrow * (h.level - 1)) * h.statMul);
      h.atk = (hero.atk + hero.atkGrow * (h.level - 1)) * h.statMul;
      h.hp = Math.min(h.maxHp, h.hp + h.maxHp * 0.3);
      this.addEffect('levelup', h.x, h.y, { color: '#ffe08a', r: 44, dur: 0.7 });
      if (h.team === 0) {
        this.setBanner('升级！', 'Lv.' + h.level + '  攻击与生命提升', '#ffe08a', 1.4);
        this.emit('sfx', 'levelup');
      }
    }
  };

  Game.prototype.castSkillA = function (h) {
    var g = this;
    if (h.skillACd > 0 || !h.alive) return false;
    var s = h.hero.skillA;
    h.skillACd = s.cd;
    h.lastCombatT = g.time;
    var list = g.enemiesWithin(h, s.radius, false);
    g.addEffect('ring', h.x, h.y, { color: s.color, r: s.radius, dur: 0.5 });
    g.addEffect('ring', h.x, h.y, { color: '#ffffff', r: s.radius * 0.6, dur: 0.35 });
    var hits = 0;
    for (var i = 0; i < list.length && hits < s.targets; i++) {
      var t = list[i].e;
      if (h.ranged) g.addEffect('beam', h.x, h.y, { x2: t.x, y2: t.y, color: s.color, dur: 0.25 });
      g.damage(h, t, h.atk * s.dmgMul * g.dmgMul);
      if (s.slow > 0 && (t.kind === 'hero' || t.kind === 'minion') && t.alive) {
        t.slowT = 2;
        t.slowMul = 1 - s.slow;
        g.addEffect('frost', t.x, t.y, { color: '#9fe8ff', r: t.r + 10, dur: 0.6 });
      }
      hits++;
    }
    g.emit('sfx', 'skill');
    if (h.team === 0) g.emit('vibrate', 'light');
    return true;
  };

  Game.prototype.castSkillB = function (h) {
    var g = this;
    if (h.skillBCd > 0 || !h.alive) return false;
    var s = h.hero.skillB;
    var dx = 0, dy = 0;
    var inp = h.input;
    var mag = Math.sqrt(inp.mx * inp.mx + inp.my * inp.my);
    if (s.mode === 'away') {
      var n = g.nearestEnemy(h, 280, true);
      if (n) {
        var away = angleTo(n.x, n.y, h.x, h.y);
        dx = Math.cos(away);
        dy = Math.sin(away);
      } else {
        dx = -Math.cos(h.facing);
        dy = -Math.sin(h.facing);
      }
    } else if (h.isAI && (h.ai.dashX !== 0 || h.ai.dashY !== 0)) {
      dx = h.ai.dashX;
      dy = h.ai.dashY;
      h.ai.dashX = 0;
      h.ai.dashY = 0;
    } else if (mag > 0.12) {
      dx = inp.mx / mag;
      dy = inp.my / mag;
    } else {
      dx = Math.cos(h.facing);
      dy = Math.sin(h.facing);
    }
    var d = Math.sqrt(dx * dx + dy * dy) || 1;
    dx /= d;
    dy /= d;
    var dur = 0.2;
    h.dashT = dur;
    h.dashVx = dx * s.dist / dur;
    h.dashVy = dy * s.dist / dur;
    if (s.speedBoost) {
      h.speedT = 1.5;
      h.speedMul = s.speedBoost;
    }
    if (s.mode !== 'away') h.facing = Math.atan2(dy, dx);
    g.addEffect('trail', h.x, h.y, { color: s.color, r: h.r, dur: 0.35, x2: h.x + dx * s.dist, y2: h.y + dy * s.dist });
    /* 剑客的冲刺附带范围伤害 */
    if (s.dmgMul) {
      var ex = h.x + dx * s.dist, ey = h.y + dy * s.dist;
      var hitList = g.enemiesWithin({ x: ex, y: ey, r: 1, team: h.team }, s.hitRadius, true);
      for (var i = 0; i < hitList.length; i++) g.damage(h, hitList[i].e, h.atk * s.dmgMul * g.dmgMul);
      g.addEffect('ring', ex, ey, { color: s.color, r: s.hitRadius, dur: 0.35 });
    }
    g.emit('sfx', 'dash');
    if (h.team === 0) g.emit('vibrate', 'light');
    return true;
  };

  /* ---------- 敌方英雄 AI ---------- */

  Game.prototype.thinkAI = function (dt) {
    var g = this, e = this.enemy, p = this.player;
    var d = CFG.difficulties[g.difficultyIndex];
    var inp = e.input, ai = e.ai;
    if (!e.alive || g.result) {
      inp.mx = 0;
      inp.my = 0;
      inp.attackHeld = false;
      return;
    }
    e.isAI = true;
    var home = g.crystalOf(1);
    var hpPct = e.hp / e.maxHp;
    if (!ai.retreat && hpPct < d.retreatAt) ai.retreat = true;
    if (ai.retreat && hpPct > 0.85) ai.retreat = false;

    ai.tick -= dt;
    if (ai.tick <= 0) {
      ai.tick = 0.4;
      ai.target = null;
      if (!ai.retreat) {
        var pAlive = p.alive && p.invulnT <= 0;
        var pInRange = pAlive && edgeDist(e, p) <= e.range;
        var m = g.nearestEnemy(e, e.range, true);
        if (m && m.kind !== 'minion') m = null;
        if (pInRange && (!m || Math.random() < d.aggression)) ai.target = p;
        else if (m) ai.target = m;
        else if (pInRange) ai.target = p;
        else ai.target = g.nearestEnemy(e, e.range, false);

        /* 前进目标：跟在己方小兵后面；己方小兵进入敌方防御塔范围后才逼近该塔 */
        var front = null;
        for (var i = 0; i < g.entities.length; i++) {
          var u = g.entities[i];
          if (u.kind === 'minion' && u.alive && u.team === 1 && (front === null || u.y > front)) front = u.y;
        }
        var ownT1 = g.towerOf(1, 1), ownT2 = g.towerOf(1, 2);
        var safeY = ownT1 && ownT1.alive ? ownT1.y + 36 : (ownT2 && ownT2.alive ? ownT2.y + 36 : home.y + 44);
        var goalY = front === null ? safeY : Math.max(front - 52, safeY);
        var limitY = W.h - 60;
        var threats = [g.towerOf(0, 1), g.towerOf(0, 2), g.crystalOf(0)];
        for (var k = 0; k < threats.length; k++) {
          var t = threats[k];
          if (t && t.alive) {
            var allied = 0;
            for (var j = 0; j < g.entities.length; j++) {
              var a = g.entities[j];
              if (a.kind === 'minion' && a.alive && a.team === 1 && d2(a.x, a.y, t.x, t.y) < t.range * t.range) allied++;
            }
            var mayDive = (d.dive || g.sudden) && p.alive && p.hp / p.maxHp < (g.sudden ? 0.6 : 0.3);
            var aggressive = g.sudden && hpPct > 0.5;
            limitY = (allied >= 2 || mayDive || aggressive) ? t.y - 24 : t.y - t.range - 26;
            break;
          }
        }
        ai.goalX = W.laneX;
        ai.goalY = Math.min(goalY, limitY);
      }
    }

    if (ai.retreat) {
      inp.attackHeld = false;
      var hv = dirTo(e, home.x, home.y + 70, 10);
      inp.mx = hv.x;
      inp.my = hv.y;
      if (e.skillBCd <= 0 && p.alive && d2(p.x, p.y, e.x, e.y) < 140 * 140 && Math.random() < dt * 3) {
        if (e.hero.skillB.mode !== 'away') {
          var ang = angleTo(e.x, e.y, home.x, home.y);
          ai.dashX = Math.cos(ang);
          ai.dashY = Math.sin(ang);
        }
        g.castSkillB(e);
      }
      return;
    }

    if (ai.target && ai.target.alive && g.isAttackable(ai.target, 1) && edgeDist(e, ai.target) <= e.range + 2) {
      inp.mx = 0;
      inp.my = 0;
      inp.attackHeld = true;
    } else {
      inp.attackHeld = false;
      var gv = dirTo(e, ai.goalX, ai.goalY, 8);
      inp.mx = gv.x;
      inp.my = gv.y;
    }

    if (e.skillACd <= 0) {
      var sk = e.hero.skillA;
      var pIn = p.alive && p.invulnT <= 0 && d2(p.x, p.y, e.x, e.y) <= (sk.radius + p.r) * (sk.radius + p.r);
      var count = g.enemiesWithin(e, sk.radius, true).length;
      var want = pIn || count >= 2 || (count >= 1 && hpPct > 0.6);
      if (want && Math.random() < d.skillChance * dt * 4) g.castSkillA(e);
    }
    if (d.dive && e.skillBCd <= 0 && p.alive && p.invulnT <= 0 && p.hp / p.maxHp < 0.25) {
      var pd = d2(p.x, p.y, e.x, e.y);
      if (pd < 240 * 240 && pd > 90 * 90) {
        var ca = angleTo(e.x, e.y, p.x, p.y);
        ai.dashX = Math.cos(ca);
        ai.dashY = Math.sin(ca);
        g.castSkillB(e);
      }
    } else if (!e.ranged && e.skillBCd <= 0 && p.alive && p.invulnT <= 0 && p.ranged && e.hero.skillB.mode === 'move' && hpPct > 0.6) {
      /* 近战英雄对抗远程英雄：用位移技能拉近距离 */
      var gap = edgeDist(e, p);
      if (gap > e.range + 40 && gap < 230 && Math.random() < d.aggression * dt * 0.8) {
        var ga = angleTo(e.x, e.y, p.x, p.y);
        ai.dashX = Math.cos(ga);
        ai.dashY = Math.sin(ga);
        g.castSkillB(e);
      }
    }
  };

  /* ---------- 小兵 ---------- */

  Game.prototype.updateMinion = function (m, dt) {
    m.atkTimer -= dt;
    m.hurtT -= dt;
    m.retarget -= dt;
    m.slowT -= dt;
    if (m.slowT <= 0) m.slowMul = 1;
    if (m.retarget <= 0) {
      m.retarget = 0.25;
      m.target = this.nearestEnemy(m, CFG.aggro, true) || this.nearestEnemy(m, m.range + 6, false);
    }
    var t = m.target;
    if (t && t.alive && this.isAttackable(t, m.team)) {
      if (edgeDist(m, t) <= m.range) {
        m.moving = false;
        if (m.atkTimer <= 0) this.attack(m, t);
      } else {
        var v = dirTo(m, t.x, t.y);
        this.moveMinion(m, v.x, v.y, dt);
      }
    } else {
      m.target = null;
      var w = dirTo(m, m.laneX, m.dir < 0 ? -40 : W.h + 40);
      this.moveMinion(m, w.x, w.y, dt);
    }
  };

  Game.prototype.moveMinion = function (m, vx, vy, dt) {
    m.x += vx * m.speed * m.slowMul * dt;
    m.y += vy * m.speed * m.slowMul * dt;
    m.facing = Math.atan2(vy, vx);
    m.moving = true;
    m.walkT += dt;
    m.x = clamp(m.x, 10, W.w - 10);
    m.y = clamp(m.y, 10, W.h - 10);
  };

  Game.prototype.separateMinions = function () {
    var list = this.entities, n = list.length;
    for (var i = 0; i < n; i++) {
      var a = list[i];
      if (a.kind !== 'minion' || !a.alive) continue;
      for (var j = i + 1; j < n; j++) {
        var b = list[j];
        if (b.kind !== 'minion' || !b.alive) continue;
        var min = a.r + b.r;
        var dx = b.x - a.x, dy = b.y - a.y;
        var dd = dx * dx + dy * dy;
        if (dd < min * min) {
          var d = Math.sqrt(dd);
          var nx = 1, ny = 0;
          if (d > 0.05) { nx = dx / d; ny = dy / d; }
          var push = (min - d) / 2;
          a.x -= nx * push;
          a.y -= ny * push;
          b.x += nx * push;
          b.y += ny * push;
        }
      }
    }
  };

  /* ---------- 防御塔与水晶 ---------- */

  Game.prototype.updateStructure = function (s, dt) {
    s.atkTimer -= dt;
    s.hurtT -= dt;
    if (s.atkTimer > 0) return;
    var target = null, best = s.range, list = this.entities;
    /* 优先攻击范围内的小兵，没有小兵时才攻击英雄 */
    for (var pass = 0; pass < 2 && !target; pass++) {
      for (var i = 0; i < list.length; i++) {
        var e = list[i];
        if (!e.alive || e.team === s.team) continue;
        if (pass === 0 && e.kind !== 'minion') continue;
        if (pass === 1 && e.kind !== 'hero') continue;
        if (e.kind === 'hero' && e.invulnT > 0) continue;
        var d = Math.sqrt(d2(s.x, s.y, e.x, e.y)) - e.r;
        if (d <= best) { best = d; target = e; }
      }
    }
    if (target) this.attack(s, target);
    else s.atkTimer = 0.1;
  };

  /* ---------- 弹道与特效 ---------- */

  Game.prototype.updateProjectiles = function (dt) {
    var list = this.projectiles, keep = [];
    for (var i = 0; i < list.length; i++) {
      var p = list[i];
      var t = p.target;
      if (t && t.alive) {
        p.tx = t.x;
        p.ty = t.y - 4;
      }
      var dx = p.tx - p.x, dy = p.ty - p.y;
      var d = Math.sqrt(dx * dx + dy * dy);
      var step = p.speed * dt;
      if (d <= step + 4) {
        if (t && t.alive && t.hp > 0) {
          this.damage(p.src, t, p.dmg);
          this.addEffect('spark', t.x, t.y, { color: p.team === 0 ? '#cfe6ff' : '#ffd0cc', r: 10, dur: 0.2 });
        }
      } else {
        p.px = p.x;
        p.py = p.y;
        p.x += dx / d * step;
        p.y += dy / d * step;
        keep.push(p);
      }
    }
    this.projectiles = keep;
  };

  Game.prototype.updateFx = function (dt) {
    var i;
    for (i = this.effects.length - 1; i >= 0; i--) {
      var e = this.effects[i];
      e.t += dt;
      if (e.t >= e.dur) this.effects.splice(i, 1);
    }
    for (i = this.texts.length - 1; i >= 0; i--) {
      var x = this.texts[i];
      x.t += dt;
      x.y -= 30 * dt;
      if (x.t >= x.dur) this.texts.splice(i, 1);
    }
    if (this.banner) {
      this.banner.t += dt;
      if (this.banner.t >= this.banner.dur) this.banner = null;
    }
  };

  /* ---------- 胜负 ---------- */

  Game.prototype.enterLateStage = function () {
    var stage = CFG.lateStages[this.lateStage];
    if (!stage) return;
    this.lateStage++;
    if (!this.sudden) {
      this.sudden = true;
      this.dmgMul = CFG.lateDmgMul;
      var a = this.crystalOf(0), b = this.crystalOf(1);
      if (a) a.shielded = false;
      if (b) b.shielded = false;
    }
    this.structMul = stage.structMul;
    this.setBanner(stage.title, stage.sub, '#ff9f43', 2.8);
    this.emit('sfx', 'levelup');
    this.emit('vibrate', 'long');
  };

  Game.prototype.judgeByTime = function () {
    var g = this;
    var enemyCrystal = g.crystalOf(1), ownCrystal = g.crystalOf(0);
    var myProgress = g.stats.towersDown + (enemyCrystal ? 1 - enemyCrystal.hp / enemyCrystal.maxHp : 0);
    var theirProgress = g.stats.towersLost + (ownCrystal ? 1 - ownCrystal.hp / ownCrystal.maxHp : 0);
    var win = myProgress >= theirProgress;
    g.result = win ? 'win' : 'lose';
    g.setBanner('时间到', win ? '按推塔进度判定：我方获胜' : '按推塔进度判定：我方落败', win ? '#ffd166' : '#ff6b6b', 3);
    g.emit('sfx', win ? 'win' : 'lose');
  };

  Game.prototype.summary = function () {
    var g = this, p = g.player, win = g.result === 'win';
    var score = p.kills * 120 + g.stats.towersDown * 250 + p.level * 30 + (win ? 600 + Math.max(0, 300 - Math.floor(g.time)) : 0);
    return {
      result: g.result, time: g.time, kills: p.kills, deaths: p.deaths, level: p.level,
      towersDown: g.stats.towersDown, towersLost: g.stats.towersLost,
      heroName: p.hero.name, heroIndex: p.heroIndex, enemyName: g.enemy.hero.name,
      difficulty: CFG.difficulties[g.difficultyIndex].name, sudden: g.sudden, score: Math.round(score)
    };
  };

  global.CanyonEngine = { Game: Game, fmtTime: fmtTime };
})(window);
