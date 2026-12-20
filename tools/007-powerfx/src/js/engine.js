/* 超能爆发特效 · 渲染引擎。
   全部特效均为本工具原创的程序化绘制（Canvas 2D），不包含任何影视素材、角色形象或第三方图片。
   基线：Chrome 61 / ES2017。render() 把「照片 + 能量特效 + 后期」合成为一帧，
   预览与导出共用同一函数，只是画布尺寸不同。
   层次：照片 → 氛围调色 → 后景（会被人物挡住的元素）→ 前景（闪电、粒子、冲击波）→ 边缘光 → 后期。
   「护脸」用一块柔边保护罩把人物中心区域的特效擦掉，让能量看起来是从人物身后迸发出来的。 */
(function (global) {
  'use strict';

  var TAU = Math.PI * 2;
  var EXPORT_W = 1080;
  var EXPORT_H = 1440;
  /* 护脸保护罩：中心在画面 36% 高度处，横向半径 28% 宽度，纵向约 24% 高度 */
  var FACE_CX = 0.5;
  var FACE_CY = 0.36;
  var FACE_RX = 0.28;
  var FACE_RY = 0.24;

  var MODES = [
    { id: 'void', name: '暗金虚空', hint: '裂纹 · 碎石 · 暗金闪电', dot: '#e8a93a' },
    { id: 'halo', name: '星辉圣光', hint: '光翼 · 光环 · 星尘', dot: '#ffe08a' },
    { id: 'nova', name: '双星耀斑', hint: '等离子 · 闪电 · 冲击波', dot: '#5aa8ff' }
  ];

  /* ---------- 基础工具 ---------- */

  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function lerp(a, b, t) { return a + (b - a) * t; }

  /* 可复现的伪随机数（mulberry32），保证同一 seed 下画面稳定、动画连续 */
  function mulberry(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* ---------- 预渲染贴图（避免逐帧使用阴影模糊） ---------- */

  var sprites = {};

  function glowSprite(rgb) {
    var key = 'g' + rgb;
    if (sprites[key]) return sprites[key];
    var c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    var g = c.getContext('2d');
    var grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    grd.addColorStop(0, 'rgba(' + rgb + ',1)');
    grd.addColorStop(0.22, 'rgba(' + rgb + ',0.78)');
    grd.addColorStop(0.55, 'rgba(' + rgb + ',0.24)');
    grd.addColorStop(1, 'rgba(' + rgb + ',0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, 128, 128);
    sprites[key] = c;
    return c;
  }

  function smokeSprite(rgb) {
    var key = 's' + rgb;
    if (sprites[key]) return sprites[key];
    var c = document.createElement('canvas');
    c.width = 160;
    c.height = 160;
    var g = c.getContext('2d');
    var r = mulberry(20261220);
    for (var i = 0; i < 16; i++) {
      var x = 80 + (r() - 0.5) * 76;
      var y = 80 + (r() - 0.5) * 76;
      var rad = 24 + r() * 34;
      var grd = g.createRadialGradient(x, y, 0, x, y, rad);
      grd.addColorStop(0, 'rgba(' + rgb + ',0.30)');
      grd.addColorStop(1, 'rgba(' + rgb + ',0)');
      g.fillStyle = grd;
      g.beginPath();
      g.arc(x, y, rad, 0, TAU);
      g.fill();
    }
    sprites[key] = c;
    return c;
  }

  function grainSprite() {
    if (sprites.grain) return sprites.grain;
    var c = document.createElement('canvas');
    c.width = 96;
    c.height = 96;
    var g = c.getContext('2d');
    var data = g.createImageData(96, 96);
    var r = mulberry(777);
    for (var i = 0; i < data.data.length; i += 4) {
      var v = Math.round(r() * 255);
      data.data[i] = v;
      data.data[i + 1] = v;
      data.data[i + 2] = v;
      data.data[i + 3] = 255;
    }
    g.putImageData(data, 0, 0);
    sprites.grain = c;
    return c;
  }

  function glow(ctx, rgb, x, y, radius, alpha, op) {
    if (alpha <= 0.003 || radius <= 0) return;
    ctx.globalCompositeOperation = op || 'lighter';
    ctx.globalAlpha = clamp(alpha, 0, 1);
    ctx.drawImage(glowSprite(rgb), x - radius, y - radius, radius * 2, radius * 2);
  }

  function smoke(ctx, rgb, x, y, radius, alpha) {
    if (alpha <= 0.003) return;
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = clamp(alpha, 0, 1);
    ctx.drawImage(smokeSprite(rgb), x - radius, y - radius, radius * 2, radius * 2);
  }

  /* ---------- 形状 ---------- */

  /* 中点位移生成锯齿折线（闪电、裂纹共用） */
  function jagged(r, x1, y1, x2, y2, rough, depth) {
    var pts = [{ x: x1, y: y1 }, { x: x2, y: y2 }];
    var disp = rough;
    for (var d = 0; d < depth; d++) {
      var next = [pts[0]];
      for (var i = 0; i < pts.length - 1; i++) {
        var a = pts[i];
        var b = pts[i + 1];
        var dx = b.x - a.x;
        var dy = b.y - a.y;
        var len = Math.sqrt(dx * dx + dy * dy) || 1;
        var off = (r() - 0.5) * disp;
        next.push({ x: (a.x + b.x) / 2 - dy / len * off, y: (a.y + b.y) / 2 + dx / len * off });
        next.push(b);
      }
      pts = next;
      disp *= 0.56;
    }
    return pts;
  }

  function tracePath(ctx, pts) {
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
  }

  function strokePts(ctx, pts, width, style, op) {
    ctx.globalCompositeOperation = op || 'source-over';
    ctx.globalAlpha = 1;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.lineWidth = width;
    ctx.strokeStyle = style;
    tracePath(ctx, pts);
    ctx.stroke();
  }

  /* 由粗到细的描边（裂纹） */
  function strokeTaper(ctx, pts, width, style) {
    var segs = 5;
    var total = pts.length - 1;
    for (var s = 0; s < segs; s++) {
      var from = Math.floor(total * s / segs);
      var to = Math.floor(total * (s + 1) / segs);
      if (to <= from) continue;
      strokePts(ctx, pts.slice(from, to + 1), width * (1 - s * 0.17), style, 'source-over');
    }
  }

  /* 带分支的闪电：宽柔光 + 中层色光 + 亮芯 */
  function lightning(ctx, r, x1, y1, x2, y2, S, rgb, alpha) {
    var pts = jagged(r, x1, y1, x2, y2, S * 0.26, 5);
    strokePts(ctx, pts, S * 0.06, 'rgba(' + rgb + ',' + (0.16 * alpha).toFixed(3) + ')', 'lighter');
    strokePts(ctx, pts, S * 0.026, 'rgba(' + rgb + ',' + (0.4 * alpha).toFixed(3) + ')', 'lighter');
    strokePts(ctx, pts, S * 0.012, 'rgba(255,255,255,' + (0.95 * alpha).toFixed(3) + ')', 'lighter');
    for (var b = 0; b < 3; b++) {
      var idx = Math.floor(pts.length * (0.2 + r() * 0.5));
      var p0 = pts[idx];
      var ang = Math.atan2(y2 - y1, x2 - x1) + (r() - 0.5) * 1.7;
      var len = Math.sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1)) * (0.2 + r() * 0.25);
      var sub = jagged(r, p0.x, p0.y, p0.x + Math.cos(ang) * len, p0.y + Math.sin(ang) * len, S * 0.12, 4);
      strokePts(ctx, sub, S * 0.022, 'rgba(' + rgb + ',' + (0.34 * alpha).toFixed(3) + ')', 'lighter');
      strokePts(ctx, sub, S * 0.007, 'rgba(255,255,255,' + (0.8 * alpha).toFixed(3) + ')', 'lighter');
    }
  }

  /* 悬浮碎片：不规则多边形 + 高光描边 */
  function shard(ctx, r, x, y, size, rot, fill, edge) {
    var n = 5 + Math.floor(r() * 3);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.beginPath();
    for (var i = 0; i < n; i++) {
      var a = rot + (i / n) * TAU;
      var rad = size * (0.55 + r() * 0.6);
      var px = x + Math.cos(a) * rad;
      var py = y + Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.lineWidth = Math.max(1, size * 0.1);
    ctx.strokeStyle = edge;
    ctx.stroke();
  }

  /* 椭圆环（地面冲击波、能量环） */
  function ring(ctx, cx, cy, rx, ry, width, style, op, from, to) {
    ctx.globalCompositeOperation = op || 'lighter';
    ctx.globalAlpha = 1;
    ctx.lineWidth = width;
    ctx.strokeStyle = style;
    ctx.beginPath();
    ctx.ellipse(cx, cy, Math.max(0.5, rx), Math.max(0.5, ry), 0, from || 0, to === undefined ? TAU : to);
    ctx.stroke();
  }

  /* 周期性向外扩散的冲击波 */
  function shockwaves(ctx, cx, cy, W, S, t, p, rgb, count, flat) {
    for (var i = 0; i < count; i++) {
      var ph = (t * 0.45 + i / count) % 1;
      var rx = lerp(0.1, 0.95, ph) * W;
      var a = (1 - ph) * (1 - ph) * p;
      ring(ctx, cx, cy, rx, rx * flat, S * (0.012 + 0.022 * (1 - ph)), 'rgba(' + rgb + ',' + a.toFixed(3) + ')', 'lighter');
      ring(ctx, cx, cy, rx, rx * flat, S * 0.06, 'rgba(' + rgb + ',' + (a * 0.22).toFixed(3) + ')', 'lighter');
    }
  }

  /* 向上飘的余烬 / 星尘 */
  function embers(ctx, r, W, H, S, t, p, rgb, count, speed) {
    for (var i = 0; i < count; i++) {
      var px = r();
      var py = r();
      var sp = (0.02 + r() * 0.07) * (speed || 1);
      var sz = 0.006 + r() * 0.016;
      var ph = r() * TAU;
      var yy = ((py - t * sp) % 1 + 1) % 1;
      var xx = px + Math.sin(t * 0.7 + ph) * 0.025;
      var a = (0.25 + 0.75 * Math.abs(Math.sin(t * 1.6 + ph))) * p;
      glow(ctx, rgb, xx * W, yy * H, sz * S, a, 'lighter');
    }
  }

  /* 向外飞散的火花 */
  function sparks(ctx, r, cx, cy, W, H, S, t, p, rgb, count) {
    for (var i = 0; i < count; i++) {
      var ang = r() * TAU;
      var sp = 0.3 + r() * 0.6;
      var life = (t * (0.4 + r() * 0.5) + r()) % 1;
      var dist = (0.26 + life * sp) * S * 0.85;
      var x = cx + Math.cos(ang) * dist;
      var y = cy + Math.sin(ang) * dist * 1.1;
      var a = (1 - life) * p;
      glow(ctx, rgb, x, y, (0.006 + r() * 0.014) * S * (1 - life * 0.4), a, 'lighter');
    }
  }

  /* 从保护罩边缘向外迸发的能量条：让能量看起来是从人物身后喷出来的 */
  function burst(ctx, r, cx, cy, S, p, t, rgb, count, r0, r1, bright) {
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = 1;
    var base = bright || 0.55;
    for (var i = 0; i < count; i++) {
      var a = (i / count) * TAU + r() * 0.25 + Math.sin(t * 0.5 + i * 1.3) * 0.04;
      var from = r0 * (0.92 + r() * 0.2);
      var len = (r1 - r0) * (0.45 + r() * 0.85);
      var wdt = 0.018 + r() * 0.05;
      var pulse = 0.7 + 0.3 * Math.sin(t * 1.8 + i * 0.9);
      var x0 = cx + Math.cos(a) * from;
      var y0 = cy + Math.sin(a) * from * 1.15;
      var x1 = cx + Math.cos(a) * (from + len);
      var y1 = cy + Math.sin(a) * (from + len) * 1.15;
      var grd = ctx.createLinearGradient(x0, y0, x1, y1);
      grd.addColorStop(0, 'rgba(' + rgb + ',' + (base * p * pulse).toFixed(3) + ')');
      grd.addColorStop(1, 'rgba(' + rgb + ',0)');
      ctx.fillStyle = grd;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a - wdt) * from, cy + Math.sin(a - wdt) * from * 1.15);
      ctx.lineTo(x1, y1);
      ctx.lineTo(cx + Math.cos(a + wdt) * from, cy + Math.sin(a + wdt) * from * 1.15);
      ctx.closePath();
      ctx.fill();
    }
  }

  /* 人物边缘的轮廓光：让照片与特效在光影上融合，而不是贴上去的 */
  function rimLight(ctx, W, H, S, p, rgb) {
    ctx.save();
    ctx.globalCompositeOperation = 'overlay';
    ctx.globalAlpha = 1;
    ctx.translate(W * FACE_CX, H * FACE_CY);
    ctx.scale(1, FACE_RY / FACE_RX);
    var rad = S * 0.46;
    var grd = ctx.createRadialGradient(0, 0, rad * 0.45, 0, 0, rad);
    grd.addColorStop(0, 'rgba(' + rgb + ',0)');
    grd.addColorStop(0.62, 'rgba(' + rgb + ',' + (0.55 * p).toFixed(3) + ')');
    grd.addColorStop(1, 'rgba(' + rgb + ',0)');
    ctx.fillStyle = grd;
    ctx.beginPath();
    ctx.arc(0, 0, rad, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  /* ---------- 人像分层：纯色背景照片自动抠出人物 ---------- */

  var SEG_W = 240;
  var SEG_H = 320;
  var segCache = { key: '', result: null };

  /* 取画面上边、左右两边（不含底部，人物常占据底边）与四角的主色作为背景色 */
  function estimateBackground(data, W, H) {
    var hist = new Uint32Array(512);
    var sumR = new Float64Array(512);
    var sumG = new Float64Array(512);
    var sumB = new Float64Array(512);
    var edge = Math.max(2, Math.min(6, Math.round(Math.min(W, H) * 0.01)));
    var limitY = Math.round(H * 0.78);

    function add(p, weight) {
      var r = data[p], g = data[p + 1], b = data[p + 2];
      var bin = ((r >> 5) << 6) | ((g >> 5) << 3) | (b >> 5);
      hist[bin] += weight;
      sumR[bin] += r * weight;
      sumG[bin] += g * weight;
      sumB[bin] += b * weight;
    }

    var x, y;
    for (y = 0; y < edge; y++) {
      for (x = 0; x < W; x++) add((y * W + x) * 4, 1);
    }
    for (y = 0; y < limitY; y++) {
      for (x = 0; x < edge; x++) {
        add((y * W + x) * 4, 1);
        add((y * W + (W - 1 - x)) * 4, 1);
      }
    }
    var corners = [0, W - 1, (H - 1) * W, (H - 1) * W + W - 1];
    for (var c = 0; c < corners.length; c++) add(corners[c] * 4, 8);

    var best = 0;
    for (var i = 1; i < 512; i++) if (hist[i] > hist[best]) best = i;
    if (!hist[best]) return { r: 255, g: 255, b: 255 };
    return {
      r: Math.round(sumR[best] / hist[best]),
      g: Math.round(sumG[best] / hist[best]),
      b: Math.round(sumB[best] / hist[best])
    };
  }

  /* 上边与左右两边像素与背景色的距离分布：判断背景是否纯净，并据此定阈值 */
  function edgeStats(data, W, H, bg) {
    var edge = 2;
    var limitY = Math.round(H * 0.78);
    var sum = 0;
    var sum2 = 0;
    var n = 0;
    for (var y = 0; y < limitY; y++) {
      for (var x = 0; x < edge; x++) {
        var a = colorDist(data, (y * W + x) * 4, bg);
        var b = colorDist(data, (y * W + (W - 1 - x)) * 4, bg);
        sum += a + b;
        sum2 += a * a + b * b;
        n += 2;
      }
    }
    for (var x2 = 0; x2 < W; x2++) {
      var c = colorDist(data, x2 * 4, bg);
      sum += c;
      sum2 += c * c;
      n += 1;
    }
    var mean = sum / n;
    var variance = sum2 / n - mean * mean;
    return { mean: mean, std: Math.sqrt(Math.max(0, variance)) };
  }

  /* 颜色距离：色度差权重高、亮度差权重低。
     这样背景的柔和明暗渐变不会被当成人物，而肤色、深色衣服这种「色相或明暗明显不同」的区域会被保留。 */
  function colorDist(data, p, bg) {
    var dr = data[p] - bg.r;
    var dg = data[p + 1] - bg.g;
    var db = data[p + 2] - bg.b;
    var dl = 0.299 * dr + 0.587 * dg + 0.114 * db;
    var cr = dr - dl;
    var cg = dg - dl;
    var cb = db - dl;
    return Math.sqrt((cr * cr + cg * cg + cb * cb) * 1.3 + dl * dl * 0.36);
  }

  /* 从四边做连通泛洪：只有与边缘连通、且颜色接近背景色的像素才算背景。返回 1 = 人物，0 = 背景 */
  function detectAlpha(data, W, H, threshold, bg) {
    var alpha = new Float32Array(W * H);
    alpha.fill(1);
    var visits = new Uint8Array(W * H);
    var queue = new Int32Array(W * H);
    var head = 0;
    var tail = 0;
    var i;

    function similar(idx) {
      return colorDist(data, idx * 4, bg) <= threshold;
    }

    function seed(idx) {
      if (visits[idx]) return;
      visits[idx] = 1;
      if (!similar(idx)) return;
      alpha[idx] = 0;
      queue[tail++] = idx;
    }

    for (i = 0; i < W; i++) {
      seed(i);
      seed((H - 1) * W + i);
    }
    for (i = 0; i < H; i++) {
      seed(i * W);
      seed(i * W + W - 1);
    }

    while (head < tail) {
      var idx = queue[head++];
      var x = idx % W;
      var y = (idx - x) / W;
      if (x > 0) seed(idx - 1);
      if (x < W - 1) seed(idx + 1);
      if (y > 0) seed(idx - W);
      if (y < H - 1) seed(idx + W);
    }
    return alpha;
  }

  /* 向内收缩蒙版，去掉人物边缘残留的背景色 */
  function erode(alpha, W, H, times) {
    for (var t = 0; t < times; t++) {
      var tmp = new Float32Array(alpha.length);
      for (var y = 0; y < H; y++) {
        for (var x = 0; x < W; x++) {
          var i = y * W + x;
          var m = alpha[i];
          if (x > 0 && alpha[i - 1] < m) m = alpha[i - 1];
          if (x < W - 1 && alpha[i + 1] < m) m = alpha[i + 1];
          if (y > 0 && alpha[i - W] < m) m = alpha[i - W];
          if (y < H - 1 && alpha[i + W] < m) m = alpha[i + W];
          tmp[i] = m;
        }
      }
      alpha.set(tmp);
    }
  }

  /* 背景开运算：先腐蚀再膨胀，切断泛洪从背景渗入人物内部的细长通道 */
  function openBackground(alpha, W, H) {
    var i, x, y;
    var bg = new Uint8Array(W * H);
    for (i = 0; i < W * H; i++) bg[i] = alpha[i] < 0.5 ? 1 : 0;
    var er = new Uint8Array(W * H);
    for (y = 0; y < H; y++) {
      for (x = 0; x < W; x++) {
        i = y * W + x;
        var keep = bg[i];
        if (keep && x > 0 && !bg[i - 1]) keep = 0;
        if (keep && x < W - 1 && !bg[i + 1]) keep = 0;
        if (keep && y > 0 && !bg[i - W]) keep = 0;
        if (keep && y < H - 1 && !bg[i + W]) keep = 0;
        er[i] = keep;
      }
    }
    var di = new Uint8Array(W * H);
    for (y = 0; y < H; y++) {
      for (x = 0; x < W; x++) {
        i = y * W + x;
        var on = er[i];
        if (!on && x > 0 && er[i - 1]) on = 1;
        if (!on && x < W - 1 && er[i + 1]) on = 1;
        if (!on && y > 0 && er[i - W]) on = 1;
        if (!on && y < H - 1 && er[i + W]) on = 1;
        di[i] = on;
      }
    }
    for (i = 0; i < W * H; i++) alpha[i] = di[i] ? 0 : 1;
  }

  /* 只保留人物连通块，去掉角落暗角等孤立块 */
  function keepBlobs(alpha, W, H, minRatio) {
    var labels = new Int32Array(W * H);
    var queue = new Int32Array(W * H);
    var sizes = [0];
    var label = 0;
    for (var s = 0; s < W * H; s++) {
      if (alpha[s] < 0.5 || labels[s]) continue;
      label++;
      var head = 0;
      var tail = 0;
      var size = 0;
      queue[tail++] = s;
      labels[s] = label;
      while (head < tail) {
        var idx = queue[head++];
        size++;
        var x = idx % W;
        var y = (idx - x) / W;
        if (x > 0 && alpha[idx - 1] >= 0.5 && !labels[idx - 1]) { labels[idx - 1] = label; queue[tail++] = idx - 1; }
        if (x < W - 1 && alpha[idx + 1] >= 0.5 && !labels[idx + 1]) { labels[idx + 1] = label; queue[tail++] = idx + 1; }
        if (y > 0 && alpha[idx - W] >= 0.5 && !labels[idx - W]) { labels[idx - W] = label; queue[tail++] = idx - W; }
        if (y < H - 1 && alpha[idx + W] >= 0.5 && !labels[idx + W]) { labels[idx + W] = label; queue[tail++] = idx + W; }
      }
      sizes[label] = size;
    }
    var best = 1;
    for (var l = 2; l <= label; l++) if (sizes[l] > sizes[best]) best = l;
    var minSize = W * H * minRatio;
    for (var i = 0; i < W * H; i++) {
      if (alpha[i] < 0.5) continue;
      var lb = labels[i];
      if (lb !== best && sizes[lb] < minSize) alpha[i] = 0;
    }
  }

  /* 可分离箱式模糊，让边缘过渡自然 */
  function featherAlpha(alpha, W, H) {
    var tmp = new Float32Array(W * H);
    var x, y, i, sum, n;
    for (y = 0; y < H; y++) {
      var row = y * W;
      for (x = 0; x < W; x++) {
        sum = alpha[row + x];
        n = 1;
        if (x > 0) { sum += alpha[row + x - 1]; n++; }
        if (x < W - 1) { sum += alpha[row + x + 1]; n++; }
        tmp[row + x] = sum / n;
      }
    }
    for (y = 0; y < H; y++) {
      var row2 = y * W;
      for (x = 0; x < W; x++) {
        i = row2 + x;
        sum = tmp[i];
        n = 1;
        if (y > 0) { sum += tmp[i - W]; n++; }
        if (y < H - 1) { sum += tmp[i + W]; n++; }
        alpha[i] = sum / n;
      }
    }
  }

  function backgroundRatio(alpha) {
    var n = 0;
    for (var i = 0; i < alpha.length; i++) if (alpha[i] < 0.5) n++;
    return n / alpha.length;
  }

  /* 返回 { ok, mask, ratio, edgeDist }；mask 是人物层蒙版（不透明 = 人物） */
  function segment(image, crop, id) {
    var key = (id || 0) + '|' + Math.round(crop.sx) + '|' + Math.round(crop.sy) + '|' + Math.round(crop.sw) + '|' + Math.round(crop.sh);
    if (segCache.key === key) return segCache.result;
    var c = document.createElement('canvas');
    c.width = SEG_W;
    c.height = SEG_H;
    var g = c.getContext('2d');
    g.drawImage(image, crop.sx, crop.sy, crop.sw, crop.sh, 0, 0, SEG_W, SEG_H);
    var data = g.getImageData(0, 0, SEG_W, SEG_H).data;
    var bg = estimateBackground(data, SEG_W, SEG_H);
    var stats = edgeStats(data, SEG_W, SEG_H, bg);
    var dist = stats.mean;
    /* 阈值按边缘像素的距离分布自适应：背景越均匀，阈值越紧 */
    var threshold = clamp(stats.mean + stats.std * 3, 14, 24);
    var alpha = detectAlpha(data, SEG_W, SEG_H, threshold, bg);
    openBackground(alpha, SEG_W, SEG_H);
    keepBlobs(alpha, SEG_W, SEG_H, 0.04);
    var ratio = backgroundRatio(alpha);
    var ok = dist < 30 && ratio > 0.1 && ratio < 0.92;
    var mask = null;
    if (ok) {
      erode(alpha, SEG_W, SEG_H, 1);
      featherAlpha(alpha, SEG_W, SEG_H);
      mask = document.createElement('canvas');
      mask.width = SEG_W;
      mask.height = SEG_H;
      var mg = mask.getContext('2d');
      var img = mg.createImageData(SEG_W, SEG_H);
      for (var i = 0, p = 0; i < alpha.length; i++, p += 4) {
        img.data[p] = 255;
        img.data[p + 1] = 255;
        img.data[p + 2] = 255;
        img.data[p + 3] = Math.round(clamp(alpha[i], 0, 1) * 255);
      }
      mg.putImageData(img, 0, 0);
    }
    var result = { ok: ok, mask: mask, ratio: ratio, edgeDist: dist, threshold: threshold };
    segCache.key = key;
    segCache.result = result;
    return result;
  }

  /* ---------- 图层与保护 ---------- */

  var layers = [];

  function getLayer(W, H, slot) {
    var key = slot || 0;
    if (!layers[key]) layers[key] = [];
    var list = layers[key];
    for (var i = 0; i < list.length; i++) {
      if (list[i].width === W && list[i].height === H) return list[i];
    }
    var c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    list.push(c);
    if (list.length > 2) list.shift();
    return c;
  }

  /* 护脸保护罩：中心不透明（擦掉特效），向外柔化到透明 */
  var faceCache = { key: '', canvas: null };

  function faceMask(W, H) {
    var key = W + 'x' + H;
    if (faceCache.key === key) return faceCache.canvas;
    var w = 240;
    var h = 320;
    var c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    var g = c.getContext('2d');
    g.save();
    g.translate(w * FACE_CX, h * FACE_CY);
    g.scale(1, FACE_RY / FACE_RX);
    var rad = w * FACE_RX;
    var grd = g.createRadialGradient(0, 0, 0, 0, 0, rad);
    grd.addColorStop(0, 'rgba(255,255,255,0.95)');
    grd.addColorStop(0.62, 'rgba(255,255,255,0.92)');
    grd.addColorStop(0.84, 'rgba(255,255,255,0.5)');
    grd.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grd;
    g.beginPath();
    g.arc(0, 0, rad, 0, TAU);
    g.fill();
    g.restore();
    faceCache.key = key;
    faceCache.canvas = c;
    return c;
  }

  /* 导出完成后释放大尺寸图层，降低内存占用 */
  function trimLayers() {
    layers.length = 0;
  }

  /* 擦除图层里的特效：手动保护笔刷 + 自动护脸 */
  function applyProtect(lctx, protect, face, W, H) {
    if (protect) {
      lctx.save();
      lctx.globalCompositeOperation = 'destination-out';
      lctx.globalAlpha = 1;
      lctx.drawImage(protect, 0, 0, W, H);
      lctx.restore();
    }
    if (face) {
      lctx.save();
      lctx.globalCompositeOperation = 'destination-out';
      lctx.globalAlpha = 1;
      lctx.drawImage(faceMask(W, H), 0, 0, W, H);
      lctx.restore();
    }
  }

  /* ---------- 形态一：暗金虚空 ---------- */

  function voidBack(fx) {
    var ctx = fx.ctx, l = fx.lctx, W = fx.W, H = fx.H, S = fx.S, p = fx.p, t = fx.t;
    var cx = fx.cx, cy = fx.cy, r = fx.r;

    ctx.globalCompositeOperation = 'multiply';
    ctx.globalAlpha = 1;
    var k = lerp(255, 198, p);
    ctx.fillStyle = 'rgb(' + Math.round(k) + ',' + Math.round(k * 0.86) + ',' + Math.round(k * 0.72) + ')';
    ctx.fillRect(0, 0, W, H);

    glow(ctx, '255,168,66', cx, cy, S * 0.95, 0.52 * p, 'screen');
    glow(ctx, '255,224,150', cx, cy, S * 0.42, 0.3 * p, 'screen');

    /* 遮挡层：黑烟 */
    for (var i = 0; i < 13; i++) {
      var a = r() * TAU;
      var d = 0.46 + r() * 0.5;
      var x = cx + Math.cos(a) * d * W * 0.68 + Math.sin(t * 0.35 + i) * S * 0.025;
      var y = cy + Math.abs(Math.sin(a)) * d * H * 0.56 + H * 0.14 + Math.cos(t * 0.28 + i * 2) * S * 0.015;
      var rad = S * (0.26 + r() * 0.3);
      var al = (0.62 + 0.3 * Math.sin(t * 0.6 + i * 1.7)) * p;
      smoke(l, '10,6,3', x, y, rad, clamp(al, 0, 0.92));
    }

    /* 遮挡层：裂纹（从保护罩外缘向外延伸） */
    fx.cracks = [];
    for (var c = 0; c < 8; c++) {
      var ang = (c / 8) * TAU + r() * 0.6;
      var start = S * (0.27 + r() * 0.08);
      var len = S * (0.5 + r() * 0.45);
      var x1 = cx + Math.cos(ang) * start;
      var y1 = cy + Math.sin(ang) * start * 1.2;
      var pts = jagged(r, x1, y1, cx + Math.cos(ang) * (start + len), cy + Math.sin(ang) * (start + len) * 1.2, S * 0.16, 5);
      fx.cracks.push(pts);
      strokeTaper(l, pts, S * 0.03, 'rgba(8,4,2,0.95)');
    }

    /* 遮挡层：悬浮碎石 */
    for (var s = 0; s < 24; s++) {
      var a2 = r() * TAU;
      var d2 = 0.48 + r() * 0.5;
      var sr = mulberry(fx.seed * 31 + s * 17 + 5);
      var sx = cx + Math.cos(a2) * d2 * W * 0.64;
      var sy = cy + Math.sin(a2) * d2 * H * 0.6 + Math.sin(t * 0.7 + s) * S * 0.02;
      var size = S * (0.018 + r() * 0.04);
      var rot = r() * TAU + t * (r() - 0.5) * 0.9;
      shard(l, sr, sx, sy, size, rot, 'rgba(16,10,6,0.96)', 'rgba(255,190,90,0.92)');
    }

    /* 遮挡层：地面裂痕 */
    for (var g = 0; g < 5; g++) {
      var gy = H * (0.8 + g * 0.045);
      var gp = jagged(r, cx - W * (0.3 + r() * 0.2), gy, cx + W * (0.3 + r() * 0.2), gy + (r() - 0.5) * S * 0.04, S * 0.05, 4);
      strokeTaper(l, gp, S * 0.018, 'rgba(6,3,2,0.92)');
    }
  }

  function voidFront(fx) {
    var ctx = fx.ctx, W = fx.W, H = fx.H, S = fx.S, p = fx.p, t = fx.t, cx = fx.cx, cy = fx.cy;

    /* 裂纹里的暗金辉光 */
    for (var i = 0; i < fx.cracks.length; i++) {
      strokePts(ctx, fx.cracks[i], S * 0.034, 'rgba(255,140,40,' + (0.42 * p).toFixed(3) + ')', 'lighter');
      strokePts(ctx, fx.cracks[i], S * 0.01, 'rgba(255,220,150,' + Math.min(1, 1.05 * p).toFixed(3) + ')', 'lighter');
    }

    burst(ctx, fx.r, cx, cy, S, p, t, '255,176,70', 32, S * 0.3, S * 0.9, 0.78);

    /* 暗金闪电：每 0.14 秒换一次形状 */
    var lr = mulberry(fx.seed * 131 + Math.floor(t * 7));
    var flick = 0.7 + 0.3 * Math.abs(Math.sin(t * 9));
    for (var b = 0; b < 5; b++) {
      var ang = lr() * TAU;
      var sx = cx + Math.cos(ang) * S * 0.32;
      var sy = cy + Math.sin(ang) * S * 0.36;
      var ex = cx + Math.cos(ang) * S * (0.8 + lr() * 0.3);
      var ey = cy + Math.sin(ang) * S * (0.9 + lr() * 0.3);
      lightning(ctx, lr, sx, sy, ex, ey, S, '255,176,70', flick * p);
    }

    embers(ctx, fx.r, W, H, S, t, p, '255,186,84', 60, 1);
    shockwaves(ctx, cx, H * 0.88, W, S, t, p, '255,186,84', 3, 0.22);
    ring(ctx, cx, cy, S * 0.42, S * 0.48, S * 0.016, 'rgba(255,190,90,' + (0.72 * p).toFixed(3) + ')', 'lighter');
    ring(ctx, cx, cy, S * 0.42, S * 0.48, S * 0.06, 'rgba(255,150,50,' + (0.22 * p).toFixed(3) + ')', 'lighter');
  }

  /* ---------- 形态二：星辉圣光 ---------- */

  function haloBack(fx) {
    var ctx = fx.ctx, l = fx.lctx, W = fx.W, H = fx.H, S = fx.S, p = fx.p, t = fx.t;
    var cx = fx.cx, cy = fx.cy, r = fx.r;

    ctx.globalCompositeOperation = 'soft-light';
    ctx.globalAlpha = 1;
    ctx.fillStyle = 'rgba(255,204,110,' + (0.3 + 0.34 * p).toFixed(3) + ')';
    ctx.fillRect(0, 0, W, H);

    /* 背景压暗一档，避免浅亮背景与人物反差过大 */
    ctx.globalCompositeOperation = 'multiply';
    ctx.fillStyle = 'rgba(196,170,128,' + lerp(1, 0.8, p).toFixed(3) + ')';
    ctx.fillRect(0, 0, W, H);

    /* 自上而下的光柱 */
    var beam = ctx.createLinearGradient(0, 0, 0, H);
    beam.addColorStop(0, 'rgba(255,228,160,' + (0.5 * p).toFixed(3) + ')');
    beam.addColorStop(0.75, 'rgba(255,214,130,' + (0.14 * p).toFixed(3) + ')');
    beam.addColorStop(1, 'rgba(255,214,130,0)');
    ctx.globalCompositeOperation = 'screen';
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(cx - W * 0.16, 0);
    ctx.lineTo(cx + W * 0.16, 0);
    ctx.lineTo(cx + W * 0.48, H);
    ctx.lineTo(cx - W * 0.48, H);
    ctx.closePath();
    ctx.fill();

    glow(ctx, '255,206,120', cx, cy, S * 1.0, 0.36 * p, 'screen');
    glow(ctx, '255,246,214', cx, cy, S * 0.46, 0.16 * p, 'screen');

    /* 遮挡层：底部金色光雾与光尘碎片 */
    for (var m = 0; m < 10; m++) {
      var mx = r() * W;
      var my = H * (0.78 + r() * 0.26);
      var mr = S * (0.24 + r() * 0.26);
      var ma = (0.42 + 0.25 * Math.sin(t * 0.5 + m * 1.3)) * p;
      smoke(l, '255,206,120', mx + Math.sin(t * 0.3 + m) * S * 0.03, my, mr, clamp(ma, 0, 0.75));
    }
    for (var s = 0; s < 12; s++) {
      var a2 = r() * TAU;
      var d2 = 0.5 + r() * 0.45;
      var sr = mulberry(fx.seed * 53 + s * 13 + 3);
      shard(l, sr, cx + Math.cos(a2) * d2 * W * 0.62, cy + Math.sin(a2) * d2 * H * 0.58 + Math.sin(t * 0.6 + s) * S * 0.02,
        S * (0.014 + r() * 0.026), r() * TAU + t * (r() - 0.5) * 0.8, 'rgba(255,236,190,0.55)', 'rgba(255,255,255,0.9)');
    }
  }

  function haloFront(fx) {
    var ctx = fx.ctx, W = fx.W, H = fx.H, S = fx.S, p = fx.p, t = fx.t, cx = fx.cx, cy = fx.cy, r = fx.r;

    burst(ctx, r, cx, cy, S, p, t, '255,220,140', 30, S * 0.3, S * 0.92);

    /* 光环：三层缓慢反向旋转的虚线环 */
    for (var i = 0; i < 3; i++) {
      var rad = S * (0.4 + i * 0.085);
      ctx.save();
      ctx.setLineDash([S * (0.05 + i * 0.02), S * (0.03 + i * 0.015)]);
      ctx.lineDashOffset = (i % 2 ? -1 : 1) * t * S * 0.05;
      ring(ctx, cx, cy, rad, rad * 1.12, S * 0.014, 'rgba(255,226,150,' + (0.6 * p).toFixed(3) + ')', 'lighter');
      ring(ctx, cx, cy, rad, rad * 1.12, S * 0.005, 'rgba(255,255,255,' + (0.85 * p).toFixed(3) + ')', 'lighter');
      ctx.restore();
    }

    /* 光翼：左右对称的弧形羽光，从保护罩外缘展开 */
    for (var side = -1; side <= 1; side += 2) {
      for (var f = 0; f < 7; f++) {
        var ang = -1.05 + f * 0.22 + Math.sin(t * 0.8 + f) * 0.03;
        var len = S * (0.74 - f * 0.06);
        var from = S * 0.24;
        var ex = cx + side * Math.cos(ang) * len;
        var ey = cy + Math.sin(ang) * len;
        var qx = cx + side * Math.cos(ang - 0.4) * len * 0.62;
        var qy = cy + Math.sin(ang - 0.4) * len * 0.62;
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = 1;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx + side * Math.cos(ang) * from, cy + Math.sin(ang) * from);
        ctx.quadraticCurveTo(qx, qy, ex, ey);
        ctx.lineWidth = S * 0.036;
        ctx.strokeStyle = 'rgba(255,210,120,' + (0.22 * p).toFixed(3) + ')';
        ctx.stroke();
        ctx.lineWidth = S * 0.01;
        ctx.strokeStyle = 'rgba(255,250,225,' + (0.9 * p).toFixed(3) + ')';
        ctx.stroke();
      }
    }

    embers(ctx, r, W, H, S, t, p, '255,226,150', 66, 0.7);
    embers(ctx, r, W, H, S, t, p, '255,255,255', 28, 0.5);
    shockwaves(ctx, cx, H * 0.9, W, S, t, p, '255,220,140', 3, 0.2);
  }

  /* ---------- 形态三：双星耀斑 ---------- */

  function novaBack(fx) {
    var ctx = fx.ctx, l = fx.lctx, W = fx.W, H = fx.H, S = fx.S, p = fx.p, t = fx.t;
    var cx = fx.cx, cy = fx.cy, r = fx.r;

    ctx.globalCompositeOperation = 'soft-light';
    ctx.globalAlpha = 1;
    ctx.fillStyle = 'rgba(70,130,255,' + (0.34 + 0.34 * p).toFixed(3) + ')';
    ctx.fillRect(0, 0, W, H);

    ctx.globalCompositeOperation = 'multiply';
    ctx.fillStyle = 'rgba(196,212,255,' + lerp(1, 0.7, p).toFixed(3) + ')';
    ctx.fillRect(0, 0, W, H);

    /* 等离子光晕：中心被护脸罩擦掉后形成包裹人物的环形光 */
    var pulse = 1 + 0.06 * Math.sin(t * 3.2);
    glow(ctx, '60,130,255', cx, cy, S * 1.0 * pulse, 0.56 * p, 'screen');
    glow(ctx, '120,180,255', cx, cy, S * 0.7 * pulse, 0.4 * p, 'screen');
    glow(ctx, '225,240,255', cx, cy, S * 0.4 * pulse, 0.34 * p, 'lighter');

    /* 遮挡层：深蓝烟雾与冰晶碎片 */
    for (var i = 0; i < 12; i++) {
      var a = r() * TAU;
      var d = 0.47 + r() * 0.5;
      var x = cx + Math.cos(a) * d * W * 0.68 + Math.sin(t * 0.4 + i) * S * 0.03;
      var y = cy + Math.sin(a) * d * H * 0.58 + H * 0.06;
      var rad = S * (0.24 + r() * 0.28);
      var al = (0.52 + 0.28 * Math.sin(t * 0.7 + i * 1.9)) * p;
      smoke(l, '8,18,52', x, y, rad, clamp(al, 0, 0.85));
    }
    for (var s = 0; s < 20; s++) {
      var a2 = r() * TAU;
      var d2 = 0.48 + r() * 0.5;
      var sr = mulberry(fx.seed * 71 + s * 19 + 9);
      shard(l, sr, cx + Math.cos(a2) * d2 * W * 0.64, cy + Math.sin(a2) * d2 * H * 0.6 + Math.sin(t * 0.8 + s) * S * 0.025,
        S * (0.016 + r() * 0.034), r() * TAU + t * (r() - 0.5) * 1.2, 'rgba(14,30,74,0.9)', 'rgba(190,225,255,0.95)');
    }
  }

  function novaFront(fx) {
    var ctx = fx.ctx, W = fx.W, H = fx.H, S = fx.S, p = fx.p, t = fx.t, cx = fx.cx, cy = fx.cy, r = fx.r;

    burst(ctx, r, cx, cy, S, p, t, '110,180,255', 28, S * 0.3, S * 0.9);

    /* 向上窜动的等离子火舌，从保护罩外缘升起 */
    for (var i = 0; i < 16; i++) {
      var base = (i / 16) * TAU + t * 0.25;
      var bx = cx + Math.cos(base) * S * 0.3;
      var by = cy + Math.sin(base) * S * 0.2 + S * 0.02;
      var w = S * (0.08 + r() * 0.08);
      var h = S * (0.34 + r() * 0.4) * (0.85 + 0.2 * Math.sin(t * 2.6 + i * 1.3));
      var sway = Math.sin(t * 2 + i * 0.9) * S * 0.05;
      var grd = ctx.createLinearGradient(0, by, 0, by - h);
      grd.addColorStop(0, 'rgba(225,242,255,' + (0.85 * p).toFixed(3) + ')');
      grd.addColorStop(0.45, 'rgba(100,170,255,' + (0.5 * p).toFixed(3) + ')');
      grd.addColorStop(1, 'rgba(60,110,255,0)');
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 1;
      ctx.fillStyle = grd;
      ctx.beginPath();
      ctx.moveTo(bx - w / 2, by);
      ctx.quadraticCurveTo(bx - w / 2 + sway, by - h * 0.5, bx + sway * 1.6, by - h);
      ctx.quadraticCurveTo(bx + w / 2 + sway, by - h * 0.5, bx + w / 2, by);
      ctx.closePath();
      ctx.fill();
    }

    /* 环绕的能量弧（半径在保护罩之外） */
    for (var k = 0; k < 3; k++) {
      var rad = S * (0.44 + k * 0.1);
      var from = t * (1.1 + k * 0.35) * (k % 2 ? -1 : 1) + k * 2;
      ring(ctx, cx, cy, rad, rad * 0.5, S * 0.04, 'rgba(90,160,255,' + (0.28 * p).toFixed(3) + ')', 'lighter', from, from + 2.3);
      ring(ctx, cx, cy, rad, rad * 0.5, S * 0.01, 'rgba(225,242,255,' + (0.9 * p).toFixed(3) + ')', 'lighter', from, from + 2.3);
    }

    /* 蓝白闪电 */
    var lr = mulberry(fx.seed * 173 + Math.floor(t * 8));
    var flick = 0.55 + 0.45 * Math.abs(Math.sin(t * 11));
    for (var b = 0; b < 5; b++) {
      var ang = lr() * TAU;
      var sx = cx + Math.cos(ang) * S * 0.32;
      var sy = cy + Math.sin(ang) * S * 0.36;
      var ex = cx + Math.cos(ang) * S * (0.8 + lr() * 0.3);
      var ey = cy + Math.sin(ang) * S * (0.9 + lr() * 0.3);
      lightning(ctx, lr, sx, sy, ex, ey, S, '110,180,255', flick * p);
    }

    sparks(ctx, r, cx, cy, W, H, S, t, p, '150,205,255', 64);
    embers(ctx, r, W, H, S, t, p, '210,235,255', 32, 1.2);
    shockwaves(ctx, cx, cy, W, S, t, p, '120,185,255', 3, 0.9);
  }

  var IMPL = {
    void: { back: voidBack, front: voidFront, rim: '255,190,100', tint: '255,170,80' },
    halo: { back: haloBack, front: haloFront, rim: '255,224,150', tint: '255,210,130' },
    nova: { back: novaBack, front: novaFront, rim: '120,180,255', tint: '90,150,255' }
  };

  /* 最前层：少量飘在人物前方的光粒，增加纵深（避开人物中心） */
  function nearParticles(ctx, r, W, H, S, t, p, rgb, count) {
    for (var i = 0; i < count; i++) {
      var px = r();
      var py = r();
      var dx = (px - FACE_CX) / (FACE_RX * 1.3);
      var dy = (py - FACE_CY) / (FACE_RY * 1.3);
      if (dx * dx + dy * dy < 1) continue;
      var ph = r() * TAU;
      var sp = 0.03 + r() * 0.06;
      var yy = ((py - t * sp) % 1 + 1) % 1;
      var xx = px + Math.sin(t * 0.6 + ph) * 0.03;
      var a = (0.3 + 0.7 * Math.abs(Math.sin(t * 1.4 + ph))) * p;
      glow(ctx, rgb, xx * W, yy * H, (0.012 + r() * 0.022) * S, a * 0.8, 'lighter');
    }
  }

  /* ---------- 后期：暗角、颗粒、电影黑边、字幕 ---------- */

  function drawCaption(ctx, W, H, S, text, barH) {
    var size = Math.round(S * 0.05);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.font = '600 ' + size + 'px -apple-system, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    var y = barH ? H - barH / 2 : H * 0.93;
    ctx.lineJoin = 'round';
    ctx.lineWidth = Math.max(2, S * 0.012);
    ctx.strokeStyle = 'rgba(0,0,0,0.85)';
    ctx.strokeText(text, W / 2, y);
    ctx.fillStyle = '#ffffff';
    ctx.fillText(text, W / 2, y);
  }

  function post(ctx, W, H, S, o) {
    var vig = ctx.createRadialGradient(W / 2, H * 0.45, S * 0.32, W / 2, H * 0.5, S * 0.98);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(0,0,0,0.6)');
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, W, H);

    if (o.grain !== false) {
      ctx.globalCompositeOperation = 'overlay';
      ctx.globalAlpha = 0.07;
      ctx.fillStyle = ctx.createPattern(grainSprite(), 'repeat');
      ctx.fillRect(0, 0, W, H);
    }

    var barH = o.bars ? Math.round(H * 0.078) : 0;
    if (barH) {
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, W, barH);
      ctx.fillRect(0, H - barH, W, barH);
    }
    if (o.caption) drawCaption(ctx, W, H, S, o.caption, barH);
  }

  /* ---------- 对外接口 ---------- */

  /* 按 3:4 画幅裁切照片：cover 铺满，zoom 放大，ox/oy 为画面中心在可移动范围内的位置（0..1） */
  function cropRect(image, W, H, zoom, ox, oy) {
    var iw = image.naturalWidth || image.width;
    var ih = image.naturalHeight || image.height;
    var base = Math.max(W / iw, H / ih);
    var scale = base * zoom;
    var sw = W / scale;
    var sh = H / scale;
    var slackX = iw - sw;
    var slackY = ih - sh;
    var sx = slackX > 0 ? slackX * clamp(ox, 0, 1) : slackX / 2;
    var sy = slackY > 0 ? slackY * clamp(oy, 0, 1) : slackY / 2;
    return { sx: sx, sy: sy, sw: sw, sh: sh, slackX: slackX, slackY: slackY };
  }

  /* o: { image, crop, mode, power(0..1), seed, t(秒), protect(Canvas|null), face(是否护脸),
          cut(是否把人抠出来：true / false), caption, bars, grain } */
  function render(ctx, W, H, o) {
    var S = Math.min(W, H);
    var mode = IMPL[o.mode] ? o.mode : 'void';
    var face = o.face !== false;
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = '#05060a';
    ctx.fillRect(0, 0, W, H);
    if (o.image && o.crop) {
      ctx.imageSmoothingEnabled = true;
      if ('imageSmoothingQuality' in ctx) ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(o.image, o.crop.sx, o.crop.sy, o.crop.sw, o.crop.sh, 0, 0, W, H);
    }

    var layer = getLayer(W, H, 0);
    var lctx = layer.getContext('2d');
    lctx.setTransform(1, 0, 0, 1, 0, 0);
    lctx.clearRect(0, 0, W, H);

    var frontLayer = getLayer(W, H, 1);
    var fctx = frontLayer.getContext('2d');
    fctx.setTransform(1, 0, 0, 1, 0, 0);
    fctx.clearRect(0, 0, W, H);

    var fx = {
      ctx: ctx, lctx: lctx, W: W, H: H, S: S,
      p: clamp(o.power === undefined ? 0.8 : o.power, 0, 1),
      t: o.t || 0,
      seed: o.seed | 0,
      cx: W * FACE_CX,
      cy: H * FACE_CY,
      r: mulberry((o.seed | 0) * 977 + 13),
      cracks: []
    };

    /* 后景：氛围 + 背景能量 + 会挡住人物的元素（画在遮挡层） */
    IMPL[mode].back(fx);
    applyProtect(lctx, o.protect, face, W, H);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.drawImage(layer, 0, 0);

    /* 前景：闪电、粒子、冲击波，画在独立图层后叠加，护脸与保护笔刷同样生效 */
    fx.ctx = fctx;
    IMPL[mode].front(fx);
    applyProtect(fctx, o.protect, face, W, H);
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = 1;
    ctx.drawImage(frontLayer, 0, 0);

    /* 人物层：背景足够纯净时把人抠出来盖在特效之上，能量看起来从人物身后迸发 */
    var seg = null;
    if (o.cut !== false && o.image && o.crop) {
      seg = segment(o.image, o.crop, o.imageId || 0);
      if (!seg.ok) seg = null;
    }
    if (seg) {
      var person = getLayer(W, H, 2);
      var pctx = person.getContext('2d');
      pctx.setTransform(1, 0, 0, 1, 0, 0);
      pctx.globalAlpha = 1;
      pctx.globalCompositeOperation = 'source-over';
      pctx.clearRect(0, 0, W, H);
      pctx.drawImage(o.image, o.crop.sx, o.crop.sy, o.crop.sw, o.crop.sh, 0, 0, W, H);
      pctx.globalCompositeOperation = 'destination-in';
      pctx.drawImage(seg.mask, 0, 0, W, H);
      /* 人物身上只带一层很淡的能量色，不影响清晰度 */
      pctx.globalCompositeOperation = 'source-atop';
      pctx.fillStyle = 'rgba(' + IMPL[mode].tint + ',' + (0.14 * fx.p).toFixed(3) + ')';
      pctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      ctx.drawImage(person, 0, 0);
    }

    /* 最前层：少量飘在人物前方的光粒 */
    nearParticles(ctx, fx.r, W, H, S, fx.t, fx.p, IMPL[mode].rim, 26);

    /* 人物边缘的轮廓光，让照片与特效在光影上融合 */
    rimLight(ctx, W, H, S, fx.p, IMPL[mode].rim);

    post(ctx, W, H, S, o);
    ctx.restore();
  }

  global.MiniFx = {
    MODES: MODES,
    EXPORT_W: EXPORT_W,
    EXPORT_H: EXPORT_H,
    render: render,
    cropRect: cropRect,
    segment: segment,
    trimLayers: trimLayers
  };
})(window);
