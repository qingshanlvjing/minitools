/* 果冻消消乐 · 交互、动画与绘制。
   目标 WebView 基线 Chrome 61：只使用 ES2017 及更早语法，绘制全部用 Canvas 2D。 */
(function (global) {
  'use strict';

  var doc = document;
  var G = global.MatchGame;
  var L = global.MatchLevels;
  var Bridge = global.XhsBridge;
  var Sfx = global.MatchSfx;

  var PROGRESS_KEY = 'm3_progress_v2';
  var SETTINGS_KEY = 'm3_settings_v1';
  var BASE_POINT = 10;
  var ICE_POINT = 30;
  var MOVE_BONUS = 40;

  var el = {};
  var canvas = null;
  var ctx = null;

  var board = null;
  var def = null;
  var levelNo = 1;
  var score = 0;
  var movesLeft = 0;
  var collected = {};
  var combo = 0;
  var selected = -1;
  var state = 'map'; /* map | playing | busy | over */
  var round = 0; /* 局数令牌：重开或换关时让上一局未完成的动画流程自动作废 */
  var progress = { unlocked: 1, stars: {} };
  var settings = { sound: true, music: true };
  var chapterTab = 0;

  var tweens = [];
  var particles = [];
  var floaters = [];
  var beams = [];
  var ghosts = [];
  var drag = null;
  var hintPair = null;
  var hintTimer = null;
  var toastTimer = null;
  var lastFrame = 0;
  var startAt = Date.now();

  var view = { side: 0, cell: 0, dpr: 1 };

  /* ---------- 果冻配色与图形 ---------- */

  var GEM = [
    { base: '#ff5d73', light: '#ffc3cd', dark: '#c93a52', icon: 'heart' },
    { base: '#ff9f45', light: '#ffd9ad', dark: '#c96f1f', icon: 'diamond' },
    { base: '#ffd23d', light: '#fff3b0', dark: '#c99a12', icon: 'star' },
    { base: '#4ed07a', light: '#bdf5cf', dark: '#2b9450', icon: 'circle' },
    { base: '#4aa8ff', light: '#bfe0ff', dark: '#1f6fb8', icon: 'hex' },
    { base: '#b072ff', light: '#e2cbff', dark: '#7a3fc0', icon: 'triangle' },
    { base: '#2ed3c6', light: '#b5f5ee', dark: '#17968c', icon: 'plus' }
  ];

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

  function clampInt(value, min, max) {
    var n = parseInt(value, 10);
    if (!isFinite(n)) return min;
    return Math.max(min, Math.min(max, n));
  }

  function totalStars() {
    var sum = 0;
    for (var key in progress.stars) {
      if (progress.stars.hasOwnProperty(key)) sum += progress.stars[key] || 0;
    }
    return sum;
  }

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

  /* ---------- 粒子、飘字、光束 ---------- */

  function spawnBurst(px, py, color) {
    if (particles.length > 360) return;
    for (var i = 0; i < 7; i++) {
      var ang = Math.random() * Math.PI * 2;
      var spd = 60 + Math.random() * 150;
      particles.push({
        x: px,
        y: py,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 40,
        life: 0,
        max: 0.38 + Math.random() * 0.3,
        color: color,
        size: view.cell * (0.05 + Math.random() * 0.07)
      });
    }
  }

  function spawnIce(px, py) {
    if (particles.length > 360) return;
    for (var i = 0; i < 6; i++) {
      var ang = Math.random() * Math.PI * 2;
      var spd = 40 + Math.random() * 110;
      particles.push({
        x: px,
        y: py,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 20,
        life: 0,
        max: 0.45 + Math.random() * 0.25,
        color: '#e6f7ff',
        size: view.cell * (0.05 + Math.random() * 0.06)
      });
    }
  }

  function spawnFloater(px, py, text, color, size) {
    floaters.push({
      x: px,
      y: py,
      text: text,
      color: color || '#ffffff',
      size: size || 15,
      life: 0,
      max: 0.9
    });
    if (floaters.length > 12) floaters.shift();
  }

  function updateEffects(dt) {
    var i;
    for (i = particles.length - 1; i >= 0; i--) {
      var p = particles[i];
      p.life += dt;
      if (p.life >= p.max) {
        particles.splice(i, 1);
        continue;
      }
      p.vy += 420 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }
    for (i = floaters.length - 1; i >= 0; i--) {
      var f = floaters[i];
      f.life += dt;
      if (f.life >= f.max) {
        floaters.splice(i, 1);
        continue;
      }
      f.y -= 34 * dt;
    }
    for (i = beams.length - 1; i >= 0; i--) {
      beams[i].life += dt;
      if (beams[i].life >= beams[i].max) beams.splice(i, 1);
    }
    for (i = ghosts.length - 1; i >= 0; i--) {
      if (ghosts[i].dead) ghosts.splice(i, 1);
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
    var side = Math.floor(Math.min(availW, availH));
    var dpr = Math.min(global.devicePixelRatio || 1, 2);
    view.side = side;
    view.cell = side / (def ? def.size : 8);
    view.dpr = dpr;
    canvas.style.width = side + 'px';
    canvas.style.height = side + 'px';
    canvas.width = Math.round(side * dpr);
    canvas.height = Math.round(side * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  /* 顶部留白：竖屏整条留白；横屏按按钮实际位置分栏留白，中间棋盘可以顶到最上面 */
  function applyInsets(info) {
    if (!info || typeof info.top !== 'number' || info.top < 0) return;
    var root = doc.documentElement;
    var top = info.top + 4;
    root.style.setProperty('--content-top', top + 'px');

    var rects = info.rects || [];
    var positioned = rects.length > 0;
    for (var i = 0; i < rects.length; i++) {
      if (typeof rects[i].left !== 'number' || typeof rects[i].right !== 'number') positioned = false;
    }
    var width = info.width || global.innerWidth || 0;
    if (!positioned || !width) {
      root.style.setProperty('--inset-hud', top + 'px');
      root.style.setProperty('--inset-stage', top + 'px');
      root.style.setProperty('--inset-bar', top + 'px');
      layout();
      return;
    }
    var hud = false;
    var stage = false;
    var bar = false;
    for (var j = 0; j < rects.length; j++) {
      var mid = (rects[j].left + rects[j].right) / 2;
      if (mid < 150) hud = true;
      else if (mid > width - 100) bar = true;
      else stage = true;
    }
    root.style.setProperty('--inset-hud', (hud ? top : 6) + 'px');
    root.style.setProperty('--inset-stage', (stage ? top : 6) + 'px');
    root.style.setProperty('--inset-bar', (bar ? top : 6) + 'px');
    layout();
  }

  function readInsets() {
    if (!Bridge.readMenuButtons) {
      Bridge.readContentTop().then(function (top) {
        if (typeof top === 'number' && top >= 0) {
          doc.documentElement.style.setProperty('--content-top', (top + 4) + 'px');
          layout();
        }
      });
      return;
    }
    Bridge.readMenuButtons().then(applyInsets);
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

  function iconPath(shape, r) {
    var i, a, x, y;
    ctx.beginPath();
    if (shape === 'circle') {
      ctx.arc(0, 0, r * 0.86, 0, Math.PI * 2);
      ctx.closePath();
      return;
    }
    if (shape === 'diamond') {
      ctx.moveTo(0, -r);
      ctx.lineTo(r * 0.82, 0);
      ctx.lineTo(0, r);
      ctx.lineTo(-r * 0.82, 0);
      ctx.closePath();
      return;
    }
    if (shape === 'star') {
      for (i = 0; i < 10; i++) {
        a = -Math.PI / 2 + i * Math.PI / 5;
        var rr = i % 2 === 0 ? r : r * 0.46;
        x = Math.cos(a) * rr;
        y = Math.sin(a) * rr;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      return;
    }
    if (shape === 'hex') {
      for (i = 0; i < 6; i++) {
        a = -Math.PI / 2 + i * Math.PI / 3;
        x = Math.cos(a) * r * 0.95;
        y = Math.sin(a) * r * 0.95;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      return;
    }
    if (shape === 'triangle') {
      ctx.moveTo(0, -r);
      ctx.lineTo(r * 0.95, r * 0.78);
      ctx.lineTo(-r * 0.95, r * 0.78);
      ctx.closePath();
      return;
    }
    if (shape === 'plus') {
      var w = r * 0.36;
      ctx.moveTo(-w, -r);
      ctx.lineTo(w, -r);
      ctx.lineTo(w, -w);
      ctx.lineTo(r, -w);
      ctx.lineTo(r, w);
      ctx.lineTo(w, w);
      ctx.lineTo(w, r);
      ctx.lineTo(-w, r);
      ctx.lineTo(-w, w);
      ctx.lineTo(-r, w);
      ctx.lineTo(-r, -w);
      ctx.lineTo(-w, -w);
      ctx.closePath();
      return;
    }
    /* heart */
    ctx.moveTo(0, r * 0.82);
    ctx.bezierCurveTo(-r * 1.15, -r * 0.12, -r * 0.62, -r * 0.98, 0, -r * 0.42);
    ctx.bezierCurveTo(r * 0.62, -r * 0.98, r * 1.15, -r * 0.12, 0, r * 0.82);
    ctx.closePath();
  }

  function drawSpecialMark(sp, s) {
    var i;
    if (sp === G.SP_ROW || sp === G.SP_COL) {
      ctx.save();
      ctx.rotate(sp === G.SP_COL ? Math.PI / 2 : 0);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
      var half = s * 0.5;
      var tip = s * 0.16;
      ctx.beginPath();
      ctx.moveTo(-half, 0);
      ctx.lineTo(-half + tip, -tip);
      ctx.lineTo(-half + tip, tip);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(half, 0);
      ctx.lineTo(half - tip, -tip);
      ctx.lineTo(half - tip, tip);
      ctx.closePath();
      ctx.fill();
      ctx.fillRect(-half + tip, -tip * 0.32, (half - tip) * 2, tip * 0.64);
      ctx.restore();
      return;
    }
    if (sp === G.SP_BOMB) {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.95)';
      ctx.lineWidth = Math.max(1.5, s * 0.07);
      ctx.beginPath();
      for (i = 0; i < 16; i++) {
        var a = -Math.PI / 2 + i * Math.PI / 8;
        var rr = i % 2 === 0 ? s * 0.46 : s * 0.2;
        var x = Math.cos(a) * rr;
        var y = Math.sin(a) * rr;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.stroke();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.beginPath();
      ctx.arc(0, 0, s * 0.12, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawGem(px, py, r, type, scale, alpha, sp, now) {
    if (alpha <= 0.02 || scale <= 0.02) return;
    var gem = GEM[type] || GEM[0];
    var s = r * 1.72;
    var rad = s * 0.34;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(px, py);
    ctx.scale(scale, scale);

    /* 投影 */
    ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
    roundRectPath(-s / 2, -s / 2 + s * 0.1, s, s, rad);
    ctx.fill();

    /* 果冻本体 */
    var grad = ctx.createLinearGradient(0, -s / 2, 0, s / 2);
    grad.addColorStop(0, gem.light);
    grad.addColorStop(0.42, gem.base);
    grad.addColorStop(1, gem.dark);
    roundRectPath(-s / 2, -s / 2, s, s, rad);
    ctx.fillStyle = grad;
    ctx.fill();

    /* 内部透光：左上亮、右下暗，看起来更像果冻 */
    var glow = ctx.createRadialGradient(-s * 0.16, -s * 0.2, s * 0.04, -s * 0.16, -s * 0.2, s * 0.62);
    glow.addColorStop(0, 'rgba(255, 255, 255, 0.62)');
    glow.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = glow;
    ctx.fill();
    var shade = ctx.createLinearGradient(0, s * 0.05, 0, s / 2);
    shade.addColorStop(0, 'rgba(0, 0, 0, 0)');
    shade.addColorStop(1, 'rgba(0, 0, 0, 0.2)');
    ctx.fillStyle = shade;
    ctx.fill();

    ctx.lineWidth = Math.max(1, s * 0.04);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.42)';
    roundRectPath(-s / 2, -s / 2, s, s, rad);
    ctx.stroke();

    /* 顶部高光 */
    ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.beginPath();
    if (ctx.ellipse) ctx.ellipse(0, -s * 0.29, s * 0.28, s * 0.09, 0, 0, Math.PI * 2);
    else ctx.arc(0, -s * 0.29, s * 0.1, 0, Math.PI * 2);
    ctx.fill();

    /* 中间的小图形，方便不看颜色也能分辨 */
    ctx.save();
    ctx.translate(0, s * 0.08);
    iconPath(gem.icon, s * 0.2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.fill();
    ctx.restore();

    /* 特殊果冻 */
    if (sp) {
      var halo = 0.55 + Math.sin(now / 160) * 0.25;
      ctx.strokeStyle = 'rgba(255, 255, 255, ' + halo.toFixed(3) + ')';
      ctx.lineWidth = Math.max(2, s * 0.08);
      roundRectPath(-s / 2 - s * 0.07, -s / 2 - s * 0.07, s * 1.14, s * 1.14, rad * 1.2);
      ctx.stroke();
      drawSpecialMark(sp, s);
    }
    ctx.restore();
  }

  function drawIce(x, y, cell, hp) {
    var pad = cell * 0.05;
    var w = cell - pad * 2;
    var left = x * cell + pad;
    var top = y * cell + pad;
    ctx.save();
    roundRectPath(left, top, w, w, cell * 0.22);
    ctx.fillStyle = hp >= 2 ? 'rgba(186, 230, 255, 0.66)' : 'rgba(206, 238, 255, 0.48)';
    ctx.fill();
    ctx.lineWidth = hp >= 2 ? Math.max(2, cell * 0.08) : Math.max(1, cell * 0.045);
    ctx.strokeStyle = hp >= 2 ? 'rgba(255, 255, 255, 0.98)' : 'rgba(255, 255, 255, 0.85)';
    ctx.stroke();

    /* 裂纹：层数越多越明显 */
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.lineWidth = Math.max(1, cell * 0.03);
    ctx.beginPath();
    ctx.moveTo(left + w * 0.18, top + w * 0.3);
    ctx.lineTo(left + w * 0.42, top + w * 0.48);
    ctx.lineTo(left + w * 0.36, top + w * 0.72);
    if (hp >= 2) {
      ctx.moveTo(left + w * 0.82, top + w * 0.22);
      ctx.lineTo(left + w * 0.62, top + w * 0.44);
      ctx.lineTo(left + w * 0.74, top + w * 0.7);
    }
    ctx.stroke();
    ctx.restore();
  }

  function draw() {
    if (!ctx || !board) return;
    var side = view.side;
    var cell = view.cell;
    var size = board.size;
    var now = Date.now() - startAt;
    var i, x, y, c;

    ctx.clearRect(0, 0, side, side);

    /* 棋盘底板 */
    ctx.fillStyle = 'rgba(0, 0, 0, 0.24)';
    roundRectPath(0, 0, side, side, cell * 0.36);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 255, 255, 0.07)';
    roundRectPath(cell * 0.05, cell * 0.05, side - cell * 0.1, side - cell * 0.1, cell * 0.32);
    ctx.fill();

    /* 格子底纹 */
    for (y = 0; y < size; y++) {
      for (x = 0; x < size; x++) {
        ctx.fillStyle = (x + y) % 2 === 0 ? 'rgba(255, 255, 255, 0.05)' : 'rgba(255, 255, 255, 0.10)';
        roundRectPath(x * cell + cell * 0.07, y * cell + cell * 0.07, cell * 0.86, cell * 0.86, cell * 0.2);
        ctx.fill();
      }
    }

    /* 果冻 */
    for (i = 0; i < board.cells.length; i++) {
      c = board.cells[i];
      if (!c) continue;
      x = i % size;
      y = (i - x) / size;
      /* 轻微的呼吸感，让果冻看起来是软的 */
      var breathe = 1 + Math.sin(now / 650 + i * 0.7) * 0.012;
      drawGem(
        x * cell + cell / 2 + c.vx * cell,
        y * cell + cell / 2 + c.vy * cell,
        cell * 0.4,
        c.t,
        c.scale * breathe,
        c.alpha,
        c.sp,
        now
      );
    }

    /* 正在消失的果冻 */
    for (i = 0; i < ghosts.length; i++) {
      var gh = ghosts[i];
      if (gh.dead) continue;
      drawGem(
        gh.x * cell + cell / 2,
        gh.y * cell + cell / 2,
        cell * 0.4,
        gh.cell.t,
        gh.cell.scale,
        gh.cell.alpha,
        0,
        now
      );
    }

    /* 冰块 */
    for (i = 0; i < board.ice.length; i++) {
      if (board.ice[i] > 0) {
        x = i % size;
        y = (i - x) / size;
        drawIce(x, y, cell, board.ice[i]);
      }
    }

    /* 选中与提示 */
    if (selected >= 0 && board.cells[selected]) {
      x = selected % size;
      y = (selected - x) / size;
      ctx.save();
      ctx.strokeStyle = '#ffd166';
      ctx.lineWidth = Math.max(2, cell * 0.07);
      roundRectPath(x * cell + cell * 0.05, y * cell + cell * 0.05, cell * 0.9, cell * 0.9, cell * 0.24);
      ctx.stroke();
      ctx.restore();
    }
    if (hintPair && state === 'playing') {
      var pulse = 0.5 + Math.sin(now / 180) * 0.4;
      var list = [hintPair.a, hintPair.b];
      for (i = 0; i < list.length; i++) {
        if (!board.cells[list[i]]) continue;
        x = list[i] % size;
        y = (list[i] - x) / size;
        ctx.save();
        ctx.strokeStyle = 'rgba(255, 255, 255, ' + pulse.toFixed(3) + ')';
        ctx.lineWidth = Math.max(2, cell * 0.08);
        roundRectPath(x * cell + cell * 0.03, y * cell + cell * 0.03, cell * 0.94, cell * 0.94, cell * 0.26);
        ctx.stroke();
        ctx.restore();
      }
    }

    /* 特效光束 */
    for (i = 0; i < beams.length; i++) {
      var b = beams[i];
      var k = 1 - b.life / b.max;
      ctx.save();
      ctx.globalAlpha = Math.max(0, k * 0.75);
      ctx.fillStyle = '#ffffff';
      if (b.sp === G.SP_ROW) {
        ctx.fillRect(0, b.y * cell + cell * 0.2, side, cell * 0.6);
      } else if (b.sp === G.SP_COL) {
        ctx.fillRect(b.x * cell + cell * 0.2, 0, cell * 0.6, side);
      } else {
        ctx.beginPath();
        ctx.arc(b.x * cell + cell / 2, b.y * cell + cell / 2, cell * (1.2 + (1 - k) * 0.6), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    /* 粒子 */
    for (i = 0; i < particles.length; i++) {
      var p = particles[i];
      var pa = 1 - p.life / p.max;
      ctx.save();
      ctx.globalAlpha = Math.max(0, pa);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    /* 飘字 */
    for (i = 0; i < floaters.length; i++) {
      var f = floaters[i];
      var fa = 1 - f.life / f.max;
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, fa * 1.6));
      ctx.font = 'bold ' + f.size + 'px -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(20, 12, 36, 0.85)';
      ctx.strokeText(f.text, f.x, f.y);
      ctx.fillStyle = f.color;
      ctx.fillText(f.text, f.x, f.y);
      ctx.restore();
    }
  }

  function tick(now) {
    var dt = lastFrame ? Math.min(0.05, (now - lastFrame) / 1000) : 0.016;
    lastFrame = now;
    updateTweens(dt);
    updateEffects(dt);
    draw();
    global.requestAnimationFrame(tick);
  }

  /* ---------- HUD ---------- */

  function iceLeft() {
    if (!board) return 0;
    var n = 0;
    for (var i = 0; i < board.ice.length; i++) {
      if (board.ice[i] > 0) n++;
    }
    return n;
  }

  function goalDone() {
    if (!def) return false;
    if (def.goal === 'S') return score >= def.stars[0];
    if (def.goal === 'C') return (collected[def.color] || 0) >= def.count;
    return iceLeft() === 0;
  }

  function setStarMark(node, ratio, on) {
    node.style.left = Math.round(ratio * 100) + '%';
    if (on) node.classList.add('is-on');
    else node.classList.remove('is-on');
  }

  function updateHud() {
    if (!def) return;
    var s1 = def.stars[0];
    var s2 = def.stars[1];
    var s3 = def.stars[2];
    el.levelChip.textContent = '第 ' + levelNo + ' 关';
    el.movesVal.textContent = String(Math.max(0, movesLeft));
    if (movesLeft <= 5) el.movesVal.classList.add('is-low');
    else el.movesVal.classList.remove('is-low');
    el.scoreVal.textContent = String(score);
    el.scoreFill.style.width = Math.min(100, Math.round(score / s3 * 100)) + '%';
    setStarMark(el.starMark1, s1 / s3, score >= s1);
    setStarMark(el.starMark2, s2 / s3, score >= s2);
    setStarMark(el.starMark3, 1, score >= s3);

    if (def.goal === 'S') {
      el.goalChip.textContent = '得分 ' + s1;
    } else if (def.goal === 'C') {
      var left = Math.max(0, def.count - (collected[def.color] || 0));
      el.goalChip.innerHTML = '<span class="dot" style="background:' + GEM[def.color].base + '"></span>再消 ' + left + ' 颗';
    } else {
      el.goalChip.innerHTML = '<span class="ice-dot"></span>碎冰 ' + iceLeft() + ' 块';
    }
  }

  function toast(text) {
    el.toast.textContent = text;
    show(el.toast, true);
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { show(el.toast, false); }, 1400);
  }

  /* ---------- 提示 ---------- */

  function clearHint() {
    if (hintTimer) {
      clearTimeout(hintTimer);
      hintTimer = null;
    }
    hintPair = null;
  }

  function scheduleHint() {
    clearHint();
    if (state !== 'playing') return;
    hintTimer = setTimeout(function () {
      hintTimer = null;
      if (state !== 'playing') return;
      var mv = G.findBestMove(board);
      if (mv) hintPair = mv;
    }, 6000);
  }

  function showHintNow() {
    if (state !== 'playing') return;
    var mv = G.findBestMove(board);
    if (!mv) {
      toast('暂时没有可消的组合');
      return;
    }
    hintPair = mv;
    Sfx.play('click');
  }

  /* ---------- 回合流程 ---------- */

  function applyTheme(chapter) {
    var root = doc.documentElement;
    root.style.setProperty('--bg-top', chapter.bgTop);
    root.style.setProperty('--bg-bottom', chapter.bgBottom);
    root.style.setProperty('--accent', chapter.accent);
    doc.body.style.background = chapter.bgBottom;
  }

  function startLevel(n) {
    def = L.get(n);
    if (!def) return;
    levelNo = n;
    round++;
    board = G.createBoard(def.size, def.types, def.ice);
    score = 0;
    movesLeft = def.moves;
    collected = {};
    combo = 0;
    selected = -1;
    drag = null;
    tweens = [];
    particles = [];
    floaters = [];
    beams = [];
    ghosts = [];
    clearHint();
    state = 'busy';
    applyTheme(def.chapter);
    show(el.mapScreen, false);
    show(el.resultScreen, false);
    layout();
    updateHud();
    Sfx.play('level');

    /* 开场：果冻依次弹出 */
    for (var i = 0; i < board.cells.length; i++) {
      var c = board.cells[i];
      if (!c) continue;
      c.scale = 0.2;
      tween(c, { scale: 1 }, 220, (i % def.size) * 14 + Math.floor(i / def.size) * 8);
    }
    var token = round;
    wait(420).then(function () {
      if (token !== round) return;
      state = 'playing';
      scheduleHint();
    });
  }

  function shuffleBoard() {
    state = 'busy';
    toast('没有可消的了，自动洗牌');
    Sfx.play('shuffle');
    G.shuffle(board);
    for (var i = 0; i < board.cells.length; i++) {
      if (!board.cells[i]) continue;
      board.cells[i].scale = 0.2;
      tween(board.cells[i], { scale: 1 }, 220, (i % board.size) * 12);
    }
    var token = round;
    wait(320).then(function () {
      if (token !== round) return;
      state = 'playing';
      scheduleHint();
    });
  }

  function afterResolve() {
    combo = 0;
    updateHud();
    if (def.goal === 'S') {
      if (score >= def.stars[2]) {
        finish(true);
        return;
      }
    } else if (goalDone()) {
      finish(true);
      return;
    }
    if (movesLeft <= 0) {
      finish(def.goal === 'S' && score >= def.stars[0]);
      return;
    }
    if (!G.hasMove(board)) {
      shuffleBoard();
      return;
    }
    state = 'playing';
    scheduleHint();
  }

  function resolveLoop(swapA, swapB) {
    var token = round;
    var groups = G.collectRuns(board);
    if (!groups.length) {
      afterResolve();
      return Promise.resolve();
    }
    combo++;
    var seeds = G.matchedIdxs(groups);
    var creates = G.planSpecials(board, groups, swapA, swapB);
    var res = G.computeClear(board, seeds);
    var clearIdx = [];
    var key, i;
    for (key in res.clear) {
      if (res.clear.hasOwnProperty(key)) clearIdx.push(Number(key));
    }

    /* 先记下要消失的果冻和要碎的冰，再真正结算 */
    var old = [];
    var sumX = 0;
    var sumY = 0;
    for (i = 0; i < clearIdx.length; i++) {
      var c = board.cells[clearIdx[i]];
      if (!c) continue;
      old.push({ cell: c, idx: clearIdx[i] });
      sumX += clearIdx[i] % board.size;
      sumY += Math.floor(clearIdx[i] / board.size);
    }
    var damage = G.damageSet(board.size, res.clear);
    var iceHits = [];
    for (key in damage) {
      if (damage.hasOwnProperty(key) && board.ice[Number(key)] > 0) iceHits.push(Number(key));
    }

    var stats = G.applyClear(board, res.clear, creates);
    var gain = Math.round(stats.cleared * BASE_POINT * (1 + (combo - 1) * 0.5)) + stats.iceBroken * ICE_POINT;
    score += gain;
    for (var t in stats.byType) {
      if (stats.byType.hasOwnProperty(t)) collected[t] = (collected[t] || 0) + stats.byType[t];
    }

    /* 画面反馈 */
    var cell = view.cell;
    for (i = 0; i < old.length; i++) {
      var o = old[i];
      var ox = o.idx % board.size;
      var oy = Math.floor(o.idx / board.size);
      var ghost = { cell: o.cell, x: ox, y: oy, dead: false };
      ghosts.push(ghost);
      spawnBurst(ox * cell + cell / 2, oy * cell + cell / 2, GEM[o.cell.t].base);
      /* eslint-disable no-loop-func */
      (function (g) {
        tween(g.cell, { scale: 0, alpha: 0 }, 150, 0, function () { g.dead = true; });
      })(ghost);
      /* eslint-enable no-loop-func */
    }
    for (i = 0; i < iceHits.length; i++) {
      var ix = iceHits[i] % board.size;
      var iy = Math.floor(iceHits[i] / board.size);
      spawnIce(ix * cell + cell / 2, iy * cell + cell / 2);
    }
    for (i = 0; i < res.blasts.length; i++) {
      beams.push({ sp: res.blasts[i].sp, x: res.blasts[i].x, y: res.blasts[i].y, life: 0, max: 0.3 });
    }
    for (i = 0; i < stats.specials.length; i++) {
      var sp = stats.specials[i];
      var fresh = board.cells[sp.idx];
      if (fresh) tween(fresh, { scale: 1 }, 260);
    }
    if (old.length) {
      var cx = (sumX / old.length) * cell + cell / 2;
      var cy = (sumY / old.length) * cell + cell / 2;
      spawnFloater(cx, cy, '+' + gain, combo > 1 ? '#ffd166' : '#ffffff', combo > 1 ? 18 : 15);
    }
    if (res.blasts.length) Sfx.play('special');
    else if (combo > 1) Sfx.play('combo');
    else Sfx.play('match');
    if (stats.iceBroken) Sfx.play('ice');
    if (combo > 1) Bridge.vibrate('light');
    if (res.blasts.length) Bridge.vibrate('heavy');
    updateHud();

    return wait(170).then(function () {
      if (token !== round) return;
      var result = G.collapse(board);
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
      return resolveLoop(-1, -1);
    });
  }

  function attemptSwap(a, b) {
    if (state !== 'playing') return;
    if (!board.cells[a] || !board.cells[b]) return;
    var size = board.size;
    var ax = a % size;
    var ay = Math.floor(a / size);
    var bx = b % size;
    var by = Math.floor(b / size);
    if (Math.abs(ax - bx) + Math.abs(ay - by) !== 1) return;
    if (board.ice[a] > 0 || board.ice[b] > 0) {
      toast('冰块里的果冻不能移动');
      Sfx.play('invalid');
      selected = -1;
      return;
    }

    state = 'busy';
    selected = -1;
    clearHint();
    Sfx.play('swap');
    var token = round;

    var dx = bx - ax;
    var dy = by - ay;
    var ca = board.cells[a];
    var cb = board.cells[b];

    G.swapTypes(board, a, b);
    ca.vx = -dx;
    ca.vy = -dy;
    cb.vx = dx;
    cb.vy = dy;
    tween(ca, { vx: 0, vy: 0 }, 130);
    tween(cb, { vx: 0, vy: 0 }, 130);

    wait(150).then(function () {
      if (token !== round) return;
      var groups = G.collectRuns(board);
      if (!groups.length) {
        G.swapTypes(board, a, b);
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
          scheduleHint();
        });
      }
      movesLeft--;
      combo = 0;
      updateHud();
      return wait(30).then(function () {
        if (token !== round) return;
        return resolveLoop(a, b);
      });
    });
  }

  /* ---------- 结算 ---------- */

  function finish(win) {
    state = 'over';
    clearHint();
    var bonus = win ? movesLeft * MOVE_BONUS : 0;
    var finalScore = score + bonus;
    var stars = 0;
    if (win) {
      stars = finalScore >= def.stars[2] ? 3 : (finalScore >= def.stars[1] ? 2 : 1);
      var prev = progress.stars[levelNo] || 0;
      if (stars > prev) progress.stars[levelNo] = stars;
      if (levelNo < L.TOTAL && levelNo + 1 > progress.unlocked) progress.unlocked = levelNo + 1;
      saveProgress();
    }
    showResult(win, finalScore, stars, bonus);
  }

  function showResult(win, finalScore, stars, bonus) {
    el.resultEyebrow.textContent = '第 ' + levelNo + ' 关 · ' + def.chapter.name;
    el.resultTitle.textContent = win ? (stars >= 3 ? '完美过关' : '过关') : '步数用完了';
    el.resultScore.textContent = String(finalScore);
    if (win) {
      el.resultSub.textContent = bonus > 0
        ? '含剩余步数奖励 ' + bonus + ' 分 · 累计 ' + totalStars() + ' 星'
        : '累计 ' + totalStars() + ' 星';
    } else {
      el.resultSub.textContent = def.goal === 'S'
        ? '还差 ' + Math.max(0, def.stars[0] - finalScore) + ' 分过关'
        : '目标没完成，换个思路再来';
    }
    var nodes = el.resultStars.querySelectorAll('.rstar');
    for (var i = 0; i < nodes.length; i++) nodes[i].classList.remove('is-on');
    show(el.nextBtn, win && levelNo < L.TOTAL);
    show(el.resultScreen, true);
    Sfx.play(win ? 'win' : 'lose');

    if (!win) return;
    for (var s = 0; s < stars; s++) {
      (function (index) {
        setTimeout(function () {
          var list = el.resultStars.querySelectorAll('.rstar');
          if (list[index]) list[index].classList.add('is-on');
          Sfx.play('star');
        }, 260 + index * 240);
      })(s);
    }
  }

  /* ---------- 存档 ---------- */

  function saveProgress() {
    Bridge.setStorage(PROGRESS_KEY, JSON.stringify(progress));
  }

  function saveSettings() {
    Bridge.setStorage(SETTINGS_KEY, JSON.stringify(settings));
  }

  function loadSaved() {
    Bridge.getStorage(PROGRESS_KEY).then(function (text) {
      if (text) {
        try {
          var data = JSON.parse(text);
          if (data && typeof data === 'object') {
            progress.unlocked = clampInt(data.unlocked, 1, L.TOTAL);
            progress.stars = data.stars && typeof data.stars === 'object' ? data.stars : {};
          }
        } catch (err) { /* 忽略损坏数据 */ }
      }
      chapterTab = L.CHAPTERS.indexOf(L.chapterOf(progress.unlocked));
      if (chapterTab < 0) chapterTab = 0;
      renderMap();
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

  /* ---------- 选关页 ---------- */

  function renderMap() {
    el.totalStars.textContent = String(totalStars());

    el.chapterTabs.innerHTML = '';
    for (var i = 0; i < L.CHAPTERS.length; i++) {
      (function (index) {
        var ch = L.CHAPTERS[index];
        var tab = doc.createElement('button');
        tab.type = 'button';
        tab.className = 'tab' + (index === chapterTab ? ' is-active' : '') +
          (progress.unlocked < ch.from ? ' is-locked' : '');
        tab.textContent = ch.name.slice(0, 2);
        tab.addEventListener('click', function () {
          if (progress.unlocked < ch.from) {
            toast('先通过前面的关卡');
            return;
          }
          chapterTab = index;
          Sfx.play('click');
          renderMap();
        });
        el.chapterTabs.appendChild(tab);
      })(i);
    }

    var chapter = L.CHAPTERS[chapterTab];
    el.chapterSub.textContent = chapter.name + ' · ' + chapter.sub;

    el.levelGrid.innerHTML = '';
    for (var n = chapter.from; n <= chapter.to; n++) {
      (function (num) {
        var locked = num > progress.unlocked;
        var got = progress.stars[num] || 0;
        var btn = doc.createElement('button');
        btn.type = 'button';
        btn.className = 'lv' + (locked ? ' is-locked' : '') + (got > 0 ? ' is-done' : '') +
          (!locked && num === progress.unlocked ? ' is-current' : '');
        var box = doc.createElement('span');
        box.className = 'lv-box';
        box.textContent = String(num);
        var stars = doc.createElement('span');
        stars.className = 'lv-stars';
        stars.innerHTML = '<span class="' + (got >= 1 ? 'on' : '') + '">★</span>' +
          '<span class="' + (got >= 2 ? 'on' : '') + '">★</span>' +
          '<span class="' + (got >= 3 ? 'on' : '') + '">★</span>';
        btn.appendChild(box);
        btn.appendChild(stars);
        btn.addEventListener('click', function () {
          if (locked) {
            toast('先通过第 ' + progress.unlocked + ' 关');
            return;
          }
          Sfx.unlock();
          Sfx.play('click');
          if (settings.music) Sfx.startMusic();
          startLevel(num);
        });
        el.levelGrid.appendChild(btn);
      })(n);
    }

    var allDone = (progress.stars[L.TOTAL] || 0) > 0;
    el.playBtn.textContent = allDone
      ? '全部通关 · 重温第 ' + L.TOTAL + ' 关'
      : '开始第 ' + progress.unlocked + ' 关';
  }

  function showMap() {
    round++;
    state = 'map';
    clearHint();
    show(el.resultScreen, false);
    renderMap();
    show(el.mapScreen, true);
  }

  /* ---------- 输入 ---------- */

  function cellFromPoint(clientX, clientY) {
    if (!def || !canvas) return -1;
    var rect = canvas.getBoundingClientRect();
    var x = clientX - rect.left;
    var y = clientY - rect.top;
    if (x < 0 || y < 0 || x > rect.width || y > rect.height) return -1;
    var size = def.size;
    var col = Math.floor(x / (rect.width / size));
    var row = Math.floor(y / (rect.height / size));
    if (col < 0 || row < 0 || col >= size || row >= size) return -1;
    return row * size + col;
  }

  function handleTap(index) {
    if (state !== 'playing') return;
    if (index < 0) {
      selected = -1;
      return;
    }
    if (board.ice[index] > 0) {
      toast('冰块里的果冻不能移动');
      Sfx.play('invalid');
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
    var size = board.size;
    var sx = selected % size;
    var sy = Math.floor(selected / size);
    var tx = index % size;
    var ty = Math.floor(index / size);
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
    var size = board.size;
    var from = drag.index;
    var col = from % size;
    var row = Math.floor(from / size);
    var target;
    if (Math.abs(dx) > Math.abs(dy)) {
      if (dx > 0 && col + 1 >= size) return;
      if (dx < 0 && col - 1 < 0) return;
      target = dx > 0 ? row * size + col + 1 : row * size + col - 1;
    } else {
      if (dy > 0 && row + 1 >= size) return;
      if (dy < 0 && row - 1 < 0) return;
      target = dy > 0 ? (row + 1) * size + col : (row - 1) * size + col;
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
        drag = { index: index, x: ev.clientX, y: ev.clientY, swapped: false };
        if (canvas.setPointerCapture) {
          try { canvas.setPointerCapture(ev.pointerId); } catch (err) { /* 忽略 */ }
        }
      });
      canvas.addEventListener('pointermove', function (ev) {
        if (!drag) return;
        ev.preventDefault();
        handleDragMove(ev.clientX, ev.clientY);
      });
      var endPointer = function (ev) {
        if (!drag) return;
        ev.preventDefault();
        var wasTap = !drag.swapped;
        var index = drag.index;
        drag = null;
        if (wasTap) handleTap(index);
      };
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
      if (!t || !drag) return;
      handleDragMove(t.clientX, t.clientY);
    }, { passive: false });
    var touchEnd = function (ev) {
      ev.preventDefault();
      if (!drag) return;
      var wasTap = !drag.swapped;
      var index = drag.index;
      drag = null;
      if (wasTap) handleTap(index);
    };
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
    var soundText = settings.sound ? '音效 开' : '音效 关';
    var musicText = settings.music ? '音乐 开' : '音乐 关';
    el.soundBtn.textContent = soundText;
    el.musicBtn.textContent = musicText;
    el.mapSoundBtn.textContent = soundText;
    el.mapMusicBtn.textContent = musicText;
  }

  function refreshRewardEntries() {
    Bridge.canReward().then(function (ok) {
      show(el.rewardBtn, !!ok);
      show(el.rewardMap, !!ok);
      show(el.rewardResult, !!ok);
    });
  }

  function onReward() {
    Bridge.reward().then(function (result) {
      if (result && result.ok) toast('谢谢支持');
    });
  }

  /* ---------- 启动 ---------- */

  function bindUi() {
    el.playBtn.addEventListener('click', function () {
      Sfx.unlock();
      Sfx.play('click');
      if (settings.music) Sfx.startMusic();
      startLevel(Math.min(progress.unlocked, L.TOTAL));
    });
    el.mapBtn.addEventListener('click', function () {
      Sfx.play('click');
      showMap();
    });
    el.restartBtn.addEventListener('click', function () {
      if (!def) return;
      Sfx.play('click');
      startLevel(levelNo);
      toast('已重开本关');
    });
    el.hintBtn.addEventListener('click', showHintNow);
    el.nextBtn.addEventListener('click', function () {
      Sfx.play('click');
      startLevel(Math.min(L.TOTAL, levelNo + 1));
    });
    el.retryBtn.addEventListener('click', function () {
      Sfx.play('click');
      startLevel(levelNo);
    });
    el.toMapBtn.addEventListener('click', function () {
      Sfx.play('click');
      showMap();
    });

    function toggleSound() {
      settings.sound = !settings.sound;
      applySettings();
      saveSettings();
      if (settings.sound) Sfx.play('click');
    }
    function toggleMusic() {
      settings.music = !settings.music;
      applySettings();
      saveSettings();
      if (settings.music) {
        Sfx.unlock();
        Sfx.startMusic();
      }
    }
    el.soundBtn.addEventListener('click', toggleSound);
    el.mapSoundBtn.addEventListener('click', toggleSound);
    el.musicBtn.addEventListener('click', toggleMusic);
    el.mapMusicBtn.addEventListener('click', toggleMusic);

    el.rewardBtn.addEventListener('click', onReward);
    el.rewardMap.addEventListener('click', onReward);
    el.rewardResult.addEventListener('click', onReward);

    global.addEventListener('resize', function () { setTimeout(layout, 60); });
    global.addEventListener('orientationchange', function () { setTimeout(layout, 220); });
    doc.addEventListener('visibilitychange', function () {
      Sfx.setPageVisible(!doc.hidden);
    });
  }

  function boot() {
    el.stage = byId('stage');
    el.levelChip = byId('levelChip');
    el.movesVal = byId('movesVal');
    el.goalChip = byId('goalChip');
    el.scoreVal = byId('scoreVal');
    el.scoreFill = byId('scoreFill');
    el.starMark1 = byId('starMark1');
    el.starMark2 = byId('starMark2');
    el.starMark3 = byId('starMark3');
    el.mapBtn = byId('mapBtn');
    el.restartBtn = byId('restartBtn');
    el.hintBtn = byId('hintBtn');
    el.soundBtn = byId('soundBtn');
    el.musicBtn = byId('musicBtn');
    el.rewardBtn = byId('rewardBtn');
    el.mapScreen = byId('mapScreen');
    el.totalStars = byId('totalStars');
    el.chapterTabs = byId('chapterTabs');
    el.chapterSub = byId('chapterSub');
    el.levelGrid = byId('levelGrid');
    el.playBtn = byId('playBtn');
    el.mapSoundBtn = byId('mapSoundBtn');
    el.mapMusicBtn = byId('mapMusicBtn');
    el.rewardMap = byId('rewardMap');
    el.resultScreen = byId('resultScreen');
    el.resultEyebrow = byId('resultEyebrow');
    el.resultTitle = byId('resultTitle');
    el.resultStars = byId('resultStars');
    el.resultScore = byId('resultScore');
    el.resultSub = byId('resultSub');
    el.nextBtn = byId('nextBtn');
    el.retryBtn = byId('retryBtn');
    el.toMapBtn = byId('toMapBtn');
    el.rewardResult = byId('rewardResult');
    el.toast = byId('toast');

    canvas = byId('board');
    ctx = canvas && canvas.getContext ? canvas.getContext('2d') : null;
    if (!ctx) {
      el.playBtn.disabled = true;
      return;
    }

    bindUi();
    bindInput();
    layout();
    readInsets();
    applySettings();
    renderMap();
    loadSaved();
    refreshRewardEntries();
    if (Bridge.setCloseRetention) Bridge.setCloseRetention(true);
    global.requestAnimationFrame(tick);

    /* 调试与自动化测试入口 */
    global.__match3 = {
      state: function () { return state; },
      score: function () { return score; },
      moves: function () { return movesLeft; },
      level: function () { return levelNo; },
      def: function () { return def; },
      board: function () { return board; },
      progress: function () { return progress; },
      start: startLevel,
      map: showMap,
      tap: function (x, y) { handleTap(y * board.size + x); },
      swap: attemptSwap,
      best: function () { return G.findBestMove(board); },
      win: function () { finish(true); },
      lose: function () { finish(false); },
      autoPlay: function (count) {
        var done = 0;
        function step() {
          if (state !== 'playing' || done >= count) return Promise.resolve(done);
          var mv = G.findBestMove(board);
          if (!mv) return Promise.resolve(done);
          done++;
          attemptSwap(mv.a, mv.b);
          var waited = 0;
          function poll() {
            waited += 120;
            if (state === 'playing' || state === 'over' || state === 'map' || waited > 8000) {
              return wait(120).then(step);
            }
            return wait(120).then(poll);
          }
          return wait(120).then(poll);
        }
        return step();
      }
    };
  }

  if (doc.readyState === 'loading') {
    doc.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})(window);
