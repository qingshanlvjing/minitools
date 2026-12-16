/* 疾风环道 · 主程序：界面、输入、镜头、HUD、特效、成绩 */
(function (global) {
  'use strict';
  var Track = global.RaceTrack, Sim = global.RaceSim, Sfx = global.RaceSfx, Xhs = global.XhsBridge;

  function $(id) { return document.getElementById(id); }
  function show(el) { el.classList.remove('is-hidden'); }
  function hide(el) { el.classList.add('is-hidden'); }
  function wrapAngle(a) {
    while (a > Math.PI) a -= 2 * Math.PI;
    while (a < -Math.PI) a += 2 * Math.PI;
    return a;
  }
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function rgb(c) { return 'rgb(' + Math.round(c[0] * 255) + ',' + Math.round(c[1] * 255) + ',' + Math.round(c[2] * 255) + ')'; }

  var COLOR_NAMES = ['烈焰红', '电光蓝', '明黄', '珍珠白', '翠绿', '橙色', '魅紫', '曜石黑'];
  var KEY_SETTINGS = 'gale.settings.v1', KEY_RECORD = 'gale.record.v1';
  var H = 1 / 120;
  var CAMS = [
    { name: '追尾', dist: 6.4, height: 2.5, lead: 4 },
    { name: '远景', dist: 9.6, height: 3.8, lead: 5 },
    { name: '车头', hood: true }
  ];
  var QUALITY = ['auto', 'low', 'high'];
  var QUALITY_LABEL = { auto: '画质：自动', low: '画质：流畅', high: '画质：高清' };

  var settings = { color: 0, diff: 1, laps: 3, autoGas: true, sound: true, quality: 'auto' };
  var record = { bestLap: 0, bestScore: 0, bestPos: 0, races: 0 };
  var state = 'boot', pausedFrom = 'racing';
  var sim = new Sim();
  var R = null, els = {};
  var view = { ex: 0, ey: 3, ez: 0, tx: 0, ty: 0, tz: 0, fov: 1, fx: 0, fz: 0, fh: 0, lens: 0 };
  var cam = { yaw: 0, mode: 0, orbit: 0.6, shake: 0, fov: 1 };
  var keys = {}, touch = { left: false, right: false, gas: false, brake: false, nitro: false };
  var input = { steer: 0, throttle: 0, brake: 0, nitro: false };
  var acc = 0, lastTs = 0, raf = 0, running = false;
  var hud = { ctx: null, w: 0, h: 0, dpr: 1, top: 0, map: null, cx: 0, cz: 0, span: 1 };
  var flash = { text: '', sub: '', t: 0 };
  var countdown = { t: 0, lights: 0, hold: 1 };
  var wrongT = 0, wrongBeep = false, stuckT = 0, finishT = 0, resultShown = false, colorsKey = '';
  var perf = { frames: 0, time: 0, slow: 0, level: 0, warm: 0 };
  var rank = { ok: false, hidden: false, period: 'all', cache: {}, lastSubmit: 0 };
  var rewardOk = false, shareOk = false, toastTimer = 0;

  /* ---------- 存储 ---------- */

  function mergeInto(target, src, keys) {
    if (!src || typeof src !== 'object') return;
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i], v = src[k];
      if (typeof v === typeof target[k] && (typeof v !== 'number' || isFinite(v))) target[k] = v;
    }
  }

  function loadAll() {
    return Promise.all([Xhs.getStorage(KEY_SETTINGS), Xhs.getStorage(KEY_RECORD)]).then(function (res) {
      var failed = false;
      if (res[0].status === 'ok') {
        try { mergeInto(settings, JSON.parse(res[0].data), ['color', 'diff', 'laps', 'autoGas', 'sound', 'quality']); } catch (err) { /* 用默认值 */ }
      } else if (res[0].status === 'fail') failed = true;
      if (res[1].status === 'ok') {
        try { mergeInto(record, JSON.parse(res[1].data), ['bestLap', 'bestScore', 'bestPos', 'races']); } catch (err2) { /* 用默认值 */ }
      } else if (res[1].status === 'fail') failed = true;
      if (failed) toast('读取本地记录失败，本次先使用默认设置');
    });
  }

  function save(key, obj) { Xhs.setStorage(key, JSON.stringify(obj)); }
  function saveSettings() { save(KEY_SETTINGS, settings); }
  function saveRecord() { save(KEY_RECORD, record); }

  function toast(msg) {
    els.toast.textContent = msg;
    show(els.toast);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { hide(els.toast); }, 2400);
  }

  /* ---------- 界面状态 ---------- */

  function buildColorPicker() {
    var box = els.colorPicker, i, b;
    for (i = 0; i < Sim.COLORS.length; i++) {
      b = document.createElement('button');
      b.type = 'button';
      b.className = 'swatch';
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-label', COLOR_NAMES[i]);
      b.style.background = rgb(Sim.COLORS[i]);
      b.setAttribute('data-color', String(i));
      box.appendChild(b);
    }
  }

  function setSeg(container, attr, value) {
    var list = container.querySelectorAll('.seg-btn');
    for (var i = 0; i < list.length; i++) {
      var on = list[i].getAttribute(attr) === String(value);
      list[i].classList.toggle('is-active', on);
      if (list[i].getAttribute('role') === 'radio') list[i].setAttribute('aria-checked', on ? 'true' : 'false');
    }
  }

  function applySettings() {
    setSeg(els.colorPicker, 'data-color', settings.color);
    els.colorName.textContent = COLOR_NAMES[settings.color] || '';
    setSeg(els.diffPicker, 'data-diff', settings.diff);
    setSeg(els.lapPicker, 'data-laps', settings.laps);
    els.optAutoGas.classList.toggle('is-active', settings.autoGas);
    els.optAutoGas.setAttribute('aria-pressed', settings.autoGas ? 'true' : 'false');
    els.optSound.classList.toggle('is-active', settings.sound);
    els.optSound.setAttribute('aria-pressed', settings.sound ? 'true' : 'false');
    els.optQuality.textContent = QUALITY_LABEL[settings.quality] || QUALITY_LABEL.auto;
    els.soundBtn.textContent = settings.sound ? '音效：开' : '音效：关';
    Sfx.setEnabled(settings.sound);
    if (settings.quality === 'low') { perf.level = 2; R.setQuality(2); }
    else if (settings.quality === 'high') { perf.level = 0; R.setQuality(0); }
    else { perf.level = 0; R.setQuality(0); }
    updateGasButton();
  }

  function updateGasButton() {
    if (settings.autoGas) hide(els.btnGas); else show(els.btnGas);
  }

  function updateRecordText() {
    if (!record.bestLap) {
      els.record.textContent = '还没有成绩，跑一场试试';
      return;
    }
    els.record.textContent = '历史最快圈 ' + fmtTime(record.bestLap) +
      (record.bestPos ? ' · 最佳名次 第 ' + record.bestPos + ' 名' : '') +
      (record.bestScore ? ' · 最高评分 ' + record.bestScore : '');
  }

  function updateRankEntries() {
    var on = rank.ok && !rank.hidden;
    if (on) { show(els.rankStartBtn); show(els.rankResultBtn); }
    else { hide(els.rankStartBtn); hide(els.rankResultBtn); }
  }

  function updateRewardEntries() {
    if (rewardOk) { show(els.rewardStart); show(els.rewardPause); show(els.rewardResult); }
    else { hide(els.rewardStart); hide(els.rewardPause); hide(els.rewardResult); }
  }

  function fmtTime(t) {
    if (!t || !isFinite(t)) return '--';
    var m = Math.floor(t / 60), s = t - m * 60;
    return m + ':' + (s < 10 ? '0' : '') + s.toFixed(2);
  }

  function lapNo() { return clamp(sim.player.lap + 1, 1, sim.laps); }

  /* ---------- 比赛流程 ---------- */

  function resetSim() {
    sim.reset({ diff: settings.diff, playerColor: settings.color, laps: settings.laps, seed: (Date.now() % 100000) + 1 });
    var key = '';
    for (var i = 0; i < sim.cars.length; i++) key += sim.cars[i].color.join(',') + '|';
    if (key !== colorsKey) { colorsKey = key; R.setCars(sim.cars.map(function (c) { return c.color; })); }
    R.clearFx();
    acc = 0;
  }

  function toMenu() {
    state = 'menu';
    hide(els.controls); hide(els.topBtns); hide(els.pauseScreen); hide(els.resultScreen); hide(els.rankScreen);
    show(els.startScreen);
    resetSim();
    cam.orbit = 0.6;
    Sfx.silence();
    Xhs.setKeepScreenOn(false);
    updateRecordText();
  }

  function startRace() {
    Sfx.unlock();
    Sfx.resume();
    resetSim();
    hide(els.startScreen); hide(els.resultScreen); hide(els.pauseScreen); hide(els.rankScreen);
    show(els.controls); show(els.topBtns);
    updateGasButton();
    state = 'countdown';
    countdown.t = 0; countdown.lights = 0; countdown.hold = 0.6 + Math.random() * 0.9;
    wrongT = 0; wrongBeep = false; stuckT = 0; finishT = 0; resultShown = false; flash.t = 0;
    cam.yaw = sim.player.heading; cam.shake = 0;
    perf.frames = 0; perf.time = 0; perf.slow = 0; perf.warm = 0;
    Xhs.setKeepScreenOn(true);
    Sfx.play('click');
  }

  function updateCountdown(dt) {
    countdown.t += dt;
    var n = Math.min(5, Math.floor(countdown.t / 0.75) + 1);
    if (n > countdown.lights) { countdown.lights = n; Sfx.play('beep'); }
    if (countdown.t > 0.75 * 5 + countdown.hold) {
      state = 'racing';
      sim.phase = 'racing';
      Sfx.play('go');
      flashText('出发！', '', 1.1);
    }
  }

  function pause() {
    if (state !== 'racing' && state !== 'countdown') return;
    pausedFrom = state;
    state = 'paused';
    Sfx.silence();
    els.pauseInfo.textContent = '第 ' + lapNo() + ' / ' + sim.laps + ' 圈 · 第 ' + sim.player.place + ' 名 · ' + fmtTime(sim.time);
    show(els.pauseScreen);
    Xhs.setKeepScreenOn(false);
  }

  function resume() {
    if (state !== 'paused') return;
    hide(els.pauseScreen);
    state = pausedFrom;
    lastTs = 0;
    Sfx.resume();
    Xhs.setKeepScreenOn(true);
  }

  function resetCar() {
    if (state !== 'racing') return;
    sim.respawn(sim.player);
    stuckT = 0;
    toast('已回到赛道');
  }

  function cycleCamera() {
    cam.mode = (cam.mode + 1) % CAMS.length;
    toast('视角：' + CAMS[cam.mode].name);
  }

  function readInput() {
    var left = keys.left || touch.left, right = keys.right || touch.right;
    var brake = keys.brake || touch.brake, gas = keys.gas || touch.gas;
    input.steer = (right ? 1 : 0) - (left ? 1 : 0);
    input.brake = brake ? 1 : 0;
    input.throttle = settings.autoGas ? (brake ? 0 : 1) : (gas ? 1 : 0);
    input.nitro = !!(keys.nitro || touch.nitro);
  }

  function flashText(text, sub, dur) {
    flash.text = text; flash.sub = sub || ''; flash.t = dur || 2;
  }

  function checkPlayerState(dt) {
    var p = sim.player, i = p.ti;
    var along = p.vx * Track.tx[i] + p.vz * Track.tz[i];
    if (along < -3) wrongT += dt; else { wrongT = 0; wrongBeep = false; }
    if (wrongT > 1.2 && !wrongBeep) { wrongBeep = true; Sfx.play('wrong'); }
    if (Math.abs(p.speed) < 0.8 && (input.throttle > 0.5 || input.brake > 0.5)) stuckT += dt; else stuckT = 0;
    if (stuckT > 3.5) { sim.respawn(p); stuckT = 0; toast('已回到赛道'); }
    if (sim.time > 600) {
      p.finished = true; p.finishTime = sim.time; p.auto = true;
      sim.phase = 'finished';
      onPlayerFinish();
    }
  }

  function processEvents() {
    var ev = sim.events, p = sim.player;
    for (var i = 0; i < ev.length; i++) {
      var e = ev[i];
      if (e.type === 'shift') { if (e.car === p) Sfx.play('shift'); }
      else if (e.type === 'nitro') { if (e.car === p) Sfx.play('nitro'); }
      else if (e.type === 'hit') {
        sparks(e.x, 0.5, e.z, e.k);
        if (e.car === p) {
          Sfx.play('hit', e.k);
          Xhs.vibrate(e.k > 0.5 ? 'heavy' : 'medium');
          cam.shake = Math.max(cam.shake, 0.25 + e.k * 0.5);
        }
      } else if (e.type === 'bump') {
        sparks(e.x, 0.5, e.z, e.k);
        if (e.a === p || e.b === p) {
          Sfx.play('bump', e.k);
          Xhs.vibrate('light');
          cam.shake = Math.max(cam.shake, 0.15 + e.k * 0.3);
        }
      } else if (e.type === 'lap') { if (e.car === p) onPlayerLap(e); }
      else if (e.type === 'finish') { if (e.car === p) onPlayerFinish(); }
    }
    ev.length = 0;
  }

  function onPlayerLap(e) {
    var p = sim.player, sub = fmtTime(e.time);
    Sfx.play('lap');
    if (!record.bestLap || e.time < record.bestLap) { record.bestLap = e.time; sub += ' · 刷新历史最快圈'; }
    else if (e.best) sub += ' · 本场最快';
    if (e.lap === sim.laps - 1) flashText('最后一圈', sub, 2.4);
    else flashText('第 ' + (e.lap + 1) + ' 圈', sub, 2.4);
    void p;
  }

  function onPlayerFinish() {
    state = 'finished';
    finishT = 0;
    resultShown = false;
    Sfx.play('finish');
    flashText('完赛', '第 ' + sim.player.place + ' 名', 2.2);
  }

  function showResult() {
    resultShown = true;
    var p = sim.player, sc = sim.score();
    Xhs.setKeepScreenOn(false);
    Sfx.silence();
    hide(els.controls); hide(els.topBtns);

    record.races++;
    var newScore = sc.total > record.bestScore;
    if (newScore) record.bestScore = sc.total;
    if (!record.bestPos || sc.place < record.bestPos) record.bestPos = sc.place;
    saveRecord();
    updateRecordText();

    els.resultTitle.textContent = sc.place === 1 ? '冠军！' : '第 ' + sc.place + ' 名';
    els.resultSub.textContent = Sim.DIFFS[settings.diff].name + ' · ' + sim.laps + ' 圈' + (newScore && record.races > 1 ? ' · 刷新最高评分' : '');
    var box = els.resultStats;
    box.textContent = '';
    var rows = [
      ['总用时', fmtTime(p.finishTime), ''],
      ['最快圈', fmtTime(p.bestLap), ''],
      ['综合评分', String(sc.total), 'is-total'],
      ['名次分', String(sc.pos), ''],
      ['用时分', String(sc.time), ''],
      ['最快圈分', String(sc.lap), '']
    ];
    for (var i = 0; i < rows.length; i++) {
      var d = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd');
      if (rows[i][2]) d.className = rows[i][2];
      dt.textContent = rows[i][0];
      dd.textContent = rows[i][1];
      d.appendChild(dt); d.appendChild(dd);
      box.appendChild(d);
    }
    if (shareOk) show(els.shareBtn); else hide(els.shareBtn);
    show(els.resultScreen);
    submitScore(sc.total);
  }

  /* ---------- 排行榜 ---------- */

  function submitScore(score) {
    if (!rank.ok || rank.hidden) return;
    var now = Date.now();
    if (now - rank.lastSubmit < 5000) return;
    rank.lastSubmit = now;
    Xhs.submitScore(score).then(function (res) {
      if (res.ok) { rank.cache = {}; return; }
      if (res.code === 1005) { rank.hidden = true; updateRankEntries(); }
    });
  }

  function rankRow(no, name, score, me) {
    var row = document.createElement('div'), a = document.createElement('span'), b = document.createElement('span'), c = document.createElement('span');
    row.className = 'rank-row' + (me ? ' is-me' : '');
    a.className = 'rank-no'; a.textContent = String(no);
    b.className = 'rank-name'; b.textContent = name;
    c.className = 'rank-score'; c.textContent = String(score);
    row.appendChild(a); row.appendChild(b); row.appendChild(c);
    return row;
  }

  function rankMessage(text) {
    els.rankBody.textContent = '';
    var d = document.createElement('div');
    d.className = 'rank-empty';
    d.textContent = text;
    els.rankBody.appendChild(d);
  }

  function renderRank(entry) {
    var list = entry.list || [], box = els.rankBody, i;
    box.textContent = '';
    if (!list.length) { rankMessage('还没有人上榜，跑一场抢占第一'); return; }
    for (i = 0; i < list.length; i++) {
      var it = list[i] || {};
      box.appendChild(rankRow(it.rank || i + 1, it.nickname || '小红薯', it.score === undefined ? '-' : it.score, false));
    }
  }

  function loadMine(period) {
    Xhs.getMyRank(period).then(function (res) {
      if (!res.ok) { els.rankMine.textContent = ''; return; }
      var d = res.data || {};
      if (d.status === 'EXACT') els.rankMine.textContent = '我的排名：第 ' + d.rank + ' 名 · ' + d.score + ' 分';
      else if (d.status === 'OVER_LIMIT') els.rankMine.textContent = '我的排名：500 名以外';
      else if (d.status === 'NO_SCORE') els.rankMine.textContent = '本期还没有成绩';
      else els.rankMine.textContent = '还没有参与排行，跑一场即可上榜';
    });
  }

  function fetchRank(period, attempt) {
    Xhs.getRankList(period).then(function (res) {
      if (res.ok) {
        var list = (res.data && res.data.data) || [];
        rank.cache[period] = { at: Date.now(), list: list };
        renderRank(rank.cache[period]);
        loadMine(period);
        return;
      }
      if (res.code === 2002 && attempt < 3) {
        setTimeout(function () { fetchRank(period, attempt + 1); }, [500, 1000, 2000][attempt]);
        return;
      }
      if (res.code === 1005) {
        rank.hidden = true;
        updateRankEntries();
        rankMessage('排行榜未授权，入口已隐藏');
        return;
      }
      rankMessage('排行榜暂时加载不出来，请稍后再试');
    });
  }

  function loadRank(period) {
    rank.period = period;
    var tabs = els.rankTabs.querySelectorAll('.rank-tab');
    for (var i = 0; i < tabs.length; i++) tabs[i].classList.toggle('is-active', tabs[i].getAttribute('data-period') === period);
    els.rankMine.textContent = '';
    var cached = rank.cache[period];
    if (cached && Date.now() - cached.at < 45000) { renderRank(cached); loadMine(period); return; }
    rankMessage('加载中…');
    fetchRank(period, 0);
  }

  function openRank() {
    if (!rank.ok || rank.hidden) return;
    Sfx.play('click');
    show(els.rankScreen);
    loadRank(rank.period);
  }

  /* ---------- 平台能力 ---------- */

  function initPlatform() {
    Xhs.readContentTop().then(function (top) {
      if (typeof top === 'number' && top > 0) {
        document.documentElement.style.setProperty('--content-top', (top + 4) + 'px');
        hud.top = top + 4;
      }
    });
    Xhs.rankSupported().then(function (ok) { rank.ok = ok; updateRankEntries(); });
    Xhs.canReward().then(function (ok) {
      rewardOk = ok;
      updateRewardEntries();
      if (ok) Xhs.setCloseRetention(true);
    });
    Xhs.canShare().then(function (ok) { shareOk = ok; });
  }

  function doReward() {
    Xhs.reward().then(function (r) {
      if (r.ok) toast('感谢支持！');
      else if (r.timeout) toast('赞赏面板没有响应，请稍后再试');
      else toast('未完成赞赏');
    });
  }

  function doShare() {
    Xhs.shareCard().then(function (r) {
      if (r.ok) return;
      if (r.code === 15503) toast('今天的分享次数已用完');
      else if (r.code === 15502) toast('当前窗口不支持分享');
      else toast('分享未完成');
    });
  }

  /* ---------- 特效与声音 ---------- */

  function sparks(x, y, z, k) {
    if (R.mode !== 'webgl' || R.fxLevel === 0) return;
    var P = R.particles, n = Math.round(4 + k * 10);
    for (var i = 0; i < n; i++) {
      P.spawn(x, y, z, (Math.random() - 0.5) * 9, 1 + Math.random() * 4, (Math.random() - 0.5) * 9,
        0.25 + Math.random() * 0.35, 0.1, 0, 1, 0.75, 0.25, 1, 14);
    }
  }

  function updateEffects(dt) {
    var P = R.particles, cars = sim.cars, p = sim.player, i;
    var fxOn = R.mode === 'webgl' && R.fxLevel > 0, rate = R.fxLevel >= 2 ? 1 : 0.5;
    for (i = 0; i < cars.length; i++) {
      var c = cars[i];
      var fx = Math.cos(c.heading), fz = Math.sin(c.heading), rx = -fz, rz = fx;
      var bx = c.x - fx * 1.35, bz = c.z - fz * 1.35;
      var lx = bx - rx * 0.85, lz = bz - rz * 0.85, qx = bx + rx * 0.85, qz = bz + rz * 0.85;
      if (fxOn) {
        var ddx = c.x - p.x, ddz = c.z - p.z, near = ddx * ddx + ddz * ddz < 8100;
        var skid = (c.slip > 3.2 && c.surface !== 2) || (c.brakeLight && c.speed > 24 && Math.abs(c.steer) > 0.35);
        if (skid) {
          if (c.hasWheel) { R.skid(c.wlx, c.wlz, lx, lz, 0.15, 0.4); R.skid(c.wrx, c.wrz, qx, qz, 0.15, 0.4); }
          var smoke = c.slip > 4.2 || c.drifting || c.isPlayer;
          if (smoke && near && Math.random() < 0.22 * rate) P.spawn(lx, 0.15, lz, c.vx * 0.25, 0.4, c.vz * 0.25, 0.45, 0.26, 0.9, 0.95, 0.95, 0.95, 0.16, -0.4);
          if (smoke && near && Math.random() < 0.22 * rate) P.spawn(qx, 0.15, qz, c.vx * 0.25, 0.4, c.vz * 0.25, 0.45, 0.26, 0.9, 0.95, 0.95, 0.95, 0.16, -0.4);
        } else if (c.surface === 2 && Math.abs(c.speed) > 8 && near && Math.random() < 0.25 * rate) {
          P.spawn(bx, 0.15, bz, c.vx * 0.25, 0.6, c.vz * 0.25, 0.5, 0.32, 0.9, 0.55, 0.5, 0.35, 0.22, -0.3);
        }
        if (c.nitroOn && near && Math.random() < 0.8 * rate) {
          P.spawn(c.x - fx * 2.45, 0.42, c.z - fz * 2.45, c.vx * 0.6 - fx * 3, 0.2, c.vz * 0.6 - fz * 3, 0.22, 0.3, -0.6, 0.45, 0.75, 1, 0.9, 0);
        }
      }
      c.wlx = lx; c.wlz = lz; c.wrx = qx; c.wrz = qz; c.hasWheel = true;
    }
    P.update(dt);
  }

  function updateAudio() {
    var on = state === 'racing' || state === 'countdown' || state === 'finished';
    var p = sim.player, best = null, bd = 1e9, i;
    Sfx.setEngine(p.rpm, on ? p.input.throttle : 0, on);
    for (i = 0; i < sim.cars.length; i++) {
      var c = sim.cars[i];
      if (c === p) continue;
      var dx = c.x - p.x, dz = c.z - p.z, d2 = dx * dx + dz * dz;
      if (d2 < bd) { bd = d2; best = c; }
    }
    if (best && on) Sfx.setOther(best.rpm, Math.sqrt(bd), true); else Sfx.setOther(0, 0, false);
    Sfx.setSqueal(on ? clamp((p.slip - 1.5) / 5, 0, 1) : 0);
    Sfx.setWind(on ? Math.abs(p.speed) : 0);
    Sfx.setNitro(on && p.nitroOn);
  }

  /* ---------- 镜头 ---------- */

  function updateCamera(dt) {
    var p = sim.player, portrait = hud.w < hud.h;
    if (state === 'menu' || state === 'boot') {
      /* 镜头在车后方小幅摆动，水平看向前方，并用镜头平移把赛车放到界面之上的可见区域 */
      var a = p.heading + Math.PI + Math.sin(cam.orbit) * 0.3;
      view.ex = p.x + Math.cos(a) * 9; view.ez = p.z + Math.sin(a) * 9; view.ey = 1.9;
      view.tx = view.ex - Math.cos(a) * 30; view.ty = 4.0; view.tz = view.ez - Math.sin(a) * 30;
      view.fov = portrait ? 1.15 : 0.8;
      view.lens = portrait ? -0.6 : -0.2;
      view.fx = p.x; view.fz = p.z; view.fh = p.heading;
      return;
    }
    var m = CAMS[cam.mode], spd = Math.max(0, p.speed);
    view.lens = 0;
    var beta = spd > 6 ? Math.atan2(p.vLat, p.speed) : 0;
    cam.yaw += wrapAngle(p.heading + beta * 0.45 - cam.yaw) * Math.min(1, dt * 6);
    var fxv = Math.cos(cam.yaw), fzv = Math.sin(cam.yaw);
    var shake = cam.shake + (spd / 80) * (spd / 80) * 0.035;
    var jx = (Math.random() - 0.5) * shake * 0.3, jy = (Math.random() - 0.5) * shake * 0.2;
    if (m.hood) {
      var hx = Math.cos(p.heading), hz = Math.sin(p.heading);
      view.ex = p.x + hx * 0.35; view.ey = 1.08 + jy; view.ez = p.z + hz * 0.35;
      view.tx = view.ex + hx * 20; view.ty = 0.95; view.tz = view.ez + hz * 20;
    } else {
      var dist = m.dist + spd * 0.012, height = m.height + (portrait ? 0.5 : 0);
      view.ex = p.x - fxv * dist + jx; view.ey = height + jy; view.ez = p.z - fzv * dist;
      view.tx = p.x + fxv * m.lead; view.ty = 0.9; view.tz = p.z + fzv * m.lead;
    }
    cam.shake = Math.max(0, cam.shake - dt * 1.8);
    var target = (portrait ? 1.22 : 0.92) + Math.min(0.22, spd / 80 * 0.16) + (p.nitroOn ? 0.08 : 0);
    cam.fov += (target - cam.fov) * Math.min(1, dt * 4);
    view.fov = cam.fov;
    view.fx = p.x; view.fz = p.z; view.fh = p.heading;
  }

  /* ---------- HUD ---------- */

  function txt(c, s, x, y, font, color, align) {
    c.font = font;
    c.textAlign = align || 'left';
    c.textBaseline = 'alphabetic';
    c.lineJoin = 'round';
    c.lineWidth = 3;
    c.strokeStyle = 'rgba(0,0,0,0.55)';
    c.strokeText(s, x, y);
    c.fillStyle = color;
    c.fillText(s, x, y);
  }

  function mapPt(x, z) {
    return [0.5 + (x - hud.cx) / hud.span * 0.84, 0.5 + (z - hud.cz) / hud.span * 0.84];
  }

  function buildMap(size) {
    var cv = document.createElement('canvas'), px = Math.round(size * hud.dpr), i;
    cv.width = px; cv.height = px;
    var g = cv.getContext('2d');
    g.lineJoin = 'round';
    g.beginPath();
    for (i = 0; i < Track.n; i += 2) {
      var q = mapPt(Track.px[i], Track.pz[i]);
      if (i === 0) g.moveTo(q[0] * px, q[1] * px); else g.lineTo(q[0] * px, q[1] * px);
    }
    g.closePath();
    g.strokeStyle = 'rgba(0,0,0,0.5)'; g.lineWidth = 6 * hud.dpr; g.stroke();
    g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 2.6 * hud.dpr; g.stroke();
    var s0 = mapPt(Track.px[0], Track.pz[0]);
    g.fillStyle = '#ffcf6b';
    g.fillRect(s0[0] * px - 1.5 * hud.dpr, s0[1] * px - 4 * hud.dpr, 3 * hud.dpr, 8 * hud.dpr);
    hud.map = cv;
  }

  function resizeHud() {
    var cv = els.hud, w = cv.clientWidth, h = cv.clientHeight;
    if (!w || !h) return;
    var dpr = Math.min(global.devicePixelRatio || 1, 2);
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) {
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    }
    hud.w = w; hud.h = h; hud.dpr = dpr;
    var u = Math.max(0.85, Math.min(1.5, Math.min(w, h) / 390));
    buildMap(Math.round(92 * u));
  }

  function drawHud() {
    var c = hud.ctx;
    if (!c || !hud.w) return;
    var W = hud.w, Hh = hud.h;
    c.setTransform(hud.dpr, 0, 0, hud.dpr, 0, 0);
    c.clearRect(0, 0, W, Hh);
    if (resultShown) return;
    if (state !== 'racing' && state !== 'countdown' && state !== 'finished') return;
    var p = sim.player, i;
    var u = Math.max(0.85, Math.min(1.5, Math.min(W, Hh) / 390));
    var top = hud.top + 8, portrait = W < Hh, SANS = ' sans-serif';

    /* 名次、圈数、计时 */
    txt(c, String(p.place), 16, top + 42 * u, 'italic 900 ' + Math.round(44 * u) + 'px' + SANS, '#ffffff', 'left');
    txt(c, '/ ' + sim.cars.length, 16 + 31 * u, top + 42 * u, '700 ' + Math.round(15 * u) + 'px' + SANS, 'rgba(255,255,255,0.85)', 'left');
    txt(c, '第 ' + lapNo() + ' / ' + sim.laps + ' 圈', 16, top + 64 * u, '600 ' + Math.round(14 * u) + 'px' + SANS, 'rgba(255,255,255,0.9)', 'left');
    var tx = W * 0.45;
    txt(c, fmtTime(state === 'finished' ? p.finishTime : sim.time), tx, top + 26 * u, '700 ' + Math.round(21 * u) + 'px' + SANS, '#ffffff', 'center');
    txt(c, p.bestLap ? '最快圈 ' + fmtTime(p.bestLap) : '最快圈 --', tx, top + 46 * u, '600 ' + Math.round(12 * u) + 'px' + SANS, 'rgba(255,255,255,0.8)', 'center');

    /* 小地图 */
    var ms = Math.round(92 * u), mx = W - ms - 12, my = top + 56 * u;
    if (hud.map) c.drawImage(hud.map, mx, my, ms, ms);
    for (i = 0; i < sim.cars.length; i++) {
      var car = sim.cars[i];
      if (car === p) continue;
      var q = mapPt(car.x, car.z);
      c.beginPath();
      c.arc(mx + q[0] * ms, my + q[1] * ms, 2.4 * u, 0, 6.2832);
      c.fillStyle = rgb(car.color);
      c.fill();
    }
    var qp = mapPt(p.x, p.z);
    c.beginPath();
    c.arc(mx + qp[0] * ms, my + qp[1] * ms, 3.8 * u, 0, 6.2832);
    c.fillStyle = rgb(p.color);
    c.fill();
    c.lineWidth = 1.6;
    c.strokeStyle = '#ffffff';
    c.stroke();

    /* 车速、档位、转速、氮气 */
    var cx = W / 2, by = portrait ? Hh - 132 * u : top + 130 * u;
    var bw = 150 * u, bh = 6 * u;
    c.fillStyle = 'rgba(0,0,0,0.45)';
    c.fillRect(cx - bw / 2, by - 60 * u, bw, bh);
    var rf = clamp((p.rpm - 1000) / 7200, 0, 1);
    c.fillStyle = rf > 0.86 ? '#ff3b30' : (rf > 0.7 ? '#ffcc33' : '#ffffff');
    c.fillRect(cx - bw / 2, by - 60 * u, bw * rf, bh);
    txt(c, String(Math.round(Math.abs(p.speed) * 3.6)), cx, by, 'italic 900 ' + Math.round(52 * u) + 'px' + SANS, '#ffffff', 'center');
    txt(c, 'km/h', cx, by + 16 * u, '700 ' + Math.round(12 * u) + 'px' + SANS, 'rgba(255,255,255,0.85)', 'center');
    var gear = p.speed < -0.5 ? 'R' : (state === 'countdown' ? 'N' : String(p.gear));
    txt(c, gear, cx - 64 * u, by - 8 * u, '900 ' + Math.round(30 * u) + 'px' + SANS, '#ffcf6b', 'center');
    txt(c, '档', cx - 64 * u, by + 12 * u, '600 ' + Math.round(11 * u) + 'px' + SANS, 'rgba(255,255,255,0.75)', 'center');
    c.fillStyle = 'rgba(0,0,0,0.45)';
    c.fillRect(cx - bw / 2, by + 24 * u, bw, 5 * u);
    c.fillStyle = p.nitroOn ? '#c8f0ff' : '#58c7ff';
    c.fillRect(cx - bw / 2, by + 24 * u, bw * clamp(p.nitro, 0, 1), 5 * u);
    txt(c, '转速', cx, by - 65 * u, '600 ' + Math.round(10 * u) + 'px' + SANS, 'rgba(255,255,255,0.7)', 'center');
    txt(c, '氮气', cx, by + 42 * u, '600 ' + Math.round(10 * u) + 'px' + SANS, 'rgba(255,255,255,0.7)', 'center');
    if (p.nitroOn) txt(c, '氮气', cx + 64 * u, by - 10 * u, '800 ' + Math.round(15 * u) + 'px' + SANS, '#c8f0ff', 'center');
    else if (p.drifting) txt(c, '漂移', cx + 64 * u, by - 10 * u, '800 ' + Math.round(15 * u) + 'px' + SANS, '#ffcf6b', 'center');
    else if (p.draft > 0.15) txt(c, '尾流', cx + 64 * u, by - 10 * u, '800 ' + Math.round(15 * u) + 'px' + SANS, '#8fd0ff', 'center');

    /* 发车灯 */
    if (state === 'countdown') {
      var ly = Hh * 0.3, lr = 13 * u, gap = 34 * u;
      for (i = 0; i < 5; i++) {
        c.beginPath();
        c.arc(W / 2 + (i - 2) * gap, ly, lr, 0, 6.2832);
        c.fillStyle = i < countdown.lights ? '#ff2d2d' : 'rgba(20,20,22,0.82)';
        c.fill();
        c.lineWidth = 2;
        c.strokeStyle = 'rgba(255,255,255,0.6)';
        c.stroke();
      }
    }

    /* 提示文字 */
    if (flash.t > 0) {
      c.globalAlpha = Math.min(1, flash.t / 0.3);
      txt(c, flash.text, W / 2, Hh * 0.36, 'italic 900 ' + Math.round(36 * u) + 'px' + SANS, '#ffffff', 'center');
      if (flash.sub) txt(c, flash.sub, W / 2, Hh * 0.36 + 26 * u, '700 ' + Math.round(16 * u) + 'px' + SANS, '#ffcf6b', 'center');
      c.globalAlpha = 1;
    }
    if (wrongT > 1.2 && state === 'racing') {
      txt(c, '逆行！请掉头', W / 2, Hh * 0.48, '900 ' + Math.round(26 * u) + 'px' + SANS, '#ff3b30', 'center');
    }
  }

  /* ---------- 主循环 ---------- */

  function update(dt) {
    if (state === 'menu' || state === 'boot') { cam.orbit += dt * 0.22; return; }
    if (state === 'paused') return;
    if (state === 'countdown') { updateCountdown(dt); return; }
    readInput();
    acc += dt;
    var n = 0;
    while (acc >= H && n < 10) {
      sim.setInput(input.steer, input.throttle, input.brake, input.nitro);
      sim.step(H);
      acc -= H;
      n++;
    }
    if (n === 10) acc = 0;
    processEvents();
    updateEffects(dt);
    if (state === 'racing') checkPlayerState(dt);
    if (flash.t > 0) flash.t -= dt;
    if (state === 'finished') {
      finishT += dt;
      if (finishT > 1.8 && !resultShown) showResult();
    }
  }

  function render(dt) {
    updateCamera(dt);
    R.frame(view, sim.cars);
    drawHud();
  }

  function perfTick(dt) {
    if (state !== 'racing' && state !== 'countdown') { perf.frames = 0; perf.time = 0; return; }
    perf.frames++; perf.time += dt;
    if (perf.time < 2) return;
    var fps = perf.frames / perf.time;
    perf.frames = 0; perf.time = 0;
    if (settings.quality !== 'auto' || R.mode !== 'webgl') return;
    if (perf.warm < 1) { perf.warm++; return; }
    if (fps < 25) perf.slow++; else perf.slow = 0;
    if (perf.slow >= 2 && perf.level < 2) {
      perf.level++; perf.slow = 0;
      R.setQuality(perf.level);
      toast('已自动降低画质以保证流畅');
    } else if (perf.slow >= 3 && perf.level >= 2 && fps < 14) {
      R.useFallback();
      toast('已切换为俯视模式');
    }
  }

  function frame(ts) {
    if (!running) return;
    raf = requestAnimationFrame(frame);
    var dt = lastTs ? (ts - lastTs) / 1000 : 0.016;
    lastTs = ts;
    if (dt < 0 || dt > 0.25) dt = 0.016; else if (dt > 0.1) dt = 0.1;
    update(dt);
    updateAudio();
    render(dt);
    perfTick(dt);
  }

  function startLoop() {
    if (running) return;
    running = true;
    lastTs = 0;
    raf = requestAnimationFrame(frame);
  }

  function stopLoop() {
    running = false;
    cancelAnimationFrame(raf);
  }

  /* ---------- 渲染器回调 ---------- */

  function onLost(count) {
    if (count >= 2) {
      R.useFallback();
      toast('3D 画面无法恢复，已切换为俯视模式');
    } else {
      toast('画面已暂停，正在恢复…');
    }
  }

  function onRestored() { toast('画面已恢复'); }

  function onFail() {
    R.useFallback();
    toast('已切换为俯视模式');
  }

  /* ---------- 事件绑定 ---------- */

  function bindControls() {
    var layer = els.controls, pts = {};
    var btns = { left: els.btnLeft, right: els.btnRight, gas: els.btnGas, brake: els.btnBrake, nitro: els.btnNitro };
    var names = ['left', 'right', 'gas', 'brake', 'nitro'];
    function evaluate() {
      var st = { left: false, right: false, gas: false, brake: false, nitro: false };
      for (var id in pts) {
        var pt = pts[id];
        for (var k = 0; k < names.length; k++) {
          var el = btns[names[k]];
          if (el.classList.contains('is-hidden')) continue;
          var r = el.getBoundingClientRect();
          if (pt.x >= r.left - 6 && pt.x <= r.right + 6 && pt.y >= r.top - 6 && pt.y <= r.bottom + 6) st[names[k]] = true;
        }
      }
      for (var j = 0; j < names.length; j++) {
        touch[names[j]] = st[names[j]];
        btns[names[j]].classList.toggle('is-down', st[names[j]]);
      }
    }
    function drop(e) {
      if (pts[e.pointerId]) { delete pts[e.pointerId]; evaluate(); }
    }
    layer.addEventListener('pointerdown', function (e) {
      pts[e.pointerId] = { x: e.clientX, y: e.clientY };
      try { layer.setPointerCapture(e.pointerId); } catch (err) { /* 忽略 */ }
      evaluate();
      if (e.preventDefault) e.preventDefault();
    });
    layer.addEventListener('pointermove', function (e) {
      if (pts[e.pointerId]) { pts[e.pointerId].x = e.clientX; pts[e.pointerId].y = e.clientY; evaluate(); }
    });
    layer.addEventListener('pointerup', drop);
    layer.addEventListener('pointercancel', drop);
    layer.addEventListener('lostpointercapture', drop);
  }

  function bindKeys() {
    global.addEventListener('keydown', function (e) {
      var k = e.key;
      if (k === 'ArrowLeft' || k === 'a' || k === 'A') keys.left = true;
      else if (k === 'ArrowRight' || k === 'd' || k === 'D') keys.right = true;
      else if (k === 'ArrowUp' || k === 'w' || k === 'W') keys.gas = true;
      else if (k === 'ArrowDown' || k === 's' || k === 'S' || k === ' ') keys.brake = true;
      else if (k === 'Shift' || k === 'n' || k === 'N') keys.nitro = true;
      else if (k === 'Escape' || k === 'p' || k === 'P') { if (state === 'paused') resume(); else pause(); }
      else if (k === 'c' || k === 'C') cycleCamera();
      else if (k === 'r' || k === 'R') resetCar();
      else return;
      if (e.preventDefault) e.preventDefault();
    });
    global.addEventListener('keyup', function (e) {
      var k = e.key;
      if (k === 'ArrowLeft' || k === 'a' || k === 'A') keys.left = false;
      else if (k === 'ArrowRight' || k === 'd' || k === 'D') keys.right = false;
      else if (k === 'ArrowUp' || k === 'w' || k === 'W') keys.gas = false;
      else if (k === 'ArrowDown' || k === 's' || k === 'S' || k === ' ') keys.brake = false;
      else if (k === 'Shift' || k === 'n' || k === 'N') keys.nitro = false;
    });
    global.addEventListener('blur', function () {
      keys = {};
    });
  }

  function bindUi() {
    els.startBtn.addEventListener('click', startRace);
    els.colorPicker.addEventListener('click', function (e) {
      var t = e.target, v = t.getAttribute && t.getAttribute('data-color');
      if (v === null || v === undefined) return;
      settings.color = clamp(parseInt(v, 10) || 0, 0, Sim.COLORS.length - 1);
      applySettings(); saveSettings();
      if (state === 'menu') resetSim();
    });
    els.diffPicker.addEventListener('click', function (e) {
      var v = e.target.getAttribute && e.target.getAttribute('data-diff');
      if (v === null || v === undefined) return;
      settings.diff = clamp(parseInt(v, 10) || 0, 0, 2);
      applySettings(); saveSettings();
    });
    els.lapPicker.addEventListener('click', function (e) {
      var v = e.target.getAttribute && e.target.getAttribute('data-laps');
      if (v === null || v === undefined) return;
      settings.laps = clamp(parseInt(v, 10) || 3, 1, 9);
      applySettings(); saveSettings();
    });
    els.optAutoGas.addEventListener('click', function () {
      settings.autoGas = !settings.autoGas;
      applySettings(); saveSettings();
    });
    els.optSound.addEventListener('click', function () {
      settings.sound = !settings.sound;
      applySettings(); saveSettings();
    });
    els.optQuality.addEventListener('click', function () {
      settings.quality = QUALITY[(QUALITY.indexOf(settings.quality) + 1) % QUALITY.length];
      applySettings(); saveSettings();
    });
    els.soundBtn.addEventListener('click', function () {
      settings.sound = !settings.sound;
      applySettings(); saveSettings();
    });
    els.pauseBtn.addEventListener('click', pause);
    els.resumeBtn.addEventListener('click', resume);
    els.restartBtn.addEventListener('click', startRace);
    els.quitBtn.addEventListener('click', toMenu);
    els.againBtn.addEventListener('click', startRace);
    els.homeBtn.addEventListener('click', toMenu);
    els.camBtn.addEventListener('click', cycleCamera);
    els.resetBtn.addEventListener('click', resetCar);
    els.shareBtn.addEventListener('click', doShare);
    els.rankStartBtn.addEventListener('click', openRank);
    els.rankResultBtn.addEventListener('click', openRank);
    els.rankCloseBtn.addEventListener('click', function () { hide(els.rankScreen); });
    els.rankTabs.addEventListener('click', function (e) {
      var v = e.target.getAttribute && e.target.getAttribute('data-period');
      if (v) loadRank(v);
    });
    els.rewardStart.addEventListener('click', doReward);
    els.rewardPause.addEventListener('click', doReward);
    els.rewardResult.addEventListener('click', doReward);

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        if (state === 'racing' || state === 'countdown') pause();
        stopLoop();
        Sfx.suspend();
      } else {
        lastTs = 0;
        startLoop();
        Sfx.resume();
      }
    });
    global.addEventListener('resize', resizeHud);
    global.addEventListener('orientationchange', resizeHud);
    bindControls();
    bindKeys();
  }

  /* ---------- 启动 ---------- */

  function boot() {
    var ids = ['glCanvas', 'fbCanvas', 'hud', 'topBtns', 'controls', 'btnLeft', 'btnRight', 'btnGas', 'btnBrake', 'btnNitro',
      'startScreen', 'colorPicker', 'colorName', 'diffPicker', 'lapPicker', 'optAutoGas', 'optSound', 'optQuality',
      'startBtn', 'status', 'record', 'rankStartBtn', 'rewardStart', 'pauseScreen', 'pauseInfo', 'resumeBtn', 'restartBtn',
      'quitBtn', 'soundBtn', 'rewardPause', 'resultScreen', 'resultTitle', 'resultSub', 'resultStats', 'againBtn', 'homeBtn',
      'shareBtn', 'rankResultBtn', 'rewardResult', 'toast', 'rankScreen', 'rankTabs', 'rankBody', 'rankMine', 'rankCloseBtn',
      'pauseBtn', 'camBtn', 'resetBtn'];
    for (var i = 0; i < ids.length; i++) els[ids[i]] = $(ids[i]);
    els.toast.classList.add('is-hidden');

    R = new global.RaceRenderer({ gl: els.glCanvas, fb: els.fbCanvas, onLost: onLost, onRestored: onRestored, onFail: onFail });
    hud.ctx = els.hud.getContext('2d');
    var minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for (i = 0; i < Track.n; i++) {
      minX = Math.min(minX, Track.px[i]); maxX = Math.max(maxX, Track.px[i]);
      minZ = Math.min(minZ, Track.pz[i]); maxZ = Math.max(maxZ, Track.pz[i]);
    }
    hud.cx = (minX + maxX) / 2; hud.cz = (minZ + maxZ) / 2;
    hud.span = Math.max(maxX - minX, maxZ - minZ);
    buildColorPicker();

    loadAll().then(function () {
      var ok = false;
      try { ok = R.init(); } catch (err) { ok = false; }
      if (!ok) {
        R.useFallback();
        toast('当前环境不支持 3D 画面，已切换为俯视模式');
      }
      applySettings();
      resetSim();
      bindUi();
      resizeHud();
      state = 'menu';
      els.status.textContent = '';
      els.startBtn.disabled = false;
      updateRecordText();
      startLoop();
      initPlatform();
    });
  }

  global.RaceGame = {
    sim: sim,
    renderer: function () { return R; },
    state: function () { return state; },
    start: startRace,
    skipCountdown: function () { if (state === 'countdown') countdown.t = 99; },
    autopilot: function (on) { sim.player.auto = !!on; }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})(window);
