/* 九宫格切图 · 切图与合成（Canvas 2D，纯本地计算，兼容 ES2017）。 */
(function (global) {
  'use strict';

  var EXPORT_TILE = 1080; // 导出时每一格的边长（像素）
  var PREVIEW_WIDTH = 720; // 预览画布的总宽度（像素）

  var LAYOUTS = {
    '1x3': { cols: 3, rows: 1, name: '三宫格', count: 3 },
    '2x2': { cols: 2, rows: 2, name: '四宫格', count: 4 },
    '3x3': { cols: 3, rows: 3, name: '九宫格', count: 9 }
  };

  var BLUR_DIVISOR = 30; // 模糊背景：先把照片缩小到约 1/30，再放大铺满
  var BLUR_MIN_SIDE = 6;
  var WHITE = '#ffffff';

  function layout(key) {
    return LAYOUTS[key] || LAYOUTS['3x3'];
  }

  function count(key) {
    return layout(key).count;
  }

  function clamp01(value) {
    return value < 0 ? 0 : (value > 1 ? 1 : value);
  }

  /* “填满”模式：照片等比放大到盖住裁切框，ox / oy（0–1）决定偏出的部分 */
  function coverRect(imgW, imgH, boxW, boxH, ox, oy) {
    var scale = Math.max(boxW / imgW, boxH / imgH);
    var w = imgW * scale;
    var h = imgH * scale;
    return { x: (boxW - w) * clamp01(ox), y: (boxH - h) * clamp01(oy), w: w, h: h };
  }

  /* “完整”模式：照片等比缩小到完全放进裁切框并居中 */
  function containRect(imgW, imgH, boxW, boxH) {
    var scale = Math.min(boxW / imgW, boxH / imgH);
    var w = imgW * scale;
    var h = imgH * scale;
    return { x: (boxW - w) / 2, y: (boxH - h) / 2, w: w, h: h };
  }

  /* 照片在裁切框内可以拖动的余量（占裁切框的比例，0 表示不能拖动） */
  function slack(imgW, imgH, boxW, boxH) {
    var rect = coverRect(imgW, imgH, boxW, boxH, 0.5, 0.5);
    return { x: rect.w / boxW - 1, y: rect.h / boxH - 1 };
  }

  var tinyCanvas = null;

  /* 把照片缩小后再放大，得到柔和的模糊背景（不依赖 ctx.filter） */
  function drawBlurred(ctx, img, rect) {
    var tw = Math.max(BLUR_MIN_SIDE, Math.round(rect.w / BLUR_DIVISOR));
    var th = Math.max(BLUR_MIN_SIDE, Math.round(rect.h / BLUR_DIVISOR));
    if (!tinyCanvas) tinyCanvas = document.createElement('canvas');
    tinyCanvas.width = tw;
    tinyCanvas.height = th;
    var tinyCtx = tinyCanvas.getContext('2d');
    tinyCtx.imageSmoothingEnabled = true;
    tinyCtx.drawImage(img, 0, 0, tw, th);
    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(tinyCanvas, rect.x, rect.y, rect.w, rect.h);
    ctx.restore();
  }

  /* 在当前坐标原点绘制完整的合成画面（含间隙线）。unit 为每一格的边长（像素）。
     opts: { layout, gap（导出像素）, bg, fit: 'cover' | 'blur', ox, oy } */
  function paint(ctx, img, opts, unit) {
    var item = layout(opts.layout);
    var cols = item.cols;
    var rows = item.rows;
    var boxW = cols * unit;
    var boxH = rows * unit;
    var gap = (opts.gap || 0) * unit / EXPORT_TILE;
    var bg = opts.bg || WHITE;
    var imgW = img.naturalWidth || img.width;
    var imgH = img.naturalHeight || img.height;

    ctx.clearRect(0, 0, boxW, boxH);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, boxW, boxH);

    if (opts.fit === 'blur') {
      drawBlurred(ctx, img, coverRect(imgW, imgH, boxW, boxH, 0.5, 0.5));
      var front = containRect(imgW, imgH, boxW, boxH);
      ctx.drawImage(img, front.x, front.y, front.w, front.h);
    } else {
      var back = coverRect(imgW, imgH, boxW, boxH, opts.ox, opts.oy);
      ctx.drawImage(img, back.x, back.y, back.w, back.h);
    }

    if (gap > 0) {
      ctx.fillStyle = bg;
      for (var c = 1; c < cols; c++) {
        ctx.fillRect(c * unit - gap / 2, 0, gap, boxH);
      }
      for (var r = 1; r < rows; r++) {
        ctx.fillRect(0, r * unit - gap / 2, boxW, gap);
      }
    }
  }

  /* 绘制第 index 张（从 0 开始，按从左到右、从上到下的顺序）到指定画布 */
  function drawTile(canvas, img, opts, index) {
    var item = layout(opts.layout);
    var col = index % item.cols;
    var row = Math.floor(index / item.cols);
    canvas.width = EXPORT_TILE;
    canvas.height = EXPORT_TILE;
    var ctx = canvas.getContext('2d');
    ctx.save();
    ctx.translate(-col * EXPORT_TILE, -row * EXPORT_TILE);
    paint(ctx, img, opts, EXPORT_TILE);
    ctx.restore();
    return canvas;
  }

  /* 预览画布：宽度固定，高度随样式变化；无缝时叠加仅预览可见的参考线 */
  function drawPreview(canvas, img, opts) {
    var item = layout(opts.layout);
    var unit = PREVIEW_WIDTH / item.cols;
    canvas.width = PREVIEW_WIDTH;
    canvas.height = Math.round(unit * item.rows);
    var ctx = canvas.getContext('2d');
    paint(ctx, img, opts, unit);
    if (!(opts.gap > 0)) {
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
      ctx.lineWidth = Math.max(1, Math.round(unit / 160));
      ctx.beginPath();
      for (var c = 1; c < item.cols; c++) {
        ctx.moveTo(c * unit, 0);
        ctx.lineTo(c * unit, canvas.height);
      }
      for (var r = 1; r < item.rows; r++) {
        ctx.moveTo(0, r * unit);
        ctx.lineTo(canvas.width, r * unit);
      }
      ctx.stroke();
      ctx.restore();
    }
    return { width: canvas.width, height: canvas.height };
  }

  global.MiniGrid = {
    EXPORT_TILE: EXPORT_TILE,
    LAYOUTS: LAYOUTS,
    layout: layout,
    count: count,
    clamp01: clamp01,
    coverRect: coverRect,
    slack: slack,
    paint: paint,
    drawTile: drawTile,
    drawPreview: drawPreview
  };
})(window);
