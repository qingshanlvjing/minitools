import {
  c as e,
  d as t,
  f as n,
  i as r,
  l as i,
  o as a,
  r as o,
  s,
  t as c,
  u as l
} from "./formation-BJ2HbTJH.js";
import { r as u } from "./world-nTRmKwOz.js";
import { a as re, n as ie, o as ae, r as D, t as oe } from "./math-BeznQeaw.js";
var Ur = [0.76, 0.51, 0.26, 0.105];
function Wr(e2) {
  let t2 = 0;
  for (; t2 < Ur.length && e2 <= Ur[t2]; ) t2++;
  return t2;
}
var tn = [
  { id: `long_edge`, name: `Long edge`, desc: `+30 attack`, cost: 900, stats: { attack: 30 } },
  { id: `sun_lens`, name: `Sun lens`, desc: `+45 power`, cost: 900, stats: { power: 45 } },
  {
    id: `quickstep`,
    name: `Quickstep boots`,
    desc: `+25 move speed`,
    cost: 600,
    stats: { speed: 25 }
  },
  {
    id: `ember_plate`,
    name: `Ember plate`,
    desc: `+40 armour, +150 health`,
    cost: 800,
    stats: { armour: 40, hp: 150 }
  },
  {
    id: `tide_veil`,
    name: `Tide veil`,
    desc: `+40 resist, +150 health`,
    cost: 800,
    stats: { resist: 40, hp: 150 }
  },
  {
    id: `heartstone`,
    name: `Heartstone`,
    desc: `+350 health, +4 health regen`,
    cost: 700,
    stats: { hp: 350, hpRegen: 4 }
  },
  {
    id: `dawn_charm`,
    name: `Dawn charm`,
    desc: `+300 mana, +5 mana regen`,
    cost: 600,
    stats: { mana: 300, manaRegen: 5 }
  },
  {
    id: `swift_band`,
    name: `Swift band`,
    desc: `+25% attack speed, +15 recharge`,
    cost: 850,
    stats: { attackSpeed: 25, haste: 15 }
  },
  {
    id: `keen_shard`,
    name: `Keen shard`,
    desc: `+20 attack, +25 power, +10 recharge`,
    cost: 1100,
    stats: { attack: 20, power: 25, haste: 10 }
  }
], nn = new Map(tn.map((e2) => [e2.id, e2])), rn = 0.6;
var s_ = class {
  cell;
  w;
  h;
  cells;
  used = [];
  constructor(e2, t2, n2 = 128) {
    ;
    this.cell = n2, this.w = Math.ceil(e2 / n2), this.h = Math.ceil(t2 / n2), this.cells = Array.from({ length: this.w * this.h }, () => []);
  }
  index(e2, t2) {
    let n2 = Math.min(this.w - 1, Math.max(0, Math.floor(e2 / this.cell)));
    return Math.min(this.h - 1, Math.max(0, Math.floor(t2 / this.cell))) * this.w + n2;
  }
  rebuild(e2) {
    for (let e3 of this.used) this.cells[e3].length = 0;
    this.used.length = 0;
    for (let t2 of e2) {
      if (t2.dead) continue;
      let e3 = this.index(t2.x, t2.y), n2 = this.cells[e3];
      n2.length === 0 && this.used.push(e3), n2.push(t2);
    }
  }
  query(e2, t2, n2, r2) {
    let i2 = this.cell, a2 = Math.max(0, Math.floor((e2 - n2) / i2)), o2 = Math.min(this.w - 1, Math.floor((e2 + n2) / i2)), s2 = Math.max(0, Math.floor((t2 - n2) / i2)), c2 = Math.min(this.h - 1, Math.floor((t2 + n2) / i2));
    for (let e3 = s2; e3 <= c2; e3++) {
      let t3 = e3 * this.w;
      for (let e4 = a2; e4 <= o2; e4++) {
        let n3 = this.cells[t3 + e4];
        for (let e5 = 0; e5 < n3.length; e5++) r2(n3[e5]);
      }
    }
  }
}, c_ = (e2, t2) => [e2, t2];
function l_(e2, t2) {
  let n2 = t2.cast;
  return {
    id: t2.id,
    champ: t2.champId,
    team: t2.team,
    pos: c_(t2.x, t2.y),
    radius: t2.r,
    hp: t2.hp,
    hpMax: t2.stats.hpMax,
    shield: t2.shield,
    mana: t2.mana,
    manaMax: t2.stats.manaMax,
    level: t2.level,
    dead: t2.dead,
    respawnIn: t2.dead ? Math.max(0, t2.respawnT) : 0,
    items: t2.items.slice(),
    speed: t2.dead ? 0 : e2.speedOf(t2),
    attackRange: t2.stats.range,
    target: t2.cast?.key === `A` ? t2.cast.target : t2.order.k === `attack` ? t2.order.target : t2.autoTarget,
    casting: n2 ? { key: n2.key, phase: n2.phase, t: n2.t } : null,
    dashing: !!t2.dash,
    recalling: t2.recallT >= 0,
    stunned: t2.stunT,
    slowed: t2.slowT > 0 ? t2.slowPct : 0,
    kda: [t2.kills, t2.deaths, t2.assists],
    cs: t2.cs
  };
}
function u_(t2, n2) {
  let r2 = {}, i2 = {}, a2 = {};
  for (let o3 of e) r2[o3] = n2.cd[o3], i2[o3] = t2.cost(o3, n2), a2[o3] = t2.canCast(o3, n2);
  let o2 = {};
  for (let e2 of l) o2[e2] = t2.canRank(n2, e2);
  return {
    ...l_(t2, n2),
    gold: n2.gold,
    xp: n2.xp,
    xpNext: t2.xpNext(n2.level),
    skillPoints: n2.skillPoints,
    ranks: { ...n2.ranks },
    canRank: o2,
    cooldowns: r2,
    costs: i2,
    canCast: a2,
    attackCooldown: n2.cd.A,
    stats: { ...n2.stats },
    inShop: t2.inShop(n2),
    empowered: n2.empowerT
  };
}
function d_(e2, t2) {
  let r2 = e2.champOf(t2), a2 = e2.champOf(n(t2)) ?? r2, o2 = [];
  for (let t3 of e2.minions)
    t3.dead || o2.push({
      id: t3.id,
      kind: t3.kind,
      team: t3.team,
      lane: t3.lane,
      pos: c_(t3.x, t3.y),
      radius: t3.r,
      hp: t3.hp,
      hpMax: t3.hpMax,
      target: t3.target,
      attackRange: t3.def.range,
      damage: t3.dmg
    });
  let s2 = e2.structures.map((t3) => ({
    id: t3.id,
    name: t3.name,
    kind: t3.kind,
    team: t3.team,
    lane: t3.lane,
    tier: t3.tier,
    pos: c_(t3.x, t3.y),
    radius: t3.r,
    hp: t3.hp,
    hpMax: t3.hpMax,
    alive: t3.alive,
    damageable: e2.damageable(t3),
    range: t3.kind === `pylon` ? e2.M.pylon.range : t3.kind === `fountain` ? e2.M.fountain.radius : 0,
    target: t3.kind === `pylon` && t3.alive ? t3.target : -1,
    charge: t3.chargeT
  })), c2 = [];
  for (let t3 of e2.projectiles)
    c2.push({
      id: t3.id,
      team: t3.team,
      kind: `skill`,
      owner: t3.owner,
      pos: c_(t3.x, t3.y),
      dir: c_(t3.dx, t3.dy),
      speed: t3.speed,
      width: t3.width,
      remaining: t3.max - t3.traveled,
      target: -1
    });
  for (let t3 of e2.shots) {
    let e3 = t3.tx - t3.x, n2 = t3.ty - t3.y, r3 = Math.hypot(e3, n2) || 1;
    c2.push({
      id: t3.id,
      team: t3.team,
      kind: t3.kind,
      owner: t3.owner,
      pos: c_(t3.x, t3.y),
      dir: c_(e3 / r3, n2 / r3),
      speed: t3.speed,
      width: 0,
      remaining: r3,
      target: t3.target
    });
  }
  let l2 = [];
  for (let t3 of e2.zones)
    t3.erupted || l2.push({
      team: t3.team,
      owner: t3.owner,
      key: t3.key,
      shape: `circle`,
      pos: c_(t3.x, t3.y),
      radius: t3.r,
      dir: c_(0, 0),
      length: 0,
      width: 0,
      in: Math.max(0, t3.delay - t3.t)
    });
  for (let t3 of e2.beams)
    l2.push({
      team: t3.team,
      owner: t3.owner,
      key: t3.key,
      shape: `line`,
      pos: c_(t3.ox, t3.oy),
      radius: 0,
      dir: c_(t3.dx, t3.dy),
      length: t3.len,
      width: t3.width,
      in: 0
    });
  for (let t3 of e2.champions) {
    if (t3.dead) continue;
    let e3 = t3.cast;
    if (e3 && e3.key !== `A` && e3.phase === `windup`) {
      let n2 = t3.def.skills[e3.key].effect, r3 = Math.max(0, e3.wu - e3.t);
      n2.kind === `bolt` ? l2.push({
        team: t3.team,
        owner: t3.id,
        key: e3.key,
        shape: `line`,
        pos: c_(t3.x, t3.y),
        radius: 0,
        dir: c_(e3.dx, e3.dy),
        length: n2.range,
        width: n2.width,
        in: r3
      }) : n2.kind === `beam` ? l2.push({
        team: t3.team,
        owner: t3.id,
        key: e3.key,
        shape: `line`,
        pos: c_(t3.x, t3.y),
        radius: 0,
        dir: c_(e3.dx, e3.dy),
        length: n2.length,
        width: n2.width,
        in: r3
      }) : n2.kind === `circle` ? l2.push({
        team: t3.team,
        owner: t3.id,
        key: e3.key,
        shape: `circle`,
        pos: c_(t3.x + Math.cos(t3.facing) * n2.ahead, t3.y + Math.sin(t3.facing) * n2.ahead),
        radius: n2.radius,
        dir: c_(0, 0),
        length: 0,
        width: 0,
        in: r3
      }) : n2.kind === `zone` && l2.push({
        team: t3.team,
        owner: t3.id,
        key: e3.key,
        shape: `circle`,
        pos: c_(e3.aimX, e3.aimY),
        radius: n2.radius,
        dir: c_(0, 0),
        length: 0,
        width: 0,
        in: r3 + n2.delay
      });
    }
    if (t3.dash) {
      let e4 = t3.def.skills[t3.dash.key].effect;
      e4.kind === `dash` && e4.land && l2.push({
        team: t3.team,
        owner: t3.id,
        key: t3.dash.key,
        shape: `circle`,
        pos: c_(t3.dash.toX, t3.dash.toY),
        radius: e4.land.radius,
        dir: c_(0, 0),
        length: 0,
        width: 0,
        in: Math.max(0, t3.dash.dur - t3.dash.t)
      });
    }
  }
  let u2 = {};
  for (let t3 of i) u2[t3] = e2.lanes[t3].map((e3) => c_(e3.x, e3.y));
  return {
    tick: e2.tick,
    time: e2.time,
    team: t2,
    me: u_(e2, r2),
    enemy: l_(e2, a2),
    units: o2,
    structures: s2,
    projectiles: c2,
    zones: l2,
    lanes: u2,
    fountains: {
      tide: c_(e2.fountains.tide.x, e2.fountains.tide.y),
      ember: c_(e2.fountains.ember.x, e2.fountains.ember.y)
    },
    fountainRadius: e2.M.fountain.radius,
    shop: tn.map((e3) => ({ ...e3, stats: { ...e3.stats } })),
    winner: e2.winner
  };
}
var f_ = [...e, `A`], p_ = { k: `none` }, m_ = (e2) => e2.kind === `pylon` || e2.kind === `relay` || e2.kind === `core` || e2.kind === `fountain`, h_ = (e2) => e2.kind === `champion`;
function g_(e2, t2) {
  return typeof e2 == `number` ? e2 : e2.length ? e2[Math.max(0, Math.min(e2.length - 1, t2 - 1))] : 0;
}
var __ = class {
  T;
  M;
  dt;
  field;
  nav;
  sandbox;
  playerTeam;
  seed;
  rng;
  tick = 0;
  champ;
  champions = [];
  minions = [];
  wildlife = [];
  participation = /* @__PURE__ */ new Map();
  assistance = /* @__PURE__ */ new Map();
  squad = false;
  structures = [];
  projectiles = [];
  shots = [];
  zones = [];
  beams = [];
  events = [];
  gameEvents = [];
  fountains;
  lanes = { top: [], mid: [], bot: [] };
  waveSpawns = { tide: {}, ember: {} };
  lastPath = null;
  waterTest = null;
  winner = null;
  endTick = -1;
  waveN = 0;
  wavesOn = true;
  drive = null;
  bots = {};
  botErrors = 0;
  stepMs = 0;
  nextId = 1;
  byId = /* @__PURE__ */ new Map();
  grid;
  firstBlood = false;
  coreAttackTick = -1e9;
  spawnQ = [];
  lastRefill = /* @__PURE__ */ new Map();
  constructor(e2, n2, r2 = {}, i2) {
    let a2 = `x` in r2 && `y` in r2 ? { map: null } : r2;
    this.T = i2 ?? a2.tuning ?? u, this.M = this.T.match, this.dt = 1 / this.T.sim.hz, this.field = e2, this.nav = n2, this.seed = a2.seed ?? 1, this.rng = re(this.seed), this.playerTeam = a2.playerTeam ?? `tide`, this.grid = new s_(e2.worldW, e2.worldH, 128);
    let o2 = a2.map ?? null;
    if (this.sandbox = !o2, `x` in r2 && `y` in r2) {
      let t2 = r2;
      this.fountains = { tide: { x: t2.x, y: t2.y }, ember: { x: e2.worldW - t2.x, y: e2.worldH - t2.y } };
    } else
      this.fountains = o2 ? {
        tide: { x: o2.fountains.tide[0], y: o2.fountains.tide[1] },
        ember: { x: o2.fountains.ember[0], y: o2.fountains.ember[1] }
      } : { tide: { x: 300, y: e2.worldH - 300 }, ember: { x: e2.worldW - 300, y: 300 } };
    o2 && this.buildStructures(o2);
    let s2 = { tide: `sola`, ember: `vesk`, ...a2.champs ?? {} };
    if (this.sandbox) {
      let e3 = this.makeChampion(s2[this.playerTeam], this.playerTeam);
      e3.level = 6, e3.ranks = { Q: 1, W: 1, E: 1, R: 1 }, e3.skillPoints = 0, this.refreshStats(e3, true), this.champions.push(e3), this.champ = e3;
    } else {
      this.squad = !!a2.lineups;
      for (let e3 of t) {
        let t2 = a2.lineups?.[e3] ?? [s2[e3]];
        for (let n3 of t2) this.champions.push(this.makeChampion(n3, e3));
      }
      this.champ = this.champions.find((e3) => e3.team === this.playerTeam);
    }
    this.sandbox || this.gev(`match.start`, null);
  }
  id() {
    return this.nextId++;
  }
  buildStructures(e2) {
    let n2 = this.M;
    for (let n3 of i) {
      let r3 = e2.lanes[n3];
      r3 && r3.length > 1 && (this.lanes[n3] = r3.map((e3) => ({ x: e3[0], y: e3[1] })));
      for (let r4 of t) {
        let t2 = e2.waveSpawns?.[r4]?.[n3];
        t2 && (this.waveSpawns[r4][n3] = { x: t2[0], y: t2[1] });
      }
    }
    for (let t2 of e2.structures) {
      let e3 = t2.team === `ember` ? `ember` : `tide`, r3 = [`pylon`, `relay`, `core`, `fountain`].includes(t2.type) ? t2.type : `pylon`, a2 = t2.id.split(`_`), o2 = (e4) => i.includes(e4 ?? ``) ? e4 : null, s2 = t2.lane ? o2(t2.lane) : o2(a2[2]), c2 = null;
      r3 === `pylon` ? t2.lane === `base` || a2[2] === `core` ? (c2 = `core`, s2 = null) : c2 = [`outer`, `inner`, `gate`].includes(a2[3]) ? a2[3] : `outer` : r3 !== `relay` && (s2 = null);
      let l2 = r3 === `pylon` ? c2 === `core` ? n2.pylon.coreHp : n2.pylon.hp : r3 === `relay` ? n2.relay.hp : r3 === `core` ? n2.core.hp : 1, u2 = this.field.sample(t2.pos[0], t2.pos[1]), d = r3 === `fountain` ? 0 : Math.max(20, Math.min(90, -u2)), f = {
        id: this.id(),
        name: t2.id,
        kind: r3,
        team: e3,
        lane: s2,
        tier: c2,
        prop: t2.prop,
        x: t2.pos[0],
        y: t2.pos[1],
        r: d,
        hp: l2,
        hpMax: l2,
        alive: true,
        dead: false,
        armour: r3 === `pylon` ? n2.pylon.armour : r3 === `relay` ? n2.relay.armour : r3 === `core` ? n2.core.armour : 0,
        resist: r3 === `pylon` ? n2.pylon.resist : r3 === `relay` ? n2.relay.resist : r3 === `core` ? n2.core.resist : 0,
        requires: [],
        requireAny: false,
        target: -1,
        chargeT: -1,
        cdT: 0,
        streak: 0,
        streakTarget: -1,
        lastHurtTick: -99999,
        hurtEvTick: -99999,
        destroyedTick: -1,
        respawnTick: -1,
        shotTick: -99999
      };
      this.structures.push(f), this.byId.set(f.id, f);
    }
    let r2 = (e3, t2, n3, r3) => this.structures.filter(
      (i2) => i2.team === e3 && i2.kind === t2 && (n3 === null || i2.lane === n3) && (r3 === null || i2.tier === r3)
    );
    for (let e3 of this.structures)
      e3.kind === `pylon` && e3.tier === `inner` ? e3.requires = r2(e3.team, `pylon`, e3.lane, `outer`) : e3.kind === `pylon` && e3.tier === `gate` ? e3.requires = r2(e3.team, `pylon`, e3.lane, `inner`) : e3.kind === `relay` ? e3.requires = r2(e3.team, `pylon`, e3.lane, `gate`) : e3.kind === `pylon` && e3.tier === `core` ? (e3.requires = r2(e3.team, `relay`, null, null), e3.requireAny = true) : e3.kind === `core` && (e3.requires = r2(e3.team, `pylon`, null, `core`));
  }
  makeChampion(e2, t2) {
    let n2 = a[e2] ?? a.sola, r2 = { ...this.fountains[t2] }, i2 = this.field, o2 = i2.isFree(r2.x, r2.y) ? r2 : i2.nearestFree(r2.x, r2.y, -1, 2e3, 0.5) ?? r2, s2 = t2 === `tide` ? -Math.PI / 4 : 3 * Math.PI / 4, c2 = {
      id: this.id(),
      kind: `champion`,
      team: t2,
      def: n2,
      champId: n2.id,
      x: o2.x,
      y: o2.y,
      prevX: o2.x,
      prevY: o2.y,
      r: n2.radius,
      hp: n2.base.hp,
      dead: false,
      deathTick: -1,
      facing: s2,
      dir: ie(s2),
      moving: false,
      movedDist: 0,
      anim: `idle`,
      animStartTick: 0,
      stunT: 0,
      slowT: 0,
      slowPct: 0,
      lastHurtTick: -99999,
      goal: null,
      path: [],
      pathI: 0,
      cast: null,
      dash: null,
      landT: 0,
      hasteT: 0,
      hasteAnimT: 0,
      blinkAnimT: 0,
      recallT: -1,
      cd: { Q: 0, W: 0, E: 0, R: 0, D: 0, F: 0, B: 0, A: 0 },
      mana: n2.base.mana,
      gold: this.M.startGold,
      runDist: 0,
      inWater: false,
      respawnT: 0,
      level: 1,
      xp: 0,
      skillPoints: this.M.startSkillPoints,
      ranks: { Q: 0, W: 0, E: 0, R: 0 },
      items: [, , , , , ,].fill(null),
      stats: null,
      baseAttack: n2.base.attack,
      shield: 0,
      shieldT: 0,
      shieldMax: 0,
      shieldKey: null,
      shieldRank: 0,
      empowerT: 0,
      empowerKey: null,
      empowerRank: 0,
      rootT: 0,
      markT: 0,
      airborneT: 0,
      bloomT: 0,
      powers: { speed: 0, siegebreak: 0, renewal: 0 },
      order: p_,
      autoTarget: -1,
      hurtBy: -1,
      hurtByTick: -99999,
      chasing: false,
      chaseT: 0,
      home: r2,
      kills: 0,
      deaths: 0,
      assists: 0,
      cs: 0,
      goldEarned: 0,
      damageToChampions: 0,
      pylons: 0,
      hurtEvTick: -99999,
      hitEvTick: { Q: -99999, W: -99999, E: -99999, R: -99999, A: -99999 },
      cmds: [],
      buffered: null
    };
    return this.refreshStats(c2, true), this.byId.set(c2.id, c2), c2;
  }
  refreshStats(e2, t2 = false) {
    let n2 = e2.def, r2 = n2.base, i2 = n2.growth, a2 = e2.level - 1, o2 = {
      attack: 0,
      power: 0,
      speed: 0,
      armour: 0,
      resist: 0,
      hp: 0,
      hpRegen: 0,
      mana: 0,
      manaRegen: 0,
      attackSpeed: 0,
      haste: 0
    };
    for (let t3 of e2.items) {
      if (!t3) continue;
      let e3 = nn.get(t3)?.stats;
      if (e3) for (let t4 of Object.keys(e3)) o2[t4] += e3[t4] ?? 0;
    }
    let s2 = e2.stats;
    e2.baseAttack = r2.attack + i2.attack * a2, e2.stats = {
      hpMax: r2.hp + i2.hp * a2 + o2.hp,
      manaMax: r2.mana + i2.mana * a2 + o2.mana,
      attack: e2.baseAttack + o2.attack,
      bonusAttack: o2.attack,
      power: o2.power,
      armour: r2.armour + i2.armour * a2 + o2.armour,
      resist: r2.resist + i2.resist * a2 + o2.resist,
      attackSpeed: r2.attackSpeed * (1 + o2.attackSpeed / 100),
      range: r2.range,
      speed: r2.speed + o2.speed,
      hpRegen: r2.hpRegen + i2.hpRegen * a2 + o2.hpRegen,
      manaRegen: r2.manaRegen + i2.manaRegen * a2 + o2.manaRegen,
      haste: o2.haste
    }, t2 || !s2 ? (e2.hp = e2.stats.hpMax, e2.mana = e2.stats.manaMax) : e2.dead ? e2.mana = Math.min(e2.stats.manaMax, e2.mana) : (e2.hp = Math.max(
      1,
      Math.min(e2.stats.hpMax, e2.hp + Math.max(0, e2.stats.hpMax - s2.hpMax))
    ), e2.mana = Math.min(e2.stats.manaMax, e2.mana + Math.max(0, e2.stats.manaMax - s2.manaMax)));
  }
  get time() {
    return this.tick * this.dt;
  }
  get fountain() {
    return this.champ.home;
  }
  set fountain(e2) {
    this.champ.home = { ...e2 };
  }
  get(e2) {
    return e2 >= 0 ? this.byId.get(e2) : void 0;
  }
  champOf(e2) {
    return this.champions.find((t2) => t2.team === e2);
  }
  setBot(e2, t2) {
    t2 ? this.bots[e2] = t2 : delete this.bots[e2];
  }
  view(e2) {
    return d_(this, e2);
  }
  push(e2, t2) {
    let n2 = t2 ? this.champOf(t2) : this.champ;
    if (!n2) return;
    let r2 = e2;
    r2.t === `cast` && r2.key === `A` ? n2.cmds.push({ t: `attackMove`, x: r2.x ?? n2.x, y: r2.y ?? n2.y }) : n2.cmds.push(r2);
  }
  emit(e2) {
    this.events.push({ ...e2, tick: this.tick });
  }
  gev(e2, t2, n2, r2 = false, i2) {
    let a2 = { type: e2 };
    t2 && !e2.startsWith(`announce.`) && (a2.pos = [t2.x, t2.y]), n2 && (a2.team = n2), r2 && (a2.mine = true), i2 && Object.assign(a2, i2), this.gameEvents.push(a2);
  }
  drainEvents() {
    let e2 = this.events;
    return this.events = [], e2;
  }
  drainGameEvents() {
    let e2 = this.gameEvents;
    return this.gameEvents = [], e2;
  }
  mine(...e2) {
    let t2 = this.champ.id;
    return e2.some((e3) => e3 === t2);
  }
  voice(e2, t2) {
    if (e2.def?.family) return;
    this.gev(`voice.${e2.champId}.${t2}`, e2, e2.team, e2 === this.champ, { id: e2.id });
  }
  isAlive(e2) {
    return e2 ? m_(e2) ? e2.alive : !e2.dead : false;
  }
  damageable(e2) {
    return !e2.alive || e2.kind === `fountain` ? false : e2.requires.length ? e2.requireAny ? e2.requires.some((e3) => !e3.alive) : e2.requires.every((e3) => !e3.alive) : true;
  }
  visibleTo(e2, t2) {
    return true;
  }
  attackable(e2, t2) {
    return !t2 || !this.isAlive(t2) ? false : m_(t2) ? t2.team !== e2 && this.damageable(t2) : (t2.team !== e2 || !!t2.neutral) && this.visibleTo(e2, t2);
  }
  edge(e2, t2) {
    return Math.hypot(t2.x - e2.x, t2.y - e2.y) - e2.r - t2.r;
  }
  xpNext(e2) {
    return this.M.xpFirst + this.M.xpStep * (e2 - 1);
  }
  maxRankAt(e2, t2) {
    let n2 = e2.def.skills[t2];
    return t2 === `R` ? this.M.rLevels.filter((t3) => e2.level >= t3).length : Math.min(n2.maxRank, Math.floor((e2.level + 1) / 2));
  }
  canRank(e2, t2) {
    return e2.skillPoints > 0 && e2.ranks[t2] < e2.def.skills[t2].maxRank && e2.ranks[t2] < this.maxRankAt(e2, t2);
  }
  inShop(e2) {
    if (this.sandbox || e2.dead) return true;
    let t2 = this.fountains[e2.team];
    return Math.hypot(e2.x - t2.x, e2.y - t2.y) <= this.M.fountain.radius;
  }
  teleport(e2, t2, n2 = this.champ) {
    let r2 = this.field, i2 = -1;
    for (let e3 = 0; e3 < r2.compSize.length; e3++) (i2 < 0 || r2.compSize[e3] > r2.compSize[i2]) && (i2 = e3);
    let a2 = r2.isFree(e2, t2) && (i2 < 0 || r2.compAt(e2, t2) === i2) ? { x: e2, y: t2 } : r2.nearestFree(e2, t2, i2, 8e3, 0.5) ?? r2.nearestFree(e2, t2, -1, 8e3, 0.5) ?? { x: e2, y: t2 };
    return n2.impulses = void 0, n2.x = n2.prevX = a2.x, n2.y = n2.prevY = a2.y, n2.goal = null, n2.path = [], n2.pathI = 0, n2.dash = null, n2.landT = 0, n2.cast = null, n2.recallT = -1, n2.order = p_, n2.chasing = false, n2.hasteAnimT = n2.blinkAnimT = 0, this.beams = this.beams.filter((e3) => e3.owner !== n2.id), this.emit({ type: `teleport`, x: a2.x, y: a2.y, owner: n2.id }), a2;
  }
  clearApproach(e2) {
    ;
    e2.goal = null, e2.path = [], e2.pathI = 0, e2.chasing = false;
  }
  displace(e2, t2, n2) {
    ;
    n2 ? ee(e2, t2.x, t2.y, n2) : e2.impulses = void 0, e2.x = t2.x, e2.y = t2.y, e2.goal && (e2.path = [], e2.pathI = 0);
  }
  setGoal(e2, t2, n2) {
    ;
    e2.goal = { x: t2, y: n2 }, e2.path = [], e2.pathI = 0, e2.cast && e2.cast.locks || e2.dash || this.repath(e2);
  }
  repath(e2) {
    if (!e2.goal) return;
    let t2 = this.nav.findPath(e2.x, e2.y, e2.goal.x, e2.goal.y);
    e2 === this.champ && (this.lastPath = t2), e2.path = t2.path, e2.pathI = 1, t2.mode === `none` || t2.path.length < 2 ? (e2.goal = null, e2.path = [], e2.pathI = 0) : e2.goal = { x: t2.goal.x, y: t2.goal.y }, e2 === this.champ && this.emit({ type: `path`, x: e2.x, y: e2.y, x2: t2.goal.x, y2: t2.goal.y, owner: e2.id });
  }
  cancelRecall(e2) {
    e2.recallT >= 0 && (e2.recallT = -1, this.emit({ type: `bCancel`, x: e2.x, y: e2.y, owner: e2.id }), this.gev(`loop.stop.recall`, e2, e2.team, this.mine(e2.id), { id: e2.id }));
  }
  aimDir(e2, t2, n2) {
    let r2 = t2 - e2.x, i2 = n2 - e2.y, a2 = Math.hypot(r2, i2);
    return a2 < 1e-3 ? (r2 = Math.cos(e2.facing), i2 = Math.sin(e2.facing)) : (r2 /= a2, i2 /= a2), { dx: r2, dy: i2, len: a2 };
  }
  face(e2, t2, n2) {
    ;
    Math.abs(t2) < 1e-9 && Math.abs(n2) < 1e-9 || (e2.facing = Math.atan2(n2, t2), e2.dir = ie(e2.facing));
  }
  skill(e2, t2) {
    return e2.def.skills[t2];
  }
  cost(e2, t2 = this.champ) {
    return e2 === `A` || e2 === `D` || e2 === `F` || e2 === `B` ? 0 : g_(t2.def.skills[e2].cost, Math.max(1, t2.ranks[e2]));
  }
  cooldownOf(e2, t2 = this.champ) {
    let n2 = this.T.abilities;
    return e2 === `A` ? 1 / t2.stats.attackSpeed : e2 === `D` ? n2.D.distance > 0 ? n2.D.cooldown : 0 : e2 === `F` ? n2.F.cooldown : e2 === `B` ? 0 : g_(t2.def.skills[e2].cooldown, Math.max(1, t2.ranks[e2])) * 100 / (100 + Math.max(0, t2.stats.haste));
  }
  canCast(e2, t2 = this.champ) {
    if (t2.dead || e2 !== `A` && e2 !== `D` && e2 !== `F` && e2 !== `B` && t2.ranks[e2] < 1 || t2.mana < this.cost(e2, t2) - 1e-9 || t2.stunT > 0 || t2.rootT > 0 && (e2 === `D` || e2 !== `F` && e2 !== `A` && e2 !== `B` && t2.def.skills[e2].effect.kind === `dash`))
      return false;
    if (e2 === `F`) return t2.cd.F <= 1e-9;
    if (e2 !== `A` && e2 !== `D` && e2 !== `B` && t2.def.skills[e2].instant)
      return t2.cd[e2] <= 1e-9 && !(t2.cast && t2.cast.locks);
    if (t2.dash) return false;
    if (t2.cast) {
      if (t2.cast.locks) return false;
      if (e2 === `D`) return t2.cd.D <= 1e-9;
      if (t2.cast.phase !== `recovery`) return false;
    }
    return e2 === `B` ? t2.recallT < 0 : t2.cd[e2] <= 1e-9;
  }
  dmgOf(e2, t2, n2) {
    return g_(t2.base, n2) + (t2.power ?? 0) * e2.stats.power + (t2.bonusAttack ?? 0) * e2.stats.bonusAttack;
  }
  tryCast(e2, t2) {
    let n2 = t2.key;
    if (!this.canCast(n2, e2)) return false;
    let r2 = this.T.abilities, i2 = t2.x ?? e2.x + Math.cos(e2.facing), a2 = t2.y ?? e2.y + Math.sin(e2.facing);
    if (t2.target !== void 0) {
      let e3 = this.get(t2.target);
      e3 && (i2 = e3.x, a2 = e3.y);
    }
    n2 !== `F` && this.cancelRecall(e2);
    let o2 = n2 === `Q` || n2 === `W` || n2 === `E` || n2 === `R` ? e2.def.skills[n2] : null;
    e2.cast && e2.cast.phase === `recovery` && n2 !== `D` && !o2?.instant && (e2.cast = null);
    let s2 = this.aimDir(e2, i2, a2);
    e2.mana -= this.cost(n2, e2), e2.hasteAnimT = 0, e2.blinkAnimT = 0;
    let c2 = e2 === this.champ;
    if (o2) {
      let t3 = o2.key;
      e2.champId === `nix` && e2.shieldT > 0 && t3 !== `W` && this.endShield(e2, `end`);
      let n3 = Math.max(1, e2.ranks[t3]), r3 = o2.effect;
      if (this.gev(`cast.${e2.champId}.${t3.toLowerCase()}`, e2, e2.team, c2, { id: e2.id }), this.voice(e2, t3.toLowerCase()), e2.cd[t3] = this.cooldownOf(t3, e2), r3.kind === `shield`) {
        if (e2.shield = g_(r3.amount, n3) + r3.maxHp * e2.stats.hpMax, e2.shieldMax = e2.shield, e2.shieldT = r3.sec, e2.shieldKey = t3, e2.shieldRank = n3, r3.mend && this.healArea(e2, e2.x, e2.y, r3.reach, g_(r3.mend, n3)), e2.champId === `ossa`)
          for (let t4 of this.champions)
            t4.team === e2.team && t4 !== e2 && !t4.dead && this.edge(e2, t4) < 210 && this.supported(e2, t4);
        return this.emit({
          type: `shieldUp`,
          x: e2.x,
          y: e2.y,
          owner: e2.id,
          champ: e2.champId,
          key: t3,
          amount: e2.shield
        }), true;
      }
      if (r3.kind === `dash`) {
        let i3;
        if (r3.toPoint) {
          let t4 = Math.min(s2.len, r3.distance);
          i3 = this.leapTarget(e2.x, e2.y, s2.dx, s2.dy, t4, r3.maxWallCross);
        } else i3 = this.glideTarget(e2.x, e2.y, s2.dx, s2.dy, r3.distance, r3.maxWallCross);
        let a3 = Math.hypot(i3.x - e2.x, i3.y - e2.y);
        if (this.face(e2, s2.dx, s2.dy), r3.empower && (e2.empowerT = r3.empower.sec, e2.empowerKey = t3, e2.empowerRank = n3), a3 < 4 && !r3.land)
          return this.gev(`fire.${e2.champId}.${t3.toLowerCase()}`, e2, e2.team, c2, { id: e2.id }), true;
        let o3 = r3.speed > 0 ? a3 / r3.speed : r3.air;
        return e2.dash = {
          key: t3,
          fromX: e2.x,
          fromY: e2.y,
          toX: i3.x,
          toY: i3.y,
          t: 0,
          dur: Math.max(o3, this.dt),
          dx: s2.dx,
          dy: s2.dy,
          arc: r3.arc,
          rank: n3
        }, this.emit({
          type: `eStart`,
          x: e2.x,
          y: e2.y,
          x2: i3.x,
          y2: i3.y,
          dx: s2.dx,
          dy: s2.dy,
          owner: e2.id,
          champ: e2.champId,
          key: t3,
          kind: `dash`
        }), true;
      }
      this.face(e2, s2.dx, s2.dy);
      let l2 = i2, u2 = a2;
      if (r3.kind === `zone`) {
        let t4 = Math.min(s2.len, r3.range);
        l2 = e2.x + s2.dx * t4, u2 = e2.y + s2.dy * t4;
      }
      return e2.cast = {
        key: t3,
        phase: `windup`,
        t: 0,
        total: 0,
        aimX: l2,
        aimY: u2,
        dx: s2.dx,
        dy: s2.dy,
        wu: o2.windup,
        rec: o2.recovery,
        rank: n3,
        target: -1,
        locks: !!o2.locks,
        ccImmune: !!o2.ccImmune
      }, this.emit({
        type: `castStart`,
        key: t3,
        x: e2.x,
        y: e2.y,
        x2: l2,
        y2: u2,
        dx: s2.dx,
        dy: s2.dy,
        owner: e2.id,
        champ: e2.champId,
        kind: r3.kind
      }), r3.kind === `beam` && this.emit({
        type: `rWindup`,
        x: e2.x,
        y: e2.y,
        dx: s2.dx,
        dy: s2.dy,
        owner: e2.id,
        champ: e2.champId,
        key: t3
      }), r3.kind === `circle` && this.emit({
        type: `circleWindup`,
        x: e2.x + s2.dx * r3.ahead,
        y: e2.y + s2.dy * r3.ahead,
        dx: s2.dx,
        dy: s2.dy,
        r: r3.radius,
        owner: e2.id,
        champ: e2.champId,
        key: t3
      }), o2.windup <= 0 && this.advanceCast(e2, 0), true;
    }
    switch (n2) {
      case `D`: {
        let t3 = Math.min(s2.len, r2.D.distance), n3 = e2.x + s2.dx * t3, i3 = e2.y + s2.dy * t3, a3 = this.field, o3 = a3.isFree(n3, i3, a3.R + 0.25) ? { x: n3, y: i3 } : a3.nearestFree(n3, i3, -1, 600, 0.5) ?? { x: e2.x, y: e2.y }, l2 = e2.x, u2 = e2.y;
        return this.displace(e2, o3), e2.prevX = o3.x, e2.prevY = o3.y, e2.cd.D = this.cooldownOf(`D`, e2), e2.cast || this.face(e2, s2.dx, s2.dy), this.emit({
          type: `dBlink`,
          x: l2,
          y: u2,
          x2: o3.x,
          y2: o3.y,
          dx: s2.dx,
          dy: s2.dy,
          owner: e2.id,
          champ: e2.champId
        }), this.gev(`blink`, { x: l2, y: u2 }, e2.team, c2, { id: e2.id, to: [o3.x, o3.y] }), e2.cast || (e2.blinkAnimT = r2.D.animSec), true;
      }
      case `F`:
        return e2.hasteT = r2.F.duration, e2.cd.F = this.cooldownOf(`F`, e2), !e2.moving && !e2.goal && !e2.cast && !e2.dash && e2.recallT < 0 && e2.landT <= 0 && (e2.hasteAnimT = r2.F.animSec), this.emit({ type: `fHaste`, x: e2.x, y: e2.y, owner: e2.id, champ: e2.champId }), this.gev(`haste`, e2, e2.team, c2, { id: e2.id }), true;
      case `B`:
        return e2.goal = null, e2.path = [], e2.order = p_, e2.chasing = false, e2.recallT = 0, this.emit({ type: `bStart`, x: e2.x, y: e2.y, owner: e2.id, champ: e2.champId }), this.gev(`recall.start`, e2, e2.team, c2, { id: e2.id }), this.gev(`loop.start.recall`, e2, e2.team, c2, { id: e2.id }), this.voice(e2, `recall`), true;
    }
    return false;
  }
  glideTarget(e2, t2, n2, r2, i2 = this.T.abilities.E.distance, a2 = this.T.abilities.E.maxWallCross) {
    let o2 = this.field, s2 = { x: e2, y: t2 }, c2 = 0;
    for (let l2 = 2; l2 <= i2 + 1e-6; l2 += 2) {
      let i3 = e2 + n2 * l2, u2 = t2 + r2 * l2;
      if (o2.isFree(i3, u2, o2.R + 0.25)) s2 = { x: i3, y: u2 }, c2 = 0;
      else if (c2 += 2, c2 > a2) break;
    }
    return s2;
  }
  leapTarget(e2, t2, n2, r2, i2, a2) {
    let o2 = this.field, s2 = e2 + n2 * i2, c2 = t2 + r2 * i2;
    if (o2.isFree(s2, c2, o2.R + 0.25)) {
      let l2 = 0;
      for (let s3 = 2; s3 < i2; s3 += 2)
        if (o2.isFree(e2 + n2 * s3, t2 + r2 * s3, o2.R + 0.25)) l2 = 0;
        else if ((l2 += 2) > a2) return this.glideTarget(e2, t2, n2, r2, i2, a2);
      return { x: s2, y: c2 };
    }
    return this.glideTarget(e2, t2, n2, r2, i2, a2);
  }
  bufferCast(e2, t2) {
    let n2 = e2 === this.champ;
    if (e2.dead) return;
    let r2 = t2.key;
    if (r2 !== `D` && r2 !== `F` && r2 !== `B` && e2.ranks[r2] < 1) {
      n2 && this.gev(`ui.deny`, null, e2.team, true);
      return;
    }
    if (e2.mana < this.cost(r2, e2) - 1e-9) {
      ;
      this.emit({ type: `noMana`, key: r2, x: e2.x, y: e2.y, owner: e2.id }), n2 && this.gev(`ui.deny`, null, e2.team, true);
      return;
    }
    let i2 = this.T.input.bufferSec, a2 = Math.round(i2 / this.dt), o2 = 0;
    if (e2.cast) {
      if (e2.cast.locks) return;
      o2 = e2.cast.phase === `windup` ? e2.cast.wu - e2.cast.t : 0;
    }
    ;
    e2.dash && (o2 = Math.max(o2, e2.dash.dur - e2.dash.t)), o2 = Math.max(o2, e2.stunT), (r2 === `B` ? 0 : e2.cd[r2]) > o2 + i2 + 1e-9 ? n2 && this.gev(`ui.deny`, null, e2.team, true) : e2.buffered = { cmd: t2, expire: this.tick + Math.ceil(Math.max(0, o2) / this.dt) + a2 };
  }
  step() {
    let e2 = typeof performance < `u` ? performance.now() : 0, n2 = this.dt;
    for (let e3 of t) {
      let t2 = this.bots[e3], n3 = this.champOf(e3);
      if (t2 && n3 && (this.tick + (e3 === `tide` ? 0 : 3)) % 6 == 0)
        try {
          let r2 = t2.think(this.view(e3));
          if (Array.isArray(r2)) for (let e4 of r2) e4 && typeof e4 == `object` && n3.cmds.push(e4);
        } catch (t3) {
          ;
          this.botErrors++, this.botErrors <= 3 && console.warn(`[sim] bot ${e3} threw`, t3);
        }
    }
    for (let e3 of this.champions) e3.impulses && b(e3), e3.prevX = e3.x, e3.prevY = e3.y;
    for (let e3 of this.minions) e3.prevX = e3.x, e3.prevY = e3.y;
    for (let e3 of this.projectiles) e3.px = e3.x, e3.py = e3.y;
    for (let e3 of this.shots) e3.px = e3.x, e3.py = e3.y;
    this.grid.rebuild(this.units()), !this.sandbox && this.winner === null && this.wavesOn && this.stepWaves();
    for (let e3 of this.champions) this.stepChampion(e3);
    for (let e3 of this.minions) this.stepMinion(e3);
    !this.sandbox && !this.drive && this.stepStructures(), this.stepProjectiles(), this.stepShots(), this.stepZones(), this.stepBeams(), this.separate();
    for (let e3 of this.champions)
      if (e3.moving) {
        let t2 = Math.hypot(e3.x - e3.prevX, e3.y - e3.prevY);
        e3.movedDist = t2 < 0.04 ? 0 : Math.min(e3.movedDist, t2), e3.runDist += e3.movedDist;
      }
    if (this.minions.length) {
      let e3 = Math.round(this.M.corpseSec / n2), t2 = 0;
      for (let n3 = 0; n3 < this.minions.length; n3++) {
        let r2 = this.minions[n3];
        r2.dead && this.tick - r2.deathTick > e3 ? this.byId.delete(r2.id) : this.minions[t2++] = r2;
      }
      this.minions.length = t2;
    }
    ;
    this.tick++, e2 && (this.stepMs = this.stepMs * 0.95 + (performance.now() - e2) * 0.05);
  }
  *units() {
    for (let e2 of this.champions) yield e2;
    for (let e2 of this.minions) yield e2;
    for (let e2 of this.wildlife) yield e2;
  }
  stepChampion(e2) {
    let t2 = this.dt, n2 = this.T.abilities, r2 = this.M, i2 = e2 === this.champ;
    if (e2.movedDist = 0, e2.moving = false, e2.gold += r2.goldPerSec * t2, e2.goldEarned += r2.goldPerSec * t2, e2.dead) {
      e2.respawnT -= t2;
      let n3 = e2.cmds;
      e2.cmds = [];
      for (let t3 of n3) (t3.t === `buy` || t3.t === `sell` || t3.t === `rank`) && this.command(e2, t3);
      e2.respawnT <= 0 && this.winner === null && this.respawn(e2), e2.anim = e2.dead ? `death` : `idle`;
      return;
    }
    for (let n3 of f_) e2.cd[n3] = Math.max(0, e2.cd[n3] - t2);
    let a2 = e2.stats;
    e2.mana = Math.min(a2.manaMax, e2.mana + a2.manaRegen * t2), e2.hp = Math.min(a2.hpMax, e2.hp + a2.hpRegen * t2), e2.hasteAnimT > 0 && (e2.hasteAnimT = Math.max(0, e2.hasteAnimT - t2)), e2.blinkAnimT > 0 && (e2.blinkAnimT = Math.max(0, e2.blinkAnimT - t2)), e2.empowerT > 0 && (e2.empowerT = Math.max(0, e2.empowerT - t2)), e2.slowT > 0 && (e2.slowT = Math.max(0, e2.slowT - t2)), e2.stunT > 0 && (e2.stunT = Math.max(0, e2.stunT - t2)), e2.rootT = Math.max(0, e2.rootT - t2), e2.markT = Math.max(0, e2.markT - t2), e2.airborneT = Math.max(0, e2.airborneT - t2), e2.bloomT = Math.max(0, e2.bloomT - t2), e2.powers.renewal > 0 && (e2.powers.renewal -= t2, e2.hp = Math.min(a2.hpMax, e2.hp + t2 * (2.8 + 4e-3 * a2.hpMax)), e2.mana = Math.min(a2.manaMax, e2.mana + t2 * 4)), e2.powers.speed > 0 && (e2.powers.speed -= t2), e2.powers.siegebreak > 0 && (e2.powers.siegebreak -= t2), e2.shieldT > 0 && (e2.shieldT -= t2, e2.shieldT <= 0 && this.endShield(e2, `end`)), e2.buffered && (this.tick > e2.buffered.expire || this.tryCast(e2, e2.buffered.cmd)) && (e2.buffered = null);
    let o2 = e2.cmds;
    e2.cmds = [];
    for (let t3 of o2) this.command(e2, t3);
    if (e2.cast && this.advanceCast(e2, t2), e2.landT > 0 && (e2.landT = e2.cast || e2.recallT >= 0 ? 0 : Math.max(0, e2.landT - t2)), e2.dash) {
      let n3 = e2.dash;
      n3.t += t2;
      let r3 = Math.min(1, n3.t / n3.dur), a3 = e2.x, o3 = e2.y;
      if (e2.x = n3.fromX + (n3.toX - n3.fromX) * r3, e2.y = n3.fromY + (n3.toY - n3.fromY) * r3, e2.movedDist = Math.hypot(e2.x - a3, e2.y - o3), r3 >= 1) {
        e2.dash = null;
        let t3 = e2.def.skills[n3.key].effect;
        if (e2.landT = t3.kind === `dash` ? t3.landSec : 0, this.emit({
          type: `eEnd`,
          x: e2.x,
          y: e2.y,
          dx: n3.dx,
          dy: n3.dy,
          owner: e2.id,
          champ: e2.champId,
          key: n3.key
        }), this.gev(`fire.${e2.champId}.${n3.key.toLowerCase()}`, e2, e2.team, i2, { id: e2.id }), t3.kind === `dash` && t3.land) {
          let r4 = this.dmgOf(e2, t3.land.damage, n3.rank);
          this.areaHit(e2, n3.key, e2.x, e2.y, t3.land.radius, r4, t3.land.damage.type, null, t3.land.stun);
        }
        e2.goal && this.repath(e2);
      }
    }
    this.drive ? this.drive(e2, t2) : this.stepOrders(e2);
    let s2 = e2.rootT <= 0 && !e2.dash && !e2.cast && e2.recallT < 0 && e2.landT <= 0 && e2.stunT <= 0;
    if (s2 && !this.drive && e2.goal && !e2.path.length && this.repath(e2), s2 && !this.drive && e2.goal && e2.path.length > 1) {
      let n3 = this.speedOf(e2) * t2, r3 = 0, i3 = 0;
      for (; n3 > 1e-9 && e2.pathI < e2.path.length; ) {
        let t3 = e2.path[e2.pathI], a3 = t3.x - e2.x, o3 = t3.y - e2.y, s3 = Math.hypot(a3, o3);
        s3 < 1e-9 ? e2.pathI++ : (r3 = a3 / s3, i3 = o3 / s3, s3 <= n3 ? (e2.x = t3.x, e2.y = t3.y, n3 -= s3, e2.movedDist += s3, e2.pathI++) : (e2.x += r3 * n3, e2.y += i3 * n3, e2.movedDist += n3, n3 = 0));
      }
      if ((r3 || i3) && this.face(e2, r3, i3), e2.moving = e2.movedDist > 0, e2.pathI >= e2.path.length && (e2.goal = null, e2.path = [], e2.pathI = 0, e2.chasing = false, (e2.order.k === `move` || e2.order.k === `attackMove` && e2.autoTarget < 0) && (e2.order = p_)), !this.field.isFree(e2.x, e2.y, this.field.R - 0.5)) {
        let t3 = this.field.pushOut(e2.x, e2.y);
        e2.x = t3.x, e2.y = t3.y;
      }
    }
    if (e2.hasteT > 0 && (e2.hasteT = Math.max(0, e2.hasteT - t2)), e2.recallT >= 0 && (e2.recallT += t2, e2.recallT >= n2.B.channel - 1e-9)) {
      let t3 = e2.x, n3 = e2.y, r3 = this.field.isFree(e2.home.x, e2.home.y) ? e2.home : this.field.nearestFree(e2.home.x, e2.home.y, -1, 2e3) ?? e2.home;
      e2.impulses = void 0, e2.x = e2.prevX = r3.x, e2.y = e2.prevY = r3.y, e2.recallT = -1, this.emit({ type: `bDone`, x: t3, y: n3, x2: r3.x, y2: r3.y, owner: e2.id, champ: e2.champId }), this.gev(`loop.stop.recall`, { x: t3, y: n3 }, e2.team, i2, { id: e2.id }), this.gev(`recall.finish`, r3, e2.team, i2, { id: e2.id });
    }
    let c2 = `idle`;
    if (e2.stunT > 0 && !e2.dash) c2 = `stunned`;
    else if (e2.recallT >= 0) c2 = `recall`;
    else if (e2.dash) c2 = `dash${e2.dash.key}`;
    else if (e2.cast) {
      let t3 = e2.cast;
      c2 = t3.key === `A` ? `attack` : e2.def.skills[t3.key].effect.kind === `beam` ? `cast${t3.key}_${t3.phase === `windup` ? `windup` : t3.phase === `active` ? `loop` : `end`}` : `cast${t3.key}`;
    } else
      e2.landT > 0 ? c2 = `dash${[`E`, `Q`, `W`, `R`].find((t3) => e2.def.skills[t3].effect.kind === `dash`) ?? `E`}` : e2.moving ? c2 = `run` : e2.blinkAnimT > 0 ? c2 = `blinkD` : e2.hasteAnimT > 0 && (c2 = `hasteF`);
    c2 !== e2.anim && (e2.anim = c2, e2.animStartTick = this.tick), e2.inWater = this.waterTest ? this.waterTest(e2.x, e2.y) : false;
  }
  speedOf(e2) {
    let t2 = e2.stats.speed * (e2.hasteT > 0 ? 1 + this.T.abilities.F.bonus : 1);
    return e2.shieldT > 0 && e2.def.skills.W.effect.haste && (t2 *= 1 + e2.def.skills.W.effect.haste), e2.shieldT > 0 && e2.champId === `kiri` && (t2 *= 1.37), e2.shieldT > 0 && e2.champId === `nix` && (t2 *= 1.24), e2.powers.speed > 0 && (t2 *= 1.12), e2.slowT > 0 && !this.ccImmune(e2) && (t2 *= 1 - e2.slowPct), t2;
  }
  ccImmune(e2) {
    return !!(e2.cast && e2.cast.ccImmune && e2.cast.phase === `windup`);
  }
  manage(e2) {
    this.winner || this.command(this.champ, e2);
  }
  command(t2, n2) {
    let r2 = t2 === this.champ;
    switch (n2.t) {
      case `move`:
        if (!Number.isFinite(n2.x) || !Number.isFinite(n2.y)) return;
        this.cancelRecall(t2), t2.hasteAnimT = t2.blinkAnimT = 0, t2.cast && t2.cast.key === `A` && (t2.cast.phase === `windup` && (t2.cd.A = 0), t2.cast = null), this.bots[t2.team] && t2.order.k !== `move` && this.voice(t2, `move`), t2.order = { k: `move` }, t2.autoTarget = -1, t2.chasing = false, this.setGoal(t2, n2.x, n2.y);
        return;
      case `attack`: {
        let e2 = this.get(n2.target);
        if (!this.attackable(t2.team, e2)) return;
        this.cancelRecall(t2), t2.hasteAnimT = t2.blinkAnimT = 0, (t2.order.k !== `attack` || t2.order.target !== n2.target) && (this.bots[t2.team] && this.voice(t2, `attack`), t2.order = { k: `attack`, target: n2.target });
        return;
      }
      case `attackMove`:
        if (!Number.isFinite(n2.x) || !Number.isFinite(n2.y)) return;
        this.cancelRecall(t2), t2.hasteAnimT = t2.blinkAnimT = 0, t2.cast && t2.cast.key === `A` && t2.cast.phase === `recovery` && (t2.cast = null), this.bots[t2.team] && t2.order.k !== `attackMove` && this.voice(t2, `attack`), t2.order = { k: `attackMove`, x: n2.x, y: n2.y }, t2.autoTarget = this.pickUp(t2, t2.stats.range + this.M.attackMoveAcquire), t2.chasing = false, t2.autoTarget < 0 ? this.setGoal(t2, n2.x, n2.y) : t2.goal && this.clearApproach(t2);
        return;
      case `stop`:
        ;
        this.cancelRecall(t2), t2.hasteAnimT = t2.blinkAnimT = 0, this.clearApproach(t2), t2.order = p_, t2.autoTarget = -1, t2.buffered = null;
        return;
      case `recall`:
        this.command(t2, { t: `cast`, key: `B` });
        return;
      case `cast`:
        if (!e.includes(n2.key)) return;
        this.tryCast(t2, n2) ? t2.buffered && t2.buffered.cmd.key === n2.key && (t2.buffered = null) : this.bufferCast(t2, n2);
        return;
      case `rank`:
        if (!l.includes(n2.key) || !this.canRank(t2, n2.key)) {
          r2 && this.gev(`ui.deny`, null, t2.team, true);
          return;
        }
        ;
        t2.ranks[n2.key]++, t2.skillPoints--, r2 && this.gev(`ui.rankup`, null, t2.team, true);
        return;
      case `buy`: {
        let e2 = nn.get(n2.item), i2 = t2.items.indexOf(null);
        if (!e2 || !this.inShop(t2) || t2.gold < e2.cost - 1e-9 || i2 < 0) {
          r2 && this.gev(`shop.deny`, null, t2.team, true);
          return;
        }
        ;
        t2.gold -= e2.cost, t2.items[i2] = e2.id, this.refreshStats(t2), this.gev(`shop.buy`, t2, t2.team, r2, { id: t2.id }), this.voice(t2, `buy`);
        return;
      }
      case `sell`: {
        let { slot: e2 } = n2, i2 = Number.isInteger(e2) && e2 >= 0 && e2 < t2.items.length ? t2.items[e2] : null, a2 = i2 ? nn.get(i2) : void 0;
        if (!a2 || !this.inShop(t2)) {
          r2 && this.gev(`shop.deny`, null, t2.team, true);
          return;
        }
        ;
        t2.items[e2] = null, t2.gold += Math.round(a2.cost * rn), this.refreshStats(t2), this.gev(`shop.sell`, t2, t2.team, r2, { id: t2.id });
        return;
      }
    }
  }
  pickUp(e2, t2) {
    let n2 = -1, r2 = 1 / 0, i2 = -1, a2 = 1 / 0;
    if (this.grid.query(e2.x, e2.y, t2 + e2.r + 20, (o2) => {
      if (!this.attackable(e2.team, o2)) return;
      let s2 = this.edge(e2, o2);
      s2 > t2 || (h_(o2) ? s2 < a2 && (a2 = s2, i2 = o2.id) : s2 < r2 && (r2 = s2, n2 = o2.id));
    }), n2 >= 0)
      return n2;
    for (let i3 of this.structures) {
      if (!this.attackable(e2.team, i3)) continue;
      let a3 = this.edge(e2, i3);
      a3 <= t2 && a3 < r2 && (r2 = a3, n2 = i3.id);
    }
    return n2 >= 0 ? n2 : i2;
  }
  stepOrders(e2) {
    let t2 = this.M, n2 = e2.order, r2 = !e2.cast && !e2.dash && e2.recallT < 0 && e2.landT <= 0 && e2.stunT <= 0, i2, a2 = true;
    if (n2.k === `attack`)
      i2 = this.get(n2.target), this.attackable(e2.team, i2) || (e2.order = p_, this.clearApproach(e2), i2 = void 0);
    else if (n2.k === `attackMove`)
      i2 = this.get(e2.autoTarget), (!this.attackable(e2.team, i2) || this.edge(e2, i2) > e2.stats.range + t2.attackMoveAcquire + 60) && (i2 = void 0), !i2 && r2 && (this.tick + e2.id) % 6 == 0 && (i2 = this.get(this.pickUp(e2, e2.stats.range + t2.attackMoveAcquire))), e2.autoTarget = i2 ? i2.id : -1, !i2 && e2.chasing && this.clearApproach(e2), !i2 && !e2.goal && r2 && (Math.hypot(e2.x - n2.x, e2.y - n2.y) > 8 && this.setGoal(e2, n2.x, n2.y), e2.goal || (e2.order = p_));
    else if (n2.k === `none` && !e2.goal && !this.sandbox) {
      if (i2 = this.get(e2.autoTarget), (!this.attackable(e2.team, i2) || this.edge(e2, i2) > e2.stats.range) && (i2 = void 0), !i2 && r2 && (this.tick + e2.id) % 10 == 0 && this.tick - e2.hurtByTick <= Math.round(t2.retaliateSec / this.dt)) {
        let t3 = this.get(e2.hurtBy);
        this.attackable(e2.team, t3) && this.edge(e2, t3) <= e2.stats.range && (i2 = t3);
      }
      ;
      e2.autoTarget = i2 ? i2.id : -1, a2 = false;
    }
    if (i2) {
      if (this.edge(e2, i2) <= e2.stats.range)
        (e2.chasing || e2.goal) && this.clearApproach(e2), r2 && (this.face(e2, i2.x - e2.x, i2.y - e2.y), e2.cd.A <= 1e-9 && this.startAttack(e2, i2));
      else if (a2 && r2) {
        e2.chaseT--;
        let t3 = e2.goal;
        (!t3 || !e2.chasing || e2.chaseT <= 0 || Math.hypot(t3.x - i2.x, t3.y - i2.y) > 30) && (this.setGoal(e2, i2.x, i2.y), e2.chasing = true, e2.chaseT = 12);
      }
    }
  }
  startAttack(e2, t2) {
    e2.champId === `nix` && e2.shieldT > 0 && this.endShield(e2, `end`);
    let n2 = 1 / e2.stats.attackSpeed, r2 = e2.def.attack.windup, i2 = e2.def.attack.recovery;
    if (r2 + i2 > n2) {
      let e3 = n2 / (r2 + i2);
      r2 *= e3, i2 *= e3;
    }
    e2.cd.A = n2;
    let a2 = t2.x - e2.x, o2 = t2.y - e2.y, s2 = Math.hypot(a2, o2) || 1;
    this.face(e2, a2, o2), e2.cast = {
      key: `A`,
      phase: `windup`,
      t: 0,
      total: 0,
      aimX: t2.x,
      aimY: t2.y,
      dx: a2 / s2,
      dy: o2 / s2,
      wu: r2,
      rec: i2,
      rank: 0,
      target: t2.id,
      locks: false,
      ccImmune: false
    }, this.emit({
      type: `castStart`,
      key: `A`,
      x: e2.x,
      y: e2.y,
      x2: t2.x,
      y2: t2.y,
      dx: a2 / s2,
      dy: o2 / s2,
      owner: e2.id,
      champ: e2.champId,
      id: t2.id
    });
  }
  advanceCast(e2, t2) {
    let n2 = e2.cast;
    if (n2.t += t2, n2.total += t2, n2.key === `A` || e2.def.skills[n2.key].effect.kind !== `beam`)
      n2.phase === `windup` && n2.t >= n2.wu - 1e-9 ? (n2.phase = `recovery`, n2.t -= n2.wu, this.release(e2, n2), n2.key === `A` && e2.cast && e2.order.k === `move` && (e2.cast = null)) : n2.phase === `recovery` && n2.t >= n2.rec - 1e-9 && (e2.cast = null), e2.cast && e2.cast.phase === `recovery` && e2.cast.t >= e2.cast.rec - 1e-9 && (e2.cast = null);
    else {
      let t3 = e2.def.skills[n2.key].effect;
      n2.phase === `windup` && n2.t >= n2.wu - 1e-9 ? (n2.phase = `active`, n2.t -= n2.wu, this.release(e2, n2)) : n2.phase === `active` && n2.t >= t3.duration - 1e-9 ? (n2.phase = `end`, n2.t -= t3.duration, this.emit({
        type: `rEnd`,
        x: e2.x,
        y: e2.y,
        dx: n2.dx,
        dy: n2.dy,
        owner: e2.id,
        champ: e2.champId,
        key: n2.key
      }), this.gev(`loop.stop.beam.${e2.champId}`, e2, e2.team, e2 === this.champ, { id: e2.id })) : n2.phase === `end` && n2.t >= t3.end - 1e-9 && (e2.cast = null, this.emit({ type: `rDone`, x: e2.x, y: e2.y, owner: e2.id, champ: e2.champId, key: n2.key }), e2.goal && this.repath(e2));
    }
  }
  release(e2, t2) {
    let n2 = e2 === this.champ;
    if (t2.key === `A`) {
      let r3 = this.get(t2.target);
      if (this.emit({
        type: `aRelease`,
        x: e2.x,
        y: e2.y,
        dx: t2.dx,
        dy: t2.dy,
        owner: e2.id,
        champ: e2.champId,
        id: t2.target
      }), this.gev(`attack.${e2.champId}`, e2, e2.team, n2, { id: e2.id }), this.voice(e2, `effort`), r3 && this.attackable(e2.team, r3) && this.edge(e2, r3) <= e2.stats.range + 60) {
        let t3 = e2.stats.attack * (m_(r3) ? this.M.championVsStructures : 1), i3;
        if (e2.empowerT > 0 && e2.empowerKey && !m_(r3)) {
          let t4 = e2.empowerKey, n3 = e2.def.skills[t4].effect;
          n3.kind === `dash` && n3.empower && (i3 = {
            dmg: this.dmgOf(e2, n3.empower.damage, e2.empowerRank),
            type: n3.empower.damage.type,
            key: t4
          }), e2.empowerT = 0;
        }
        this.squad && e2.stats.range >= 200 ? this.shots.push({
          id: this.id(),
          kind: `caster`,
          team: e2.team,
          owner: e2.id,
          target: r3.id,
          x: e2.x,
          y: e2.y,
          px: e2.x,
          py: e2.y,
          fromX: e2.x,
          fromY: e2.y,
          tx: r3.x,
          ty: r3.y,
          speed: 1310,
          dmg: t3,
          dmgType: `physical`,
          bornTick: this.tick,
          done: false,
          bonus: i3
        }) : (this.dealDamage(e2, r3, t3, `physical`, `A`), i3 && this.dealDamage(e2, r3, i3.dmg, i3.type, i3.key), this.gev(`attack.${e2.champId}.hit`, r3, e2.team, n2 || this.mine(r3.id), {
          id: r3.id,
          src: e2.id
        }));
      }
      return;
    }
    let r2 = e2.def.skills[t2.key].effect, i2 = t2.key.toLowerCase();
    if (r2.kind === `bolt`) {
      let a2 = [];
      for (let n3 of e2.champId === `orro` ? [-0.205, 0, 0.205] : [0]) {
        let i3 = this.id(), o2 = t2.dx * Math.cos(n3) - t2.dy * Math.sin(n3), s2 = t2.dx * Math.sin(n3) + t2.dy * Math.cos(n3), c2 = e2.x + o2 * 14, l2 = e2.y + s2 * 14;
        this.projectiles.push({
          id: i3,
          x: c2,
          y: l2,
          px: c2,
          py: l2,
          dx: o2,
          dy: s2,
          speed: r2.speed,
          traveled: 14,
          max: r2.range,
          bornTick: this.tick,
          owner: e2.id,
          team: e2.team,
          champ: e2.champId,
          key: t2.key,
          width: r2.width,
          pierce: this.squad ? r2.squadPierce ?? r2.pierce : r2.pierce,
          hit: a2,
          dmg: this.dmgOf(e2, r2.damage, t2.rank),
          dmgType: r2.damage.type,
          slow: r2.slow ?? null
        }), this.emit({
          type: `qRelease`,
          x: e2.x,
          y: e2.y,
          dx: o2,
          dy: s2,
          id: i3,
          owner: e2.id,
          champ: e2.champId,
          key: t2.key,
          kind: `bolt`
        });
      }
      this.gev(`fire.${e2.champId}.${i2}`, e2, e2.team, n2, { id: e2.id, dir: [t2.dx, t2.dy] });
    } else if (r2.kind === `zone`)
      for (let n3 of e2.champId === `pip` && t2.key === `R` ? [-1, 0, 1] : [0]) {
        let i3 = t2.aimX - t2.dy * n3 * 175, a2 = t2.aimY + t2.dx * n3 * 175, o2 = r2.delay + (e2.champId === `pip` && t2.key === `R` ? (1 + n3) * 0.13 : 0), s2 = this.id();
        this.zones.push({
          id: s2,
          x: i3,
          y: a2,
          r: r2.radius,
          t: 0,
          delay: o2,
          linger: r2.linger,
          erupted: false,
          bornTick: this.tick,
          owner: e2.id,
          team: e2.team,
          champ: e2.champId,
          key: t2.key,
          dmg: this.dmgOf(e2, r2.damage, t2.rank),
          dmgType: r2.damage.type,
          slow: r2.slow ?? null
        }), this.emit({
          type: `wRelease`,
          x: i3,
          y: a2,
          id: s2,
          owner: e2.id,
          champ: e2.champId,
          key: t2.key,
          kind: `zone`,
          r: r2.radius
        });
      }
    else if (r2.kind === `beam`) {
      let a2 = this.id(), o2 = this.dmgOf(e2, r2.damage, t2.rank);
      this.beams.push({
        id: a2,
        ox: e2.x,
        oy: e2.y,
        dx: t2.dx,
        dy: t2.dy,
        len: r2.length,
        width: r2.width,
        t: 0,
        dur: r2.duration,
        bornTick: this.tick,
        owner: e2.id,
        team: e2.team,
        champ: e2.champId,
        key: t2.key,
        dmgPerTick: o2 / Math.max(1, r2.ticks),
        dmgType: r2.damage.type,
        ticks: Math.max(1, r2.ticks),
        ticksDone: 0
      }), this.emit({
        type: `rRelease`,
        x: e2.x,
        y: e2.y,
        dx: t2.dx,
        dy: t2.dy,
        id: a2,
        owner: e2.id,
        champ: e2.champId,
        key: t2.key,
        kind: `beam`
      }), this.gev(`fire.${e2.champId}.${i2}`, e2, e2.team, n2, { id: e2.id, dir: [t2.dx, t2.dy] }), this.gev(`loop.start.beam.${e2.champId}`, e2, e2.team, n2, { id: e2.id });
    } else if (r2.kind === `circle`) {
      let a2 = e2.x + Math.cos(e2.facing) * r2.ahead, o2 = e2.y + Math.sin(e2.facing) * r2.ahead;
      this.emit({
        type: `circleStrike`,
        x: a2,
        y: o2,
        r: r2.radius,
        dx: t2.dx,
        dy: t2.dy,
        owner: e2.id,
        champ: e2.champId,
        key: t2.key,
        kind: `circle`
      }), this.gev(`fire.${e2.champId}.${i2}`, { x: a2, y: o2 }, e2.team, n2, { id: e2.id }), (e2.champId === `luma` || r2.heal) && t2.key === `R` ? this.healArea(e2, a2, o2, r2.radius, this.dmgOf(e2, r2.damage, t2.rank), true) : this.areaHit(
        e2,
        t2.key,
        a2,
        o2,
        r2.radius,
        this.dmgOf(e2, r2.damage, t2.rank),
        r2.damage.type,
        null,
        r2.stun
      );
    }
  }
  remember(e2, t2, n2) {
    let r2 = e2.get(t2);
    r2 || (r2 = /* @__PURE__ */ new Map(), e2.set(t2, r2)), r2.set(n2, this.tick);
  }
  supported(e2, t2) {
    e2 !== t2 && this.remember(this.assistance, t2.id, e2.id);
  }
  healArea(e2, t2, n2, r2, i2, a2 = false) {
    for (let o2 of this.champions) {
      if (e2.team !== o2.team || o2.dead || Math.hypot(o2.x - t2, o2.y - n2) > r2 + o2.r) continue;
      a2 && (o2.rootT = 0, o2.slowT = 0);
      let s2 = Math.min(o2.stats.hpMax - o2.hp, e2 === o2 && !a2 ? i2 * 0.8 : i2);
      o2.bloomT = 0.65, s2 <= 0 || (this.supported(e2, o2), o2.hp += s2, this.emit({
        type: `heal`,
        x: o2.x,
        y: o2.y,
        id: o2.id,
        amount: s2,
        owner: e2.id,
        champ: e2.champId,
        key: a2 ? `R` : `W`
      }));
    }
  }
  areaHit(e2, t2, n2, r2, i2, a2, o2, s2, c2) {
    let l2 = [];
    this.grid.query(n2, r2, i2 + 36, (t3) => {
      ;
      !t3.neutral && t3.team === e2.team || t3.dead || Math.hypot(t3.x - n2, t3.y - r2) <= i2 + t3.r && l2.push(t3);
    }), l2.sort((e3, t3) => e3.id - t3.id);
    for (let n3 of l2) this.skillHit(e2, t2, n3, a2, o2, s2, c2);
  }
  skillHit(e2, t2, n2, r2, i2, a2, o2) {
    if (n2.dead) return;
    const fx = e2?.def.skills[t2]?.effect;
    if (fx && e2.def.family) {
      if (fx.splash) {
        const targets = [];
        this.grid.query(n2.x, n2.y, 165, (unit) => {
          if (unit !== n2 && !unit.neutral && Object.hasOwn(this.M.minions, unit.kind) && unit.team !== e2.team && !unit.dead && Math.hypot(n2.x - unit.x, n2.y - unit.y) <= 126 + unit.r)
            targets.push(unit);
        });
        for (const target of targets.sort((a3, b2) => a3.id - b2.id))
          this.dealDamage(e2, target, r2 * fx.splash, i2, t2);
      }
      if (fx.slow && !a2) a2 = fx.slow;
      if (fx.siphon && h_(n2) && !e2.dead) e2.hp = Math.min(e2.stats.hpMax, e2.hp + 17 + 2 * e2.level);
      if (fx.guardBonus && e2.shieldT > 0) r2 *= 1 + fx.guardBonus;
      if (fx.slowBonus && n2.slowT > 0) r2 *= 1 + fx.slowBonus;
      if (fx.missing) r2 *= 1 + fx.missing * (1 - n2.hp / (h_(n2) ? n2.stats.hpMax : n2.hpMax));
      if (fx.far && this.edge(e2, n2) + e2.r + n2.r > 750) r2 *= 1 + fx.far;
      if (fx.kind === "zone" && fx.stun) o2 = fx.stun;
      if (h_(n2)) {
        if (fx.refund) e2.cd[fx.refund] = Math.max(0, e2.cd[fx.refund] - fx.seconds);
        if (!this.ccImmune(n2)) {
          if (fx.reveal) n2.markT = Math.max(n2.markT, fx.reveal);
          const roots = fx.root || n2.slowT > 0 && fx.freeze;
          if (roots) n2.rootT = Math.max(n2.rootT, roots);
        }
      }
    }
    let s2 = e2 ?? null;
    if (e2?.champId === `nix` && t2 === `R` && n2.hp < 0.35 * (h_(n2) ? n2.stats.hpMax : n2.hpMax) && (r2 *= 1.4), this.dealDamage(s2, n2, r2, i2, t2), e2 && this.tick - e2.hitEvTick[t2] >= Math.round(this.M.hitEverySec / this.dt) && (e2.hitEvTick[t2] = this.tick, this.gev(`hit.${e2.champId}.${t2.toLowerCase()}`, n2, e2.team, this.mine(e2.id, n2.id), {
      id: n2.id,
      src: e2.id
    })), !n2.dead && e2 && n2.kind === `champion` && !this.ccImmune(n2) ? (e2.champId === `rook` && t2 === `W` && (n2.markT = 4), e2.champId === `luma` && t2 === `E` && (n2.rootT = 1.4), e2.champId === `ossa` && t2 === `R` && (n2.airborneT = 0.88)) : !n2.dead && e2?.champId === `luma` && t2 === `E` && this.applyStun(n2, 1.4), !n2.dead && (a2 && this.applySlow(n2, a2.pct, a2.sec), o2 > 0 && this.applyStun(n2, o2), e2?.champId === `orro` && t2 === `R` && n2.kind === `champion` && !this.ccImmune(n2))) {
      let t3 = 106 / (Math.hypot(n2.x - e2.x, n2.y - e2.y) || 1), r3 = this.glideTarget(n2.x, n2.y, (n2.x - e2.x) * t3 / 106, (n2.y - e2.y) * t3 / 106, 106, 0);
      this.displace(n2, r3, `push`);
    }
  }
  applySlow(e2, t2, n2) {
    ;
    h_(e2) && this.ccImmune(e2) || (e2.slowPct = e2.slowT > 0 ? Math.max(e2.slowPct, t2) : t2, e2.slowT = Math.max(e2.slowT, n2));
  }
  applyStun(e2, t2) {
    if (h_(e2)) {
      if (this.ccImmune(e2)) return;
      if (e2.stunT = Math.max(e2.stunT, t2), this.cancelRecall(e2), e2.cast) {
        let t3 = e2.cast;
        t3.key === `A` ? t3.phase === `windup` && (e2.cd.A = 0) : e2.def.skills[t3.key].effect.kind === `beam` && t3.phase === `active` && (this.emit({
          type: `rEnd`,
          x: e2.x,
          y: e2.y,
          dx: t3.dx,
          dy: t3.dy,
          owner: e2.id,
          champ: e2.champId,
          key: t3.key
        }), this.emit({ type: `rDone`, x: e2.x, y: e2.y, owner: e2.id, champ: e2.champId, key: t3.key }), this.gev(`loop.stop.beam.${e2.champId}`, e2, e2.team, e2 === this.champ, { id: e2.id }), this.beams = this.beams.filter((t4) => t4.owner !== e2.id)), e2.cast = null;
      }
      e2.buffered = null;
    } else e2.stunT = Math.max(e2.stunT, t2), e2.atkPhase = 0;
  }
  endShield(e2, t2) {
    let n2 = e2.shieldKey;
    if (e2.shieldT = 0, e2.shield = 0, e2.shieldKey = null, !n2 || e2.dead) return;
    let r2 = e2.def.skills[n2].effect;
    this.emit({
      type: `shieldEnd`,
      x: e2.x,
      y: e2.y,
      owner: e2.id,
      champ: e2.champId,
      key: n2,
      kind: t2
    }), r2.kind === `shield` && r2.burst.radius > 0 && (this.gev(`fire.${e2.champId}.${n2.toLowerCase()}`, e2, e2.team, e2 === this.champ, { id: e2.id }), this.areaHit(
      e2,
      n2,
      e2.x,
      e2.y,
      r2.burst.radius,
      this.dmgOf(e2, r2.burst.damage, e2.shieldRank),
      r2.burst.damage.type,
      null,
      0
    ));
  }
  dealDamage(e2, t2, n2, r2, i2) {
    if (n2 <= 0 || !this.isAlive(t2) || m_(t2) && !this.damageable(t2)) return 0;
    if (e2 && h_(e2) && (h_(t2) && t2.team !== e2.team && (this.remember(this.participation, t2.id, e2.id), t2.markT > 0 && e2.champId === `rook` && (n2 *= 1.2)), m_(t2) && e2.powers.siegebreak > 0 && (n2 *= 1.42), !m_(t2) && t2.neutral && (e2.champId === `nix` || e2.champId === `kiri` || e2.def.slot === "jungle") && (n2 *= 1.43)), h_(t2) && this.squad) {
      for (let e3 of this.champions)
        if (e3.champId === `ossa` && e3.team === t2.team && e3 !== t2 && !e3.dead && e3.shieldT > 0 && this.edge(e3, t2) <= 210) {
          ;
          this.supported(e3, t2), n2 *= 0.65;
          break;
        }
    }
    let a2 = r2 === `physical` ? this.armourOf(t2) : r2 === `magic` ? this.resistOf(t2) : 0, o2 = r2 === `true` ? n2 : n2 * 100 / (100 + Math.max(0, a2)), s2 = o2;
    if (h_(t2) && t2.shield > 0) {
      let e3 = Math.min(t2.shield, o2);
      t2.shield -= e3, o2 -= e3, t2.shield <= 1e-6 && this.endShield(t2, `break`);
    }
    let c2 = t2.hp;
    t2.hp -= o2, t2.lastHurtTick = this.tick;
    let l2 = e2 && h_(e2) ? e2 : null;
    if (l2 && h_(t2) && (l2.damageToChampions += s2), !m_(t2) && !h_(t2) && e2 && (t2.lastDamagedBy = e2.id), this.emit({
      type: `damage`,
      x: t2.x,
      y: t2.y,
      id: t2.id,
      owner: e2?.id,
      amount: s2,
      dmgType: r2,
      key: i2
    }), h_(t2)) {
      ;
      this.cancelRecall(t2), e2 && e2.team !== t2.team && (h_(e2) || m_(e2)) && (t2.hurtBy = e2.id, t2.hurtByTick = this.tick), t2 === this.champ && this.tick - t2.hurtEvTick >= Math.round(this.M.hurtEverySec / this.dt) && (t2.hurtEvTick = this.tick, this.gev(`champion.hurt`, t2, t2.team, true, { id: t2.id, amount: s2 })), l2 && l2.team !== t2.team && this.callForHelp(l2, t2);
      let n3 = this.M.voice, r3 = t2.stats.hpMax;
      t2.hp > 0 && (o2 > n3.hurtPct * r3 && this.voice(t2, `hurt`), c2 >= n3.lowHpPct * r3 && t2.hp < n3.lowHpPct * r3 && this.voice(t2, `lowhp`));
    } else if (m_(t2) && t2.hp > 0 && t2.kind !== `fountain` && o2 > 0) {
      t2.hitBearing = e2 ? Math.atan2(e2.y - t2.y, e2.x - t2.x) : void 0;
      let n3 = t2.hp / t2.hpMax, r3 = Wr(n3), i3 = t2.fractureTicks ??= [], a3 = i3.length + 1, s3 = r3 >= a3;
      for (; i3.length < r3; ) i3.push(this.tick);
      (s3 || this.tick - t2.hurtEvTick >= Math.round(this.M.structureHurtEverySec / this.dt)) && (t2.hurtEvTick = this.tick, this.gev(`structure.hurt`, t2, t2.team, this.mine(e2?.id), {
        id: t2.id,
        src: e2?.id,
        amount: o2,
        kind: t2.kind,
        hp01: n3,
        fracture: s3,
        plateFrom: a3,
        plateTo: r3
      }));
    }
    return m_(t2) && t2.kind === `core` && t2.team === this.playerTeam && t2.hp > 0 && this.tick - this.coreAttackTick >= Math.round(this.M.voice.coreAttackEverySec / this.dt) && (this.coreAttackTick = this.tick, this.gev(`announce.core.attack`, t2, t2.team, this.mine(e2?.id), { id: t2.id, src: e2?.id })), t2.hp <= 0 && this.kill(t2, e2), s2;
  }
  armourOf(e2) {
    return h_(e2) ? e2.stats.armour : m_(e2) ? e2.armour : e2.def.armour;
  }
  resistOf(e2) {
    return h_(e2) ? e2.stats.resist : m_(e2) ? e2.resist : e2.def.resist;
  }
  callForHelp(e2, t2) {
    let n2 = this.M, r2 = n2.callForHelp, i2 = n2.callForHelpSec;
    this.grid.query(t2.x, t2.y, r2 + 20, (a2) => {
      a2.team !== t2.team || a2.dead || h_(a2) || Math.hypot(a2.x - t2.x, a2.y - t2.y) > r2 || this.edge(a2, e2) > n2.minionAcquire || (a2.target = e2.id, a2.forceT = i2);
    });
    for (let r3 of this.structures)
      r3.kind === `pylon` && r3.alive && r3.team === t2.team && (this.edge(r3, e2) > n2.pylon.range || r3.target !== e2.id && (r3.target = e2.id, r3.chargeT = -1));
  }
  kill(e2, t2) {
    let r2 = this.M;
    if (e2.dead) return;
    if (m_(e2)) {
      ;
      e2.hp = 0, e2.alive = false, e2.dead = true, e2.target = -1, e2.chargeT = -1, e2.destroyedTick = this.tick, e2.kind === `relay` && (e2.respawnTick = this.tick + Math.round(r2.relay.respawnSec / this.dt));
      let i3 = n(e2.team), a3 = this.champions.filter((e3) => e3.team === i3), o3 = t2 && h_(t2) && t2.team === i3 ? t2 : a3.filter((e3) => !e3.dead).sort((t3, n2) => this.edge(t3, e2) - this.edge(n2, e2))[0] ?? a3[0], s2 = e2.team === this.playerTeam;
      if (this.gev(`structure.destroyed.${e2.kind}`, e2, e2.team, this.mine(t2?.id), {
        id: e2.id,
        src: t2?.id,
        kind: e2.kind,
        plateFrom: (e2.fractureTicks?.length ?? 0) + 1,
        plateTo: 4
      }), t2 && h_(t2) && this.voice(t2, `pylon`), e2.kind === `pylon`) {
        o3 && (this.giveGold(o3, r2.pylon.gold), this.giveXp(o3, r2.pylon.xp), o3.pylons++);
        for (let e3 of a3)
          e3 !== o3 && (this.giveGold(e3, r2.pylon.gold * 0.36), this.giveXp(e3, r2.pylon.xp * 0.5));
        this.gev(`announce.pylon.${s2 ? `ally` : `enemy`}`, e2, e2.team, this.mine(t2?.id), {
          id: e2.id,
          src: t2?.id
        });
        let n2 = e2.tier === `core` ? this.structures.find((t3) => t3.kind === `core` && t3.team === e2.team && t3.alive) : void 0;
        n2 && this.damageable(n2) && this.gev(`announce.core.open.${s2 ? `ally` : `enemy`}`, n2, e2.team, this.mine(t2?.id), {
          id: n2.id,
          src: t2?.id
        });
      } else if (e2.kind === `relay`) {
        o3 && (this.giveGold(o3, r2.relay.gold), this.giveXp(o3, r2.relay.xp));
        for (let e3 of a3) e3 !== o3 && this.giveGold(e3, r2.relay.gold * 0.35);
        this.gev(`announce.relay.${s2 ? `ally` : `enemy`}`, e2, e2.team, this.mine(t2?.id), {
          id: e2.id,
          src: t2?.id
        });
      } else if (e2.kind === `core` && this.winner === null) {
        ;
        this.winner = i3, this.endTick = this.tick, this.gev(i3 === this.playerTeam ? `announce.victory` : `announce.defeat`, e2, i3);
        for (let e3 of this.champions) this.voice(e3, e3.team === i3 ? `victory` : `defeat`);
      }
      return;
    }
    if (h_(e2)) {
      ;
      e2.hp = 0, e2.dead = true, e2.deathTick = this.tick, e2.respawnT = r2.respawnBase + r2.respawnPerLevel * e2.level, e2.deaths++, e2.cast?.key && e2.cast.key !== `A` && e2.def.skills[e2.cast.key].effect.kind === `beam` && this.gev(`loop.stop.beam.${e2.champId}`, e2, e2.team, e2 === this.champ, { id: e2.id }), this.cancelRecall(e2), e2.cast = null, e2.dash = null, e2.landT = 0, e2.goal = null, e2.path = [], e2.order = p_, e2.autoTarget = -1, e2.chasing = false, e2.buffered = null, e2.shield = 0, e2.shieldT = 0, e2.shieldKey = null, e2.stunT = e2.slowT = e2.rootT = e2.airborneT = e2.bloomT = e2.markT = 0, e2.powers.speed = e2.powers.renewal = e2.powers.siegebreak = 0, e2.empowerT = 0, e2.hasteT = 0, this.beams = this.beams.filter((t3) => t3.owner !== e2.id), this.gev(`champion.death`, e2, e2.team, this.mine(e2.id, t2?.id), { id: e2.id, src: t2?.id }), this.voice(e2, `death`);
      let i3 = this.participation.get(e2.id), a3 = (t3) => Array.from(t3 ?? []).filter(([, e3]) => (this.tick - e3) * this.dt < 10).sort((e3, t4) => t4[1] - e3[1]).map((e3) => this.get(e3[0])).filter((t4) => !!t4 && h_(t4) && t4.team !== e2.team), o3 = a3(i3), s2 = t2 && h_(t2) && t2.team !== e2.team ? t2 : o3[0] ?? (this.squad ? void 0 : this.champOf(n(e2.team)));
      if (this.participation.delete(e2.id), this.assistance.delete(e2.id), s2) {
        let t3 = new Set(o3);
        t3.add(s2);
        for (let e3 of Array.from(t3)) for (let n2 of a3(this.assistance.get(e3.id))) t3.add(n2);
        t3.delete(s2);
        for (let n2 of t3)
          n2.assists++, this.giveGold(n2, Math.round(0.62 * r2.killGold / t3.size)), this.giveXp(n2, Math.round(0.6 * (r2.killXpBase + r2.killXpPerLevel * e2.level)));
        this.gev(`pilot.takedown`, e2, s2.team, this.mine(e2.id, s2.id), { id: e2.id, src: s2.id });
      } else e2 === this.champ && this.gev(`announce.slain`, e2, e2.team, true, { id: e2.id });
      s2 && !s2.dead && this.voice(s2, `kill`), s2 && (s2.kills++, this.giveGold(s2, r2.killGold), this.giveXp(s2, r2.killXpBase + r2.killXpPerLevel * e2.level), this.firstBlood || (this.firstBlood = true, this.gev(`announce.firstblood`, e2, s2.team, this.mine(e2.id, s2.id), {
        id: e2.id,
        src: s2.id
      })), s2 === this.champ && this.gev(`announce.kill.${e2.champId}`, e2, s2.team, true, { id: e2.id, src: s2.id }), e2 === this.champ && this.gev(`announce.slain`, e2, e2.team, true, { id: e2.id, src: s2.id }));
      return;
    }
    if (e2.hp = 0, e2.dead = true, e2.deathTick = this.tick, e2.atkPhase = 0, e2.target = -1, e2.anim = `death`, e2.animStartTick = this.tick, e2.neutral) {
      this.gev(`wild.defeat`, e2, t2?.team, this.mine(t2?.id), { id: e2.id, src: t2?.id });
      return;
    }
    this.gev(`minion.death`, e2, e2.team, this.mine(t2?.id), { id: e2.id, src: t2?.id });
    let i2 = n(e2.team);
    t2 && h_(t2) && t2.team === i2 && (t2.cs++, this.giveGold(t2, e2.def.gold), t2 === this.champ && this.gev(`gold.gain`, e2, t2.team, true, { amount: e2.def.gold, id: e2.id, src: t2.id }));
    let a2 = this.champions.filter(
      (t3) => t3.team === i2 && !t3.dead && Math.hypot(t3.x - e2.x, t3.y - e2.y) <= r2.xpRange
    ), o2 = a2.length > 1 ? 1.47 / a2.length : 1;
    for (let n2 of a2)
      this.giveXp(n2, Math.round(e2.def.xp * o2)), this.squad && t2 !== n2 && this.giveGold(
        n2,
        Math.round(
          e2.def.gold * (n2.champId === `luma` || n2.champId === `ossa` || n2.def.slot === "support" ? 0.51 : 0.23)
        )
      );
  }
  giveGold(e2, t2) {
    ;
    e2.gold += t2, e2.goldEarned += t2;
  }
  giveXp(e2, t2) {
    if (t2 <= 0) return;
    let n2 = this.M;
    for (e2.xp += t2; e2.level < n2.levelCap && e2.xp >= this.xpNext(e2.level); )
      e2.xp -= this.xpNext(e2.level), this.levelUp(e2);
    e2.level >= n2.levelCap && (e2.xp = 0);
  }
  levelUp(e2) {
    e2.level >= this.M.levelCap || (e2.level++, e2.skillPoints++, this.refreshStats(e2), this.gev(`champion.levelup`, e2, e2.team, e2 === this.champ, { id: e2.id, amount: e2.level }), this.voice(e2, `levelup`));
  }
  respawn(e2) {
    let t2 = this.field, n2 = t2.isFree(e2.home.x, e2.home.y) ? e2.home : t2.nearestFree(e2.home.x, e2.home.y, -1, 2e3) ?? e2.home;
    e2.dead = false, e2.impulses = void 0, e2.x = e2.prevX = n2.x, e2.y = e2.prevY = n2.y, e2.hp = e2.stats.hpMax, e2.mana = e2.stats.manaMax, e2.respawnT = 0, e2.facing = e2.team === `tide` ? -Math.PI / 4 : 3 * Math.PI / 4, e2.dir = ie(e2.facing), e2.anim = `idle`, e2.animStartTick = this.tick, this.gev(`champion.respawn`, e2, e2.team, e2 === this.champ, { id: e2.id }), this.voice(e2, `respawn`);
  }
  stepWaves() {
    let e2 = this.M, r2 = e2.waveFirst + this.waveN * e2.waveEvery;
    if (this.time + 1e-9 >= r2) {
      this.waveN++;
      let r3 = this.waveN;
      for (let a3 of t)
        for (let t2 of i) {
          if (this.lanes[t2].length < 2) continue;
          let i2 = [], o2 = this.structures.find((e3) => e3.kind === `relay` && e3.team === n(a3) && e3.lane === t2);
          o2 && !o2.alive && i2.push(`guardian`), i2.push(`melee`, `melee`, `melee`), r3 % e2.siegeEvery === 0 && i2.push(`siege`), i2.push(`caster`, `caster`, `caster`), this.spawnQ.push({ team: a3, lane: t2, kinds: i2, next: this.tick });
        }
      ;
      this.gev(`wave.spawn`, null), r3 === 1 && this.gev(`announce.wave.first`, null);
    }
    let a2 = Math.max(1, Math.round(e2.spawnGap / this.dt));
    for (let e3 = this.spawnQ.length - 1; e3 >= 0; e3--) {
      let t2 = this.spawnQ[e3];
      this.tick < t2.next || (this.spawnMinion(t2.team, t2.lane, t2.kinds.shift()), t2.next = this.tick + a2, t2.kinds.length || this.spawnQ.splice(e3, 1));
    }
  }
  queueWave(e2 = i, n2 = t, r2 = false) {
    for (let t2 of n2)
      for (let n3 of e2) {
        if (this.lanes[n3].length < 2) continue;
        let e3 = [`melee`, `melee`, `melee`];
        r2 && e3.push(`siege`), e3.push(`caster`, `caster`, `caster`), this.spawnQ.push({ team: t2, lane: n3, kinds: e3, next: this.tick });
      }
  }
  spawnMinion(e2, t2, n2, r2) {
    let i2 = this.M, a2 = i2.minions[n2], o2 = this.lanes[t2], s2 = e2 === `tide` ? o2 : o2.slice().reverse(), c2 = this.minionScale(), l2 = s2.length > 1 ? Math.atan2(s2[1].y - s2[0].y, s2[1].x - s2[0].x) : 0, u2 = (this.rng.next() - 0.5) * 2 * i2.spawnJitter, d = r2 ?? this.waveSpawns[e2][t2] ?? s2[0] ?? this.fountains[e2], f = r2 ? d : { x: d.x - Math.sin(l2) * u2, y: d.y + Math.cos(l2) * u2 }, p = {
      id: this.id(),
      kind: n2,
      team: e2,
      def: a2,
      lane: t2,
      path: s2,
      laneI: r2 ? this.nearestLaneIndex(s2, f.x, f.y, 0, s2.length - 1) + 1 : 1,
      x: f.x,
      y: f.y,
      prevX: f.x,
      prevY: f.y,
      r: a2.radius,
      hp: a2.hp * c2,
      hpMax: a2.hp * c2,
      dmg: a2.damage * c2,
      dead: false,
      deathTick: -1,
      facing: l2,
      dir: ie(l2),
      moving: false,
      movedDist: 0,
      anim: `walk`,
      animStartTick: this.tick,
      stunT: 0,
      slowT: 0,
      slowPct: 0,
      lastHurtTick: -99999,
      target: -1,
      forceT: 0,
      atkPhase: 0,
      atkT: 0,
      atkCd: 0,
      walkDist: 0,
      lastDamagedBy: -1
    };
    return this.minions.push(p), this.byId.set(p.id, p), p;
  }
  nearestLaneIndex(e2, t2, n2, r2, i2) {
    let a2 = Math.max(0, r2), o2 = 1 / 0;
    for (let s2 = Math.max(0, r2); s2 <= Math.min(e2.length - 1, i2); s2++) {
      let r3 = (e2[s2].x - t2) ** 2 + (e2[s2].y - n2) ** 2;
      r3 < o2 && (o2 = r3, a2 = s2);
    }
    return a2;
  }
  stepMinion(e2) {
    if (e2.dead) return;
    let t2 = this.dt;
    if (e2.moving = false, e2.movedDist = 0, e2.slowT > 0 && (e2.slowT = Math.max(0, e2.slowT - t2)), e2.forceT > 0 && (e2.forceT = Math.max(0, e2.forceT - t2)), e2.atkCd > 0 && (e2.atkCd -= t2), e2.stunT > 0) {
      ;
      e2.stunT = Math.max(0, e2.stunT - t2), this.setMinionAnim(e2, `idle`);
      return;
    }
    if (e2.atkPhase === 1) {
      e2.atkT += t2;
      let n2 = this.get(e2.target);
      if (!this.attackable(e2.team, n2)) e2.atkPhase = 0;
      else if (e2.atkT >= e2.def.windup - 1e-9) {
        ;
        e2.atkPhase = 0, this.minionRelease(e2, n2);
        return;
      } else return;
    }
    this.minionRetarget(e2);
    let r2 = this.get(e2.target);
    if (r2) {
      let n2 = this.edge(e2, r2);
      if (n2 <= e2.def.range) {
        ;
        this.face(e2, r2.x - e2.x, r2.y - e2.y), e2.atkCd <= 1e-9 ? (e2.atkPhase = 1, e2.atkT = 0, e2.atkCd = 1 / e2.def.attackSpeed, this.setMinionAnim(e2, `attack`, true)) : (e2.anim !== `attack` || this.tick - e2.animStartTick > Math.round(0.6 / t2)) && this.setMinionAnim(e2, `idle`);
        return;
      }
      this.minionMove(e2, r2.x, r2.y, n2 - e2.def.range + 2);
      return;
    }
    let i2 = e2.path;
    for ((this.tick + e2.id) % 30 == 0 && e2.laneI < i2.length && (e2.laneI = this.nearestLaneIndex(i2, e2.x, e2.y, e2.laneI - 6, e2.laneI + 6) + 1); e2.laneI < i2.length && Math.hypot(i2[e2.laneI].x - e2.x, i2[e2.laneI].y - e2.y) < 36; )
      e2.laneI++;
    let a2, o2;
    if (e2.laneI < i2.length) a2 = i2[e2.laneI].x, o2 = i2[e2.laneI].y;
    else {
      let t3 = this.structures.find((t4) => t4.kind === `core` && t4.team !== e2.team);
      a2 = t3 ? t3.x : this.fountains[n(e2.team)].x, o2 = t3 ? t3.y : this.fountains[n(e2.team)].y;
    }
    this.minionMove(e2, a2, o2, 1 / 0);
  }
  setMinionAnim(e2, t2, n2 = false) {
    ;
    (e2.anim !== t2 || n2) && (e2.anim = t2, e2.animStartTick = this.tick);
  }
  minionMove(e2, t2, n2, r2) {
    let i2 = t2 - e2.x, a2 = n2 - e2.y, o2 = Math.hypot(i2, a2);
    if (o2 < 1e-6) return;
    let s2 = e2.def.speed;
    e2.slowT > 0 && (s2 *= 1 - e2.slowPct);
    let c2 = Math.min(o2, s2 * this.dt, Math.max(0, r2));
    c2 <= 0 || (e2.x += i2 / o2 * c2, e2.y += a2 / o2 * c2, e2.movedDist = c2, e2.walkDist += c2, e2.moving = true, this.face(e2, i2, a2), this.setMinionAnim(e2, `walk`));
  }
  minionRetarget(e2) {
    let t2 = this.M, n2 = this.get(e2.target);
    if (e2.forceT > 0 && this.attackable(e2.team, n2)) return;
    let r2 = false;
    if (n2 && this.attackable(e2.team, n2)) {
      let i2 = this.edge(e2, n2);
      r2 = h_(n2) ? i2 <= t2.minionLeash && (this.tick + e2.id) % 15 != 0 : i2 <= t2.minionAcquire + 120;
    }
    r2 || e2.target < 0 && (this.tick + e2.id) % 6 != 0 || (e2.target = this.acquire(e2));
  }
  acquire(e2) {
    let t2 = this.M.minionAcquire, n2 = -1, r2 = 1 / 0, i2 = -1, a2 = 1 / 0;
    if (this.grid.query(e2.x, e2.y, t2 + 30, (o2) => {
      if (o2.neutral || o2.team === e2.team || o2.dead || h_(o2) && !this.visibleTo(e2.team, o2)) return;
      let s2 = this.edge(e2, o2);
      s2 > t2 || (h_(o2) ? s2 < a2 && (a2 = s2, i2 = o2.id) : s2 < r2 && (r2 = s2, n2 = o2.id));
    }), n2 >= 0)
      return n2;
    for (let i3 of this.structures) {
      if (!this.attackable(e2.team, i3)) continue;
      let a3 = this.edge(e2, i3);
      a3 <= t2 && a3 < r2 && (r2 = a3, n2 = i3.id);
    }
    return n2 >= 0 ? n2 : i2;
  }
  minionScale() {
    return 1 + this.M.scalePct * Math.floor(this.time / this.M.scaleEvery);
  }
  minionVsStructures() {
    let e2 = this.M.minionVsStructures, t2 = Math.max(0, Math.min(1, (this.time - e2.from) / Math.max(1, e2.to - e2.from)));
    return e2.early + (e2.late - e2.early) * t2;
  }
  minionRelease(e2, t2) {
    let n2 = e2.def, r2 = this.mine(t2.id);
    this.gev(`minion.attack.${e2.kind}`, e2, e2.team, r2, { id: e2.id, tgt: t2.id });
    let i2 = e2.dmg * (m_(t2) ? n2.vsStructures * this.minionVsStructures() : 1);
    if (n2.shotSpeed > 0) {
      let r3 = this.id(), a2 = e2.x + Math.cos(e2.facing) * e2.r, o2 = e2.y + Math.sin(e2.facing) * e2.r;
      this.shots.push({
        id: r3,
        kind: e2.kind === `siege` ? `siege` : `caster`,
        team: e2.team,
        owner: e2.id,
        target: t2.id,
        x: a2,
        y: o2,
        px: a2,
        py: o2,
        fromX: a2,
        fromY: o2,
        tx: t2.x,
        ty: t2.y,
        speed: n2.shotSpeed,
        dmg: i2,
        dmgType: n2.type,
        bornTick: this.tick,
        done: false
      });
    } else
      this.dealDamage(e2, t2, i2, n2.type), this.gev(`minion.hit.${e2.kind}`, t2, e2.team, r2, { id: t2.id, src: e2.id });
  }
  stepStructures() {
    let e2 = this.M, t2 = e2.pylon, n2 = this.dt;
    for (let r2 of this.structures) {
      if (!r2.alive) {
        r2.kind === `relay` && r2.respawnTick > 0 && this.tick >= r2.respawnTick && (r2.alive = true, r2.dead = false, r2.hp = r2.hpMax, r2.respawnTick = -1, r2.destroyedTick = -1, r2.fractureTicks = void 0, r2.hitBearing = void 0, r2.lastHurtTick = r2.hurtEvTick = -99999);
        continue;
      }
      if (r2.kind === `core` && this.tick - r2.lastHurtTick > Math.round(e2.core.regenAfterSec / n2) && (r2.hp = Math.min(r2.hpMax, r2.hp + e2.core.regen * n2)), r2.kind !== `pylon`)
        continue;
      let i2 = this.get(r2.target);
      if (!(i2 && i2.team !== r2.team && this.isAlive(i2) && !m_(i2) && this.edge(r2, i2) <= t2.range)) {
        let e3 = this.pylonAcquire(r2);
        e3 !== r2.target && (r2.target = e3, r2.chargeT = -1);
      }
      if (r2.cdT -= n2, r2.chargeT >= 0) {
        if (r2.chargeT -= n2, r2.chargeT <= 1e-9) {
          r2.chargeT = -1;
          let e3 = this.get(r2.target);
          e3 && this.isAlive(e3) && this.pylonFire(r2, e3), r2.cdT = 1 / t2.attackSpeed - t2.charge;
        }
      } else if (r2.target >= 0 && r2.cdT <= 1e-9) {
        r2.chargeT = t2.charge;
        let e3 = this.get(r2.target);
        this.gev(`pylon.charge`, r2, r2.team, this.mine(e3.id), {
          id: r2.id,
          src: r2.id,
          tgt: e3.id,
          to: [e3.x, e3.y]
        });
      }
    }
    ;
    this.tick % Math.max(1, Math.round(e2.fountain.burnEvery / n2)) === 0 && this.fountainBurn(), this.fountainHeal();
  }
  pylonAcquire(e2) {
    let t2 = this.M.pylon.range, n2 = -1, r2 = 1 / 0, i2 = -1, a2 = 1 / 0;
    return this.grid.query(e2.x, e2.y, t2 + e2.r + 30, (o2) => {
      if (o2.neutral || o2.team === e2.team || o2.dead || h_(o2) && !this.visibleTo(e2.team, o2)) return;
      let s2 = this.edge(e2, o2);
      if (s2 > t2) return;
      if (h_(o2)) {
        s2 < a2 && (a2 = s2, i2 = o2.id);
        return;
      }
      let c2 = s2 + (o2.kind === `siege` || o2.kind === `guardian` ? 0 : 1e5);
      c2 < r2 && (r2 = c2, n2 = o2.id);
    }), n2 >= 0 ? n2 : i2;
  }
  pylonFire(e2, t2) {
    let n2 = this.M.pylon, r2 = n2.damage;
    h_(t2) ? (e2.streakTarget === t2.id ? e2.streak++ : (e2.streak = 0, e2.streakTarget = t2.id), r2 *= 1 + Math.min(n2.rampMax, n2.rampPct * e2.streak)) : (e2.streak = 0, e2.streakTarget = -1, r2 = n2.vsMinions * this.minionScale() * t2.def.pylonTaken);
    let i2 = this.id();
    e2.shotTick = this.tick, this.shots.push({
      id: i2,
      kind: `pylon`,
      team: e2.team,
      owner: e2.id,
      target: t2.id,
      x: e2.x,
      y: e2.y,
      px: e2.x,
      py: e2.y,
      fromX: e2.x,
      fromY: e2.y,
      tx: t2.x,
      ty: t2.y,
      speed: n2.shotSpeed,
      dmg: r2,
      dmgType: `magic`,
      bornTick: this.tick,
      done: false
    }), this.gev(`pylon.shot`, e2, e2.team, this.mine(t2.id), { id: e2.id, tgt: t2.id, to: [t2.x, t2.y] });
  }
  fountainBurn() {
    let e2 = this.M.fountain;
    for (let n2 of t) {
      let t2 = this.fountains[n2];
      this.grid.query(t2.x, t2.y, e2.radius + 30, (r2) => {
        r2.neutral || r2.team === n2 || r2.dead || Math.hypot(r2.x - t2.x, r2.y - t2.y) > e2.radius + r2.r || (this.gev(`fountain.burn`, r2, n2, this.mine(r2.id), { id: r2.id }), this.dealDamage(null, r2, e2.burn, `true`));
      });
    }
  }
  fountainHeal() {
    let e2 = this.M.fountain, t2 = this.dt;
    for (let n2 of this.champions) {
      if (n2.dead) continue;
      let r2 = this.fountains[n2.team];
      if (Math.hypot(n2.x - r2.x, n2.y - r2.y) > e2.radius) continue;
      let i2 = n2.stats;
      if (n2.hp >= i2.hpMax && n2.mana >= i2.manaMax) continue;
      n2.hp = Math.min(i2.hpMax, n2.hp + i2.hpMax * e2.healPct * t2), n2.mana = Math.min(i2.manaMax, n2.mana + i2.manaMax * e2.healPct * t2);
      let a2 = this.lastRefill.get(n2.id);
      this.lastRefill.set(n2.id, this.tick), (a2 === void 0 || this.tick - a2 > Math.round(1.4 / t2)) && this.gev(`fountain.heal`, n2, n2.team, n2 === this.champ, { id: n2.id });
    }
  }
  stepProjectiles() {
    let e2 = this.dt;
    for (let t2 = this.projectiles.length - 1; t2 >= 0; t2--) {
      let n2 = this.projectiles[t2];
      if (n2.returning) {
        let e3 = this.get(n2.owner);
        if (!e3 || e3.dead) {
          this.projectiles.splice(t2, 1);
          continue;
        }
        let r3 = Math.hypot(e3.x - n2.x, e3.y - n2.y) || 1e-4;
        n2.dx = (e3.x - n2.x) / r3, n2.dy = (e3.y - n2.y) / r3, r3 < 32 && (n2.max = n2.traveled);
      }
      let r2 = Math.min(n2.speed * e2, n2.max - n2.traveled);
      if (n2.champ === `kiri` && (n2.rebounds ?? 0) < 2 && !this.field.isFree(n2.x + n2.dx * r2, n2.y + n2.dy * r2, 2)) {
        let e3 = n2.x + n2.dx * r2, t3 = n2.y + n2.dy * r2, i3 = this.field.sample(e3 + 4, t3) - this.field.sample(e3 - 4, t3), a3 = this.field.sample(e3, t3 + 4) - this.field.sample(e3, t3 - 4), o3 = 2 * (i3 * n2.dx + a3 * n2.dy) / (i3 * i3 + a3 * a3 || 1);
        o3 < 0 && (n2.dx -= i3 * o3, n2.dy -= a3 * o3, n2.rebounds = (n2.rebounds ?? 0) + 1, this.emit({
          type: `qEnd`,
          x: n2.x,
          y: n2.y,
          dx: n2.dx,
          dy: n2.dy,
          champ: n2.champ,
          key: n2.key,
          kind: `bounce`,
          owner: n2.owner,
          id: n2.id
        }));
      }
      let i2 = n2.x, a2 = n2.y;
      n2.x += n2.dx * r2, n2.y += n2.dy * r2, n2.traveled += r2;
      let o2 = n2.width / 2, s2 = (i2 + n2.x) / 2, c2 = (a2 + n2.y) / 2, l2 = [];
      this.grid.query(s2, c2, r2 / 2 + o2 + 36, (e3) => {
        if (!e3.neutral && e3.team === n2.team || e3.dead || n2.hit.includes(e3.id)) return;
        let t3 = e3.x - i2, s3 = e3.y - a2, c3 = t3 * n2.dx + s3 * n2.dy;
        c3 < -e3.r || c3 > r2 + e3.r || Math.abs(t3 * n2.dy - s3 * n2.dx) <= o2 + e3.r && l2.push({ u: e3, along: c3 });
      }), l2.sort((e3, t3) => e3.along - t3.along || e3.u.id - t3.u.id);
      let u2 = this.get(n2.owner), d = false;
      for (let e3 of l2)
        if (n2.hit.push(e3.u.id), n2.champ === `pip` && u2 || this.skillHit(
          u2 && h_(u2) ? u2 : void 0,
          n2.key,
          e3.u,
          n2.dmg * (1 + (u2?.def?.skills[n2.key].effect.travel ?? 0) * Math.min(1, n2.traveled / 800)),
          n2.dmgType,
          n2.slow,
          0
        ), !n2.pierce || n2.pierce === `lane` && (h_(e3.u) || e3.u.neutral)) {
          let t3 = Math.max(0, e3.along - e3.u.r * 0.5);
          n2.x = i2 + n2.dx * t3, n2.y = a2 + n2.dy * t3, d = true;
          break;
        }
      if (d || n2.traveled >= n2.max - 1e-6) {
        if (n2.champ === `vela` && !n2.returning && u2 && !u2.dead) {
          ;
          n2.returning = true, n2.hit = [], n2.max = 1680, n2.traveled = 0, n2.dx *= -1, n2.dy *= -1, this.emit({
            type: `qEnd`,
            x: n2.x,
            y: n2.y,
            dx: n2.dx,
            dy: n2.dy,
            champ: n2.champ,
            key: n2.key,
            kind: `return`,
            owner: n2.owner,
            id: n2.id
          });
          continue;
        }
        ;
        n2.champ === `pip` && u2 && this.areaHit(u2, n2.key, n2.x, n2.y, 91, n2.dmg, n2.dmgType, null, 0), this.emit({
          type: `qEnd`,
          x: n2.x,
          y: n2.y,
          id: n2.id,
          dx: n2.dx,
          dy: n2.dy,
          owner: n2.owner,
          champ: n2.champ,
          key: n2.key,
          kind: d ? `hit` : `end`
        }), this.projectiles.splice(t2, 1);
      }
    }
  }
  stepShots() {
    let e2 = this.dt, t2 = 0;
    for (let n2 = 0; n2 < this.shots.length; n2++) {
      let r2 = this.shots[n2], i2 = this.get(r2.target);
      i2 && this.isAlive(i2) && (r2.tx = i2.x, r2.ty = i2.y);
      let a2 = r2.tx - r2.x, o2 = r2.ty - r2.y, s2 = Math.hypot(a2, o2), c2 = r2.speed * e2;
      if (s2 - (i2 && this.isAlive(i2) ? i2.r * 0.6 : 0) <= c2) {
        if (r2.x = r2.tx, r2.y = r2.ty, i2 && this.isAlive(i2)) {
          let e3 = this.get(r2.owner) ?? null;
          this.dealDamage(e3, i2, r2.dmg, r2.dmgType, e3 && h_(e3) ? `A` : void 0), r2.bonus && this.isAlive(i2) && this.dealDamage(e3, i2, r2.bonus.dmg, r2.bonus.type, r2.bonus.key), e3 && h_(e3) ? this.gev(`attack.${e3.champId}.hit`, i2, r2.team, this.mine(i2.id, e3.id), {
            id: i2.id,
            src: e3.id
          }) : r2.kind === `pylon` ? this.gev(`pylon.hit`, i2, r2.team, this.mine(i2.id), { id: i2.id, src: r2.owner }) : this.gev(`minion.hit.${r2.kind}`, i2, r2.team, this.mine(i2.id), {
            id: i2.id,
            src: r2.owner
          });
        }
      } else r2.x += a2 / s2 * c2, r2.y += o2 / s2 * c2, this.shots[t2++] = r2;
    }
    this.shots.length = t2;
  }
  stepZones() {
    let e2 = this.dt;
    for (let t2 = this.zones.length - 1; t2 >= 0; t2--) {
      let n2 = this.zones[t2];
      if (!(n2.champ === `pip` && n2.key === `W` && !n2.erupted && n2.t + e2 >= n2.delay - 1e-9 && !this.champions.some(
        (e3) => e3.team !== n2.team && !e3.dead && Math.hypot(e3.x - n2.x, e3.y - n2.y) <= n2.r + e3.r
      ) && (this.tick - n2.bornTick) * e2 < 12)) {
        if (n2.t += e2, !n2.erupted && n2.t >= n2.delay - 1e-9) {
          ;
          n2.erupted = true, this.emit({
            type: `wErupt`,
            x: n2.x,
            y: n2.y,
            id: n2.id,
            owner: n2.owner,
            champ: n2.champ,
            key: n2.key,
            r: n2.r
          });
          let e3 = this.get(n2.owner);
          if (this.gev(`fire.${n2.champ}.${n2.key.toLowerCase()}`, n2, n2.team, this.mine(n2.owner), {
            id: n2.owner
          }), e3 && h_(e3)) {
            let t3 = n2.key === `W` ? n2.champ === `pip` ? 1 : n2.champ === `orro` ? 0.85 : 0 : 0;
            if ((n2.champ === `luma` || n2.champ === "rue" || [
              "tess",
              "ione",
              "juna",
              "zinnia",
              "neve",
              "meli",
              "mara",
              "elara",
              "flor",
              "anise",
              "mallow",
              "page",
              "mimi",
              "nila",
              "berry",
              "cleo",
              "dove",
              "thalia"
            ].includes(n2.champ)) && n2.key === `W` ? this.healArea(e3, n2.x, n2.y, n2.r, n2.dmg) : this.areaHit(e3, n2.key, n2.x, n2.y, n2.r, n2.dmg, n2.dmgType, n2.slow, t3), n2.champ === `vela` || e3.def.skills[n2.key].effect.draw)
              for (let t4 of this.champions) {
                if (t4.team === e3.team || this.ccImmune(t4)) continue;
                let r2 = Math.hypot(t4.x - n2.x, t4.y - n2.y);
                if (!t4.dead && r2 < n2.r + t4.r && r2 > 1 && !t4.dash) {
                  let e4 = this.glideTarget(
                    t4.x,
                    t4.y,
                    (n2.x - t4.x) / r2,
                    (n2.y - t4.y) / r2,
                    r2 * (a[n2.champ].skills[n2.key].effect.draw ?? 0.8),
                    0
                  );
                  this.displace(t4, e4, `pull`);
                }
              }
          }
        }
        n2.t >= n2.delay + n2.linger && this.zones.splice(t2, 1);
      }
    }
  }
  stepBeams() {
    let e2 = this.dt;
    for (let t2 = this.beams.length - 1; t2 >= 0; t2--) {
      let n2 = this.beams[t2], r2 = this.get(n2.owner);
      r2 && (n2.ox = r2.x, n2.oy = r2.y);
      let i2 = n2.dur / n2.ticks;
      for (; n2.ticksDone < n2.ticks && n2.t >= n2.ticksDone * i2 - 1e-9; )
        n2.ticksDone++, r2 && h_(r2) && this.beamHit(r2, n2);
      n2.t += e2, n2.t >= n2.dur - 1e-9 && this.beams.splice(t2, 1);
    }
  }
  beamHit(e2, t2) {
    let n2 = t2.width / 2, r2 = [], i2 = t2.ox + t2.dx * t2.len * 0.5, a2 = t2.oy + t2.dy * t2.len * 0.5;
    this.grid.query(i2, a2, t2.len * 0.5 + n2 + 24, (e3) => {
      if (!e3.neutral && e3.team === t2.team || e3.dead) return;
      let i3 = e3.x - t2.ox, a3 = e3.y - t2.oy, o2 = i3 * t2.dx + a3 * t2.dy;
      o2 < -e3.r || o2 > t2.len + e3.r || Math.abs(i3 * t2.dy - a3 * t2.dx) <= n2 + e3.r && r2.push(e3);
    }), r2.sort((e3, t3) => e3.id - t3.id);
    for (let n3 of r2) this.skillHit(e2, t2.key, n3, t2.dmgPerTick, t2.dmgType, null, 0);
  }
  separate() {
    if (this.squad) {
      for (let e3 = 0; e3 < this.champions.length; e3++) {
        let t2 = this.champions[e3];
        if (!(t2.dead || t2.dash))
          for (let n2 = e3 + 1; n2 < this.champions.length; n2++) {
            let e4 = this.champions[n2];
            if (e4.dead || e4.dash) continue;
            let r2 = e4.x - t2.x, i2 = e4.y - t2.y, a2 = Math.hypot(r2, i2), o2 = t2.r + e4.r + 16 - a2;
            if (o2 <= 0) continue;
            let s2 = Math.min(o2 * 0.5, 2.8), c2 = a2 < 1e-5 ? s2 : r2 * s2 / a2, l2 = a2 < 1e-5 ? 0 : i2 * s2 / a2;
            this.field.isFree(t2.x - c2, t2.y - l2, 10) && (t2.x -= c2, t2.y -= l2), this.field.isFree(e4.x + c2, e4.y + l2, 10) && (e4.x += c2, e4.y += l2);
          }
      }
      for (let e3 of this.champions) {
        if (!e3.moving || !e3.goal || e3.pathI >= e3.path.length || (this.tick + e3.id) % 12 || Math.hypot(e3.x - e3.prevX, e3.y - e3.prevY) > e3.movedDist * 0.4)
          continue;
        let t2 = e3.path[e3.pathI + 1];
        if (t2 && this.field.los(e3.x, e3.y, t2.x, t2.y)) {
          e3.pathI++;
          continue;
        }
        let n2 = e3.path[e3.pathI];
        this.field.los(e3.x, e3.y, n2.x, n2.y, this.field.R - 0.5) || this.repath(e3);
      }
    }
    if (!this.minions.length) return;
    this.grid.rebuild(this.units());
    let e2 = this.field;
    for (let e3 of this.minions)
      e3.dead || this.grid.query(e3.x, e3.y, e3.r + (this.squad ? 42 : 16), (t2) => {
        if (t2.neutral || t2 === e3 || t2.dead) return;
        let n2 = h_(t2);
        if (!n2 && t2.id < e3.id) return;
        let r2 = e3.x - t2.x, i2 = e3.y - t2.y, a2 = Math.hypot(r2, i2), o2 = this.squad ? n2 ? 17 : 11.5 : 0, s2 = e3.r + t2.r + o2;
        if (a2 >= s2) return;
        if (a2 < 1e-6) {
          let t3 = (e3.id * 2654435761 >>> 0) / 4294967296 * Math.PI * 2;
          r2 = Math.cos(t3), i2 = Math.sin(t3), a2 = 1;
        } else r2 /= a2, i2 /= a2;
        let c2 = Math.min(this.squad ? 3.4 : 1 / 0, (s2 - a2) * 0.5);
        n2 ? (e3.x += r2 * c2 * 2, e3.y += i2 * c2 * 2) : (e3.x += r2 * c2, e3.y += i2 * c2, t2.x -= r2 * c2, t2.y -= i2 * c2);
      });
    for (let t2 of this.minions)
      if (!t2.dead && e2.sample(t2.x, t2.y) < t2.r) {
        let n2 = e2.pushOut(t2.x, t2.y, t2.r);
        t2.x = n2.x, t2.y = n2.y;
      }
  }
  snapshot() {
    let e2 = this.champ;
    return {
      tick: this.tick,
      time: this.time,
      pos: { x: e2.x, y: e2.y },
      facing: e2.facing,
      dir: e2.dir,
      anim: e2.anim,
      moving: e2.moving,
      goal: e2.goal ? { ...e2.goal } : null,
      path: e2.path.slice(e2.pathI > 0 ? e2.pathI - 1 : 0).map((e3) => ({ x: e3.x, y: e3.y })),
      cast: e2.cast ? { key: e2.cast.key, phase: e2.cast.phase, t: e2.cast.t } : null,
      dashing: !!e2.dash,
      hasteT: e2.hasteT,
      recallT: e2.recallT,
      cooldowns: { ...e2.cd },
      mana: e2.mana,
      hp: e2.hp,
      gold: e2.gold,
      level: e2.level,
      dead: e2.dead,
      inWater: e2.inWater,
      projectiles: this.projectiles.length,
      zones: this.zones.length,
      beams: this.beams.length,
      buffered: e2.buffered ? e2.buffered.cmd.key : null
    };
  }
  digest() {
    let e2 = (e3) => Math.round(e3 * 1e3) / 1e3, t2 = [this.tick, this.waveN, this.winner ?? `-`];
    for (let n2 of this.champions)
      t2.push(n2.id, e2(n2.x), e2(n2.y), e2(n2.hp), e2(n2.mana), e2(n2.gold), n2.level, +!!n2.dead);
    for (let n2 of this.minions) t2.push(n2.id, e2(n2.x), e2(n2.y), e2(n2.hp), n2.target);
    for (let n2 of this.structures) t2.push(n2.id, e2(n2.hp), n2.target);
    return t2.join(`,`);
  }
}, v_ = 128, y_ = 3840 / v_, b_ = () => ({
  width: v_,
  height: v_,
  visible: new Uint8Array(16384),
  seen: new Uint8Array(16384),
  revision: 0
}), x_ = /* @__PURE__ */ new WeakMap();
function S_(e2) {
  let t2 = x_.get(e2);
  if (t2) return t2;
  let n2 = new Uint16Array(262144), r2 = 512 / 3840;
  return e2.brush.forEach(({ poly: e3 }, t3) => {
    if (e3.length < 3) return;
    let i2 = e3.map((e4) => e4[0] * r2), a2 = e3.map((e4) => e4[1] * r2), o2 = Math.max(0, Math.floor(Math.min(...i2))), s2 = Math.min(512, Math.ceil(Math.max(...i2))), c2 = Math.max(0, Math.floor(Math.min(...a2))), l2 = Math.min(512, Math.ceil(Math.max(...a2)));
    for (let e4 = c2; e4 < l2; e4++)
      for (let r3 = o2; r3 < s2; r3++) {
        let o3 = false;
        for (let t4 = 0, n3 = i2.length - 1; t4 < i2.length; n3 = t4++)
          a2[t4] > e4 + 0.5 != a2[n3] > e4 + 0.5 && r3 + 0.5 < (i2[n3] - i2[t4]) * (e4 + 0.5 - a2[t4]) / (a2[n3] - a2[t4]) + i2[t4] && (o3 = !o3);
        o3 && (n2[e4 * 512 + r3] = t3 + 1);
      }
  }), x_.set(e2, n2), n2;
}
function C_(e2, t2, n2, r2) {
  let i2 = t2 / y_ - 0.5, a2 = n2 / y_ - 0.5, o2 = r2 / y_, s2 = Math.max(0, Math.ceil(a2 - o2)), c2 = Math.min(127, Math.floor(a2 + o2));
  for (let t3 = s2; t3 <= c2; t3++) {
    let n3 = Math.sqrt(Math.max(0, o2 * o2 - (a2 - t3) ** 2));
    e2.visible.fill(
      255,
      t3 * v_ + Math.max(0, Math.ceil(i2 - n3)),
      t3 * v_ + Math.min(v_, Math.floor(i2 + n3) + 1)
    );
  }
}
var w_ = class {
  map = { tide: b_(), ember: b_() };
  brush;
  constructor(e2) {
    this.brush = S_(e2);
  }
  thicket(e2) {
    return this.brush[Math.floor(e2.y / 7.5) * 512 + Math.floor(e2.x / 7.5)] || 0;
  }
  lit(e2, t2) {
    return this.map[e2].visible[Math.floor(t2.y / y_) * v_ + Math.floor(t2.x / y_)] > 0;
  }
  rebuild(e2, t2) {
    for (let e3 of [this.map.tide, this.map.ember]) e3.visible.fill(0), e3.revision++;
    for (let t3 of e2.champions) t3.dead || C_(this.map[t3.team], t3.x, t3.y, 665);
    for (let t3 of e2.minions) t3.dead || C_(this.map[t3.team], t3.x, t3.y, 395);
    for (let t3 of e2.structures)
      t3.alive && C_(this.map[t3.team], t3.x, t3.y, t3.kind === `pylon` ? 554 : 425);
    for (let e3 of t2) C_(this.map[e3.team], e3.x, e3.y, 545);
    for (let t3 of e2.zones) t3.champ === `rook` && t3.erupted && C_(this.map[t3.team], t3.x, t3.y, 370);
    for (let e3 of [this.map.tide, this.map.ember])
      for (let t3 = 0; t3 < 16384; t3++) e3.seen[t3] |= e3.visible[t3];
  }
  detects(e2, t2, n2, r2) {
    if (`alive` in r2 || !r2.neutral && r2.team === n2) return true;
    let i2 = r2.kind === `champion`;
    if (i2 && r2.markT > 0) return true;
    if (!this.lit(n2, r2)) return false;
    if (!i2) return true;
    let a2 = r2.champId === `nix` && r2.shieldT > 0, o2 = this.thicket(r2);
    if (!o2 && !a2 || o2 && !a2 && (r2.cast && r2.cast.phase !== `recovery` || r2.cd.A > 1 / r2.stats.attackSpeed - 0.55))
      return true;
    for (let t3 of e2.champions)
      if (t3.team === n2 && !t3.dead && ((t3.x - r2.x) ** 2 + (t3.y - r2.y) ** 2 < 148 ** 2 || !a2 && this.thicket(t3) === o2))
        return true;
    for (let e3 of t2)
      if (e3.team === n2 && (e3.x - r2.x) ** 2 + (e3.y - r2.y) ** 2 < (a2 ? 205 : 410) ** 2) return true;
    return e2.structures.some(
      (e3) => e3.team === n2 && e3.kind === `pylon` && e3.alive && (e3.x - r2.x) ** 2 + (e3.y - r2.y) ** 2 < 465 ** 2
    );
  }
}, T_ = { tide: [282.8, 3557.2], ember: [3557.2, 282.8] }, E_ = {
  top: [
    [406, 3278],
    [336.5, 3206.2],
    [278.1, 3125.1],
    [222, 3043.5],
    [241.7, 2950.7],
    [318.7, 2888.5],
    [359.1, 2805.5],
    [362.4, 2705.6],
    [362.6, 2605.7],
    [348.7, 2506.7],
    [333.1, 2407.9],
    [331.8, 2308.1],
    [339.8, 2208.4],
    [341.4, 2108.4],
    [340.2, 2008.5],
    [349.1, 1908.9],
    [364.9, 1810.2],
    [371.7, 1710.6],
    [363.1, 1611],
    [353.3, 1511.5],
    [351.6, 1411.6],
    [349.9, 1311.7],
    [338.3, 1212.4],
    [327.6, 1113],
    [333.9, 1013.4],
    [348.5, 914.5],
    [350.4, 814.6],
    [355.6, 714.9],
    [381.8, 618.7],
    [429.4, 531],
    [496.3, 457.1],
    [578.6, 400.7],
    [671.4, 364.1],
    [770.2, 350.5],
    [870.1, 354.1],
    [969.3, 366],
    [1069, 362.1],
    [1167.5, 344.9],
    [1267, 336],
    [1366.9, 338.7],
    [1466.9, 339.7],
    [1566.8, 334.9],
    [1666.6, 337.5],
    [1765.4, 352.7],
    [1864.4, 366.3],
    [1964.3, 364.9],
    [2063.8, 356.1],
    [2163.8, 357.8],
    [2263.7, 359.8],
    [2363.1, 349.2],
    [2461.8, 333.1],
    [2561.5, 327],
    [2661.1, 334.2],
    [2760.6, 343.8],
    [2857.8, 334.1],
    [2923.5, 260.1],
    [3008.1, 212.1],
    [3096.4, 249.5],
    [3173.8, 312.7],
    [3249.6, 377.6],
    [3278, 406]
  ],
  mid: [
    [598, 3302],
    [686.3, 3255.9],
    [733.6, 3171.3],
    [779, 3086.1],
    [854.7, 3020.8],
    [921.6, 2946.6],
    [983.6, 2868.1],
    [1044.1, 2788.5],
    [1105.6, 2709.6],
    [1172.9, 2635.7],
    [1243.6, 2565],
    [1316.7, 2496.7],
    [1389.7, 2428.4],
    [1461.5, 2358.8],
    [1530.2, 2286.1],
    [1597.9, 2212.6],
    [1666.6, 2139.9],
    [1738.1, 2070],
    [1813.6, 2004.5],
    [1891.6, 1941.9],
    [1970.6, 1880.5],
    [2048, 1817.2],
    [2122.5, 1750.6],
    [2192.9, 1679.6],
    [2261.2, 1606.6],
    [2328.9, 1533],
    [2398.7, 1461.4],
    [2471, 1392.3],
    [2543.9, 1323.9],
    [2616.6, 1255.2],
    [2686.5, 1183.7],
    [2752, 1108.2],
    [2813.2, 1029.1],
    [2873.8, 949.6],
    [2936.4, 871.7],
    [3006.4, 800.4],
    [3081, 734.1],
    [3113.4, 641.3],
    [3177.1, 568.5],
    [3242, 538]
  ],
  bot: [
    [562, 3434],
    [634.4, 3502.9],
    [714, 3563.4],
    [793, 3622.9],
    [886.6, 3606.6],
    [953.7, 3533.2],
    [1039.3, 3495.1],
    [1139.1, 3500.7],
    [1238.5, 3511.2],
    [1338.4, 3511.2],
    [1437.3, 3497.2],
    [1536.3, 3483],
    [1636.1, 3480.3],
    [1736, 3484.1],
    [1835.8, 3479.3],
    [1935.5, 3472.3],
    [2035.1, 3480.5],
    [2133.6, 3497.5],
    [2233.1, 3505.9],
    [2333, 3501.8],
    [2433, 3500.2],
    [2532.9, 3503.5],
    [2632.8, 3500.5],
    [2731.5, 3484.6],
    [2830.6, 3472.6],
    [2930.1, 3481.5],
    [3029.7, 3489.6],
    [3129.4, 3484],
    [3225.2, 3456.6],
    [3312.2, 3407.8],
    [3385.6, 3340.3],
    [3441.3, 3257.6],
    [3476.7, 3164.4],
    [3489.7, 3065.5],
    [3489.8, 2965.5],
    [3499.5, 2866.2],
    [3512.3, 2767.1],
    [3507.4, 2667.4],
    [3494.2, 2568.3],
    [3488, 2468.5],
    [3488.2, 2368.5],
    [3481.7, 2268.8],
    [3470.5, 2169.4],
    [3470.1, 2069.6],
    [3484.7, 1970.7],
    [3497.9, 1871.6],
    [3499.7, 1771.7],
    [3498.4, 1671.7],
    [3505.3, 1571.9],
    [3509.5, 1472.1],
    [3498.4, 1372.8],
    [3481.7, 1274.2],
    [3476.4, 1174.5],
    [3479.8, 1074.6],
    [3492.3, 977.7],
    [3571, 918.6],
    [3621.8, 835.4],
    [3587.8, 745.5],
    [3528.1, 665.5],
    [3462.4, 590.4],
    [3434, 562]
  ]
}, D_ = [
  { id: `tide_core`, type: `core`, team: `tide`, lane: `base`, pos: [495, 3345] },
  { id: `tide_pylon_core_top`, type: `pylon`, team: `tide`, lane: `base`, pos: [480.8, 3147] },
  { id: `tide_pylon_core_bot`, type: `pylon`, team: `tide`, lane: `base`, pos: [693, 3359.2] },
  { id: `tide_relay_top`, type: `relay`, team: `tide`, lane: `top`, pos: [353, 2988.1] },
  { id: `tide_relay_mid`, type: `relay`, team: `tide`, lane: `mid`, pos: [651.9, 3189] },
  { id: `tide_relay_bot`, type: `relay`, team: `tide`, lane: `bot`, pos: [852, 3489.5] },
  { id: `tide_pylon_top_outer`, type: `pylon`, team: `tide`, lane: `top`, pos: [424.4, 1399.8] },
  { id: `tide_pylon_top_inner`, type: `pylon`, team: `tide`, lane: `top`, pos: [414, 2059.7] },
  { id: `tide_pylon_top_gate`, type: `pylon`, team: `tide`, lane: `top`, pos: [436, 2639.4] },
  { id: `tide_pylon_bot_outer`, type: `pylon`, team: `tide`, lane: `bot`, pos: [2443.6, 3427.5] },
  { id: `tide_pylon_bot_inner`, type: `pylon`, team: `tide`, lane: `bot`, pos: [1775.1, 3409.1] },
  { id: `tide_pylon_bot_gate`, type: `pylon`, team: `tide`, lane: `bot`, pos: [1207.7, 3432] },
  { id: `tide_pylon_mid_outer`, type: `pylon`, team: `tide`, lane: `mid`, pos: [1420.8, 2296] },
  { id: `tide_pylon_mid_inner`, type: `pylon`, team: `tide`, lane: `mid`, pos: [1177.6, 2739.9] },
  { id: `tide_pylon_mid_gate`, type: `pylon`, team: `tide`, lane: `mid`, pos: [845.2, 2922.8] },
  { id: `ember_core`, type: `core`, team: `ember`, lane: `base`, pos: [3345, 495] },
  { id: `ember_pylon_core_bot`, type: `pylon`, team: `ember`, lane: `base`, pos: [3359.2, 693] },
  { id: `ember_pylon_core_top`, type: `pylon`, team: `ember`, lane: `base`, pos: [3147, 480.8] },
  { id: `ember_relay_bot`, type: `relay`, team: `ember`, lane: `bot`, pos: [3487, 851.9] },
  { id: `ember_relay_mid`, type: `relay`, team: `ember`, lane: `mid`, pos: [3188.1, 651] },
  { id: `ember_relay_top`, type: `relay`, team: `ember`, lane: `top`, pos: [2988, 350.5] },
  { id: `ember_pylon_bot_outer`, type: `pylon`, team: `ember`, lane: `bot`, pos: [3415.6, 2440.2] },
  { id: `ember_pylon_bot_inner`, type: `pylon`, team: `ember`, lane: `bot`, pos: [3426, 1780.3] },
  { id: `ember_pylon_bot_gate`, type: `pylon`, team: `ember`, lane: `bot`, pos: [3404, 1200.6] },
  { id: `ember_pylon_top_outer`, type: `pylon`, team: `ember`, lane: `top`, pos: [1396.4, 412.5] },
  { id: `ember_pylon_top_inner`, type: `pylon`, team: `ember`, lane: `top`, pos: [2064.9, 430.9] },
  { id: `ember_pylon_top_gate`, type: `pylon`, team: `ember`, lane: `top`, pos: [2632.3, 408] },
  { id: `ember_pylon_mid_outer`, type: `pylon`, team: `ember`, lane: `mid`, pos: [2419.2, 1544] },
  { id: `ember_pylon_mid_inner`, type: `pylon`, team: `ember`, lane: `mid`, pos: [2662.4, 1100.1] },
  { id: `ember_pylon_mid_gate`, type: `pylon`, team: `ember`, lane: `mid`, pos: [2994.8, 917.2] }
], O_ = class {
  id;
  xs;
  ys;
  cum;
  length;
  constructor(e2, t2) {
    this.id = e2;
    let n2 = t2.length;
    this.xs = new Float64Array(n2), this.ys = new Float64Array(n2), this.cum = new Float64Array(n2);
    for (let e3 = 0; e3 < n2; e3++)
      this.xs[e3] = t2[e3][0], this.ys[e3] = t2[e3][1], e3 > 0 && (this.cum[e3] = this.cum[e3 - 1] + Math.hypot(this.xs[e3] - this.xs[e3 - 1], this.ys[e3] - this.ys[e3 - 1]));
    this.length = this.cum[n2 - 1];
  }
  project(e2, t2) {
    let n2 = 1 / 0, r2 = 0, i2 = this.xs.length;
    for (let a2 = 1; a2 < i2; a2++) {
      let i3 = this.xs[a2 - 1], o2 = this.ys[a2 - 1], s2 = this.xs[a2] - i3, c2 = this.ys[a2] - o2, l2 = s2 * s2 + c2 * c2, u2 = l2 > 0 ? ((e2 - i3) * s2 + (t2 - o2) * c2) / l2 : 0;
      u2 = u2 < 0 ? 0 : u2 > 1 ? 1 : u2;
      let d = i3 + s2 * u2 - e2, f = o2 + c2 * u2 - t2, p = d * d + f * f;
      p < n2 && (n2 = p, r2 = this.cum[a2 - 1] + Math.sqrt(l2) * u2);
    }
    return { s: r2, off: Math.sqrt(n2) };
  }
  at(e2) {
    let t2 = this.xs.length;
    if (e2 <= 0) return { x: this.xs[0], y: this.ys[0] };
    if (e2 >= this.length) return { x: this.xs[t2 - 1], y: this.ys[t2 - 1] };
    let n2 = 0, r2 = t2 - 1;
    for (; r2 - n2 > 1; ) {
      let t3 = n2 + r2 >> 1;
      this.cum[t3] <= e2 ? n2 = t3 : r2 = t3;
    }
    let i2 = this.cum[r2] - this.cum[n2], a2 = i2 > 0 ? (e2 - this.cum[n2]) / i2 : 0;
    return {
      x: this.xs[n2] + (this.xs[r2] - this.xs[n2]) * a2,
      y: this.ys[n2] + (this.ys[r2] - this.ys[n2]) * a2
    };
  }
  tangent(e2) {
    let t2 = this.at(e2 - 40), n2 = this.at(e2 + 40), r2 = n2.x - t2.x, i2 = n2.y - t2.y, a2 = Math.hypot(r2, i2) || 1;
    return { x: r2 / a2, y: i2 / a2 };
  }
  prog(e2, t2) {
    return e2 === `tide` ? t2 : this.length - t2;
  }
  sFromProg(e2, t2) {
    return e2 === `tide` ? t2 : this.length - t2;
  }
  atProg(e2, t2) {
    return this.at(this.sFromProg(e2, t2));
  }
}, k_ = { top: new O_(`top`, E_.top), mid: new O_(`mid`, E_.mid), bot: new O_(`bot`, E_.bot) }, A_ = { outer: 0, inner: 1, gate: 2 };
function j_(e2, t2) {
  if (t2 === `relay`) return 3;
  if (t2 === `core`) return 5;
  if (e2.includes(`_core_`)) return 4;
  let n2 = /_(outer|inner|gate)$/.exec(e2);
  return n2 ? A_[n2[1]] : 0;
}
;
D_.map((e2) => {
  let t2 = e2.lane === `base` ? k_.mid : k_[e2.lane];
  return { ...e2, s: t2.project(e2.pos[0], e2.pos[1]).s, order: j_(e2.id, e2.type) };
}), T_.tide[0], T_.tide[1], T_.ember[0], T_.ember[1];
var M_ = (e2, t2) => Math.hypot(t2.x - e2.x, t2.y - e2.y), N_ = (e2) => e2.hp / e2.stats.hpMax, P_ = {
  mage: [`dawn_charm`, `sun_lens`, `quickstep`, `keen_shard`, `swift_band`, `sun_lens`],
  bruiser: [`quickstep`, `ember_plate`, `long_edge`, `tide_veil`, `swift_band`, `keen_shard`],
  support: [`dawn_charm`, `heartstone`, `quickstep`, `sun_lens`, `tide_veil`, `swift_band`],
  guard: [`quickstep`, `heartstone`, `ember_plate`, `tide_veil`, `swift_band`, `sun_lens`],
  marks: [`quickstep`, `long_edge`, `swift_band`, `long_edge`, `keen_shard`, `tide_veil`],
  diver: [`quickstep`, `long_edge`, `keen_shard`, `swift_band`, `heartstone`, `long_edge`]
}, F_ = {
  easy: { reaction: 0.39, error: 66, lead: 0.31, dodge: 0.12, bravery: 0.84, use: 0.48 },
  normal: { reaction: 0.223, error: 35, lead: 0.64, dodge: 0.46, bravery: 1, use: 0.79 },
  hard: { reaction: 0.149, error: 14, lead: 0.86, dodge: 0.82, bravery: 1.08, use: 0.96 }
}, I_ = {
  sola: `mage`,
  vesk: `bruiser`,
  kiri: `diver`,
  orro: `guard`,
  vela: `mage`,
  pip: `marks`,
  rook: `marks`,
  ossa: `guard`,
  luma: `support`,
  nix: `diver`,
  tor: "bruiser",
  brin: "guard",
  senn: "mage",
  eira: "mage",
  tarn: "diver",
  ibis: "diver",
  fen: "marks",
  quin: "marks",
  muir: "guard",
  rue: "support",
  arlo: "bruiser",
  nera: "guard",
  lyra: "mage",
  elio: "mage",
  kest: "diver",
  zuri: "diver",
  coda: "marks",
  wynn: "marks",
  paz: "guard",
  tess: "support",
  ...Object.fromEntries(s.filter((id) => a[id].atlas).map((id) => [id, a[id].atlas.style]))
}, L_ = [`R`, `Q`, `W`, `E`], R_ = [`R`, `W`, `Q`, `E`], z_ = [`R`, `Q`, `E`, `W`], B_ = (e2, t2, n2) => {
  let r2 = n2 / (M_(e2, t2) || 1);
  return { x: e2.x + (t2.x - e2.x) * r2, y: e2.y + (t2.y - e2.y) * r2 };
}, V_ = class {
  s;
  c;
  role;
  prng;
  p;
  next = 0;
  lane;
  side;
  goalTime = 0;
  returning = false;
  hunting = null;
  roamUntil = 0;
  retreatUntil = 0;
  retreatPoint = null;
  reconsider = 0;
  nextPing = 0;
  orderUntil = 0;
  waitingSince = -1;
  lastSurvey = -1;
  forwardUntil = 0;
  forwardLane = null;
  style;
  route;
  wardPoint;
  constructor(e2, t2, n2, r2) {
    ;
    this.s = e2, this.c = t2, this.prng = re(r2), this.p = F_[n2], this.role = e2.slot(t2), this.lane = o(this.role), this.side = t2.team === `tide` ? 1 : -1, this.next = this.prng.int(8), this.style = I_[t2.champId], this.route = this.prng.range(0, 30), this.wardPoint = k_[this.lane].atProg(t2.team, k_[this.lane].length * 0.46);
  }
  cast(e2, t2 = this.c) {
    return this.s.canCast(e2, this.c) ? (this.c.cmds.push({ t: `cast`, key: e2, x: t2.x, y: t2.y }), true) : false;
  }
  move(e2, t2 = false) {
    let { s: n2, c: r2 } = this;
    !t2 && (n2.time < this.orderUntil || r2.cast?.key === `A` && r2.cast.phase === `windup`) || r2.goal && M_(e2, r2.goal) < 52 && r2.order.k === `move` || M_(r2, e2) < 31 && r2.order.k === `none` || (r2.cmds.push({ t: `move`, x: e2.x, y: e2.y }), this.orderUntil = n2.time + 0.23);
  }
  attack(e2) {
    let t2 = this.c;
    (t2.order.k !== `attack` || t2.order.target !== e2.id) && t2.cmds.push({ t: `attack`, target: e2.id });
  }
  spend() {
    let { c: e2, s: t2 } = this;
    if (e2.skillPoints > 0) {
      let n2 = this.role === `support` ? R_ : this.role === `jungle` ? z_ : L_, r2 = n2.find((n3) => !e2.ranks[n3] && t2.canRank(e2, n3)) ?? n2.find((n3) => t2.canRank(e2, n3));
      r2 && e2.cmds.push({ t: `rank`, key: r2 });
    }
    if (t2.inShop(e2)) {
      let t3 = P_[this.style][e2.items.indexOf(null)];
      t3 && e2.gold >= nn.get(t3).cost && e2.cmds.push({ t: `buy`, item: t3 });
    }
  }
  danger(e2, t2, n2 = 0) {
    let { c: r2, s: i2 } = this;
    for (let a2 of t2) {
      if (M_(e2, a2) > a2.r + r2.r + i2.M.pylon.range + n2) continue;
      let t3 = i2.get(a2.target);
      if (!t3 || t3.dead || t3 === r2 || t3.hp < 92) return a2;
    }
    return null;
  }
  evade() {
    let { s: e2, c: t2, p: n2, prng: r2 } = this;
    if (r2.next() >= n2.dodge || t2.rootT > 0) return false;
    for (let n3 of e2.zones) {
      if (n3.erupted || n3.team === t2.team || M_(t2, n3) > n3.r + 17 || (n3.champ === `luma` || n3.champ === "rue" || [
        "tess",
        "ione",
        "juna",
        "zinnia",
        "neve",
        "meli",
        "mara",
        "elara",
        "flor",
        "anise",
        "mallow",
        "page",
        "mimi",
        "nila",
        "berry",
        "cleo",
        "dove",
        "thalia"
      ].includes(n3.champ)) && n3.key === `W`)
        continue;
      let e3 = B_(t2, n3, -(n3.r + 78));
      return n3.delay - n3.t < 0.32 && t2.def.skills.E.effect.kind === `dash` && this.cast(`E`, e3) || this.move(e3, true), true;
    }
    for (let n3 of e2.champions) {
      if (n3.team === t2.team || n3.dead || !n3.cast || n3.cast.key !== `R` || n3.cast.phase !== `windup` || !e2.visibleTo(t2.team, n3))
        continue;
      let r3 = n3.def.skills.R.effect;
      if (r3.kind !== `beam`) continue;
      let { dx: i2, dy: a2 } = n3.cast, o2 = t2.x - n3.x, s2 = t2.y - n3.y, c2 = i2 * s2 - a2 * o2;
      if (i2 * o2 + a2 * s2 < 0 || M_(t2, n3) > r3.length || Math.abs(c2) > r3.width / 2 + 15) continue;
      let l2 = (Math.sign(c2) || 1) * (r3.width * 0.5 + 115), u2 = { x: t2.x - a2 * l2, y: t2.y + i2 * l2 };
      return t2.def.skills.E.effect.kind === `dash` && this.cast(`E`, u2) || this.move(u2, true), true;
    }
    return false;
  }
  utility(e2, t2) {
    let n2 = this.c, r2 = this.s, i2 = t2 ? M_(n2, t2) : 1 / 0, a2 = e2.filter((e3) => M_(e3, n2) < 580).sort((e3, t3) => N_(e3) - N_(t3)), o2 = a2[0];
    if (n2.champId === `luma` || n2.def.skills.R.effect.heal) {
      let e3 = a2.filter((e4) => N_(e4) < 0.62 && M_(n2, e4) < n2.def.skills.R.effect.radius - 18);
      if ((e3.length >= 2 || e3.some((e4) => N_(e4) < 0.32)) && this.cast(`R`, n2) || o2 && N_(o2) < 0.8 && this.cast(`W`, o2))
        return true;
    }
    if (n2.def.skills.W.effect.kind === `shield` && (i2 < 375 && (N_(n2) < 0.82 || t2?.cast || i2 < 207) || (n2.champId === `ossa` || n2.def.skills.W.effect.mend) && o2 && N_(o2) < 0.74 && M_(o2, n2) < 225 || n2.champId === `nix` && i2 < 635 && i2 > 410) && this.cast(`W`))
      return true;
    if (r2.time > this.nextPing && r2.time > 14 && (!t2 || i2 > 306)) {
      let e3 = M_(n2, this.wardPoint);
      if (e3 < 500 || this.role === `jungle` || r2.time > 60) {
        let t3 = e3 < 500 ? this.wardPoint : B_(n2, { x: 1920, y: 1920 }, 270);
        r2.beacons.some((e4) => e4.team === n2.team && M_(t3, e4) < 325) || r2.placeBeacon(n2, t3.x, t3.y), this.nextPing = r2.time + this.prng.range(16, 28);
      }
    }
    return false;
  }
  ability(e2, t2, n2, r2, i2 = false) {
    let { c: a2, s: o2, p: s2, prng: c2 } = this, l2 = e2.kind === `champion`, u2 = !!e2.neutral, d = M_(a2, e2), f = a2.def.family ?? a2.champId;
    if (!n2 && l2 && d > 570) return false;
    let p;
    if (p = l2 ? f === `rook` || f === `vela` || f === `orro` ? [`W`, `R`, `Q`, `E`] : f === `luma` ? [`E`, `Q`] : f === `nix` && N_(e2) > 0.42 ? [`Q`, `E`, `R`] : [`R`, `E`, `Q`, `W`] : i2 ? [`Q`, `W`, `E`, `R`] : u2 ? [`Q`, `E`] : [`Q`, `W`], l2 && c2.next() > s2.use)
      return false;
    for (let m of p) {
      if (!o2.canCast(m, a2) || f === `luma` && (m === `W` || m === `R`)) continue;
      let p2 = a2.def.skills[m], h = p2.effect;
      if (!l2 && !u2 && a2.mana < a2.stats.manaMax * 0.31 || h.kind === `shield`) continue;
      let g = h.kind === `zone` || h.kind === `circle` ? h.radius : 0;
      if (h.kind === `dash`) {
        if (!h.land && !h.empower || m === `R` && (!l2 || d < 235) || d > h.distance + (h.land ? h.land.radius * 0.62 : 0) || d < 138 && !h.land || !n2 || this.danger(e2, r2, 35) || !h.toPoint && (d < h.distance - a2.stats.range || l2 && N_(e2) > 0.42 || this.danger(B_(a2, e2, h.distance), r2, 35)) || f === `vela` && N_(a2) < 0.7 || f === `pip` || f === `rook`)
          continue;
      } else if (h.kind === `beam`) {
        if (d > h.length * 0.86 || !i2 && !l2 || d < 115 && h.length > 500 || !i2 && l2 && N_(e2) > 0.79 && t2 < 2 && h.length > 1150)
          continue;
      } else if (h.kind === `bolt`) {
        if (d > h.range * 0.96 || !l2 && !u2 && t2 < 2 && e2.hp < 100) continue;
      } else if (h.kind === `circle`) {
        if (Math.abs(d - h.ahead) > h.radius * 0.89) continue;
      } else if (h.kind === `zone` && (d > h.range + g * 0.27 || !l2 && !u2 && t2 < 2)) continue;
      let _ = p2.windup + (h.kind === `zone` ? h.delay : h.kind === `bolt` ? d / h.speed : 0), v = e2.stunT > 0 ? 0 : s2.lead * Math.min(0.72, _), y = (l2 ? s2.error : 8) * oe(d / 530, 0.23, 1.14), b2 = e2.x + oe((e2.x - e2.prevX) / o2.dt, -205, 205) * v + c2.range(-y, y), x = e2.y + oe((e2.y - e2.prevY) / o2.dt, -205, 205) * v + c2.range(-y, y);
      if (this.cast(m, { x: b2, y: x })) return true;
    }
    return false;
  }
  jungle(e2, t2) {
    let { s: n2, c: r2 } = this;
    if (e2 && M_(r2, e2) < 410 || (this.hunting?.unit.dead && (this.hunting = null, this.roamUntil = n2.time + this.prng.range(4, 13)), !this.hunting && n2.time < this.roamUntil))
      return false;
    if (!this.hunting) {
      let e3 = n2.camps.filter(
        (e4) => !e4.unit.dead && e4.side === r2.team && (!e4.major || r2.level >= 9 && N_(r2) > 0.84)
      );
      e3.sort((e4, t3) => M_(e4, r2) - M_(t3, r2) - (Number(e4.major) - Number(t3.major)) * 310), this.hunting = e3[0] ?? null;
    }
    let i2 = this.hunting;
    if (!i2 || n2.time > 280 && M_(r2, i2) > 810) return false;
    let a2 = i2.unit, o2 = M_(a2, r2);
    return o2 > 420 || !n2.visibleTo(r2.team, a2) ? (o2 > 917 && r2.mana > 100 && this.cast(`F`), this.move(a2)) : this.ability(a2, 1, true, t2, i2.major) || (r2.def.skills.W.effect.kind === `shield` && o2 < 180 && N_(r2) < 0.8 && this.cast(`W`), this.attack(a2)), true;
  }
  rotate() {
    let { s: e2, c: t2 } = this, r2 = n(t2.team), i2 = [`top`, `mid`, `bot`], a2 = o(this.role), s2 = (t3) => i2.map((n2) => ({
      lane: n2,
      score: e2.structures.filter((e3) => e3.team === t3 && e3.lane === n2 && e3.alive).reduce((e3, t4) => e3 + t4.hp / t4.hpMax, 0)
    })).sort((e3, t4) => e3.score - t4.score), c2 = s2(t2.team)[0], l2 = s2(r2)[0], u2 = a2;
    if (this.role === `jungle`) {
      let n2 = e2.champions.filter((n3) => n3.team === r2 && !n3.dead && e2.visibleTo(t2.team, n3));
      n2.sort((e3, n3) => N_(e3) - N_(n3) + 38e-5 * (M_(t2, e3) - M_(t2, n3)));
      let a3 = n2[0];
      u2 = a3 ? i2.slice().sort((e3, t3) => k_[e3].project(a3.x, a3.y).off - k_[t3].project(a3.x, a3.y).off)[0] : l2.lane;
    }
    ;
    e2.time > 100 && c2.score < 1.8 && e2.minions.some((e3) => e3.team === r2 && !e3.dead && e3.lane === c2.lane && M_(e3, t2.home) < 1187) ? u2 = c2.lane : e2.time > 145 + this.route && (l2.score < 2.45 || e2.time > 305) && (this.role !== `top` || l2.score < 1 || e2.time > 437) && (u2 = l2.lane), this.lane = u2, this.reconsider = e2.time + this.prng.range(6, 10);
  }
  lanePlay(e2, t2, n2) {
    let { s: r2, c: i2 } = this, a2 = k_[this.lane], o2 = a2.project(i2.x, i2.y), s2 = a2.prog(i2.team, o2.s), c2 = 0;
    for (let e3 of r2.minions)
      !e3.dead && e3.team === i2.team && e3.lane === this.lane && (c2 = Math.max(c2, e3.laneI * 40));
    let l2 = e2 ? a2.project(e2.x, e2.y) : null, u2 = e2?.kind === `pylon`, d = l2 ? a2.prog(i2.team, l2.s) - 530 : a2.length + 380, f = d + (e2 && !u2 ? 436 : 0), p = Math.min(d, Math.max(a2.length * 0.45, c2 + 100));
    r2.time - this.lastSurvey < 0.8 && this.forwardLane === this.lane || (this.waitingSince = -1, this.forwardUntil = 0), this.forwardLane = this.lane, this.lastSurvey = r2.time;
    let m = t2 >= 2, h = this.style === `guard` || this.style === `bruiser` || this.style === `diver`, g = m ? N_(i2) > 0.53 : N_(i2) > 0.74 && (h || i2.cd.D <= 0);
    g && !n2 && !i2.moving && Math.abs(s2 - p) < 103 && o2.off < 156 && f - p > 129 ? (this.waitingSince < 0 && (this.waitingSince = r2.time), r2.time - this.waitingSince > (m ? 3.65 : 5.12) && (this.forwardUntil = r2.time + (m ? 8.5 : 6.8))) : this.waitingSince = -1, (n2 || !g) && (this.forwardUntil = 0);
    let _ = r2.time < this.forwardUntil, v = _ ? f : p;
    if ((d > a2.length || _ && !u2) && e2 && M_(e2, i2) < 1042 && !n2) {
      this.move(e2);
      return;
    }
    if (s2 > v + 110 && o2.off < 485) {
      this.move(a2.atProg(i2.team, Math.max(0, v - 69)));
      return;
    }
    let y = Math.min(v, s2 + (o2.off > 640 ? 170 : 585)), b2 = a2.tangent(a2.sFromProg(i2.team, y)), x = (this.role === `support` ? -56 : this.role === `carry` ? 27 : this.role === `jungle` ? 47 : 0) * this.side, S = a2.atProg(i2.team, y);
    S.x -= b2.y * x, S.y += b2.x * x, M_(i2, S) > 42 ? this.move(S) : i2.order.k === `attack` && i2.cmds.push({ t: `stop` });
  }
  tick() {
    if (this.s.tick < this.next) return;
    let { s: e2, c: t2, p: r2, prng: i2 } = this;
    if (this.next = e2.tick + Math.max(5, Math.floor(r2.reaction * i2.range(0.79, 1.21) / e2.dt)), this.spend(), t2.dead) {
      ;
      this.returning = false, this.hunting = null, this.retreatUntil = 0, this.retreatPoint = null;
      return;
    }
    if (t2.stunT > 0 || t2.dash || t2.recallT >= 0 || t2.cast && t2.cast.phase !== `recovery` || t2.landT > 0)
      return;
    e2.time > this.reconsider && this.rotate();
    let a2 = t2.team, o2 = n(a2), s2 = N_(t2), c2 = e2.champions.filter((e3) => e3.team === a2 && !e3.dead), l2 = e2.champions.filter((n2) => n2.team === o2 && !n2.dead && M_(t2, n2) < 988 && e2.visibleTo(a2, n2));
    l2.sort((e3, n2) => M_(t2, e3) - M_(t2, n2) + 155 * (N_(e3) - N_(n2)));
    let u2 = l2[0], d = e2.structures.filter((e3) => e3.team === o2 && e3.alive && e3.kind !== `fountain`), f = d.filter((e3) => e3.kind === `pylon`), p = this.danger(t2, f, 17), m = d.filter(
      (n2) => e2.damageable(n2) && (n2.lane === this.lane || n2.lane === null || M_(t2, n2) < 538)
    );
    m.sort((e3, n2) => M_(e3, t2) - M_(n2, t2));
    let h = m[0], g = c2.filter((e3) => M_(t2, e3) < 650).length, _ = l2.filter((e3) => M_(t2, e3) < 524).length, v = !!u2 && M_(u2, t2) < 534;
    if (e2.inShop(t2) && (this.returning = false, s2 < 0.87 || t2.mana < t2.stats.manaMax * 0.62) || this.utility(c2, u2) || this.evade())
      return;
    if ((s2 < 0.19 / r2.bravery || s2 < 0.34 && _ > g || !v && e2.time > 40 && t2.items.includes(null) && t2.gold > 1630 && M_(t2, t2.home) > 1300) && (this.returning = true, this.hunting = null), e2.time >= this.retreatUntil && (this.retreatPoint = null), (p && (!h || h.hp > t2.stats.attack * 1.08 || h !== p) || _ > g + 1 && s2 < 0.64) && (this.retreatUntil = e2.time + 1.05), this.returning || e2.time < this.retreatUntil) {
      let n2 = e2.fountains[t2.team], r3 = !v && !p && e2.tick - t2.lastHurtTick > 75 && M_(t2, n2) > 1043;
      if (this.returning && r3 && this.cast(`B`)) return;
      p ? this.retreatPoint = B_(t2, p, -420) : v && (this.retreatPoint = B_(t2, u2, -415));
      let i3 = this.retreatPoint ?? n2;
      if (v || p) {
        if (s2 < 0.44 && t2.def.skills.E.effect.kind === `dash` && this.cast(`E`, i3) || s2 < 0.24 && this.cast(`D`, i3))
          return;
        e2.canCast(`F`, t2) && this.cast(`F`);
      }
      this.move(i3, true);
      return;
    }
    if (this.role === `jungle` && e2.time < 360 && this.jungle(u2, f)) return;
    let y = e2.minions.filter((n2) => n2.team === o2 && !n2.dead && M_(t2, n2) < 611 && e2.visibleTo(a2, n2)).filter((e3) => !this.danger(e3, f, -40)), b2 = (e3) => M_(t2, e3) + Math.min(180, e3.hp * 0.16) - (e3.hp < t2.stats.attack * 1.15 ? 248 : 0);
    y.sort((e3, t3) => b2(e3) - b2(t3));
    let x = y[0], S = !!h && e2.minions.some((e3) => !e3.dead && e3.team === a2 && M_(e3, h) < 421), C = h && M_(h, t2) < (S ? 630 : 440) && !this.danger(h, f, 15), w = u2 && !this.danger(u2, f, 40) && (g >= _ || s2 > 0.74 || N_(u2) < 0.24) && (e2.time > 12 || M_(t2, u2) < 370) && M_(u2, t2) < (this.role === `jungle` ? 690 : 505);
    if (!(u2 && (w || M_(t2, u2) < 655) && this.ability(u2, l2.length, !!w, f))) {
      if (C && (S || h.kind !== `pylon`) && (!w || M_(u2, t2) > 310 || h.hp < 408)) this.attack(h);
      else if (u2 && w) {
        if (this.style === `marks` && t2.cd.A > 0.38 && M_(t2, u2) < 191 && M_(t2, t2.home) > 240) {
          this.move(B_(t2, u2, -142));
          return;
        }
        this.attack(u2);
      } else {
        if (x && M_(x, t2) < 483) {
          if (this.ability(x, y.length, true, f)) return;
          if (this.role !== `support` || c2.every((n2) => e2.slot(n2) !== `carry` || M_(n2, t2) > 480) || x.hp > 147) {
            this.attack(x);
            return;
          }
        }
        h && M_(t2, h) < 562 && S && !p ? this.attack(h) : (M_(t2, t2.home) < 730 && e2.time > 13 && e2.time > this.goalTime && !v && (this.cast(`F`), this.goalTime = e2.time + 38), this.lanePlay(h, g, v));
      }
    }
  }
}, H_ = (e2, t2) => Math.hypot(t2.x - e2.x, t2.y - e2.y), { match: U_ } = u, W_ = {
  ...u,
  match: {
    ...U_,
    waveFirst: 2.5,
    waveEvery: 20,
    spawnGap: 0.33,
    startGold: 625,
    goldPerSec: 3.15,
    startSkillPoints: 0,
    scaleEvery: 54,
    scalePct: 0.049,
    xpFirst: 221,
    xpStep: 67,
    xpRange: 660,
    respawnBase: 5,
    respawnPerLevel: 1.18,
    killGold: 245,
    killXpBase: 150,
    killXpPerLevel: 27,
    championVsStructures: 1.19,
    minionVsStructures: { early: 0.39, late: 2.55, from: 165, to: 665 },
    pylon: { ...U_.pylon, hp: 2425, coreHp: 1960, damage: 170 },
    relay: { ...U_.relay, hp: 1660, respawnSec: 195 },
    core: { ...U_.core, hp: 3180 }
  }
}, G_ = class extends __ {
  difficulty;
  posts;
  coaches = /* @__PURE__ */ new Map();
  vision;
  beacons = [];
  beaconReady = /* @__PURE__ */ new Map();
  camps = [];
  begun = false;
  constructor(e2, t2 = `sola`, n2 = `normal`, r2 = 1, i2, a2, room) {
    let { lineups: o2, slots: s2 } = room ?? c(t2, r2, i2, a2);
    super(e2.field, room ? new MatchPaths(e2.nav) : e2.nav, { lineups: o2, map: e2.map, seed: r2 }, W_), this.difficulty = n2, this.posts = s2, this.champ = this.champions.find((p) => p.champId === t2) ?? this.champ, this.playerTeam = this.champ.team, this.vision = new w_(e2.map), this.waterTest = e2.wet ?? null;
    let l2 = [0, -1, 1, -2, 2], u2 = { tide: 0, ember: 0 };
    for (let e3 of this.champions) {
      let t3 = u2[e3.team]++, r3 = e3.team === `tide` ? 1 : -1, i3 = l2[t3], a3 = i3 * 74, o3 = -Math.abs(i3) * 46, s3 = this.fountains[e3.team], c2 = s3.x + r3 * (a3 + 32), d = s3.y + r3 * (o3 + 15), f = this.field.isFree(c2, d) ? { x: c2, y: d } : this.field.nearestFree(c2, d, -1, 220) ?? s3;
      e3.x = e3.prevX = f.x, e3.y = e3.prevY = f.y, e3.home = { ...f }, e3.ranks.Q = 1, (room ? !room.players.some((p) => p.pilot === e3.champId) : e3 !== this.champ) && this.automate(e3, room ? n2 : e3.team === `tide` ? `normal` : n2);
    }
    for (let t3 of e2.map.dens)
      if (t3.id.includes(`_base`) || t3.id.includes(`_river`) || t3.id.includes(`_pit`)) {
        let e3 = t3.id.startsWith(`tide`) ? `tide` : `ember`;
        this.addCamp(t3.pos, e3, t3.id.includes(`_s_`) ? `speed` : `renewal`, false);
      }
    for (const pit of e2.map.pits) {
      this.addCamp(pit.pos, pit.id === "pit_tide" ? "tide" : "ember", "siegebreak", true);
    }
    this.vision.rebuild(this, this.beacons);
  }
  slot(e2) {
    return this.posts[e2.champId].slot;
  }
  automate(e2, t2 = `normal`) {
    this.coaches.set(e2.id, new V_(this, e2, t2, this.seed * 13 + e2.id * 659));
  }
  begin() {
    this.begun = true;
  }
  visibleTo(e2, t2) {
    return this.vision.detects(this, this.beacons, e2, t2);
  }
  placeBeacon(e2, t2, n2) {
    if (e2.dead || this.winner || (this.beaconReady.get(e2.id) ?? 0) > this.time || !Number.isFinite(t2 + n2))
      return false;
    let r2 = Math.hypot(t2 - e2.x, n2 - e2.y), i2 = r2 > 418 ? 418 / r2 : 1, a2 = e2.x + (t2 - e2.x) * i2, o2 = e2.y + (n2 - e2.y) * i2, s2 = this.field.isFree(a2, o2, 3) ? { x: a2, y: o2 } : this.field.nearestFree(a2, o2, -1, 140) ?? e2, c2 = this.beacons.findIndex((t3) => t3.owner === e2.id);
    return c2 >= 0 && this.beacons.splice(c2, 1), this.beacons.push({ x: s2.x, y: s2.y, owner: e2.id, team: e2.team, until: this.time + 75 }), this.beaconReady.set(e2.id, this.time + 55), this.vision.rebuild(this, this.beacons), this.gev(`beacon.placed`, s2, e2.team, e2 === this.champ, { id: e2.id }), true;
  }
  addCamp(e2, t2, r2, i2) {
    let a2 = i2 ? 34 : 22, [o2, s2] = e2, c2 = this.field.isFree(o2, s2, a2) ? { x: o2, y: s2 } : this.field.nearestFree(o2, s2, a2, 400) ?? { x: o2, y: s2 }, l2 = this.spawnMinion(n(t2), `mid`, `guardian`, c2);
    this.minions.pop(), this.wildlife.push(l2), l2.neutral = true, l2.r = a2, l2.anim = `idle`, l2.facing = t2 === `tide` ? 0.58 : 2.58;
    let u2 = {
      ...c2,
      side: t2,
      unit: l2,
      major: i2,
      name: i2 ? `Crown sentinel` : r2 === `speed` ? `Wind fox` : `Bloom shell`,
      power: r2,
      next: 0,
      travel: 0
    };
    this.camps.push(u2), this.wake(u2), i2 && (l2.dead = true, l2.deathTick = -1e3, u2.next = 90);
  }
  wake(e2) {
    let t2 = e2.unit;
    t2.prevX = t2.x = e2.x, t2.prevY = t2.y = e2.y, t2.hp = t2.hpMax = e2.major ? 3210 + this.time * 3.4 : 422 + this.time * 1.12, t2.dmg = e2.major ? 78 + 0.09 * this.time : 29 + 0.031 * this.time, t2.def = { ...t2.def, armour: e2.major ? 30 : 14, resist: e2.major ? 23 : 12 }, t2.dead = false, t2.lastDamagedBy = t2.target = -1, t2.lastHurtTick = -1e8, t2.stunT = t2.slowT = t2.atkCd = t2.atkT = t2.atkPhase = 0, t2.anim = `idle`, e2.next = 0, e2.travel = 0;
  }
  kill(e2, t2) {
    if (!e2.dead && (super.kill(e2, t2), !(`alive` in e2) && e2.neutral)) {
      let n2 = this.camps.find((t3) => t3.unit === e2);
      n2.next = this.time + (n2.major ? 155 : 57);
      let r2 = t2?.kind === `champion` ? t2 : this.get(e2.kind === `champion` ? -1 : e2.lastDamagedBy);
      if (r2?.kind !== `champion`) return;
      r2.cs += n2.major ? 6 : 3;
      let i2 = n2.major ? 265 : 76;
      this.giveGold(r2, i2), this.giveXp(r2, n2.major ? 605 : 154), r2 === this.champ && this.gev(`gold.gain`, e2, r2.team, true, { amount: i2, id: e2.id, src: r2.id });
      let a2 = n2.major ? 82 : 58;
      for (let e3 of this.champions)
        if (!(e3.team !== r2.team || !n2.major && e3 !== r2) && (e3 !== r2 && (this.giveGold(e3, 130), this.giveXp(e3, 218)), e3.powers[n2.power] = a2, e3 === r2 && !e3.dead)) {
          let t3 = Math.min(e3.stats.hpMax - e3.hp, e3.stats.hpMax * 0.13);
          e3.hp += t3, e3.mana = Math.min(e3.stats.manaMax, e3.mana + e3.stats.manaMax * 0.17), this.emit({ type: `heal`, x: e3.x, y: e3.y, id: e3.id, amount: t3, owner: e3.id });
        }
      this.gev(`wild.` + n2.power, e2, r2.team, r2 === this.champ, { id: e2.id, src: r2.id });
    }
  }
  wildlifeTick(e2) {
    let t2 = e2.unit, n2 = this.dt;
    if (t2.dead) {
      this.time >= e2.next && this.wake(e2);
      return;
    }
    if (t2.prevX = t2.x, t2.prevY = t2.y, t2.moving = false, t2.stunT > 0) {
      t2.stunT -= n2;
      return;
    }
    ;
    t2.slowT = Math.max(0, t2.slowT - n2), t2.atkCd = Math.max(0, t2.atkCd - n2);
    let r2 = this.get(t2.lastDamagedBy), i2 = r2?.kind === `champion` ? r2.stats.range + r2.r + t2.r : 0, a2 = e2.major ? 410 : i2 > 345 ? i2 + 2 : 345;
    if (!r2 || r2.dead || H_(e2, r2) > a2 || (this.tick - t2.lastHurtTick) * n2 > 5.6) {
      ;
      t2.lastDamagedBy = t2.target = -1, t2.atkPhase = 0, t2.hp < t2.hpMax && (t2.hp = Math.min(t2.hpMax, t2.hp + n2 * t2.hpMax * 0.138)), H_(e2, t2) > 2 ? (t2.x += (e2.x - t2.x) * n2 * 2.4, t2.y += (e2.y - t2.y) * n2 * 2.4, t2.facing = Math.atan2(e2.y - t2.y, e2.x - t2.x), t2.anim = `walk`, t2.moving = true) : t2.anim = `idle`;
      return;
    }
    ;
    t2.target = r2.id, t2.facing = Math.atan2(r2.y - t2.y, r2.x - t2.x), t2.dir = ie(t2.facing);
    let o2 = this.edge(t2, r2), s2 = e2.major ? 214 : 130;
    if (t2.atkPhase === 1) {
      if (t2.atkT += n2, t2.atkT >= (e2.major ? 0.56 : 0.34) && (t2.atkPhase = 0, t2.atkCd = e2.major ? 0.89 : 0.98, o2 < s2 + 54 && (this.dealDamage(t2, r2, t2.dmg, `magic`), this.gev(`wild.hit`, r2, r2.team, r2 === this.champ, { id: r2.id, src: t2.id })), e2.major))
        for (let e3 of this.champions)
          e3 !== r2 && !e3.dead && this.edge(t2, e3) < 194 && this.dealDamage(t2, e3, t2.dmg * 0.65, `magic`);
    } else if (o2 <= s2)
      t2.atkCd ? t2.anim = `idle` : (t2.atkPhase = 1, t2.atkT = 0, t2.anim = `attack`, t2.animStartTick = this.tick);
    else {
      let r3 = n2 * (e2.major ? 96 : 113) * (t2.slowT > 0 ? 1 - t2.slowPct : 1), i3 = t2.x + r3 * Math.cos(t2.facing), a3 = t2.y + r3 * Math.sin(t2.facing);
      this.field.isFree(i3, a3, 10) && (t2.x = i3, t2.y = a3, e2.travel += r3, t2.moving = true, t2.anim = `walk`);
    }
  }
  step() {
    if (this.begun && !this.winner) {
      for (let e2 = this.beacons.length - 1; e2 >= 0; e2--)
        this.beacons[e2].until <= this.time && this.beacons.splice(e2, 1);
      this.tick % 6 == 0 && this.vision.rebuild(this, this.beacons);
      for (let e2 of this.camps) this.wildlifeTick(e2);
      for (let e2 of this.coaches.values()) e2.tick();
      super.step();
    }
  }
};
export { G_ as Match };
function b(e2) {
  let t2 = e2.impulses;
  if (!t2) return;
  let n2 = 0;
  for (let e3 of t2) ++e3.age < e3.duration + 14 && (t2[n2++] = e3);
  t2.length = n2, n2 || (e2.impulses = void 0);
}
function ee(e2, t2, n2, r2) {
  let i2 = t2 - e2.x, a2 = n2 - e2.y;
  i2 * i2 + a2 * a2 < 1 || (e2.impulses ??= []).push({ dx: i2, dy: a2, age: 0, duration: r2 === `pull` ? 6 : 7, mode: r2 });
}
export { tn as items, nn as market, rn as resale, Ur as stages, Wr as fractures };
class MatchPaths {
  constructor(nav) {
    this.nav = nav;
    this.lastCorridor = null;
  }
  findPath(...coordinates) {
    const nav = this.nav, prior = nav.lastCorridor;
    nav.lastCorridor = this.lastCorridor;
    try {
      const path = nav.findPath(...coordinates);
      this.lastCorridor = nav.lastCorridor;
      return path;
    } finally {
      nav.lastCorridor = prior;
    }
  }
}
