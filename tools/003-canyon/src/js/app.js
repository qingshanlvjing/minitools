/* 峡谷对决 · 页面逻辑：启动、输入、主循环、界面切换与平台能力接入 */
(function (global) {
  'use strict';

  var CFG = global.CANYON_CONFIG;
  var Engine = global.CanyonEngine;
  var Render = global.CanyonRender;
  var Bridge = global.XhsBridge;
  var Sfx = global.CanyonSfx;
  var STEP = 1 / 60;
  var RECORD_KEY = 'canyon_records_v1';
  var SETTINGS_KEY = 'canyon_settings_v1';
  var doc = document;

  var canvas = doc.getElementById('game');
  var ctx = canvas.getContext('2d');
  var app = doc.getElementById('app');
  function byId(id) { return doc.getElementById(id); }
  var el = {
    start: byId('startScreen'), pause: byId('pauseScreen'), result: byId('resultScreen'),
    startBtn: byId('startBtn'), status: byId('status'), record: byId('record'),
    heroPicker: byId('heroPicker'), heroDesc: byId('heroDesc'), diffPicker: byId('diffPicker'),
    pauseInfo: byId('pauseInfo'), resumeBtn: byId('resumeBtn'), restartBtn: byId('restartBtn'),
    quitBtn: byId('quitBtn'), soundBtn: byId('soundBtn'),
    resultTitle: byId('resultTitle'), resultSub: byId('resultSub'), resultStats: byId('resultStats'),
    againBtn: byId('againBtn'), homeBtn: byId('homeBtn'), shareBtn: byId('shareBtn'),
    rewardStart: byId('rewardStart'), rewardPause: byId('rewardPause'), rewardResult: byId('rewardResult'),
    toast: byId('toast'),
    rankScreen: byId('rankScreen'), rankTabs: byId('rankTabs'), rankBody: byId('rankBody'), rankMine: byId('rankMine'),
    rankCloseBtn: byId('rankCloseBtn'), rankStartBtn: byId('rankStartBtn'), rankResultBtn: byId('rankResultBtn')
  };

  var state = 'start';
  var game = null;
  var previewGame = null;
  var rafId = 0;
  var last = 0;
  var acc = 0;
  var endTimer = 0;
  var pendingSummary = null;
  var settings = { heroIndex: 0, difficultyIndex: 1, sound: true };
  var records = { wins: 0, losses: 0, fastestWin: 0, mostKills: 0 };
  var quality = { dprCap: 2 };
  var perf = { acc: 0, n: 0 };
  var pointers = {};
  var movePointerId = null;
  var keys = {};
  var avatarCtxs = [];

  var view = {
    w: 0, h: 0, dpr: 1, scale: 1, camX: 0, camY: 0, contentTop: 56, safeBottom: 0, hideHud: true,
    joystick: { active: false, ox: 0, oy: 0, kx: 0, ky: 0, r: 56, hx: 0, hy: 0 },
    buttons: []
  };

  /* ---------- 尺寸与布局 ---------- */

  function resize() {
    var w = app.clientWidth || global.innerWidth || 360;
    var h = app.clientHeight || global.innerHeight || 640;
    if (w <= 0 || h <= 0) return;
    var dpr = Math.min(global.devicePixelRatio || 1, quality.dprCap);
    var maxPixels = 1500000;
    var pixels = w * h * dpr * dpr;
    if (pixels > maxPixels) dpr = dpr * Math.sqrt(maxPixels / pixels);
    dpr = Math.max(1, Math.round(dpr * 100) / 100);
    view.w = w;
    view.h = h;
    view.dpr = dpr;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    /* 竖屏按宽度铺满战场；宽屏按高度显示约 700 个战场单位并居中 */
    var scale = w / CFG.world.w;
    if (w / h > 0.75) scale = h / 700;
    view.scale = scale;
    view.camX = -(w / scale - CFG.world.w) / 2;
    layoutHud();
    if (state === 'start') drawStartScene();
  }

  function layoutHud() {
    var w = view.w, h = view.h, pad = view.safeBottom;
    var j = view.joystick;
    j.r = Math.min(60, w * 0.16);
    j.hx = 24 + j.r;
    j.hy = h - 44 - pad - j.r;
    var small = w < 360;
    var abR = small ? 32 : 36, skR = small ? 25 : 28;
    var ab = { kind: 'attack', x: w - abR - 22, y: h - pad - abR - 46, r: abR, label: '普攻', color: '#ffffff', ready: true, cd: 0, cdMax: 1, pressed: false };
    var s1 = { kind: 'skillA', x: ab.x - abR - skR - 14, y: h - pad - skR - 36, r: skR, label: '', color: '#ffe08a', ready: true, cd: 0, cdMax: 1, pressed: false };
    var s2 = { kind: 'skillB', x: ab.x - abR - 6, y: ab.y - abR - skR - 10, r: skR, label: '', color: '#9ad0ff', ready: true, cd: 0, cdMax: 1, pressed: false };
    view.buttons = [ab, s1, s2];
    applyHeroSkin();
  }

  function applyHeroSkin() {
    if (!game) return;
    var hero = game.player.hero;
    view.buttons[1].color = hero.skillA.color;
    view.buttons[1].label = hero.skillA.name;
    view.buttons[2].color = hero.skillB.color;
    view.buttons[2].label = hero.skillB.name;
  }

  function readInsets() {
    Bridge.readContentTop().then(function (top) {
      if (typeof top === 'number' && top >= 0) {
        view.contentTop = top + 8;
        doc.documentElement.style.setProperty('--content-top', (top + 8) + 'px');
      }
    });
    var probe = doc.createElement('div');
    probe.style.cssText = 'position:absolute;left:0;bottom:0;width:0;height:0;visibility:hidden;pointer-events:none;padding-bottom:var(--safe-area-inset-bottom, env(safe-area-inset-bottom, 0px));';
    doc.body.appendChild(probe);
    var pb = parseFloat(global.getComputedStyle(probe).paddingBottom) || 0;
    doc.body.removeChild(probe);
    view.safeBottom = pb;
    layoutHud();
  }

  /* ---------- 开始页 ---------- */

  function drawAvatars() {
    var cards = el.heroPicker.querySelectorAll('.hero-card');
    for (var i = 0; i < cards.length; i++) {
      var c = cards[i].querySelector('canvas');
      if (!c) continue;
      var dpr = Math.min(global.devicePixelRatio || 1, 2);
      var size = 60;
      if (c.width !== Math.round(size * dpr)) {
        c.width = Math.round(size * dpr);
        c.height = Math.round(size * dpr);
      }
      var cctx = c.getContext('2d');
      cctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cctx.clearRect(0, 0, size, size);
      Render.drawAvatar(cctx, i, size / 2, size / 2 + 4, 19);
    }
  }

  function drawStartScene() {
    if (!previewGame) {
      previewGame = new Engine.Game({ heroIndex: settings.heroIndex, difficultyIndex: settings.difficultyIndex, events: {} });
      previewGame.banner = null;
      previewGame.projectiles = [];
      previewGame.effects = [];
      previewGame.texts = [];
      previewGame.entities = [];
    }
    /* 开始页背景：只展示战场地面（中路与河道），单位与建筑由展示模式跳过 */
    var visibleH = view.h / view.scale;
    view.camY = Math.max(0, Math.min(CFG.world.h - visibleH, CFG.world.h / 2 - visibleH * 0.5));
    view.hideHud = true;
    view.showcase = true;
    Render.draw(ctx, previewGame, view);
    view.showcase = false;
  }

  function renderRecord() {
    if (!records.wins && !records.losses) {
      el.record.textContent = '';
      return;
    }
    var parts = ['胜 ' + records.wins + ' 场', '负 ' + records.losses + ' 场'];
    if (records.fastestWin) parts.push('最快获胜 ' + Engine.fmtTime(records.fastestWin));
    if (records.mostKills) parts.push('最高击杀 ' + records.mostKills);
    el.record.textContent = '战绩：' + parts.join(' · ');
  }

  function applySettingsToUi() {
    var cards = el.heroPicker.querySelectorAll('.hero-card');
    for (var i = 0; i < cards.length; i++) {
      var on = i === settings.heroIndex;
      cards[i].classList.toggle('is-active', on);
      cards[i].setAttribute('aria-checked', on ? 'true' : 'false');
    }
    var hero = CFG.heroes[settings.heroIndex];
    el.heroDesc.textContent = hero.desc + '。技能：' + hero.skillA.name + ' / ' + hero.skillB.name;
    var segs = el.diffPicker.querySelectorAll('.seg-btn');
    for (var j = 0; j < segs.length; j++) {
      var on2 = j === settings.difficultyIndex;
      segs[j].classList.toggle('is-active', on2);
      segs[j].setAttribute('aria-checked', on2 ? 'true' : 'false');
    }
    el.soundBtn.textContent = '音效：' + (settings.sound ? '开' : '关');
  }

  function saveSettings() {
    Bridge.setStorage(SETTINGS_KEY, JSON.stringify(settings));
  }

  function loadSaved() {
    Bridge.getStorage(RECORD_KEY).then(function (text) {
      if (!text) return;
      try {
        var r = JSON.parse(text);
        if (r && typeof r === 'object') {
          records.wins = r.wins || 0;
          records.losses = r.losses || 0;
          records.fastestWin = r.fastestWin || 0;
          records.mostKills = r.mostKills || 0;
        }
      } catch (err) { /* 忽略损坏的数据 */ }
      renderRecord();
    });
    Bridge.getStorage(SETTINGS_KEY).then(function (text) {
      if (!text) return;
      try {
        var s = JSON.parse(text);
        if (s && typeof s === 'object') {
          if (typeof s.heroIndex === 'number' && CFG.heroes[s.heroIndex]) settings.heroIndex = s.heroIndex;
          if (typeof s.difficultyIndex === 'number' && CFG.difficulties[s.difficultyIndex]) settings.difficultyIndex = s.difficultyIndex;
          if (typeof s.sound === 'boolean') settings.sound = s.sound;
        }
      } catch (err) { /* 忽略损坏的数据 */ }
      Sfx.setEnabled(settings.sound);
      applySettingsToUi();
      if (state === 'start') drawStartScene();
    });
  }

  /* ---------- 对局流转 ---------- */

  function show(elNode, on) {
    elNode.classList.toggle('is-hidden', !on);
  }

  /* ---------- 轻提示与赞赏入口 ---------- */

  var toastTimer = 0;

  function showToast(text) {
    el.toast.textContent = text;
    el.toast.classList.remove('is-hidden');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.toast.classList.add('is-hidden');
      toastTimer = 0;
    }, 1800);
  }

  var rewardReady = false;

  /* 赞赏入口只在客户端支持时显示（9.53.3 及以上且接口存在） */
  function refreshRewardEntries() {
    Bridge.canReward().then(function (ok) {
      rewardReady = !!ok;
      show(el.rewardStart, rewardReady && state === 'start');
      show(el.rewardPause, rewardReady && state === 'paused');
      show(el.rewardResult, rewardReady && state === 'result');
    });
  }

  function onRewardClick() {
    if (!rewardReady) return;
    Sfx.play('click');
    Bridge.reward().then(function (result) {
      /* 平台不返回是否付款，只在流程顺利调起后致谢 */
      if (result && result.ok) showToast('感谢你的支持！');
    });
  }

  /* ---------- 排行榜 ---------- */

  var rank = { supported: false, authorized: true, period: 'all', cache: {}, token: 0, open: false };
  var RANK_CACHE_MS = 45000;
  var RANK_BACKOFF = [500, 1000, 2000, 4000];

  function rankVisible() {
    return rank.supported && rank.authorized;
  }

  /* 排行榜入口只在客户端支持且已授权时显示 */
  function refreshRankEntries() {
    show(el.rankStartBtn, rankVisible() && state === 'start' && !rank.open);
    show(el.rankResultBtn, rankVisible() && state === 'result' && !rank.open);
  }

  function clearRankBody() {
    while (el.rankBody.firstChild) el.rankBody.removeChild(el.rankBody.firstChild);
  }

  function setRankState(text, retry) {
    clearRankBody();
    var box = doc.createElement('div');
    box.className = 'rank-state';
    box.appendChild(doc.createTextNode(text));
    if (retry) {
      var btn = doc.createElement('button');
      btn.type = 'button';
      btn.className = 'rank-retry';
      btn.textContent = '重新加载';
      btn.addEventListener('click', function () { loadRank(rank.period, 0); });
      box.appendChild(doc.createElement('br'));
      box.appendChild(btn);
    }
    el.rankBody.appendChild(box);
  }

  /* 昵称来自平台，用 textContent 写入，避免把用户内容当 HTML 解析 */
  function renderRankList(list) {
    clearRankBody();
    if (!list || list.length === 0) {
      setRankState('还没有人上榜，来当第一名吧');
      return;
    }
    for (var i = 0; i < list.length; i++) {
      var item = list[i] || {};
      var no = typeof item.rank === 'number' ? item.rank : i + 1;
      var row = doc.createElement('div');
      row.className = 'rank-row';
      var noEl = doc.createElement('span');
      noEl.className = 'rank-no' + (no <= 3 ? ' rank-no-' + no : '');
      noEl.textContent = String(no);
      var name = doc.createElement('span');
      name.className = 'rank-name';
      name.textContent = item.nickname ? String(item.nickname) : '小红薯';
      var score = doc.createElement('span');
      score.className = 'rank-score';
      score.textContent = typeof item.score === 'number' ? String(Math.round(item.score)) : '-';
      row.appendChild(noEl);
      row.appendChild(name);
      row.appendChild(score);
      el.rankBody.appendChild(row);
    }
    el.rankBody.scrollTop = 0;
  }

  function rankMineText(mine) {
    if (!mine || !mine.ok) return '';
    var d = mine.data || {};
    var score = typeof d.score === 'number' ? ' · 最高分 ' + Math.round(d.score) : '';
    if (d.status === 'EXACT' && typeof d.rank === 'number') return '我的排名：第 ' + d.rank + ' 名' + score;
    if (d.status === 'OVER_LIMIT') return '我的排名：500+' + score;
    if (d.status === 'NO_SCORE') return '本期还没有成绩';
    if (d.status === 'NOT_PARTICIPATING') return '还没有参与排行';
    return '';
  }

  function markRankUnauthorized() {
    rank.authorized = false;
    closeRank();
    showToast('排行榜暂未开放');
  }

  function syncRankTabs() {
    var tabs = el.rankTabs.querySelectorAll('.rank-tab');
    for (var i = 0; i < tabs.length; i++) {
      var on = tabs[i].getAttribute('data-period') === rank.period;
      tabs[i].classList.toggle('is-active', on);
      tabs[i].setAttribute('aria-selected', on ? 'true' : 'false');
    }
  }

  function loadRank(period, attempt) {
    rank.period = period;
    rank.token++;
    var token = rank.token;
    syncRankTabs();
    var cached = rank.cache[period];
    if (cached && Date.now() - cached.t < RANK_CACHE_MS) {
      renderRankList(cached.list);
      el.rankMine.textContent = cached.mineText;
      return;
    }
    setRankState('加载中…');
    el.rankMine.textContent = '';
    Promise.all([Bridge.getRankList(period), Bridge.getMyRank(period)]).then(function (results) {
      if (token !== rank.token) return;
      var listRes = results[0], mineRes = results[1];
      /* 1005：未授权，隐藏入口并降级 */
      if (listRes.code === 1005 || mineRes.code === 1005) {
        markRankUnauthorized();
        return;
      }
      /* 2002：榜单未就绪，不能当空榜处理，做有限次退避重试 */
      if (listRes.code === 2002 || mineRes.code === 2002) {
        if (attempt < RANK_BACKOFF.length) {
          setRankState('排行榜准备中…');
          setTimeout(function () {
            if (token === rank.token) loadRank(period, attempt + 1);
          }, RANK_BACKOFF[attempt]);
        } else {
          setRankState('排行榜还没准备好', true);
        }
        return;
      }
      if (listRes.code === 2009 || mineRes.code === 2009) {
        setRankState('访问太频繁，请稍后再试', true);
        return;
      }
      if (!listRes.ok) {
        setRankState('排行榜暂时无法加载', true);
        return;
      }
      var list = listRes.data && Array.isArray(listRes.data.data) ? listRes.data.data : [];
      var mineText = rankMineText(mineRes);
      rank.cache[period] = { t: Date.now(), list: list, mineText: mineText };
      renderRankList(list);
      el.rankMine.textContent = mineText;
    });
  }

  function openRank() {
    if (!rankVisible()) return;
    Sfx.play('click');
    rank.open = true;
    show(el.rankScreen, true);
    refreshRankEntries();
    loadRank(rank.period, 0);
  }

  function closeRank() {
    rank.open = false;
    rank.token++;
    show(el.rankScreen, false);
    refreshRankEntries();
  }

  /* 每局结束提交本局评分；失败不阻塞结算页 */
  function submitMatchScore(summary) {
    if (!rankVisible() || !summary) return;
    Bridge.submitScore(summary.score).then(function (res) {
      if (res.code === 1005) {
        markRankUnauthorized();
        return;
      }
      if (res.ok) rank.cache = {};
    });
  }

  function showStart() {
    state = 'start';
    stopLoop();
    game = null;
    view.hideHud = true;
    view.joystick.active = false;
    movePointerId = null;
    pointers = {};
    keys = {};
    show(el.start, true);
    show(el.pause, false);
    show(el.result, false);
    show(el.rewardPause, false);
    show(el.rewardResult, false);
    rank.open = false;
    rank.token++;
    show(el.rankScreen, false);
    Bridge.setKeepScreenOn(false);
    applySettingsToUi();
    renderRecord();
    drawStartScene();
    refreshRewardEntries();
    refreshRankEntries();
  }

  function startMatch() {
    Sfx.unlock();
    Sfx.play('click');
    game = new Engine.Game({
      heroIndex: settings.heroIndex,
      difficultyIndex: settings.difficultyIndex,
      events: { sfx: onSfx, vibrate: onVibrate, end: onEnd }
    });
    applyHeroSkin();
    for (var i = 0; i < view.buttons.length; i++) view.buttons[i].pressed = false;
    show(el.start, false);
    show(el.pause, false);
    show(el.result, false);
    show(el.rewardStart, false);
    show(el.rewardPause, false);
    show(el.rewardResult, false);
    rank.open = false;
    rank.token++;
    show(el.rankScreen, false);
    show(el.rankStartBtn, false);
    show(el.rankResultBtn, false);
    state = 'playing';
    view.hideHud = false;
    last = 0;
    acc = 0;
    endTimer = 0;
    pendingSummary = null;
    var visibleH = view.h / view.scale;
    view.camY = Math.max(0, Math.min(CFG.world.h - visibleH, game.player.y - visibleH * 0.6));
    Bridge.setKeepScreenOn(true);
    startLoop();
  }

  function onSfx(name) {
    Sfx.play(name);
  }

  function onVibrate(type) {
    Bridge.vibrate(type);
  }

  function onEnd(summary) {
    pendingSummary = summary;
    endTimer = 1.4;
  }

  function showResult() {
    var s = pendingSummary;
    if (!s) return;
    state = 'result';
    stopLoop();
    releaseInputs();
    Bridge.setKeepScreenOn(false);
    var win = s.result === 'win';
    el.resultTitle.textContent = win ? '胜利' : '失败';
    el.resultTitle.classList.toggle('is-lose', !win);
    el.resultSub.textContent = (win ? '你摧毁了敌方水晶' : '我方水晶被摧毁') + ' · ' + s.difficulty + '难度 · 对手 ' + s.enemyName;
    var items = [
      ['用时', Engine.fmtTime(s.time)], ['击杀', String(s.kills)], ['阵亡', String(s.deaths)],
      ['等级', 'Lv.' + s.level], ['推塔', s.towersDown + ' / 2'], ['评分', String(s.score)]
    ];
    var html = '';
    for (var i = 0; i < items.length; i++) {
      html += '<div class="stat"><dd>' + items[i][1] + '</dd><dt>' + items[i][0] + '</dt></div>';
    }
    el.resultStats.innerHTML = html;
    if (win) {
      records.wins++;
      if (!records.fastestWin || s.time < records.fastestWin) records.fastestWin = s.time;
    } else {
      records.losses++;
    }
    if (s.kills > records.mostKills) records.mostKills = s.kills;
    Bridge.setStorage(RECORD_KEY, JSON.stringify(records));
    renderRecord();
    show(el.result, true);
    el.shareBtn.classList.add('is-hidden');
    Bridge.canShare().then(function (ok) {
      el.shareBtn.classList.toggle('is-hidden', !ok);
    });
    refreshRewardEntries();
    refreshRankEntries();
    submitMatchScore(s);
  }

  function pauseGame() {
    if (state !== 'playing') return;
    state = 'paused';
    stopLoop();
    releaseInputs();
    Bridge.setKeepScreenOn(false);
    el.pauseInfo.textContent = game ? (Engine.fmtTime(game.time) + ' · 击杀 ' + game.player.kills + ' · 阵亡 ' + game.player.deaths) : '';
    show(el.pause, true);
    refreshRewardEntries();
  }

  function resumeGame() {
    if (state !== 'paused') return;
    Sfx.unlock();
    Sfx.play('click');
    show(el.pause, false);
    state = 'playing';
    last = 0;
    Bridge.setKeepScreenOn(true);
    startLoop();
  }

  function releaseInputs() {
    pointers = {};
    movePointerId = null;
    keys = {};
    view.joystick.active = false;
    view.joystick.kx = 0;
    view.joystick.ky = 0;
    for (var i = 0; i < view.buttons.length; i++) view.buttons[i].pressed = false;
    if (game) {
      var inp = game.player.input;
      inp.mx = 0;
      inp.my = 0;
      inp.attackHeld = false;
    }
  }

  /* ---------- 主循环 ---------- */

  function startLoop() {
    if (rafId) return;
    rafId = global.requestAnimationFrame(frame);
  }

  function stopLoop() {
    if (rafId) {
      global.cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  function frame(now) {
    rafId = global.requestAnimationFrame(frame);
    if (state !== 'playing' || !game) return;
    var dt = (now - last) / 1000;
    last = now;
    if (!(dt > 0)) dt = 0;
    if (dt > 0.1) dt = 0.1;
    monitor(dt);
    acc += dt;
    var steps = 0;
    syncInput();
    while (acc >= STEP && steps < 5) {
      game.update(STEP);
      acc -= STEP;
      steps++;
    }
    if (steps >= 5) acc = 0;
    updateCamera(dt);
    Render.draw(ctx, game, view);
    if (endTimer > 0) {
      endTimer -= dt;
      if (endTimer <= 0) showResult();
    }
  }

  function monitor(dt) {
    if (dt < 0.004) return;
    perf.acc += dt;
    perf.n++;
    if (perf.n < 120) return;
    var avg = perf.acc / perf.n;
    perf.acc = 0;
    perf.n = 0;
    /* 连续掉帧时逐级降低清晰度，保证操作流畅 */
    if (avg > 0.045 && quality.dprCap > 1) {
      quality.dprCap = quality.dprCap > 1.5 ? 1.5 : 1;
      resize();
    }
  }

  function updateCamera(dt) {
    var visibleH = view.h / view.scale;
    var target = game.player.y - visibleH * 0.6;
    target = Math.max(0, Math.min(CFG.world.h - visibleH, target));
    var k = 1 - Math.pow(0.002, dt);
    view.camY += (target - view.camY) * k;
  }

  function syncInput() {
    var inp = game.player.input;
    var j = view.joystick;
    if (j.active) {
      inp.mx = j.kx / j.r;
      inp.my = j.ky / j.r;
    } else {
      var mx = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
      var my = (keys.down ? 1 : 0) - (keys.up ? 1 : 0);
      var m = Math.sqrt(mx * mx + my * my);
      inp.mx = m > 0 ? mx / m : 0;
      inp.my = m > 0 ? my / m : 0;
    }
    var hero = game.player.hero;
    view.buttons[0].cd = 0;
    view.buttons[0].ready = true;
    view.buttons[1].cd = game.player.skillACd;
    view.buttons[1].cdMax = hero.skillA.cd;
    view.buttons[1].ready = game.player.skillACd <= 0 && game.player.alive;
    view.buttons[2].cd = game.player.skillBCd;
    view.buttons[2].cdMax = hero.skillB.cd;
    view.buttons[2].ready = game.player.skillBCd <= 0 && game.player.alive;
  }

  /* ---------- 输入 ---------- */

  function hitButton(x, y) {
    for (var i = 0; i < view.buttons.length; i++) {
      var b = view.buttons[i];
      var dx = x - b.x, dy = y - b.y;
      if (dx * dx + dy * dy <= (b.r + 10) * (b.r + 10)) return i;
    }
    return -1;
  }

  function pressButton(index, down) {
    var b = view.buttons[index];
    b.pressed = down;
    if (state !== 'playing' || !game) return;
    var inp = game.player.input;
    if (b.kind === 'attack') inp.attackHeld = down;
    else if (down) {
      if (b.kind === 'skillA') inp.skillA = true;
      else inp.skillB = true;
    }
  }

  function onDown(id, x, y) {
    /* 顶部暂停按钮 */
    var pdx = x - (view.w - 40), pdy = y - (view.contentTop + 38);
    if (state === 'playing' && pdx * pdx + pdy * pdy <= 30 * 30) {
      pointers[id] = { type: 'ui' };
      pauseGame();
      return;
    }
    var bi = hitButton(x, y);
    if (bi >= 0) {
      pointers[id] = { type: 'btn', btn: bi };
      pressButton(bi, true);
      return;
    }
    if (state !== 'playing' || y < view.contentTop + 100) return;
    if (movePointerId !== null) return;
    movePointerId = id;
    pointers[id] = { type: 'move' };
    var j = view.joystick;
    j.active = true;
    j.ox = x;
    j.oy = y;
    j.kx = 0;
    j.ky = 0;
  }

  function onMove(id, x, y) {
    var p = pointers[id];
    if (!p || p.type !== 'move') return;
    var j = view.joystick;
    var dx = x - j.ox, dy = y - j.oy;
    var d = Math.sqrt(dx * dx + dy * dy);
    /* 手指超出摇杆范围时，摇杆底座跟随手指移动 */
    if (d > j.r) {
      j.ox += dx / d * (d - j.r);
      j.oy += dy / d * (d - j.r);
      dx = x - j.ox;
      dy = y - j.oy;
      d = j.r;
    }
    j.kx = dx;
    j.ky = dy;
  }

  function onUp(id) {
    var p = pointers[id];
    if (!p) return;
    delete pointers[id];
    if (p.type === 'btn') pressButton(p.btn, false);
    else if (id === movePointerId) {
      movePointerId = null;
      view.joystick.active = false;
      view.joystick.kx = 0;
      view.joystick.ky = 0;
    }
  }

  function bindPointer() {
    if (typeof global.PointerEvent === 'function') {
      canvas.addEventListener('pointerdown', function (ev) {
        ev.preventDefault();
        Sfx.unlock();
        if (canvas.setPointerCapture) {
          try { canvas.setPointerCapture(ev.pointerId); } catch (err) { /* 忽略 */ }
        }
        onDown(ev.pointerId, ev.clientX, ev.clientY);
      });
      canvas.addEventListener('pointermove', function (ev) {
        if (!pointers[ev.pointerId]) return;
        ev.preventDefault();
        onMove(ev.pointerId, ev.clientX, ev.clientY);
      });
      function endPointer(ev) {
        onUp(ev.pointerId);
      }
      canvas.addEventListener('pointerup', endPointer);
      canvas.addEventListener('pointercancel', endPointer);
      return;
    }
    /* 不支持 Pointer Events 时的触摸 + 鼠标兜底 */
    canvas.addEventListener('touchstart', function (ev) {
      ev.preventDefault();
      Sfx.unlock();
      for (var i = 0; i < ev.changedTouches.length; i++) {
        var t = ev.changedTouches[i];
        onDown('t' + t.identifier, t.clientX, t.clientY);
      }
    }, { passive: false });
    canvas.addEventListener('touchmove', function (ev) {
      ev.preventDefault();
      for (var i = 0; i < ev.changedTouches.length; i++) {
        var t = ev.changedTouches[i];
        onMove('t' + t.identifier, t.clientX, t.clientY);
      }
    }, { passive: false });
    function touchEnd(ev) {
      ev.preventDefault();
      for (var i = 0; i < ev.changedTouches.length; i++) onUp('t' + ev.changedTouches[i].identifier);
    }
    canvas.addEventListener('touchend', touchEnd, { passive: false });
    canvas.addEventListener('touchcancel', touchEnd, { passive: false });
    var mouseDown = false;
    canvas.addEventListener('mousedown', function (ev) {
      ev.preventDefault();
      Sfx.unlock();
      mouseDown = true;
      onDown('m', ev.clientX, ev.clientY);
    });
    canvas.addEventListener('mousemove', function (ev) {
      if (mouseDown) onMove('m', ev.clientX, ev.clientY);
    });
    function mouseEnd() {
      if (!mouseDown) return;
      mouseDown = false;
      onUp('m');
    }
    global.addEventListener('mouseup', mouseEnd);
    canvas.addEventListener('contextmenu', function (ev) { ev.preventDefault(); });
  }

  function bindKeys() {
    var map = {
      KeyW: 'up', ArrowUp: 'up', KeyS: 'down', ArrowDown: 'down',
      KeyA: 'left', ArrowLeft: 'left', KeyD: 'right', ArrowRight: 'right',
      KeyJ: 'attack', Space: 'attack', KeyK: 'skillA', KeyL: 'skillB'
    };
    doc.addEventListener('keydown', function (ev) {
      var k = map[ev.code];
      if (!k) return;
      ev.preventDefault();
      if (k === 'skillA' || k === 'skillB') {
        if (!keys[k] && game && state === 'playing') game.player.input[k] = true;
      }
      keys[k] = true;
    });
    doc.addEventListener('keyup', function (ev) {
      var k = map[ev.code];
      if (!k) return;
      keys[k] = false;
    });
  }

  /* ---------- 事件绑定与启动 ---------- */

  function bindUi() {
    el.heroPicker.addEventListener('click', function (ev) {
      var card = ev.target.closest ? ev.target.closest('.hero-card') : null;
      if (!card) return;
      var idx = Number(card.getAttribute('data-hero'));
      if (!CFG.heroes[idx]) return;
      Sfx.unlock();
      Sfx.play('click');
      settings.heroIndex = idx;
      applySettingsToUi();
      if (state === 'start') drawStartScene();
      saveSettings();
    });
    el.diffPicker.addEventListener('click', function (ev) {
      var btn = ev.target.closest ? ev.target.closest('.seg-btn') : null;
      if (!btn) return;
      var idx = Number(btn.getAttribute('data-diff'));
      if (!CFG.difficulties[idx]) return;
      Sfx.unlock();
      Sfx.play('click');
      settings.difficultyIndex = idx;
      applySettingsToUi();
      saveSettings();
    });
    el.startBtn.addEventListener('click', function () {
      if (state !== 'start') return;
      startMatch();
    });
    el.resumeBtn.addEventListener('click', resumeGame);
    el.restartBtn.addEventListener('click', function () {
      Sfx.play('click');
      startMatch();
    });
    el.quitBtn.addEventListener('click', function () {
      Sfx.play('click');
      showStart();
    });
    el.soundBtn.addEventListener('click', function () {
      Sfx.unlock();
      settings.sound = !settings.sound;
      Sfx.setEnabled(settings.sound);
      Sfx.play('click');
      el.soundBtn.textContent = '音效：' + (settings.sound ? '开' : '关');
      saveSettings();
    });
    el.againBtn.addEventListener('click', function () {
      Sfx.play('click');
      startMatch();
    });
    el.homeBtn.addEventListener('click', function () {
      Sfx.play('click');
      showStart();
    });
    el.shareBtn.addEventListener('click', function () {
      Bridge.shareCard();
    });
    el.rewardStart.addEventListener('click', onRewardClick);
    el.rewardPause.addEventListener('click', onRewardClick);
    el.rewardResult.addEventListener('click', onRewardClick);
    el.rankStartBtn.addEventListener('click', openRank);
    el.rankResultBtn.addEventListener('click', openRank);
    el.rankCloseBtn.addEventListener('click', function () {
      Sfx.play('click');
      closeRank();
    });
    el.rankTabs.addEventListener('click', function (ev) {
      var tab = ev.target.closest ? ev.target.closest('.rank-tab') : null;
      if (!tab) return;
      var period = tab.getAttribute('data-period');
      if (!period || period === rank.period) return;
      Sfx.play('click');
      loadRank(period, 0);
    });
    doc.addEventListener('visibilitychange', function () {
      if (doc.hidden) {
        if (state === 'playing') pauseGame();
      } else {
        last = 0;
      }
    });
    global.addEventListener('resize', resize);
    global.addEventListener('orientationchange', function () { setTimeout(resize, 200); });
  }

  function boot() {
    try {
      if (!ctx) throw new Error('canvas 2d unavailable');
      bindUi();
      bindPointer();
      bindKeys();
      resize();
      drawAvatars();
      applySettingsToUi();
      loadSaved();
      readInsets();
      el.startBtn.disabled = false;
      el.status.textContent = '准备就绪，点击开始对战';
      /* 允许容器在用户关闭小工具时展示赞赏挽留（是否展示由客户端决定） */
      Bridge.setCloseRetention(true);
      refreshRewardEntries();
      Bridge.rankSupported().then(function (ok) {
        rank.supported = !!ok;
        refreshRankEntries();
      });
      global.__canyon = {
        state: function () { return state; },
        game: function () { return game; },
        start: function () { if (state === 'start') startMatch(); },
        pause: pauseGame,
        resume: resumeGame,
        toStart: showStart
      };
    } catch (err) {
      el.status.textContent = '启动失败，请退出后重新打开';
      el.startBtn.disabled = true;
    }
  }

  if (doc.readyState === 'loading') {
    doc.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})(window);
