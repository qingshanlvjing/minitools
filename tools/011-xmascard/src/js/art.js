/* 圣诞贺卡 · 全部矢量绘制（Canvas 2D）：4 套模板场景、4 套配色、8 个贴纸、文字排版。
   不引用任何外部图片/字体；随机元素使用固定种子，保证每次重绘画面一致。
   兼容 Chrome 61 基线：只用 ES2017 及更早语法。 */
(function (global) {
  'use strict';

  var W = 1080;
  var H = 1440;
  var TAU = Math.PI * 2;

  var FONT_CN = '"PingFang SC","Hiragino Sans GB","Microsoft YaHei","Noto Sans CJK SC","Source Han Sans SC",sans-serif';
  var FONT_EN = 'Georgia,"Times New Roman",serif';

  /* ---------- 配色 ---------- */

  var PALETTES = [
    {
      id: 'red', name: '红金',
      main: '#c8202c', mainDark: '#8a1420', mainLight: '#ea5a62',
      accent: '#f3c65f', accentDark: '#c48a22', accentLight: '#ffeab3',
      sky1: '#0f1a46', sky2: '#4b2a5c',
      pine1: '#1b4d37', pine2: '#2e7d55',
      giftA: '#c8202c', giftB: '#f3c65f', giftC: '#ffffff', giftD: '#2e7d55',
      ink: '#fff8ea', inkDark: '#5a1018'
    },
    {
      id: 'green', name: '松绿',
      main: '#1f6f52', mainDark: '#124634', mainLight: '#44a07b',
      accent: '#f2cf78', accentDark: '#c29434', accentLight: '#fff0c4',
      sky1: '#0a2233', sky2: '#1f4c48',
      pine1: '#16493a', pine2: '#2b8060',
      giftA: '#1f6f52', giftB: '#f2cf78', giftC: '#ffffff', giftD: '#c8202c',
      ink: '#fffaf0', inkDark: '#0e3326'
    },
    {
      id: 'blue', name: '冰蓝',
      main: '#2f6fb5', mainDark: '#1d4a82', mainLight: '#6ea8e2',
      accent: '#f5d98a', accentDark: '#c9a24a', accentLight: '#fff3cf',
      sky1: '#0a1c46', sky2: '#2c5c9c',
      pine1: '#1d5360', pine2: '#36868f',
      giftA: '#2f6fb5', giftB: '#f5d98a', giftC: '#ffffff', giftD: '#e0607e',
      ink: '#f7fbff', inkDark: '#173a66'
    },
    {
      id: 'pink', name: '暖粉',
      main: '#e0607e', mainDark: '#a83a58', mainLight: '#f59aae',
      accent: '#ffd9a0', accentDark: '#dba25a', accentLight: '#fff0d8',
      sky1: '#2a183f', sky2: '#7a3a62',
      pine1: '#2c5c50', pine2: '#4b8c76',
      giftA: '#e0607e', giftB: '#ffd9a0', giftC: '#ffffff', giftD: '#7a5aa8',
      ink: '#fff8f4', inkDark: '#7c2a45'
    }
  ];

  /* ---------- 基础工具 ---------- */

  function rng(seed) {
    var s = seed >>> 0;
    return function () {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function rgbOf(c) {
    if (typeof c !== 'string') return c;
    var n = parseInt(c.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function css(c) {
    var v = rgbOf(c);
    return 'rgb(' + v[0] + ',' + v[1] + ',' + v[2] + ')';
  }

  function mix(a, b, t) {
    var x = rgbOf(a), y = rgbOf(b);
    return 'rgb(' + Math.round(x[0] + (y[0] - x[0]) * t) + ',' +
      Math.round(x[1] + (y[1] - x[1]) * t) + ',' + Math.round(x[2] + (y[2] - x[2]) * t) + ')';
  }

  function rgba(c, a) {
    var v = rgbOf(c);
    return 'rgba(' + v[0] + ',' + v[1] + ',' + v[2] + ',' + a + ')';
  }

  function circle(ctx, x, y, r) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
  }

  function ell(ctx, x, y, rx, ry) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, TAU);
  }

  /* 圆角矩形路径（不使用 ctx.roundRect，Chrome 61 没有） */
  function rr(ctx, x, y, w, h, r) {
    r = Math.max(0, Math.min(r, w / 2, h / 2));
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.arcTo(x + w, y, x + w, y + r, r);
    ctx.lineTo(x + w, y + h - r);
    ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
    ctx.lineTo(x + r, y + h);
    ctx.arcTo(x, y + h, x, y + h - r, r);
    ctx.lineTo(x, y + r);
    ctx.arcTo(x, y, x + r, y, r);
    ctx.closePath();
  }

  function starPath(ctx, cx, cy, points, outer, inner, rot) {
    var i, r, a, x, y;
    ctx.beginPath();
    for (i = 0; i < points * 2; i++) {
      r = i % 2 === 0 ? outer : inner;
      a = (rot === undefined ? -Math.PI / 2 : rot) + i * Math.PI / points;
      x = cx + Math.cos(a) * r;
      y = cy + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath();
  }

  function softGlow(ctx, x, y, r, c, a) {
    var g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, rgba(c, a));
    g.addColorStop(1, rgba(c, 0));
    ctx.fillStyle = g;
    circle(ctx, x, y, r);
    ctx.fill();
  }

  /* 六角雪花线稿 */
  function snowflake(ctx, cx, cy, r, color, lw) {
    var i;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.strokeStyle = color;
    ctx.lineWidth = lw;
    ctx.lineCap = 'round';
    for (i = 0; i < 6; i++) {
      ctx.rotate(Math.PI / 3);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -r);
      ctx.moveTo(0, -r * 0.56);
      ctx.lineTo(-r * 0.2, -r * 0.76);
      ctx.moveTo(0, -r * 0.56);
      ctx.lineTo(r * 0.2, -r * 0.76);
      ctx.moveTo(0, -r * 0.3);
      ctx.lineTo(-r * 0.12, -r * 0.44);
      ctx.moveTo(0, -r * 0.3);
      ctx.lineTo(r * 0.12, -r * 0.44);
      ctx.stroke();
    }
    ctx.restore();
  }

  function ball(ctx, x, y, r) {
    var g = ctx.createRadialGradient(x - r * 0.32, y - r * 0.36, r * 0.1, x, y, r);
    g.addColorStop(0, '#ffffff');
    g.addColorStop(0.68, '#f1f6fd');
    g.addColorStop(1, '#cbd9ee');
    ctx.fillStyle = g;
    circle(ctx, x, y, r);
    ctx.fill();
  }

  function bow(ctx, x, y, s, col) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-s * 0.6, -s * 0.95, -s * 1.55, -s * 0.55, -s * 1.2, s * 0.05);
    ctx.bezierCurveTo(-s * 0.9, s * 0.42, -s * 0.3, s * 0.22, 0, 0);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(s * 0.6, -s * 0.95, s * 1.55, -s * 0.55, s * 1.2, s * 0.05);
    ctx.bezierCurveTo(s * 0.9, s * 0.42, s * 0.3, s * 0.22, 0, 0);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(-s * 0.55, s * 0.72);
    ctx.lineTo(-s * 0.18, s * 0.62);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(s * 0.55, s * 0.72);
    ctx.lineTo(s * 0.18, s * 0.62);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = mix(col, '#000000', 0.14);
    circle(ctx, 0, 0, s * 0.27);
    ctx.fill();
    ctx.restore();
  }

  /* 礼物盒：x 为左边，y 为底边 */
  function giftBox(ctx, x, y, w, h, col, rib, opt) {
    opt = opt || {};
    var lh = Math.max(16, Math.round(h * 0.2));
    var rw = Math.max(12, Math.round(w * 0.14));
    var top = y - h;
    var lx = x - 6;
    var lw = w + 12;
    var ly = top - lh * 0.45;
    var g, i;
    if (opt.shadow) {
      ctx.fillStyle = 'rgba(20,30,70,0.2)';
      ell(ctx, x + w / 2, y + 3, w * 0.62, Math.max(6, h * 0.07));
      ctx.fill();
    }
    g = ctx.createLinearGradient(x, 0, x + w, 0);
    g.addColorStop(0, mix(col, '#ffffff', 0.16));
    g.addColorStop(0.5, col);
    g.addColorStop(1, mix(col, '#000000', 0.16));
    ctx.fillStyle = g;
    ctx.fillRect(x, top, w, h);
    if (opt.pattern === 'dots') {
      ctx.fillStyle = rgba('#ffffff', 0.3);
      for (i = 0; i < 4; i++) {
        circle(ctx, x + w * (0.14 + 0.24 * i), top + h * 0.3, w * 0.045);
        ctx.fill();
        circle(ctx, x + w * (0.26 + 0.24 * i), top + h * 0.72, w * 0.045);
        ctx.fill();
      }
    } else if (opt.pattern === 'stripe') {
      ctx.fillStyle = rgba('#ffffff', 0.2);
      for (i = 0; i < 5; i++) ctx.fillRect(x + w * (0.08 + i * 0.2), top, w * 0.07, h);
    }
    ctx.fillStyle = rib;
    ctx.fillRect(x + w / 2 - rw / 2, top, rw, h);
    ctx.fillStyle = 'rgba(255,255,255,0.2)';
    ctx.fillRect(x + w / 2 - rw / 2, top, rw * 0.3, h);
    ctx.fillStyle = 'rgba(0,0,0,0.14)';
    ctx.fillRect(x, ly + lh, w, 5);
    g = ctx.createLinearGradient(lx, 0, lx + lw, 0);
    g.addColorStop(0, mix(col, '#ffffff', 0.24));
    g.addColorStop(0.5, mix(col, '#ffffff', 0.08));
    g.addColorStop(1, mix(col, '#000000', 0.1));
    ctx.fillStyle = g;
    ctx.fillRect(lx, ly, lw, lh);
    ctx.fillStyle = rib;
    ctx.fillRect(x + w / 2 - rw / 2, ly, rw, lh);
    ctx.fillStyle = 'rgba(255,255,255,0.2)';
    ctx.fillRect(x + w / 2 - rw / 2, ly, rw * 0.3, lh);
    if (opt.bow !== false) bow(ctx, x + w / 2, ly + 2, rw * 1.35, rib);
  }

  function holly(ctx, x, y, pal, s) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.fillStyle = pal.pine2;
    ctx.save();
    ctx.rotate(-0.5);
    ell(ctx, -20, 0, 20, 9);
    ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.rotate(0.5);
    ell(ctx, 20, 0, 20, 9);
    ctx.fill();
    ctx.restore();
    ctx.fillStyle = pal.main;
    circle(ctx, -6, 5, 7);
    ctx.fill();
    circle(ctx, 6, 5, 7);
    ctx.fill();
    circle(ctx, 0, -5, 7);
    ctx.fill();
    ctx.restore();
  }

  /* ---------- 通用场景元素 ---------- */

  function drawStars(ctx, r, count, yMax) {
    var i, x, y, rad, a;
    for (i = 0; i < count; i++) {
      x = r() * W;
      y = r() * yMax;
      rad = 0.7 + r() * 1.9;
      a = 0.3 + r() * 0.65;
      ctx.fillStyle = 'rgba(255,255,255,' + a.toFixed(3) + ')';
      circle(ctx, x, y, rad);
      ctx.fill();
    }
    for (i = 0; i < 12; i++) {
      x = 40 + r() * (W - 80);
      y = 30 + r() * (yMax - 70);
      rad = 7 + r() * 9;
      softGlow(ctx, x, y, rad * 2.4, '#ffffff', 0.4);
      ctx.fillStyle = '#ffffff';
      starPath(ctx, x, y, 4, rad, rad * 0.22);
      ctx.fill();
    }
  }

  function drawMoon(ctx, x, y, r) {
    var g;
    softGlow(ctx, x, y, r * 3.4, '#fff0c8', 0.5);
    softGlow(ctx, x, y, r * 1.8, '#fff6dc', 0.5);
    g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.2, x, y, r);
    g.addColorStop(0, '#fffdf2');
    g.addColorStop(1, '#f5e0ae');
    ctx.fillStyle = g;
    circle(ctx, x, y, r);
    ctx.fill();
    ctx.fillStyle = 'rgba(210,180,124,0.36)';
    circle(ctx, x - r * 0.28, y - r * 0.08, r * 0.17);
    ctx.fill();
    circle(ctx, x + r * 0.24, y + r * 0.3, r * 0.23);
    ctx.fill();
    circle(ctx, x + r * 0.12, y - r * 0.44, r * 0.1);
    ctx.fill();
  }

  function snowCap(ctx, px, py, vlx, vly, vrx, vry, color) {
    var n = 6, i, t, x, y;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(px, py);
    for (i = 1; i <= n; i++) {
      t = i === n ? 0.3 : (i % 2 === 1 ? 0.3 : 0.46);
      ctx.lineTo(px + (vrx - px) * t, py + (vry - py) * t);
    }
    for (i = n - 1; i >= 1; i--) {
      t = i % 2 === 1 ? 0.3 : 0.46;
      ctx.lineTo(px + (vlx - px) * t, py + (vly - py) * t);
    }
    ctx.closePath();
    ctx.fill();
  }

  /* 山脊：peaks 为 [x, 高度] 列表，相邻两峰之间的谷底取中点 */
  function drawMountains(ctx, peaks, base, color, capColor) {
    var i, n = peaks.length, vlx, vly, vrx, vry, px, ph;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(-80, base + 240);
    ctx.lineTo(-80, base - peaks[0][1] * 0.3);
    for (i = 0; i < n; i++) {
      px = peaks[i][0];
      ph = peaks[i][1];
      if (i === 0) {
        vlx = px - 220;
        vly = base - ph * 0.3;
      } else {
        vlx = (peaks[i - 1][0] + px) / 2;
        vly = base - Math.min(peaks[i - 1][1], ph) * 0.34;
      }
      if (i === n - 1) {
        vrx = px + 220;
        vry = base - ph * 0.3;
      } else {
        vrx = (px + peaks[i + 1][0]) / 2;
        vry = base - Math.min(ph, peaks[i + 1][1]) * 0.34;
      }
      ctx.lineTo(vlx, vly);
      ctx.lineTo(px, base - ph);
      ctx.lineTo(vrx, vry);
    }
    ctx.lineTo(W + 80, base - peaks[n - 1][1] * 0.3);
    ctx.lineTo(W + 80, base + 240);
    ctx.closePath();
    ctx.fill();
    if (capColor) {
      for (i = 0; i < n; i++) {
        px = peaks[i][0];
        ph = peaks[i][1];
        vlx = i === 0 ? px - 220 : (peaks[i - 1][0] + px) / 2;
        vly = i === 0 ? base - ph * 0.3 : base - Math.min(peaks[i - 1][1], ph) * 0.34;
        vrx = i === n - 1 ? px + 220 : (px + peaks[i + 1][0]) / 2;
        vry = i === n - 1 ? base - ph * 0.3 : base - Math.min(ph, peaks[i + 1][1]) * 0.34;
        snowCap(ctx, px, base - ph, vlx, vly, vrx, vry, capColor);
      }
    }
  }

  function smallPine(ctx, x, base, h, c1, c2, snow) {
    var i, ty, hw, th;
    ctx.fillStyle = '#4a3222';
    ctx.fillRect(x - h * 0.04, base - h * 0.14, h * 0.08, h * 0.16);
    for (i = 0; i < 3; i++) {
      ty = base - h * 0.1 - h * 0.26 * i;
      th = h * 0.42;
      hw = h * (0.27 - i * 0.065);
      ctx.fillStyle = i === 1 ? c2 : c1;
      ctx.beginPath();
      ctx.moveTo(x - hw, ty);
      ctx.lineTo(x, ty - th);
      ctx.lineTo(x + hw, ty);
      ctx.closePath();
      ctx.fill();
      if (snow) {
        ctx.fillStyle = snow;
        ctx.beginPath();
        ctx.moveTo(x, ty - th);
        ctx.lineTo(x - hw * 0.52, ty - th * 0.5);
        ctx.lineTo(x - hw * 0.12, ty - th * 0.56);
        ctx.closePath();
        ctx.fill();
      }
    }
  }

  function drawGround(ctx, y0, cTop, cBot) {
    var g = ctx.createLinearGradient(0, y0, 0, H);
    g.addColorStop(0, cTop);
    g.addColorStop(1, cBot);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(0, y0 + 10);
    ctx.bezierCurveTo(200, y0 - 26, 400, y0 + 22, 560, y0 + 2);
    ctx.bezierCurveTo(740, y0 - 18, 900, y0 + 18, W, y0 - 8);
    ctx.lineTo(W, H);
    ctx.lineTo(0, H);
    ctx.closePath();
    ctx.fill();
  }

  function drawDrifts(ctx, r, y0, count, color) {
    var i, x, y, w, h;
    ctx.fillStyle = color;
    for (i = 0; i < count; i++) {
      x = r() * W;
      y = y0 + 40 + r() * (H - y0 - 70);
      w = 110 + r() * 220;
      h = 9 + r() * 13;
      ctx.beginPath();
      ctx.moveTo(x - w, y);
      ctx.quadraticCurveTo(x, y - h, x + w, y);
      ctx.quadraticCurveTo(x, y + h * 0.45, x - w, y);
      ctx.fill();
    }
  }

  function drawSnowSparkles(ctx, r, y0, count) {
    var i, x, y, rad;
    ctx.fillStyle = '#ffffff';
    for (i = 0; i < count; i++) {
      x = r() * W;
      y = y0 + 30 + r() * (H - y0 - 50);
      rad = 5 + r() * 7;
      starPath(ctx, x, y, 4, rad, rad * 0.2);
      ctx.fill();
    }
  }

  function drawSnowfall(ctx, r, count) {
    var i, x, y, rad, a;
    for (i = 0; i < count; i++) {
      x = r() * W;
      y = r() * H;
      rad = 2 + r() * r() * 7;
      a = 0.4 + r() * 0.55;
      ctx.fillStyle = 'rgba(255,255,255,' + a.toFixed(2) + ')';
      circle(ctx, x, y, rad);
      ctx.fill();
    }
  }

  /* ---------- 模板一：圣诞树夜景 ---------- */

  function bigTree(ctx, cx, base, pal, r) {
    var top = base - 610;
    var tiers = 6;
    var stepH = 96;
    var cols = [pal.main, pal.accent, '#ffffff', pal.giftD];
    var lightCols = [pal.accentLight, pal.mainLight, '#ffffff', pal.accent];
    var i, k, g, tg;

    ctx.fillStyle = 'rgba(20,30,70,0.22)';
    ell(ctx, cx, base + 34, 280, 30);
    ctx.fill();

    tg = ctx.createLinearGradient(cx - 28, 0, cx + 28, 0);
    tg.addColorStop(0, '#7a5236');
    tg.addColorStop(1, '#4a2e1e');
    ctx.fillStyle = tg;
    ctx.fillRect(cx - 28, base - 60, 56, 96);

    for (i = 0; i < tiers; i++) {
      var yb = top + stepH * (i + 1) + 18;
      var yt = top + stepH * i - 8;
      var hw = 60 + (i + 1) * 33;
      var seg = (hw * 2) / 3;
      var x1;

      g = ctx.createLinearGradient(cx - hw, 0, cx + hw, 0);
      g.addColorStop(0, pal.pine2);
      g.addColorStop(0.55, pal.pine1);
      g.addColorStop(1, mix(pal.pine1, '#000000', 0.28));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(cx, yt);
      ctx.lineTo(cx + hw, yb);
      for (k = 0; k < 3; k++) {
        x1 = cx + hw - seg * (k + 1);
        ctx.quadraticCurveTo(x1 + seg / 2, yb + 26, x1, yb);
      }
      ctx.closePath();
      ctx.fill();

      /* 枝头的雪 */
      ctx.fillStyle = 'rgba(255,255,255,0.94)';
      for (k = 0; k < 3; k++) {
        var sx = cx + hw - seg * (k + 0.5);
        ctx.beginPath();
        ctx.moveTo(sx + seg * 0.42, yb - 5);
        ctx.quadraticCurveTo(sx, yb + 25, sx - seg * 0.42, yb - 5);
        ctx.quadraticCurveTo(sx, yb + 5, sx + seg * 0.42, yb - 5);
        ctx.fill();
      }

      /* 彩灯串（两端收在枝叶轮廓以内） */
      var p0x = cx - hw * 0.52, p0y = yb - 50;
      var p2x = cx + hw * 0.52, p2y = yb - 50;
      var p1x = cx, p1y = yb + 12;
      ctx.strokeStyle = rgba(pal.accentLight, 0.55);
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(p0x, p0y);
      ctx.quadraticCurveTo(p1x, p1y, p2x, p2y);
      ctx.stroke();
      var nl = 4 + i;
      for (k = 0; k < nl; k++) {
        var t = (k + 0.5) / nl;
        var bx = (1 - t) * (1 - t) * p0x + 2 * (1 - t) * t * p1x + t * t * p2x;
        var by = (1 - t) * (1 - t) * p0y + 2 * (1 - t) * t * p1y + t * t * p2y;
        var lc = lightCols[(k + i) % lightCols.length];
        softGlow(ctx, bx, by, 20, lc, 0.75);
        ctx.fillStyle = lc;
        circle(ctx, bx, by, 5);
        ctx.fill();
      }

      /* 装饰球 */
      var no = 2 + (i % 2) + (i > 2 ? 1 : 0);
      for (k = 0; k < no; k++) {
        var ox = cx + (k - (no - 1) / 2) * (hw * 1.25 / no) + (r() - 0.5) * 16;
        var oy = yb - 30 - r() * 22;
        var orad = 11 + r() * 4;
        var oc = cols[(k + i * 2) % cols.length];
        softGlow(ctx, ox, oy, orad * 2.2, oc, 0.45);
        g = ctx.createRadialGradient(ox - orad * 0.35, oy - orad * 0.35, 1, ox, oy, orad);
        g.addColorStop(0, '#ffffff');
        g.addColorStop(0.35, oc);
        g.addColorStop(1, mix(oc, '#000000', 0.3));
        ctx.fillStyle = g;
        circle(ctx, ox, oy, orad);
        ctx.fill();
      }
    }

    /* 树顶星 */
    var sy = top - 22;
    softGlow(ctx, cx, sy, 110, pal.accentLight, 0.75);
    g = ctx.createLinearGradient(cx - 40, sy - 40, cx + 40, sy + 40);
    g.addColorStop(0, pal.accentLight);
    g.addColorStop(1, pal.accentDark);
    ctx.fillStyle = g;
    starPath(ctx, cx, sy, 5, 46, 20);
    ctx.fill();
  }

  function sceneNight(ctx, pal) {
    var r = rng(20261224);
    var i, x, h;
    var sky = ctx.createLinearGradient(0, 0, 0, 840);
    sky.addColorStop(0, pal.sky1);
    sky.addColorStop(1, pal.sky2);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    var hz = ctx.createRadialGradient(540, 790, 40, 540, 790, 640);
    hz.addColorStop(0, rgba(pal.accentLight, 0.3));
    hz.addColorStop(1, rgba(pal.accentLight, 0));
    ctx.fillStyle = hz;
    ctx.fillRect(0, 0, W, 940);

    drawStars(ctx, r, 120, 640);
    drawMoon(ctx, 856, 206, 70);

    drawMountains(ctx, [[-30, 150], [170, 250], [390, 205], [610, 290], [830, 225], [1010, 262], [1130, 190]],
      770, mix(pal.sky2, '#ffffff', 0.2), 'rgba(255,255,255,0.5)');
    drawMountains(ctx, [[40, 150], [290, 232], [520, 176], [770, 242], [990, 196]],
      806, mix(pal.sky1, pal.sky2, 0.55), 'rgba(255,255,255,0.66)');

    for (i = 0; i < 16; i++) {
      x = i < 8 ? 20 + i * 70 + r() * 26 : 720 + (i - 8) * 46 + r() * 22;
      h = 64 + r() * 62;
      smallPine(ctx, x, 800 + r() * 26, h, mix(pal.pine1, pal.sky1, 0.3), mix(pal.pine2, pal.sky1, 0.35), 'rgba(255,255,255,0.75)');
    }

    drawGround(ctx, 800, '#f2f6ff', mix('#cfdcf5', pal.sky2, 0.28));
    drawDrifts(ctx, r, 830, 9, 'rgba(255,255,255,0.45)');

    /* 两侧的小松树，填补雪地留白 */
    ctx.fillStyle = 'rgba(20,30,70,0.18)';
    ell(ctx, 84, 916, 52, 9);
    ctx.fill();
    ell(ctx, 992, 908, 56, 9);
    ctx.fill();
    smallPine(ctx, 84, 912, 128, pal.pine1, pal.pine2, 'rgba(255,255,255,0.86)');
    smallPine(ctx, 992, 904, 140, pal.pine1, pal.pine2, 'rgba(255,255,255,0.86)');

    bigTree(ctx, 540, 880, pal, r);

    giftBox(ctx, 150, 916, 110, 70, pal.giftA, pal.giftB, { shadow: true });
    giftBox(ctx, 668, 912, 124, 84, pal.giftB, pal.main, { shadow: true, pattern: 'dots' });
    giftBox(ctx, 372, 926, 100, 62, pal.giftD, '#ffffff', { shadow: true });
    giftBox(ctx, 590, 930, 88, 54, pal.giftC, pal.main, { shadow: true });
    giftBox(ctx, 846, 896, 84, 52, pal.giftB, pal.giftD, { shadow: true });

    drawSnowSparkles(ctx, r, 840, 12);
  }

  /* ---------- 模板二：雪人 ---------- */

  function drawCabin(ctx, x, base, pal) {
    var w = 320, h = 170, top = base - h, i, y, g;
    var roofY = top + 8, peakY = top - 122;

    /* 烟囱 */
    ctx.fillStyle = '#7a4a3a';
    ctx.fillRect(x + w - 100, top - 156, 40, 96);
    ctx.fillStyle = 'rgba(0,0,0,0.15)';
    ctx.fillRect(x + w - 74, top - 156, 14, 96);
    ctx.fillStyle = '#ffffff';
    rr(ctx, x + w - 106, top - 168, 52, 20, 9);
    ctx.fill();

    /* 木墙 */
    g = ctx.createLinearGradient(x, 0, x + w, 0);
    g.addColorStop(0, '#a2704c');
    g.addColorStop(1, '#6f4630');
    ctx.fillStyle = g;
    ctx.fillRect(x, top, w, h);
    ctx.strokeStyle = 'rgba(40,20,10,0.32)';
    ctx.lineWidth = 3;
    for (i = 1; i < 7; i++) {
      y = top + i * (h / 7);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + w, y);
      ctx.stroke();
    }

    /* 屋顶与积雪 */
    ctx.fillStyle = pal.mainDark;
    ctx.beginPath();
    ctx.moveTo(x - 36, roofY);
    ctx.lineTo(x + w / 2, peakY);
    ctx.lineTo(x + w + 36, roofY);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 28;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x - 36, roofY - 4);
    ctx.lineTo(x + w / 2, peakY - 4);
    ctx.lineTo(x + w + 36, roofY - 4);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(190,205,230,0.7)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x - 30, roofY + 12);
    ctx.lineTo(x + w / 2, peakY + 14);
    ctx.lineTo(x + w + 30, roofY + 12);
    ctx.stroke();

    /* 门 */
    var dx = x + w / 2 - 30, dy = top + 60;
    ctx.fillStyle = pal.main;
    rr(ctx, dx, dy, 60, 110, 8);
    ctx.fill();
    ctx.fillStyle = rgba('#000000', 0.18);
    ctx.fillRect(dx + 8, dy + 10, 44, 96);
    ctx.fillStyle = pal.accent;
    circle(ctx, dx + 48, dy + 62, 5);
    ctx.fill();
    ctx.strokeStyle = pal.pine2;
    ctx.lineWidth = 8;
    circle(ctx, dx + 30, dy + 34, 13);
    ctx.stroke();
    ctx.fillStyle = pal.main;
    circle(ctx, dx + 30, dy + 22, 4.5);
    ctx.fill();

    /* 窗 */
    for (i = 0; i < 2; i++) {
      var wx = i === 0 ? x + 30 : x + w - 30 - 74;
      var wy = top + 50;
      softGlow(ctx, wx + 37, wy + 35, 96, '#ffd98a', 0.55);
      ctx.fillStyle = '#4a2c1c';
      ctx.fillRect(wx - 5, wy - 5, 84, 80);
      g = ctx.createLinearGradient(0, wy, 0, wy + 70);
      g.addColorStop(0, '#fff0b8');
      g.addColorStop(1, '#ffc65c');
      ctx.fillStyle = g;
      ctx.fillRect(wx, wy, 74, 70);
      ctx.fillStyle = '#4a2c1c';
      ctx.fillRect(wx + 34, wy, 6, 70);
      ctx.fillRect(wx, wy + 32, 74, 6);
      ctx.fillStyle = '#ffffff';
      rr(ctx, wx - 9, wy + 68, 92, 12, 6);
      ctx.fill();
    }

    /* 炊烟 */
    for (i = 0; i < 4; i++) {
      ctx.fillStyle = 'rgba(255,255,255,' + (0.5 - i * 0.1) + ')';
      circle(ctx, x + w - 80 + i * 16 + (i % 2) * 8, top - 206 - i * 34, 14 + i * 6);
      ctx.fill();
    }

    /* 门口的雪与灯光 */
    ctx.fillStyle = 'rgba(255,214,140,0.28)';
    ell(ctx, x + w / 2, base + 18, 190, 30);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ell(ctx, x + w / 2, base + 2, 210, 16);
    ctx.fill();
  }

  function drawFence(ctx, x, base, w) {
    var n = Math.round(w / 76), i, px;
    ctx.fillStyle = '#c9a885';
    ctx.fillRect(x, base - 52, w, 9);
    ctx.fillRect(x, base - 26, w, 9);
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.fillRect(x, base - 56, w, 5);
    ctx.fillRect(x, base - 30, w, 5);
    for (i = 0; i <= n; i++) {
      px = x + i * (w / n);
      ctx.fillStyle = '#d8bb98';
      ctx.fillRect(px - 8, base - 74, 16, 78);
      ctx.fillStyle = 'rgba(0,0,0,0.09)';
      ctx.fillRect(px + 2, base - 74, 6, 78);
      ctx.fillStyle = '#ffffff';
      ell(ctx, px, base - 75, 13, 8);
      ctx.fill();
    }
    ctx.fillStyle = 'rgba(255,255,255,0.95)';
    ctx.beginPath();
    ctx.moveTo(x - 20, base + 8);
    ctx.quadraticCurveTo(x + w * 0.3, base - 12, x + w * 0.6, base + 4);
    ctx.quadraticCurveTo(x + w * 0.85, base - 6, x + w + 20, base + 8);
    ctx.lineTo(x + w + 20, base + 22);
    ctx.lineTo(x - 20, base + 22);
    ctx.closePath();
    ctx.fill();
  }

  function drawSnowman(ctx, cx, base, s, pal) {
    var i, a, g;
    ctx.save();
    ctx.translate(cx, base);
    ctx.scale(s, s);

    ctx.fillStyle = 'rgba(30,50,100,0.2)';
    ell(ctx, 0, 2, 158, 22);
    ctx.fill();

    /* 树枝手臂 */
    ctx.strokeStyle = '#4a2e1c';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-96, -150);
    ctx.lineTo(-182, -222);
    ctx.moveTo(-150, -199);
    ctx.lineTo(-186, -196);
    ctx.moveTo(-140, -188);
    ctx.lineTo(-150, -226);
    ctx.moveTo(96, -150);
    ctx.lineTo(182, -222);
    ctx.moveTo(150, -199);
    ctx.lineTo(186, -196);
    ctx.moveTo(140, -188);
    ctx.lineTo(150, -226);
    ctx.stroke();

    ball(ctx, 0, -120, 128);
    ball(ctx, 0, -292, 88);

    /* 纽扣 */
    ctx.fillStyle = '#2b2b33';
    circle(ctx, 0, -146, 9);
    ctx.fill();
    circle(ctx, 0, -100, 9);
    ctx.fill();
    circle(ctx, 0, -54, 9);
    ctx.fill();

    /* 围巾 */
    ctx.fillStyle = pal.main;
    ctx.beginPath();
    ctx.moveTo(-86, -236);
    ctx.quadraticCurveTo(0, -192, 86, -236);
    ctx.lineTo(90, -198);
    ctx.quadraticCurveTo(0, -150, -90, -198);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = pal.accent;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(-82, -217);
    ctx.quadraticCurveTo(0, -172, 82, -217);
    ctx.stroke();
    ctx.fillStyle = pal.main;
    ctx.beginPath();
    ctx.moveTo(26, -190);
    ctx.lineTo(62, -196);
    ctx.lineTo(74, -84);
    ctx.lineTo(38, -80);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = pal.accent;
    ctx.fillRect(31, -150, 40, 8);
    ctx.fillRect(35, -116, 40, 8);
    ctx.fillStyle = pal.mainDark;
    for (i = 0; i < 4; i++) ctx.fillRect(38 + i * 9.5, -84, 5, 14);

    /* 脸 */
    ctx.fillStyle = 'rgba(240,120,130,0.3)';
    circle(ctx, -54, -276, 15);
    ctx.fill();
    circle(ctx, 54, -276, 15);
    ctx.fill();
    ctx.fillStyle = '#2b2b33';
    circle(ctx, -30, -312, 9);
    ctx.fill();
    circle(ctx, 30, -312, 9);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    circle(ctx, -33, -315, 3);
    ctx.fill();
    circle(ctx, 27, -315, 3);
    ctx.fill();
    g = ctx.createLinearGradient(-10, -300, 58, -282);
    g.addColorStop(0, '#f6a04c');
    g.addColorStop(1, '#e0702a');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(-12, -300);
    ctx.lineTo(14, -298);
    ctx.lineTo(60, -282);
    ctx.lineTo(10, -276);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#2b2b33';
    for (i = 0; i < 5; i++) {
      a = Math.PI * (0.26 + i * 0.12);
      circle(ctx, Math.cos(a) * 54, -300 + Math.sin(a) * 46, 5);
      ctx.fill();
    }

    /* 礼帽 */
    ctx.save();
    ctx.translate(0, -372);
    ctx.rotate(-0.1);
    ctx.fillStyle = pal.mainDark;
    ell(ctx, 0, 0, 100, 17);
    ctx.fill();
    rr(ctx, -60, -96, 120, 96, 8);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    rr(ctx, -60, -96, 34, 96, 8);
    ctx.fill();
    ctx.fillStyle = pal.accent;
    ctx.fillRect(-60, -30, 120, 20);
    holly(ctx, 34, -20, pal, 0.9);
    ctx.restore();

    ctx.restore();
  }

  function sceneSnowman(ctx, pal) {
    var r = rng(7788);
    var i, x, h;
    var sky = ctx.createLinearGradient(0, 0, 0, 800);
    sky.addColorStop(0, mix(pal.sky1, '#ffffff', 0.05));
    sky.addColorStop(1, mix(pal.sky2, '#ffffff', 0.12));
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    drawStars(ctx, r, 70, 520);
    drawMoon(ctx, 190, 190, 46);

    /* 远山与远松 */
    drawMountains(ctx, [[-30, 110], [200, 190], [430, 140], [660, 210], [880, 150], [1120, 180]],
      730, mix(pal.sky2, '#ffffff', 0.3), 'rgba(255,255,255,0.45)');
    drawMountains(ctx, [[120, 90], [420, 130], [720, 96], [1000, 140]],
      760, mix(pal.sky2, '#ffffff', 0.5), null);
    for (i = 0; i < 9; i++) {
      x = i < 4 ? 470 + i * 52 + r() * 20 : 880 + (i - 4) * 44 + r() * 16;
      h = 70 + r() * 50;
      smallPine(ctx, x, 768 + r() * 16, h, mix(pal.pine1, pal.sky2, 0.35), mix(pal.pine2, pal.sky2, 0.4), 'rgba(255,255,255,0.8)');
    }

    drawGround(ctx, 762, '#f8fbff', mix('#d3e1f6', pal.sky2, 0.3));

    /* 通往木屋的小路 */
    ctx.fillStyle = 'rgba(170,196,232,0.42)';
    ctx.beginPath();
    ctx.moveTo(252, 772);
    ctx.bezierCurveTo(300, 840, 520, 850, 600, 960);
    ctx.lineTo(760, 960);
    ctx.bezierCurveTo(640, 830, 380, 820, 306, 772);
    ctx.closePath();
    ctx.fill();

    drawCabin(ctx, 110, 770, pal);
    drawFence(ctx, 452, 772, 610);
    drawDrifts(ctx, r, 830, 8, 'rgba(255,255,255,0.5)');
    drawSnowman(ctx, 790, 924, 0.9, pal);
    drawSnowfall(ctx, r, 150);
  }

  /* ---------- 模板三：礼物盒 ---------- */

  function drawBunting(ctx, pal) {
    var cols = [pal.main, pal.accent, pal.giftD, pal.giftC];
    var n = 18, i, t, x, y, dx, dy, len, nx, ny, bw = 26;
    var p0x = 0, p0y = 36, p1x = 540, p1y = 150, p2x = W, p2y = 36;
    ctx.strokeStyle = rgba(pal.mainDark, 0.75);
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(p0x, p0y);
    ctx.quadraticCurveTo(p1x, p1y, p2x, p2y);
    ctx.stroke();
    for (i = 0; i < n; i++) {
      t = (i + 0.5) / n;
      x = (1 - t) * (1 - t) * p0x + 2 * (1 - t) * t * p1x + t * t * p2x;
      y = (1 - t) * (1 - t) * p0y + 2 * (1 - t) * t * p1y + t * t * p2y;
      dx = 2 * (1 - t) * (p1x - p0x) + 2 * t * (p2x - p1x);
      dy = 2 * (1 - t) * (p1y - p0y) + 2 * t * (p2y - p1y);
      len = Math.sqrt(dx * dx + dy * dy);
      dx /= len;
      dy /= len;
      nx = -dy;
      ny = dx;
      ctx.fillStyle = cols[i % cols.length];
      ctx.beginPath();
      ctx.moveTo(x - dx * bw, y - dy * bw);
      ctx.lineTo(x + dx * bw, y + dy * bw);
      ctx.lineTo(x + nx * 54, y + ny * 54);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = 'rgba(0,0,0,0.08)';
      ctx.beginPath();
      ctx.moveTo(x + dx * bw, y + dy * bw);
      ctx.lineTo(x + nx * 54, y + ny * 54);
      ctx.lineTo(x + dx * bw * 0.2, y + dy * bw * 0.2);
      ctx.closePath();
      ctx.fill();
    }
  }

  function drawConfetti(ctx, r, pal) {
    var cols = [pal.main, pal.accent, pal.giftD, pal.accentDark];
    var i, x, y, s, rot, len;
    for (i = 0; i < 48; i++) {
      x = r() * W;
      y = 150 + r() * 720;
      s = 9 + r() * 15;
      rot = r() * TAU;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot);
      ctx.globalAlpha = 0.5 + r() * 0.4;
      ctx.fillStyle = cols[i % cols.length];
      ctx.fillRect(-s / 2, -s / 4, s, s / 2);
      ctx.restore();
    }
    ctx.lineCap = 'round';
    ctx.lineWidth = 7;
    for (i = 0; i < 8; i++) {
      x = 50 + r() * 900;
      y = 170 + r() * 620;
      len = 120 + r() * 130;
      ctx.globalAlpha = 0.75;
      ctx.strokeStyle = cols[i % cols.length];
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.bezierCurveTo(x + len * 0.3, y - len * 0.4, x + len * 0.5, y + len * 0.4, x + len * 0.8, y - len * 0.1);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  function sceneGift(ctx, pal) {
    var r = rng(4242);
    var i, x, y, rad, g;
    g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, mix(pal.main, '#ffffff', 0.86));
    g.addColorStop(0.6, mix(pal.main, '#ffffff', 0.74));
    g.addColorStop(1, mix(pal.main, '#ffffff', 0.62));
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    softGlow(ctx, 540, 470, 660, '#ffffff', 0.6);
    for (i = 0; i < 18; i++) {
      x = r() * W;
      y = 140 + r() * 720;
      rad = 22 + r() * 54;
      ctx.fillStyle = i % 3 === 0 ? rgba(pal.accentLight, 0.34) : 'rgba(255,255,255,0.3)';
      circle(ctx, x, y, rad);
      ctx.fill();
    }

    drawBunting(ctx, pal);
    drawConfetti(ctx, r, pal);

    /* 雪地 */
    g = ctx.createLinearGradient(0, 1200, 0, H);
    g.addColorStop(0, '#ffffff');
    g.addColorStop(1, mix('#ffffff', pal.main, 0.14));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(0, 1226);
    ctx.bezierCurveTo(220, 1180, 420, 1236, 600, 1214);
    ctx.bezierCurveTo(780, 1192, 930, 1232, W, 1204);
    ctx.lineTo(W, H);
    ctx.lineTo(0, H);
    ctx.closePath();
    ctx.fill();

    /* 礼物堆：压在下面的大盒子只留丝带，蝴蝶结留给最上层的盒子 */
    giftBox(ctx, 350, 1304, 380, 250, pal.giftA, pal.giftB, { shadow: true, pattern: 'stripe', bow: false });
    giftBox(ctx, 432, 1030, 216, 128, pal.giftC, pal.main, {});
    giftBox(ctx, 104, 1300, 226, 172, pal.giftD, '#ffffff', { shadow: true, pattern: 'dots' });
    giftBox(ctx, 750, 1306, 236, 204, pal.giftB, pal.main, { shadow: true });
    giftBox(ctx, 300, 1352, 132, 86, pal.giftB, pal.giftD, { shadow: true });
    giftBox(ctx, 652, 1358, 112, 72, pal.giftA, '#ffffff', { shadow: true, pattern: 'dots' });

    /* 压在盒底的雪 */
    ctx.fillStyle = 'rgba(255,255,255,0.94)';
    ell(ctx, 217, 1304, 150, 15);
    ctx.fill();
    ell(ctx, 540, 1310, 230, 17);
    ctx.fill();
    ell(ctx, 868, 1310, 156, 15);
    ctx.fill();
    ell(ctx, 366, 1356, 92, 11);
    ctx.fill();
    ell(ctx, 708, 1362, 82, 10);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.55)';
    ell(ctx, 120, 1380, 210, 22);
    ctx.fill();
    ell(ctx, 900, 1396, 260, 24);
    ctx.fill();
    drawSnowSparkles(ctx, r, 1230, 10);

    /* 细金边 */
    ctx.strokeStyle = rgba(pal.accentDark, 0.75);
    ctx.lineWidth = 4;
    ctx.strokeRect(30, 30, W - 60, H - 60);
    ctx.strokeStyle = rgba(pal.accentDark, 0.4);
    ctx.lineWidth = 1.5;
    ctx.strokeRect(42, 42, W - 84, H - 84);
  }

  /* ---------- 模板四：极简红金 ---------- */

  function cornerOrnament(ctx, x, y, sx, sy, foil) {
    var i, a;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(sx, sy);
    ctx.strokeStyle = foil;
    ctx.fillStyle = foil;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, 92, 0, Math.PI / 2);
    ctx.stroke();
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, 110, 0, Math.PI / 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, 30);
    ctx.lineTo(11, 44);
    ctx.lineTo(0, 58);
    ctx.lineTo(-11, 44);
    ctx.closePath();
    ctx.fill();
    for (i = 0; i < 5; i++) {
      a = 0.16 + i * 0.3;
      circle(ctx, Math.cos(a) * 126, Math.sin(a) * 126, i % 2 === 0 ? 4 : 2.6);
      ctx.fill();
    }
    ctx.restore();
  }

  function divider(ctx, cx, y, half, foil) {
    ctx.strokeStyle = foil;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - half, y);
    ctx.lineTo(cx - 20, y);
    ctx.moveTo(cx + 20, y);
    ctx.lineTo(cx + half, y);
    ctx.stroke();
    ctx.fillStyle = foil;
    ctx.beginPath();
    ctx.moveTo(cx, y - 10);
    ctx.lineTo(cx + 10, y);
    ctx.lineTo(cx, y + 10);
    ctx.lineTo(cx - 10, y);
    ctx.closePath();
    ctx.fill();
    circle(ctx, cx - half - 10, y, 3);
    ctx.fill();
    circle(ctx, cx + half + 10, y, 3);
    ctx.fill();
  }

  function sceneMinimal(ctx, pal) {
    var r = rng(1357);
    var x, y, i, rad, g;
    ctx.fillStyle = pal.main;
    ctx.fillRect(0, 0, W, H);
    g = ctx.createRadialGradient(540, 420, 60, 540, 640, 900);
    g.addColorStop(0, rgba(pal.mainLight, 0.6));
    g.addColorStop(1, rgba(pal.mainDark, 0.55));
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = 'rgba(255,255,255,0.055)';
    for (y = 24; y < H; y += 36) {
      for (x = (Math.round(y / 36) % 2) * 18 + 18; x < W; x += 36) ctx.fillRect(x, y, 3, 3);
    }

    var foil = ctx.createLinearGradient(0, 0, W, H);
    foil.addColorStop(0, pal.accentLight);
    foil.addColorStop(0.3, pal.accent);
    foil.addColorStop(0.55, pal.accentDark);
    foil.addColorStop(0.8, pal.accent);
    foil.addColorStop(1, pal.accentLight);

    ctx.strokeStyle = foil;
    ctx.lineWidth = 6;
    ctx.strokeRect(48, 48, W - 96, H - 96);
    ctx.lineWidth = 2;
    ctx.strokeRect(66, 66, W - 132, H - 132);

    cornerOrnament(ctx, 48, 48, 1, 1, foil);
    cornerOrnament(ctx, W - 48, 48, -1, 1, foil);
    cornerOrnament(ctx, 48, H - 48, 1, -1, foil);
    cornerOrnament(ctx, W - 48, H - 48, -1, -1, foil);

    var flakes = [
      [178, 196, 60, 4], [902, 206, 46, 3.5], [152, 1258, 50, 3.5], [928, 1246, 64, 4],
      [540, 1268, 42, 3], [318, 150, 22, 2.2], [764, 150, 24, 2.2], [112, 700, 20, 2],
      [968, 724, 22, 2], [118, 960, 24, 2.2], [962, 984, 20, 2], [330, 1334, 20, 2],
      [752, 1334, 22, 2], [104, 470, 18, 2], [976, 450, 18, 2]
    ];
    for (i = 0; i < flakes.length; i++) {
      snowflake(ctx, flakes[i][0], flakes[i][1], flakes[i][2], foil, flakes[i][3]);
    }

    ctx.fillStyle = foil;
    for (i = 0; i < 40; i++) {
      x = 96 + r() * (W - 192);
      y = 96 + r() * (H - 192);
      if (x > 120 && x < W - 120 && y > 250 && y < 1180) continue;
      rad = 7 + r() * 12;
      starPath(ctx, x, y, 4, rad, rad * 0.2);
      ctx.fill();
    }

    divider(ctx, 540, 372, 190, foil);
    divider(ctx, 540, 1030, 190, foil);
  }

  /* ---------- 模板表 ---------- */

  var TEMPLATES = {
    night: {
      id: 'night', name: '圣诞树', style: 'dark', bodyMax: 46,
      layout: {
        to: { x: 540, y: 150, size: 56, maxW: 860 },
        body: { x: 150, y: 1004, w: 780, h: 250 },
        from: { x: 540, y: 1345, size: 46, maxW: 860 },
        plate: { x: 100, y: 962, w: 880, h: 330 }
      }
    },
    snowman: {
      id: 'snowman', name: '雪人', style: 'dark', bodyMax: 46,
      layout: {
        to: { x: 540, y: 150, size: 56, maxW: 860 },
        body: { x: 150, y: 1004, w: 780, h: 250 },
        from: { x: 540, y: 1345, size: 46, maxW: 860 },
        plate: { x: 100, y: 962, w: 880, h: 330 }
      }
    },
    gift: {
      id: 'gift', name: '礼物盒', style: 'light', bodyMax: 50,
      layout: {
        to: { x: 540, y: 222, size: 56, maxW: 860 },
        body: { x: 150, y: 338, w: 780, h: 310 },
        from: { x: 540, y: 752, size: 46, maxW: 860 },
        plate: { x: 100, y: 296, w: 880, h: 376 }
      }
    },
    minimal: {
      id: 'minimal', name: '极简', style: 'solid', bodyMax: 62,
      layout: {
        to: { x: 540, y: 318, size: 60, maxW: 800 },
        body: { x: 170, y: 420, w: 740, h: 560 },
        from: { x: 540, y: 1090, size: 50, maxW: 800 },
        plate: null
      }
    }
  };

  var TEMPLATE_ORDER = ['night', 'snowman', 'gift', 'minimal'];
  var SCENES = { night: sceneNight, snowman: sceneSnowman, gift: sceneGift, minimal: sceneMinimal };

  /* ---------- 文字 ---------- */

  var NO_LINE_START = '，。！？、；：）」』”’》〉…—,.!?:;)]}';

  function isLatin(c) {
    return /[A-Za-z0-9'.,!?&\-]/.test(c);
  }

  /* 拆成折行单元：汉字一字一单元，连续英文数字算一个单元，换行单独成单元 */
  function tokenize(s) {
    var out = [], i = 0, j, c, d;
    while (i < s.length) {
      c = s.charAt(i);
      d = s.charAt(i + 1);
      if (c === '\n' || c === '\r') {
        out.push('\n');
        i++;
      } else if (c >= '\ud800' && c <= '\udbff' && d >= '\udc00' && d <= '\udfff') {
        out.push(c + d);
        i += 2;
      } else if (isLatin(c)) {
        j = i + 1;
        while (j < s.length && isLatin(s.charAt(j))) j++;
        out.push(s.slice(i, j));
        i = j;
      } else {
        out.push(c);
        i++;
      }
    }
    return out;
  }

  function wrapTokens(ctx, tokens, maxW) {
    var lines = [], cur = [], i, t, j, carry;
    for (i = 0; i < tokens.length; i++) {
      t = tokens[i];
      if (t === '\n') {
        lines.push(cur.join(''));
        cur = [];
        continue;
      }
      if (cur.length === 0) {
        cur.push(t);
        continue;
      }
      cur.push(t);
      if (ctx.measureText(cur.join('')).width <= maxW) continue;
      cur.pop();
      /* 行首不能出现的标点：把上一行末尾的字一起带到下一行 */
      if (NO_LINE_START.indexOf(t) >= 0 && cur.length > 1) {
        carry = cur.pop();
        lines.push(cur.join(''));
        cur = [carry, t];
      } else {
        lines.push(cur.join(''));
        cur = [t];
      }
    }
    if (cur.length) lines.push(cur.join(''));
    for (j = 0; j < lines.length; j++) {
      if (lines[j] === '') lines[j] = ' ';
    }
    return lines;
  }

  /* 行数不变的前提下，把各行长度调得更均匀（避免最后一行只剩一两个字） */
  function balanceLines(ctx, tokens, maxW, targetCount) {
    var best = null;
    for (var k = 100; k >= 50; k -= 5) {
      var lines = wrapTokens(ctx, tokens, maxW * k / 100);
      if (lines.length !== targetCount) continue;
      var widest = 0;
      var narrow = 1e9;
      for (var i = 0; i < lines.length; i++) {
        var w = ctx.measureText(lines[i]).width;
        if (w > widest) widest = w;
        if (w < narrow) narrow = w;
      }
      if (widest > maxW) continue;
      var spread = widest - narrow;
      if (!best || spread < best.spread) best = { lines: lines, spread: spread };
    }
    return best ? best.lines : null;
  }

  /* 在区域内自动缩小字号，直到整段文字放得下 */
  function fitBody(ctx, text, box, maxSize) {
    var tokens = tokenize(text);
    var fs = maxSize, lines = [], lh, widest, i;
    while (fs >= 24) {
      ctx.font = '500 ' + fs + 'px ' + FONT_CN;
      lines = wrapTokens(ctx, tokens, box.w);
      lh = Math.round(fs * 1.56);
      widest = 0;
      for (i = 0; i < lines.length; i++) widest = Math.max(widest, ctx.measureText(lines[i]).width);
      if (lines.length * lh <= box.h && widest <= box.w) break;
      fs -= 2;
    }
    if (fs < 24) fs = 24;
    ctx.font = '500 ' + fs + 'px ' + FONT_CN;
    if (lines.length > 1) {
      var balanced = balanceLines(ctx, tokens, box.w, lines.length);
      if (balanced) lines = balanced;
    }
    return { lines: lines, size: fs, lh: Math.round(fs * 1.56) };
  }

  function drawPlate(ctx, p, style, pal) {
    var cx = p.x + p.w / 2;
    var cy = p.y;
    if (style === 'dark') {
      ctx.fillStyle = rgba(pal.sky1, 0.82);
      rr(ctx, p.x, p.y, p.w, p.h, 28);
      ctx.fill();
      ctx.strokeStyle = pal.accent;
      ctx.lineWidth = 2.5;
      rr(ctx, p.x, p.y, p.w, p.h, 28);
      ctx.stroke();
      ctx.strokeStyle = rgba(pal.accentLight, 0.36);
      ctx.lineWidth = 1.2;
      rr(ctx, p.x + 12, p.y + 12, p.w - 24, p.h - 24, 20);
      ctx.stroke();
    } else {
      ctx.fillStyle = 'rgba(255,255,255,0.74)';
      rr(ctx, p.x, p.y, p.w, p.h, 28);
      ctx.fill();
      ctx.strokeStyle = pal.accentDark;
      ctx.lineWidth = 2.5;
      rr(ctx, p.x, p.y, p.w, p.h, 28);
      ctx.stroke();
      ctx.strokeStyle = rgba(pal.accentDark, 0.36);
      ctx.lineWidth = 1.2;
      rr(ctx, p.x + 12, p.y + 12, p.w - 24, p.h - 24, 20);
      ctx.stroke();
    }
    ctx.fillStyle = style === 'dark' ? pal.sky1 : '#ffffff';
    circle(ctx, cx, cy, 27);
    ctx.fill();
    ctx.strokeStyle = style === 'dark' ? pal.accent : pal.accentDark;
    ctx.lineWidth = 2.5;
    circle(ctx, cx, cy, 27);
    ctx.stroke();
    snowflake(ctx, cx, cy, 15, style === 'dark' ? pal.accentLight : pal.accentDark, 2.2);
  }

  function drawNameLine(ctx, slot, prefix, name, prefixColor, ink, shadow) {
    var fs = slot.size, pw, nw, total, i;
    for (i = 0; i < 20; i++) {
      ctx.font = 'italic 600 ' + Math.round(fs * 0.8) + 'px ' + FONT_EN;
      pw = ctx.measureText(prefix).width;
      ctx.font = '700 ' + fs + 'px ' + FONT_CN;
      nw = ctx.measureText(name).width;
      total = pw + 18 + nw;
      if (total <= slot.maxW || fs <= 26) break;
      fs -= 2;
    }
    var x = slot.x - total / 2;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    if (shadow) {
      ctx.shadowColor = 'rgba(0,0,0,0.32)';
      ctx.shadowBlur = 10;
      ctx.shadowOffsetY = 3;
    }
    ctx.font = 'italic 600 ' + Math.round(fs * 0.8) + 'px ' + FONT_EN;
    ctx.fillStyle = prefixColor;
    ctx.fillText(prefix, x, slot.y + 2);
    ctx.font = '700 ' + fs + 'px ' + FONT_CN;
    ctx.fillStyle = ink;
    ctx.fillText(name, x + pw + 18, slot.y);
    ctx.shadowColor = 'rgba(0,0,0,0)';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;
  }

  function drawText(ctx, tpl, pal, text) {
    var L = tpl.layout;
    var light = tpl.style === 'light';
    var solid = tpl.style === 'solid';
    var ink = light ? pal.inkDark : pal.ink;
    var sub = light ? pal.mainDark : pal.accentLight;
    var shadow = !light;
    var fit, i, y0;

    if (L.plate) drawPlate(ctx, L.plate, tpl.style, pal);
    if (text.to) drawNameLine(ctx, L.to, 'To', text.to, sub, ink, shadow);
    if (text.body) {
      fit = fitBody(ctx, text.body, L.body, tpl.bodyMax);
      ctx.font = '500 ' + fit.size + 'px ' + FONT_CN;
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'center';
      if (shadow) {
        ctx.shadowColor = 'rgba(0,0,0,0.3)';
        ctx.shadowBlur = 8;
        ctx.shadowOffsetY = 2;
      }
      ctx.fillStyle = ink;
      y0 = L.body.y + (L.body.h - fit.lines.length * fit.lh) / 2;
      for (i = 0; i < fit.lines.length; i++) {
        ctx.fillText(fit.lines[i], L.body.x + L.body.w / 2, y0 + fit.lh * (i + 0.5));
      }
      ctx.shadowColor = 'rgba(0,0,0,0)';
      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;
    }
    /* 落款落在雪地或浅色底上，用深色字；极简模板是深色底，用浅色字 */
    if (text.from) {
      drawNameLine(ctx, L.from, 'From', text.from, solid ? pal.accentLight : pal.mainDark, solid ? pal.ink : pal.inkDark, solid);
    }
  }

  /* ---------- 贴纸 ---------- */

  var STICKERS = [
    { id: 'tree', name: '圣诞树' },
    { id: 'snowman', name: '雪人' },
    { id: 'gift', name: '礼物' },
    { id: 'bell', name: '铃铛' },
    { id: 'snowflake', name: '雪花' },
    { id: 'star', name: '星星' },
    { id: 'cane', name: '拐杖糖' },
    { id: 'hat', name: '圣诞帽' }
  ];

  /* 每个贴纸画在以原点为中心、约 ±100 的方框里 */
  var STICKER_DRAW = {
    tree: function (g, pal) {
      var tiers = [[78, 16, 74], [60, -22, 66], [40, -62, 62]];
      var i, gr, hw, yb, th, yt;
      g.fillStyle = '#6a452b';
      rr(g, -13, 56, 26, 34, 5);
      g.fill();
      for (i = 0; i < tiers.length; i++) {
        hw = tiers[i][0];
        yb = tiers[i][1];
        th = tiers[i][2];
        yt = yb - th;
        gr = g.createLinearGradient(-hw, 0, hw, 0);
        gr.addColorStop(0, pal.pine2);
        gr.addColorStop(0.6, pal.pine1);
        gr.addColorStop(1, mix(pal.pine1, '#000000', 0.24));
        g.fillStyle = gr;
        g.beginPath();
        g.moveTo(0, yt);
        g.lineTo(hw, yb);
        g.quadraticCurveTo(0, yb + 16, -hw, yb);
        g.closePath();
        g.fill();
        g.fillStyle = '#ffffff';
        g.beginPath();
        g.moveTo(hw * 0.82, yb - 4);
        g.quadraticCurveTo(0, yb + 19, -hw * 0.82, yb - 4);
        g.quadraticCurveTo(0, yb + 2, hw * 0.82, yb - 4);
        g.fill();
      }
      var orbs = [[-30, 30, pal.main], [24, 18, pal.accent], [-16, -18, pal.accent], [18, -40, pal.main], [-2, 2, pal.giftC]];
      for (i = 0; i < orbs.length; i++) {
        g.fillStyle = orbs[i][2];
        circle(g, orbs[i][0], orbs[i][1], 8);
        g.fill();
        g.fillStyle = 'rgba(255,255,255,0.55)';
        circle(g, orbs[i][0] - 2.5, orbs[i][1] - 2.5, 2.5);
        g.fill();
      }
      g.fillStyle = pal.accent;
      starPath(g, 0, -80, 5, 21, 9.5);
      g.fill();
    },

    snowman: function (g, pal) {
      var i;
      ball(g, 0, 34, 52);
      ball(g, 0, -34, 36);
      g.fillStyle = pal.main;
      g.beginPath();
      g.moveTo(-35, -14);
      g.quadraticCurveTo(0, 6, 35, -14);
      g.lineTo(37, 4);
      g.quadraticCurveTo(0, 24, -37, 4);
      g.closePath();
      g.fill();
      rr(g, 10, 2, 17, 44, 5);
      g.fill();
      g.fillStyle = pal.accent;
      g.fillRect(10, 14, 17, 6);
      g.fillRect(10, 30, 17, 6);
      g.fillStyle = pal.mainDark;
      ell(g, 0, -62, 43, 8);
      g.fill();
      rr(g, -27, -102, 54, 42, 5);
      g.fill();
      g.fillStyle = pal.accent;
      g.fillRect(-27, -74, 54, 9);
      g.fillStyle = '#2b2b33';
      circle(g, -12, -40, 4.6);
      g.fill();
      circle(g, 12, -40, 4.6);
      g.fill();
      circle(g, 0, 42, 4.6);
      g.fill();
      circle(g, 0, 60, 4.6);
      g.fill();
      g.fillStyle = '#f08a3c';
      g.beginPath();
      g.moveTo(-5, -34);
      g.lineTo(6, -34);
      g.lineTo(24, -27);
      g.closePath();
      g.fill();
      for (i = 0; i < 3; i++) {
        circle(g, -8 + i * 8, -22 + (i === 1 ? 3 : 0), 2.2);
        g.fill();
      }
    },

    gift: function (g, pal) {
      giftBox(g, -64, 74, 128, 96, pal.giftA, pal.giftB, { pattern: 'dots' });
    },

    bell: function (g, pal) {
      var gr;
      g.save();
      g.rotate(-0.14);
      g.strokeStyle = pal.main;
      g.lineWidth = 9;
      circle(g, 0, -68, 12);
      g.stroke();
      gr = g.createLinearGradient(-64, 0, 64, 0);
      gr.addColorStop(0, pal.accentLight);
      gr.addColorStop(0.45, pal.accent);
      gr.addColorStop(1, pal.accentDark);
      g.fillStyle = gr;
      g.beginPath();
      g.moveTo(-64, 44);
      g.bezierCurveTo(-46, 16, -50, -62, 0, -64);
      g.bezierCurveTo(50, -62, 46, 16, 64, 44);
      g.closePath();
      g.fill();
      rr(g, -76, 38, 152, 22, 11);
      g.fill();
      g.fillStyle = 'rgba(120,70,10,0.26)';
      g.fillRect(-66, 36, 132, 4);
      g.fillStyle = pal.accentDark;
      circle(g, 0, 70, 13);
      g.fill();
      g.strokeStyle = 'rgba(255,255,255,0.62)';
      g.lineWidth = 7;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(-30, -34);
      g.quadraticCurveTo(-34, -4, -44, 20);
      g.stroke();
      g.restore();
      holly(g, 0, -64, pal, 1);
    },

    snowflake: function (g) {
      snowflake(g, 0, 0, 82, 'rgba(96,140,200,0.6)', 17);
      snowflake(g, 0, 0, 82, '#ffffff', 10);
      g.fillStyle = '#ffffff';
      circle(g, 0, 0, 12);
      g.fill();
    },

    star: function (g, pal) {
      var gr = g.createLinearGradient(-70, -70, 70, 70);
      gr.addColorStop(0, pal.accentLight);
      gr.addColorStop(0.5, pal.accent);
      gr.addColorStop(1, pal.accentDark);
      g.fillStyle = gr;
      g.strokeStyle = gr;
      g.lineJoin = 'round';
      g.lineWidth = 12;
      starPath(g, 0, 4, 5, 78, 36);
      g.fill();
      g.stroke();
      g.fillStyle = 'rgba(255,255,255,0.4)';
      starPath(g, -12, -8, 5, 36, 16);
      g.fill();
    },

    cane: function (g, pal) {
      var c = document.createElement('canvas');
      var t, i, sh;
      c.width = 480;
      c.height = 480;
      t = c.getContext('2d');
      if (!t) return;
      t.translate(240, 240);
      t.scale(2, 2);
      t.lineCap = 'round';
      t.lineJoin = 'round';
      t.lineWidth = 38;
      t.strokeStyle = '#ffffff';
      t.beginPath();
      t.moveTo(28, 84);
      t.lineTo(28, -30);
      t.arc(-18, -30, 46, 0, Math.PI, true);
      t.lineTo(-64, -12);
      t.stroke();
      t.globalCompositeOperation = 'source-atop';
      t.strokeStyle = pal.main;
      t.lineWidth = 15;
      for (i = -280; i < 280; i += 42) {
        t.beginPath();
        t.moveTo(i, -130);
        t.lineTo(i + 130, 130);
        t.stroke();
      }
      sh = t.createLinearGradient(-70, 0, 50, 0);
      sh.addColorStop(0, 'rgba(0,0,0,0)');
      sh.addColorStop(0.6, 'rgba(0,0,0,0)');
      sh.addColorStop(1, 'rgba(40,10,20,0.22)');
      t.fillStyle = sh;
      t.fillRect(-120, -120, 240, 240);
      t.globalCompositeOperation = 'source-over';
      g.drawImage(c, -120, -120, 240, 240);
      bow(g, 28, 30, 20, pal.accent);
    },

    hat: function (g, pal) {
      var i, gr;
      gr = g.createLinearGradient(-70, -70, 60, 50);
      gr.addColorStop(0, pal.mainLight);
      gr.addColorStop(0.5, pal.main);
      gr.addColorStop(1, pal.mainDark);
      g.fillStyle = gr;
      g.beginPath();
      g.moveTo(-74, 48);
      g.quadraticCurveTo(-62, -62, 38, -78);
      g.quadraticCurveTo(92, -72, 86, -22);
      g.quadraticCurveTo(58, -40, 34, -8);
      g.quadraticCurveTo(44, 22, 74, 48);
      g.closePath();
      g.fill();
      g.strokeStyle = 'rgba(255,255,255,0.3)';
      g.lineWidth = 7;
      g.lineCap = 'round';
      g.beginPath();
      g.moveTo(-46, 20);
      g.quadraticCurveTo(-40, -30, 6, -58);
      g.stroke();
      g.fillStyle = '#ffffff';
      circle(g, 88, -14, 22);
      g.fill();
      rr(g, -90, 34, 180, 42, 20);
      g.fill();
      for (i = 0; i < 7; i++) {
        circle(g, -78 + i * 26, 72, 12);
        g.fill();
      }
      g.fillStyle = 'rgba(190,206,230,0.55)';
      g.fillRect(-76, 62, 152, 4);
    }
  };

  /* 贴纸位图缓存：预渲染成带白色模切描边的位图，拖动时只做 drawImage */
  var SPRITE_BOX = 280;     /* 贴纸占位方框（含描边留白），以 200 单位贴纸为基准 */
  var SPRITE_K = 1.5;       /* 位图相对画布坐标的倍率 */
  var spriteCache = {};

  function buildSprite(id, pal) {
    var size = Math.round(SPRITE_BOX * SPRITE_K);
    var art = document.createElement('canvas');
    var sil = document.createElement('canvas');
    var out = document.createElement('canvas');
    var a, s, o, i, ang, R;
    art.width = sil.width = out.width = size;
    art.height = sil.height = out.height = size;
    a = art.getContext('2d');
    s = sil.getContext('2d');
    o = out.getContext('2d');
    if (!a || !s || !o || !STICKER_DRAW[id]) return null;
    a.scale(SPRITE_K, SPRITE_K);
    a.translate(SPRITE_BOX / 2, SPRITE_BOX / 2);
    a.scale(SPRITE_BOX / 240, SPRITE_BOX / 240);
    STICKER_DRAW[id](a, pal);
    s.drawImage(art, 0, 0);
    s.globalCompositeOperation = 'source-in';
    s.fillStyle = '#fffdf8';
    s.fillRect(0, 0, size, size);
    R = 7 * SPRITE_K;
    for (i = 0; i < 12; i++) {
      ang = i * TAU / 12;
      o.drawImage(sil, Math.cos(ang) * R, Math.sin(ang) * R);
    }
    o.drawImage(sil, 0, 0);
    o.drawImage(art, 0, 0);
    return { canvas: out, box: SPRITE_BOX, key: id + '|' + pal.id };
  }

  function sprite(id, pal) {
    var key = id + '|' + pal.id;
    if (!spriteCache[key]) spriteCache[key] = buildSprite(id, pal);
    return spriteCache[key];
  }

  /* 把贴纸画到卡片上：x,y 为中心，size 为 200 单位方框对应的边长 */
  function drawSprite(ctx, sp, x, y, size) {
    if (!sp) return;
    var k = size / 200;
    var half = sp.box * k / 2;
    ctx.drawImage(sp.canvas, x - half, y - half, sp.box * k, sp.box * k);
  }

  /* ---------- 对外接口 ---------- */

  function paletteById(id) {
    for (var i = 0; i < PALETTES.length; i++) {
      if (PALETTES[i].id === id) return PALETTES[i];
    }
    return PALETTES[0];
  }

  function templateById(id) {
    return TEMPLATES[id] || TEMPLATES.night;
  }

  function drawScene(ctx, tplId, pal) {
    var fn = SCENES[tplId] || sceneNight;
    ctx.save();
    fn(ctx, pal);
    ctx.restore();
  }

  global.CardArt = {
    W: W,
    H: H,
    PALETTES: PALETTES,
    TEMPLATES: TEMPLATES,
    TEMPLATE_ORDER: TEMPLATE_ORDER,
    STICKERS: STICKERS,
    paletteById: paletteById,
    templateById: templateById,
    drawScene: drawScene,
    drawText: drawText,
    fitBody: fitBody,
    sprite: sprite,
    drawSprite: drawSprite
  };
})(window);
