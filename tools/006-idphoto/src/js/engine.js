/* 证件照换底色 · 图像处理。
   纯 Canvas 2D 实现，不联网、不使用 Worker / WASM。
   背景识别思路：取边缘像素的主色作为背景色，再从画面四边做连通泛洪，
   只有与边缘连通、且颜色接近背景色的像素才算背景；随后对蒙版做羽化。 */
(function (global) {
  'use strict';

  var SIZES = [
    { id: 'one', name: '一寸', w: 295, h: 413, mm: '25×35mm' },
    { id: 'two', name: '二寸', w: 413, h: 579, mm: '35×49mm' },
    { id: 'small2', name: '小二寸', w: 390, h: 567, mm: '33×48mm' },
    { id: 'small1', name: '小一寸', w: 260, h: 378, mm: '22×32mm' },
    { id: 'visa', name: '签证', w: 413, h: 531, mm: '35×45mm' }
  ];

  var COLORS = [
    { id: 'none', name: '原图', value: null, dot: 'linear-gradient(135deg,#c9ced6 0%,#eef1f4 100%)' },
    { id: 'white', name: '白底', value: '#ffffff', dot: '#ffffff' },
    { id: 'blue', name: '蓝底', value: '#438edb', dot: '#438edb' },
    { id: 'deepblue', name: '深蓝', value: '#2f5b9a', dot: '#2f5b9a' },
    { id: 'red', name: '红底', value: '#d9001b', dot: '#d9001b' },
    { id: 'gray', name: '灰底', value: '#e3e5e6', dot: '#e3e5e6' }
  ];

  function sizeById(id) {
    for (var i = 0; i < SIZES.length; i++) if (SIZES[i].id === id) return SIZES[i];
    return SIZES[0];
  }

  function colorById(id) {
    for (var i = 0; i < COLORS.length; i++) if (COLORS[i].id === id) return COLORS[i];
    return COLORS[0];
  }

  function hexToRgb(hex) {
    var s = String(hex).replace('#', '');
    if (s.length === 3) s = s[0] + s[0] + s[1] + s[1] + s[2] + s[2];
    var n = parseInt(s, 16);
    if (!isFinite(n)) return { r: 255, g: 255, b: 255 };
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
  }

  /* ---------- 裁剪与绘制 ---------- */

  /* 照片按「填满」的方式铺进画框：基准缩放取两条边都铺满的比例，再乘用户缩放。
     位置由 ox / oy（0–1）在可移动余量里取值。 */
  function cropRect(img, outW, outH, zoom, ox, oy) {
    var iw = img.naturalWidth || img.width;
    var ih = img.naturalHeight || img.height;
    var base = Math.max(outW / iw, outH / ih);
    var scale = base * zoom;
    var dw = iw * scale;
    var dh = ih * scale;
    var slackX = Math.max(0, dw - outW);
    var slackY = Math.max(0, dh - outH);
    return {
      x: -slackX * ox,
      y: -slackY * oy,
      w: dw,
      h: dh,
      slackX: slackX,
      slackY: slackY
    };
  }

  function drawPhoto(ctx, img, outW, outH, zoom, ox, oy) {
    var r = cropRect(img, outW, outH, zoom, ox, oy);
    ctx.clearRect(0, 0, outW, outH);
    ctx.imageSmoothingEnabled = true;
    if ('imageSmoothingQuality' in ctx) ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, 0, 0, img.naturalWidth || img.width, img.naturalHeight || img.height, r.x, r.y, r.w, r.h);
    return r;
  }

  /* ---------- 背景色估计 ---------- */

  /* 取画面四周边缘像素，按 32 级量化做直方图，取出现最多的那一档的平均色；
     四角像素额外加权，因为它们几乎一定是背景。 */
  function estimateBackground(data, W, H) {
    var hist = new Uint32Array(512);
    var sumR = new Float64Array(512);
    var sumG = new Float64Array(512);
    var sumB = new Float64Array(512);
    var edge = Math.max(2, Math.min(6, Math.round(Math.min(W, H) * 0.01)));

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
    for (y = 0; y < H; y++) {
      for (x = 0; x < edge; x++) {
        add((y * W + x) * 4, 1);
        add((y * W + (W - 1 - x)) * 4, 1);
      }
    }
    for (y = H - edge; y < H; y++) {
      for (x = 0; x < W; x++) add((y * W + x) * 4, 1);
    }
    var corners = [0, W - 1, (H - 1) * W, (H - 1) * W + W - 1];
    for (var c = 0; c < corners.length; c++) add(corners[c] * 4, 12);

    var best = 0;
    for (var i = 1; i < 512; i++) if (hist[i] > hist[best]) best = i;
    if (!hist[best]) return { r: 255, g: 255, b: 255 };
    return {
      r: Math.round(sumR[best] / hist[best]),
      g: Math.round(sumG[best] / hist[best]),
      b: Math.round(sumB[best] / hist[best])
    };
  }

  /* ---------- 前景蒙版 ---------- */

  /* 返回 Float32Array：1 表示人物，0 表示背景。容差 0–80 映射到颜色距离阈值。 */
  function detectAlpha(data, W, H, tolerance, bg) {
    var alpha = new Float32Array(W * H);
    alpha.fill(1);
    var threshold = 6 + tolerance * 1.15;
    var cr = bg.r;
    var cg = bg.g;
    var cb = bg.b;
    var visits = new Uint8Array(W * H);
    var queue = new Int32Array(W * H);
    var head = 0;
    var tail = 0;
    var i, p, dr, dg, db;

    function similar(idx) {
      p = idx * 4;
      dr = data[p] - cr;
      dg = data[p + 1] - cg;
      db = data[p + 2] - cb;
      return Math.sqrt(0.3 * dr * dr + 0.59 * dg * dg + 0.11 * db * db) <= threshold;
    }

    function seed(idx) {
      if (visits[idx]) return;
      if (!similar(idx)) { visits[idx] = 1; return; }
      visits[idx] = 1;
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

  /* 可分离箱式模糊，半径 1 像素，两遍，让边缘过渡自然一些 */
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
    return alpha;
  }

  /* 背景像素比例（用于提示容差是否过大） */
  function backgroundRatio(alpha) {
    var n = 0;
    for (var i = 0; i < alpha.length; i++) if (alpha[i] < 0.5) n++;
    return n / alpha.length;
  }

  /* ---------- 合成 ---------- */

  /* 把人物叠到纯色底上，结果写回 outData（与 srcData 同尺寸的 ImageData.data） */
  function compose(srcData, altData, alpha, color, W, H) {
    var s = srcData;
    var o = altData;
    var cr = color.r;
    var cg = color.g;
    var cb = color.b;
    for (var i = 0, p = 0; i < alpha.length; i++, p += 4) {
      var a = alpha[i];
      if (a >= 0.996) {
        o[p] = s[p];
        o[p + 1] = s[p + 1];
        o[p + 2] = s[p + 2];
        o[p + 3] = 255;
      } else if (a <= 0.004) {
        o[p] = cr;
        o[p + 1] = cg;
        o[p + 2] = cb;
        o[p + 3] = 255;
      } else {
        var inv = 1 - a;
        o[p] = s[p] * a + cr * inv;
        o[p + 1] = s[p + 1] * a + cg * inv;
        o[p + 2] = s[p + 2] * a + cb * inv;
        o[p + 3] = 255;
      }
    }
  }

  /* 画笔：以 (cx, cy) 为圆心、radius 为半径，把蒙版推向 value（0 擦掉 / 1 补回） */
  function paintAlpha(alpha, W, H, cx, cy, radius, value) {
    var r2 = radius * radius;
    var x0 = Math.max(0, Math.floor(cx - radius));
    var x1 = Math.min(W - 1, Math.ceil(cx + radius));
    var y0 = Math.max(0, Math.floor(cy - radius));
    var y1 = Math.min(H - 1, Math.ceil(cy + radius));
    var falloff = Math.max(1, radius * 0.45);
    for (var y = y0; y <= y1; y++) {
      var dy = y - cy;
      for (var x = x0; x <= x1; x++) {
        var dx = x - cx;
        var d2 = dx * dx + dy * dy;
        if (d2 > r2) continue;
        var d = Math.sqrt(d2);
        var t = Math.min(1, (radius - d) / falloff);
        if (t <= 0) continue;
        var idx = y * W + x;
        alpha[idx] = alpha[idx] * (1 - t) + value * t;
      }
    }
  }

  global.MiniId = {
    SIZES: SIZES,
    COLORS: COLORS,
    sizeById: sizeById,
    colorById: colorById,
    hexToRgb: hexToRgb,
    cropRect: cropRect,
    drawPhoto: drawPhoto,
    estimateBackground: estimateBackground,
    detectAlpha: detectAlpha,
    featherAlpha: featherAlpha,
    backgroundRatio: backgroundRatio,
    compose: compose,
    paintAlpha: paintAlpha
  };
}(window));