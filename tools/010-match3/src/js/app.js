/* 果冻消消乐 · 交互、动画与绘制。
   目标 WebView 基线 Chrome 61：只使用 ES2017 及更早语法，绘制全部用 Canvas 2D。 */
(function (global) {
  'use strict';

  var doc = document;
  var G = global.MatchGame;
  var Bridge = global.XhsBridge;
  var Sfx = global.MatchSfx;

  var SIZE = G.SIZE;
  var MOVES_PER_ROUND = 30;
  var BASE_POINT = 10;
  var BEST_KEY = 'm3_best_v1';
  var SETTINGS_KEY = 'm3_settings_v1';

  var el = {};
  var canvas = null;
  var ctx = null;

  var cells = [];
  var score = 0;
  var moves = MOVES_PER_ROUND;
  var best = 0;
  var combo = 0;
  var selected = -1;
  var state = 'start'; /* start | playing | busy | over */
  var tweens = [];
  var toastTimer = null;
  var lastFrame = 0;
  var rafId = 0;
  var startAt = 0;
  var drag = null;
  var round = 0; /* 局数令牌：重开时让上一局未完成的动画流程自动作废 */

  var view = { side: 0, cell: 0, dpr: 1, topInset: 0 };
  var settings = { sound: true, music: true };

  /* ---------- 工具 ---------- */

  function byId(id) { return doc.getElementById(id); }

  function show(node, visible) {
    if (!node) return;
    if (visible) node.classList.remove('is-hidden');
    else node.classList.add('is-hidden');
  }

  function wait(ms) {
    return new Promise(function (resolve) { setTimeout(resolve, ms); });
  }

  function easeOutCubic(p) { return 1 - Math.pow(1 - p, 3); }

  /* ---------- 补间动画 ---------- */

  function tween(obj, to, dur, delay, done) {
    var from = {};
    for (var key in to) {
      if (to.hasOwnProperty(key)) from[key] = obj[key];
    }
    tweens.push({
      obj: obj,
      from: from,
      to: to,
      t: -(delay || 0) / 1000,
      dur: Math.max(0.001, (dur || 200) / 1000),
      done: done || null
    });
  }

  function updateTweens(dt) {
    for (var i = tweens.length - 1; i >= 0; i--) {
      var tw = tweens[i];
      tw.t += dt;
      if (tw.t < 0) continue;
      var p = Math.min(1, tw.t / tw.dur);
      var e = easeOutCubic(p);
      for (var key in tw.to) {
        if (tw.to.hasOwnProperty(key)) {
          tw.obj[key] = tw.from[key] + (tw.to[key] - tw.from[key]) * e;
        }
      }
      if (p >= 1) {
        tweens.splice(i, 1);
        if (tw.done) {
          try { tw.done(); } catch (err) { /* 忽略 */ }
        }
      }
    }
  }

  /* ---------- 布局 ---------- */

  function layout() {
    if (!canvas || !el.stage) return;
    var rect = el.stage.getBoundingClientRect();
    var cs = global.getComputedStyle(el.stage);
    var padX = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
    var padY = (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0);
    var availW = Math.max(120, rect.width - padX - 2);
    var availH = Math.max(120, rect.height - padY - 2);
    var side = Math.min(availW, availH);
    var dpr = Math.min(global.devicePixelRatio || 1, 2);
    view.side = side;
    view.cell = side / SIZE;
    view.dpr = dpr;
    canvas.style.width = side + 'px';
    canvas.style.height = side + 'px';
    canvas.width = Math.round(side * dpr);
    canvas.height = Math.round(side * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function readInsets() {
    Bridge.readContentTop().then(function (top) {
      if (typeof top === 'number' && top >= 0) {
        view.topInset = top + 4;
        doc.documentElement.style.setProperty('--content-top', (top + 4) + 'px');
        layout();
      }
    });
  }

  /* ---------- 绘制 ---------- */

  function roundRectPath(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  var GEM = [
    { base: '#ff5d73', light: '#ffc3cd', dark: '#c93a52', shape: 'circle' },
    { base: '#ff9f45', light: '#ffd3a3', dark: '#c96f1f', shape: 'diamond' },
    { base: '#ffd93d', light: '#fff0a6', dark: '#c9a316', shape: 'star' },
    { base: '#4ed07a', light: '#b6f2c9', dark: '#2b9450', shape: 'square' },
    { base: '#4aa8ff', light: '#b7dbff', dark: '#1f6fb8', shape: 'hex' },
    { base: '#b072ff', light: '#dfc4ff', dark: '#7a3fc0', shape: 'heart' }
  ];

  function gemPath(shape, r) {
    var i, a, x, y;
    ctx.beginPath();
    if (shape === 'circle') {
      ctx.arc(0, 0, r * 0.92, 0, Math.PI * 2);
      ctx.closePath();
      return;
    }
    if (shape === 'diamond') {
      ctx.moveTo(0, -r);
      ctx.lineTo(r * 0.84, 0);
      ctx.lineTo(0, r);
      ctx.lineTo(-r * 0.84, 0);
      ctx.closePath();
      return;
    }
    if (shape === 'star') {
      for (i = 0; i < 10; i++) {
        a = -Math.PI / 2 + i * Math.PI / 5;
        var rr = i % 2 === 0 ? r : r * 0.48;
        x = Math.cos(a) * rr;
        y = Math.sin(a) * rr;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      return;
    }
    if (shape === 'square') {
      var s = r * 0.86;
      var rad = r * 0.3;
      ctx.moveTo(-s + rad, -s);
      ctx.lineTo(s - rad, -s);
      ctx.quadraticCurveTo(s, -s, s, -s + rad);
      ctx.lineTo(s, s - rad);
      ctx.quadraticCurveTo(s, s, s - rad, s);
      ctx.lineTo(-s + rad, s);
      ctx.quadraticCurveTo(-s, s, -s, s - rad);
      ctx.lineTo(-s, -s + rad);
      ctx.quadraticCurveTo(-s, -s, -s + rad, -s);
      ctx.closePath();
      return;
    }
    if (shape === 'hex') {
      for (i = 0; i < 6; i++) {
        a = -Math.PI / 2 + i * Math.PI / 3;
        x = Math.cos(a) * r * 0.94;
        y = Math.sin(a) * r * 0.94;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      return;
    }
    /* heart */
    ctx.moveTo(0, r * 0.82);
    ctx.bezierCurveTo(-r * 1.15, -r * 0.12, -r * 0.62, -r * 0.98, 0, -r * 0.42);
    ctx.bezierCurveTo(r * 0.62, -r * 0.98, r * 1.15, -r * 0.12, 0, r * 0.82);
    ctx.closePath();
  }

  function drawGem(px, py, r, type, scale, alpha) {
    if (alpha <= 0.02 || scale <= 0.02) return;
    var gem = GEM[type] || GEM[0];
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(px, py);
    ctx.scale(scale, scale);
    gemPath(gem.shape, r);

    var grad = ctx.createLinearGradient(-r * 0.5, -r * 0.7, r * 0.5, r * 0.8);
    grad.addColorStop(0, gem.light);
    grad.addColorStop(0.55, gem.base);
    grad.addColorStop(1, gem.dark);
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.lineWidth = Math.max(1, r * 0.07);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse ? ctx.ellipse(-r * 0.26, -r * 0.34, r * 0.26, r * 0.17, -0.5, 0, Math.PI * 2)
      : ctx.arc(-r * 0.26, -r * 0.34, r * 0.2, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.fill();
    ctx.restore();
  }

  function draw() {
    if (!ctx) return;
    var side = view.side;
    var cell = view.cell;
    ctx.clearRect(0, 0, side, side);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
    roundRectPath(0, 0, side, side, cell * 0.4);
    ctx.fill();

    var pulse = 1 + Math.sin((Date.now() - startAt) / 220) * 0.045;

    for (var y = 0; y < SIZE; y++) {
      for (var x = 0; x < SIZE; x++) {
        var cellObj = cells[G.idx(x, y)];
        var gx = x * cell + cell / 2;
        var gy = y * cell + cell / 2;

        if (!cellObj) {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
          roundRectPath(x * cell + cell * 0.1, y * cell + cell * 0.1, cell * 0.8, cell * 0.8, cell * 0.22);
          ctx.fill();
          continue;
        }

        var px = gx + cellObj.vx * cell;
        var py = gy + cellObj.vy * cell;

        if (selected === G.idx(x, y)) {
          ctx.save();
          ctx.globalAlpha = 0.9;
          ctx.strokeStyle = '#ffd166';
          ctx.lineWidth = Math.max(2, cell * 0.06);
          ctx.beginPath();
          ctx.arc(px, py, cell * 0.42 * pulse, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        drawGem(px, py, cell * 0.36, cellObj.t, cellObj.scale, cellObj.alpha);
      }
    }
  }

  function tick(now) {
    var dt = lastFrame ? Math.min(0.05, (now - lastFrame) / 1000) : 0.016;
    lastFrame = now;
    updateTweens(dt);
    draw();
    rafId = global.requestAnimationFrame(tick);
  }

  /* ---------- HUD ---------- */

  function updateHud() {
    el.scoreVal.textContent = String(score);
    el.bestVal.textContent = String(Math.max(best, score));
    el.movesVal.textContent = String(Math.max(0, moves));
    if (moves <= 5) el.movesVal.classList.add('is-low');
    else el.movesVal.classList.remove('is-low');
  }

  function toast(text) {
    el.toast.textContent = text;
    show(el.toast, true);
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { show(el.toast, false); }, 1400);
  }

  /* ---------- 回合流程 ---------- */

  function startGame() {
    round++;
    cells = G.createBoard();
    score = 0;
    moves = MOVES_PER_ROUND;
    combo = 0;
    selected = -1;
    drag = null;
    tweens = [];
    state = 'playing';
    show(el.startScreen, false);
    show(el.resultScreen, false);
    updateHud();
  }

  function finish() {
    state = 'over';
    if (score > best) {
      best = score;
      Bridge.setStorage(BEST_KEY, String(best));
      el.startRecord.textContent = '最高分 ' + best;
    }
    updateHud();
    el.resultScore.textContent = String(score);
    el.resultSub.textContent = '最高分 ' + best;
    el.resultTip.textContent = score >= 3000 ? '太强了，果冻大师！'
      : (score >= 1500 ? '手感不错，再冲一把' : '多凑连锁，分数会更高');
    show(el.resultScreen, true);
    Sfx.play('finish');
  }

  function afterResolve() {
    combo = 0;
    if (moves <= 0) {
      finish();
      return;
    }
    if (!G.hasMove(cells)) {
      toast('没有可消的了，自动洗牌');
      Sfx.play('shuffle');
      G.shuffleBoard(cells);
      for (var i = 0; i < cells.length; i++) {
        cells[i].scale = 0.2;
        tween(cells[i], { scale: 1 }, 220, (i % SIZE) * 12);
      }
      wait(300).then(function () {
        state = 'playing';
      });
      return;
    }
    state = 'playing';
  }

  function resolveLoop() {
    var token = round;
    var matched = G.findMatches(cells);
    if (!matched.length) {
      afterResolve();
      return Promise.resolve();
    }
    combo++;
    var gain = Math.round(matched.length * BASE_POINT * (1 + (combo - 1) * 0.5));
    score += gain;
    updateHud();
    if (combo > 1) {
      Sfx.play('combo');
      toast('连击 ×' + combo + '　+' + gain);
    } else {
      Sfx.play('match');
    }

    for (var i = 0; i < matched.length; i++) {
      var target = cells[matched[i]];
      if (target) tween(target, { scale: 0, alpha: 0 }, 150);
    }

    return wait(170).then(function () {
      if (token !== round) return;
      for (var j = 0; j < matched.length; j++) cells[matched[j]] = null;
      var result = G.collapse(cells);
      var longest = 0;
      for (var k = 0; k < result.falls.length; k++) {
        var fall = result.falls[k];
        var dur = Math.min(420, 130 + fall.dist * 45);
        if (dur > longest) longest = dur;
        if (!fall.spawn) fall.cell.vy = -fall.dist;
        tween(fall.cell, { vy: 0 }, dur);
      }
      return wait(longest + 40);
    }).then(function () {
      if (token !== round) return;
      return resolveLoop();
    });
  }

  function attemptSwap(a, b) {
    if (state !== 'playing') return;
    var ax = a % SIZE;
    var ay = Math.floor(a / SIZE);
    var bx = b % SIZE;
    var by = Math.floor(b / SIZE);
    if (Math.abs(ax - bx) + Math.abs(ay - by) !== 1) return;
    if (!cells[a] || !cells[b]) return;

    state = 'busy';
    selected = -1;
    Sfx.play('swap');
    var token = round;

    var dx = bx - ax;
    var dy = by - ay;
    var ca = cells[a];
    var cb = cells[b];

    G.swapTypes(cells, a, b);
    ca.vx = -dx;
    ca.vy = -dy;
    cb.vx = dx;
    cb.vy = dy;
    tween(ca, { vx: 0, vy: 0 }, 130);
    tween(cb, { vx: 0, vy: 0 }, 130);

    wait(150).then(function () {
      if (token !== round) return;
      var matched = G.findMatches(cells);
      if (!matched.length) {
        G.swapTypes(cells, a, b);
        ca.vx = dx;
        ca.vy = dy;
        cb.vx = -dx;
        cb.vy = -dy;
        tween(ca, { vx: 0, vy: 0 }, 130);
        tween(cb, { vx: 0, vy: 0 }, 130);
        Sfx.play('invalid');
        return wait(160).then(function () {
          if (token !== round) return;
          state = 'playing';
        });
      }
      moves--;
      combo = 0;
      updateHud();
      return wait(30).then(function () {
        if (token !== round) return;
        return resolveLoop();
      });
    });
  }

  /* ---------- 输入 ---------- */

  function cellFromPoint(clientX, clientY) {
    var rect = canvas.getBoundingClientRect();
    var x = clientX - rect.left;
    var y = clientY - rect.top;
    if (x < 0 || y < 0 || x > rect.width || y > rect.height) return -1;
    var col = Math.floor(x / (rect.width / SIZE));
    var row = Math.floor(y / (rect.height / SIZE));
    if (col < 0 || row < 0 || col >= SIZE || row >= SIZE) return -1;
    return G.idx(col, row);
  }

  function handleTap(index) {
    if (state !== 'playing') return;
    if (index < 0) {
      selected = -1;
      return;
    }
    if (selected < 0) {
      selected = index;
      Sfx.play('click');
      return;
    }
    if (selected === index) {
      selected = -1;
      return;
    }
    var sx = selected % SIZE;
    var sy = Math.floor(selected / SIZE);
    var tx = index % SIZE;
    var ty = Math.floor(index / SIZE);
    if (Math.abs(sx - tx) + Math.abs(sy - ty) === 1) {
      attemptSwap(selected, index);
    } else {
      selected = index;
      Sfx.play('click');
    }
  }

  function handleDragMove(clientX, clientY) {
    if (!drag || drag.swapped) return;
    var dx = clientX - drag.x;
    var dy = clientY - drag.y;
    if (Math.abs(dx) < 14 && Math.abs(dy) < 14) return;
    var from = drag.index;
    var col = from % SIZE;
    var row = Math.floor(from / SIZE);
    var target;
    if (Math.abs(dx) > Math.abs(dy)) {
      target = dx > 0 ? G.idx(col + 1, row) : G.idx(col - 1, row);
      if (dx > 0 && col + 1 >= SIZE) return;
      if (dx < 0 && col - 1 < 0) return;
    } else {
      target = dy > 0 ? G.idx(col, row + 1) : G.idx(col, row - 1);
      if (dy > 0 && row + 1 >= SIZE) return;
      if (dy < 0 && row - 1 < 0) return;
    }
    drag.swapped = true;
    selected = -1;
    attemptSwap(from, target);
  }

  function bindInput() {
    if (typeof global.PointerEvent === 'function') {
      canvas.addEventListener('pointerdown', function (ev) {
        ev.preventDefault();
        Sfx.unlock();
        var index = cellFromPoint(ev.clientX, ev.clientY);
        drag = { index: index, x: ev.clientX, y: ev.clientY, swapped: false, tap: true };
        if (canvas.setPointerCapture) {
          try { canvas.setPointerCapture(ev.pointerId); } catch (err) { /* 忽略 */ }
        }
      });
      canvas.addEventListener('pointermove', function (ev) {
        if (!drag) return;
        ev.preventDefault();
        handleDragMove(ev.clientX, ev.clientY);
      });
      function endPointer(ev) {
        if (!drag) return;
        ev.preventDefault();
        var wasTap = !drag.swapped;
        var index = drag.index;
        drag = null;
        if (wasTap) handleTap(index);
      }
      canvas.addEventListener('pointerup', endPointer);
      canvas.addEventListener('pointercancel', function () { drag = null; });
      return;
    }

    canvas.addEventListener('touchstart', function (ev) {
      ev.preventDefault();
      Sfx.unlock();
      var t = ev.changedTouches[0];
      if (!t) return;
      drag = { index: cellFromPoint(t.clientX, t.clientY), x: t.clientX, y: t.clientY, swapped: false };
    }, { passive: false });
    canvas.addEventListener('touchmove', function (ev) {
      ev.preventDefault();
      var t = ev.changedTouches[0];
      if (!t) return;
      handleDragMove(t.clientX, t.clientY);
    }, { passive: false });
    function touchEnd(ev) {
      ev.preventDefault();
      if (!drag) return;
      var wasTap = !drag.swapped;
      var index = drag.index;
      drag = null;
      if (wasTap) handleTap(index);
    }
    canvas.addEventListener('touchend', touchEnd, { passive: false });
    canvas.addEventListener('touchcancel', function () { drag = null; }, { passive: false });

    var mouseDown = false;
    canvas.addEventListener('mousedown', function (ev) {
      ev.preventDefault();
      Sfx.unlock();
      mouseDown = true;
      drag = { index: cellFromPoint(ev.clientX, ev.clientY), x: ev.clientX, y: ev.clientY, swapped: false };
    });
    canvas.addEventListener('mousemove', function (ev) {
      if (!mouseDown) return;
      handleDragMove(ev.clientX, ev.clientY);
    });
    canvas.addEventListener('mouseup', function (ev) {
      if (!mouseDown) return;
      mouseDown = false;
      if (!drag) return;
      var wasTap = !drag.swapped;
      var index = drag.index;
      drag = null;
      if (wasTap) handleTap(index);
    });
  }

  /* ---------- 设置 / 赞赏 ---------- */

  function applySettings() {
    Sfx.setEnabled(settings.sound);
    Sfx.setMusicEnabled(settings.music);
    el.soundBtn.textContent = settings.sound ? '音效 开' : '音效 关';
    el.musicBtn.textContent = settings.music ? '音乐 开' : '音乐 关';
  }

  function saveSettings() {
    Bridge.setStorage(SETTINGS_KEY, JSON.stringify(settings));
  }

  function loadSaved() {
    Bridge.getStorage(BEST_KEY).then(function (value) {
      var n = parseInt(value, 10);
      if (isFinite(n) && n > 0) {
        best = n;
        updateHud();
        el.startRecord.textContent = '最高分 ' + best;
      }
    });
    Bridge.getStorage(SETTINGS_KEY).then(function (text) {
      if (!text) return;
      try {
        var data = JSON.parse(text);
        if (data && typeof data === 'object') {
          settings.sound = data.sound !== false;
          settings.music = data.music !== false;
        }
      } catch (err) { /* 忽略损坏数据 */ }
      applySettings();
    });
  }

  function refreshRewardEntries() {
    Bridge.canReward().then(function (ok) {
      show(el.rewardStart, !!ok);
      show(el.rewardResult, !!ok);
      show(el.rewardBtn, !!ok);
    });
  }

  function onReward() {
    Bridge.reward().then(function (result) {
      if (result && result.ok) toast('谢谢支持');
    });
  }

  /* ---------- 启动 ---------- */

  function bindUi() {
    el.startBtn.addEventListener('click', function () {
      Sfx.unlock();
      Sfx.play('click');
      if (settings.music) Sfx.startMusic();
      startGame();
    });
    el.restartBtn.addEventListener('click', function () {
      Sfx.play('click');
      startGame();
      toast('已重开一局');
    });
    el.againBtn.addEventListener('click', function () {
      Sfx.play('click');
      startGame();
    });
    el.soundBtn.addEventListener('click', function () {
      settings.sound = !settings.sound;
      applySettings();
      saveSettings();
      if (settings.sound) Sfx.play('click');
    });
    el.musicBtn.addEventListener('click', function () {
      settings.music = !settings.music;
      applySettings();
      saveSettings();
      Sfx.play('click');
    });
    el.rewardBtn.addEventListener('click', onReward);
    el.rewardStart.addEventListener('click', onReward);
    el.rewardResult.addEventListener('click', onReward);

    global.addEventListener('resize', function () { setTimeout(layout, 60); });
    global.addEventListener('orientationchange', function () { setTimeout(layout, 220); });
    doc.addEventListener('visibilitychange', function () {
      Sfx.setPageVisible(!doc.hidden);
    });
  }

  function boot() {
    el.stage = byId('stage');
    el.scoreVal = byId('scoreVal');
    el.bestVal = byId('bestVal');
    el.movesVal = byId('movesVal');
    el.startScreen = byId('startScreen');
    el.startBtn = byId('startBtn');
    el.startRecord = byId('startRecord');
    el.resultScreen = byId('resultScreen');
    el.resultScore = byId('resultScore');
    el.resultSub = byId('resultSub');
    el.resultTip = byId('resultTip');
    el.againBtn = byId('againBtn');
    el.restartBtn = byId('restartBtn');
    el.soundBtn = byId('soundBtn');
    el.musicBtn = byId('musicBtn');
    el.rewardBtn = byId('rewardBtn');
    el.rewardStart = byId('rewardStart');
    el.rewardResult = byId('rewardResult');
    el.toast = byId('toast');

    canvas = byId('board');
    ctx = canvas && canvas.getContext ? canvas.getContext('2d') : null;
    if (!ctx) {
      el.startBtn.disabled = true;
      return;
    }

    bindUi();
    bindInput();
    layout();
    readInsets();
    cells = G.createBoard();
    updateHud();
    applySettings();
    loadSaved();
    startAt = Date.now();
    rafId = global.requestAnimationFrame(tick);
    updateHud();

    if (Bridge.setCloseRetention) Bridge.setCloseRetention(true);
    refreshRewardEntries();

    global.__match3 = {
      state: function () { return state; },
      score: function () { return score; },
      moves: function () { return moves; },
      cells: function () { return cells; },
      start: startGame,
      tap: function (x, y) { handleTap(G.idx(x, y)); },
      swap: attemptSwap
    };
  }

  if (doc.readyState === 'loading') {
    doc.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})(window);
