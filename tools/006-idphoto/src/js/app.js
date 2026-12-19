/* 证件照换底色 · 页面逻辑（选图、裁切对齐、换底色、修边、保存相册、发笔记）。
   兼容 Chrome 61 基线：只用 ES2017 语法与 Canvas 2D。 */
(function () {
  'use strict';

  var JPEG_QUALITY = 0.94;
  var DEFAULT_TOP_RESERVE = 56;   // 读不到容器顶部按钮位置时预留的高度
  var STAGE_MARGIN = 20;          // 预览区四周预留的空间
  var BRUSH_CSS = 18;             // 画笔在屏幕上的半径（CSS 像素）
  var UNDO_LIMIT = 6;

  var state = {
    image: null,
    isSample: true,
    sizeId: 'one',
    colorId: 'white',
    zoom: 1,
    tolerance: 26,
    tool: 'move',
    ox: 0.5,
    oy: 0.5,
    alpha: null,   // 当前蒙版（含手绘修改）
    base: null,    // 自动识别出的原始蒙版（用于重置）
    hinted: false, // 是否已提示过修边用法
    imageSeq: 0,
    busy: false,
    dirty: false,
    rafId: 0,
    undo: [],
    saveBlocked: null,
    exportKey: ''
  };

  var el = {};
  var photo = null;     // 只放原始照片的画布（按导出尺寸裁切）
  var photoCtx = null;
  var work = null;      // 合成后的成品画布（预览与导出都用它）
  var workCtx = null;
  var outData = null;   // 复用的输出 ImageData
  var srcData = null;   // 缓存的原始照片像素（同一裁切下重复合成时复用）
  var drag = null;
  var stroke = null;

  function $(id) { return document.getElementById(id); }

  function sizeDef() { return window.MiniId.sizeById(state.sizeId); }
  function colorDef() { return window.MiniId.colorById(state.colorId); }

  /* ---------- 环境适配 ---------- */

  function detectSafeAreaSupport() {
    var supported = !!(window.CSS && window.CSS.supports &&
      window.CSS.supports('padding-bottom', 'env(safe-area-inset-bottom, 0px)'));
    if (!supported) document.documentElement.classList.add('no-env');
  }

  function probeSafeTop() {
    var probe = document.createElement('div');
    probe.style.cssText = 'position:absolute;top:0;left:0;width:0;visibility:hidden;pointer-events:none;height:env(safe-area-inset-top,0px);';
    document.body.appendChild(probe);
    var height = parseFloat(window.getComputedStyle(probe).height) || 0;
    document.body.removeChild(probe);
    return height;
  }

  function applyContentTop() {
    var fallback = probeSafeTop() + DEFAULT_TOP_RESERVE;
    window.XhsBridge.readContentTop().then(function (top) {
      var value = top === null ? fallback : top + 8;
      document.documentElement.style.setProperty('--content-top', value + 'px');
      layoutStage();
    });
  }

  /* ---------- 工作画布 ---------- */

  function context2d(canvas) {
    /* willReadFrequently 在旧内核里会被忽略，不影响运行；新内核可显著加快反复读像素 */
    try {
      var ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (ctx) return ctx;
    } catch (error) { /* 忽略 */ }
    return canvas.getContext('2d');
  }

  function ensureWork() {
    var def = sizeDef();
    if (work && work.width === def.w && work.height === def.h) return;
    photo = document.createElement('canvas');
    photo.width = def.w;
    photo.height = def.h;
    photoCtx = context2d(photo);
    work = document.createElement('canvas');
    work.width = def.w;
    work.height = def.h;
    workCtx = context2d(work);
    outData = workCtx.createImageData(def.w, def.h);
    srcData = null;
    state.alpha = null;
    state.base = null;
    state.undo = [];
  }

  /* 重新绘制：drawPhoto 后再按需识别背景并合成 */
  function rebuild(withDetect) {
    if (!state.image) return;
    ensureWork();
    var def = sizeDef();
    var W = def.w;
    var H = def.h;
    window.MiniId.drawPhoto(photoCtx, state.image, W, H, state.zoom, state.ox, state.oy);

    var color = colorDef();
    if (!color.value) {
      state.alpha = null;
      state.base = null;
      srcData = null;
      workCtx.clearRect(0, 0, W, H);
      workCtx.drawImage(photo, 0, 0);
      state.dirty = false;
      renderPreview();
      return;
    }

    srcData = photoCtx.getImageData(0, 0, W, H);
    if (withDetect || !state.alpha || state.alpha.length !== W * H) {
      var bg = window.MiniId.estimateBackground(srcData.data, W, H);
      var alpha = window.MiniId.detectAlpha(srcData.data, W, H, state.tolerance, bg);
      window.MiniId.featherAlpha(alpha, W, H);
      state.alpha = alpha;
      state.base = new Float32Array(alpha);
      state.undo = [];
    }
    var rgb = window.MiniId.hexToRgb(color.value);
    window.MiniId.compose(srcData.data, outData.data, state.alpha, rgb, W, H);
    workCtx.putImageData(outData, 0, 0);
    state.dirty = false;
    renderPreview();
  }

  /* 只重新合成（画笔修改后），不重新识别背景 */
  function recompose() {
    if (!state.image || !state.alpha || !srcData) { rebuild(true); return; }
    var def = sizeDef();
    var color = colorDef();
    if (!color.value) { renderPreview(); return; }
    var rgb = window.MiniId.hexToRgb(color.value);
    window.MiniId.compose(srcData.data, outData.data, state.alpha, rgb, def.w, def.h);
    workCtx.putImageData(outData, 0, 0);
    renderPreview();
  }

  /* 拖动 / 滑动期间用 requestAnimationFrame 合并重绘 */
  function scheduleRebuild() {
    state.dirty = true;
    if (state.rafId) return;
    state.rafId = window.requestAnimationFrame(function () {
      state.rafId = 0;
      if (!state.dirty) return;
      rebuild(true);
    });
  }

  /* ---------- 预览 ---------- */

  function renderPreview() {
    if (!work) return;
    var cssW = el.stage.clientWidth;
    var cssH = el.stage.clientHeight;
    if (!cssW || !cssH) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var pw = Math.round(cssW * dpr);
    var ph = Math.round(cssH * dpr);
    if (el.preview.width !== pw || el.preview.height !== ph) {
      el.preview.width = pw;
      el.preview.height = ph;
    }
    var ctx = el.preview.getContext('2d');
    ctx.clearRect(0, 0, pw, ph);
    ctx.imageSmoothingEnabled = true;
    if ('imageSmoothingQuality' in ctx) ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(work, 0, 0, work.width, work.height, 0, 0, pw, ph);
  }

  function layoutStage() {
    var appStyle = window.getComputedStyle(el.app);
    var padTop = parseFloat(appStyle.paddingTop) || 0;
    var padBottom = parseFloat(appStyle.paddingBottom) || 0;
    var availW = el.app.clientWidth - STAGE_MARGIN;
    var availH = el.app.clientHeight - padTop - padBottom - el.topbar.offsetHeight -
      el.panel.offsetHeight - el.actions.offsetHeight - STAGE_MARGIN - 10;
    if (availW <= 0 || availH <= 0) return;
    var def = sizeDef();
    var ratio = def.w / def.h;
    var cssW = Math.min(availW, availH * ratio);
    var cssH = cssW / ratio;
    el.stage.style.width = Math.max(1, Math.floor(cssW)) + 'px';
    el.stage.style.height = Math.max(1, Math.floor(cssH)) + 'px';
    renderPreview();
  }

  /* ---------- 状态与提示 ---------- */

  var toastTimer = null;
  function toast(message) {
    el.toast.textContent = message;
    el.toast.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.toast.classList.remove('is-visible');
    }, 2200);
  }

  function setStatus(text) {
    el.status.textContent = text;
  }

  function updateStatus() {
    if (!state.image) return;
    var def = sizeDef();
    var color = colorDef();
    var text = def.name + ' ' + def.mm + ' · ' + color.name;
    if (state.isSample) text += ' · 示例照片';
    setStatus(text);
  }

  function updateActionState() {
    var ready = !!state.image && !state.busy;
    el.save.disabled = !ready;
    el.post.disabled = !ready;
    el.pick.disabled = state.busy;
    el.pickMain.disabled = state.busy;
  }

  /* ---------- 面板构建 ---------- */

  function buildSizeSeg() {
    el.sizeSeg.innerHTML = '';
    var list = window.MiniId.SIZES;
    for (var i = 0; i < list.length; i++) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'seg-btn' + (list[i].id === state.sizeId ? ' is-active' : '');
      b.setAttribute('data-size', list[i].id);
      b.textContent = list[i].name;
      el.sizeSeg.appendChild(b);
    }
  }

  function buildColorSeg() {
    el.colorSeg.innerHTML = '';
    var list = window.MiniId.COLORS;
    for (var i = 0; i < list.length; i++) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'seg-btn' + (list[i].id === state.colorId ? ' is-active' : '');
      b.setAttribute('data-color', list[i].id);
      var dot = document.createElement('span');
      dot.className = 'dot';
      dot.style.background = list[i].dot;
      b.appendChild(dot);
      b.appendChild(document.createTextNode(list[i].name));
      el.colorSeg.appendChild(b);
    }
  }

  /* ---------- 选图 ---------- */

  function openPicker() {
    if (state.busy) return;
    el.file.click();
  }

  function loadImage(src) {
    return new Promise(function (resolve, reject) {
      var img = new Image();
      img.onload = function () { resolve(img); };
      img.onerror = function () { reject(new Error('这张图片无法读取，请换一张试试')); };
      img.src = src;
    });
  }

  function setImage(img, isSample) {
    state.image = img;
    state.isSample = isSample;
    state.ox = 0.5;
    state.oy = 0.5;
    state.zoom = 1;
    state.imageSeq += 1;
    state.alpha = null;
    state.base = null;
    state.undo = [];
    state.tool = 'move';
    syncToolButtons();
    el.zoom.value = '100';
    el.zoomVal.textContent = '1.0×';
    el.badge.classList.toggle('is-hidden', !isSample);
    el.stageHint.classList.add('is-hidden');
    el.dragTip.classList.toggle('is-hidden', colorDef().value === null);
    el.guides.classList.remove('is-hidden');
    refreshColorTools();
    rebuild(true);
    updateStatus();
    updateActionState();
    checkBgRatio();
  }

  function onFileChosen() {
    var file = el.file.files && el.file.files[0];
    el.file.value = '';
    if (!file) return;
    if (file.type && !/^image\//.test(file.type)) {
      toast('只能选择图片');
      return;
    }
    var useObjectUrl = typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function';
    if (!useObjectUrl && !window.FileReader) {
      toast('当前环境不支持读取图片');
      return;
    }
    setStatus('正在读取照片…');
    var objectUrl = null;
    var loadPromise;
    if (useObjectUrl) {
      objectUrl = URL.createObjectURL(file);
      loadPromise = loadImage(objectUrl);
    } else {
      loadPromise = new Promise(function (resolve, reject) {
        var reader = new FileReader();
        reader.onload = function () { loadImage(reader.result).then(resolve, reject); };
        reader.onerror = function () { reject(new Error('这张图片无法读取，请换一张试试')); };
        reader.readAsDataURL(file);
      });
    }
    loadPromise.then(function (img) {
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      setImage(img, false);
    }, function (error) {
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      updateStatus();
      toast(error && error.message ? error.message : '读取失败，请换一张试试');
    });
  }

  /* ---------- 底色与工具显隐 ---------- */

  function refreshColorTools() {
    var hasColor = !!colorDef().value;
    el.tolRow.classList.toggle('is-hidden', !hasColor);
    el.toolRow.classList.toggle('is-hidden', !hasColor);
    el.dragTip.classList.toggle('is-hidden', !hasColor || state.tool !== 'move' || !state.image);
    el.preview.classList.toggle('is-brush', hasColor && state.tool !== 'move');
    layoutStage();
  }

  function checkBgRatio() {
    if (!state.alpha) return;
    var ratio = window.MiniId.backgroundRatio(state.alpha);
    if (ratio > 0.9) toast('容差偏大，人物也快被擦掉了，把容差调小一些');
  }

  /* ---------- 拖动与画笔 ---------- */

  function previewPoint(event) {
    var rect = el.preview.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) / rect.width,
      y: (event.clientY - rect.top) / rect.height,
      rect: rect
    };
  }

  function onPointerDown(event) {
    if (!state.image || !colorDef().value) return;
    var p = previewPoint(event);
    if (state.tool === 'move') {
      var def = sizeDef();
      var r = window.MiniId.cropRect(state.image, def.w, def.h, state.zoom, state.ox, state.oy);
      drag = { x: event.clientX, y: event.clientY, ox: state.ox, oy: state.oy, moved: false, slackX: r.slackX, slackY: r.slackY };
      el.preview.classList.add('is-dragging');
    } else {
      if (!state.alpha) return;
      state.undo.push(new Float32Array(state.alpha));
      if (state.undo.length > UNDO_LIMIT) state.undo.shift();
      stroke = { last: { x: p.x, y: p.y } };
      paintAt(p.x, p.y);
    }
    if (typeof el.preview.setPointerCapture === 'function') {
      try { el.preview.setPointerCapture(event.pointerId); } catch (error) { /* 忽略 */ }
    }
    event.preventDefault();
  }

  function onPointerMove(event) {
    if (drag) {
      var dx = event.clientX - drag.x;
      var dy = event.clientY - drag.y;
      if (!drag.moved && Math.abs(dx) + Math.abs(dy) < 2) return;
      drag.moved = true;
      var rect = el.preview.getBoundingClientRect();
      var def = sizeDef();
      if (drag.slackX > 0.5) {
        state.ox = clamp01(drag.ox - dx * (def.w / rect.width) / drag.slackX);
      }
      if (drag.slackY > 0.5) {
        state.oy = clamp01(drag.oy - dy * (def.h / rect.height) / drag.slackY);
      }
      scheduleRebuild();
      return;
    }
    if (stroke) {
      var p = previewPoint(event);
      var dx2 = (p.x - stroke.last.x) * el.preview.getBoundingClientRect().width;
      var dy2 = (p.y - stroke.last.y) * el.preview.getBoundingClientRect().height;
      if (dx2 * dx2 + dy2 * dy2 < 1) return;
      paintAt(p.x, p.y);
      stroke.last = { x: p.x, y: p.y };
    }
  }

  function onPointerUp() {
    if (drag) {
      var moved = drag.moved;
      drag = null;
      el.preview.classList.remove('is-dragging');
      if (moved) { rebuild(true); checkBgRatio(); }
    }
    if (stroke) stroke = null;
  }

  function paintAt(nx, ny) {
    var def = sizeDef();
    var rect = el.preview.getBoundingClientRect();
    var cx = nx * def.w;
    var cy = ny * def.h;
    var radius = Math.max(4, BRUSH_CSS * (def.w / rect.width));
    var value = state.tool === 'erase' ? 0 : 1;
    window.MiniId.paintAlpha(state.alpha, def.w, def.h, cx, cy, radius, value);
    recompose();
  }

  function clamp01(v) {
    return v < 0 ? 0 : (v > 1 ? 1 : v);
  }

  /* ---------- 面板交互 ---------- */

  function bindSegClicks(container, callback) {
    container.addEventListener('click', function (event) {
      var target = event.target;
      while (target && target !== container && target.tagName !== 'BUTTON') {
        target = target.parentNode;
      }
      if (!target || target === container) return;
      if (target.classList.contains('is-active')) return;
      var buttons = container.querySelectorAll('.seg-btn');
      for (var i = 0; i < buttons.length; i++) {
        buttons[i].classList.toggle('is-active', buttons[i] === target);
      }
      callback(target.getAttribute('data-size') || target.getAttribute('data-color') || target.getAttribute('data-tool'));
    });
  }

  function syncToolButtons() {
    var buttons = el.toolSeg.querySelectorAll('.seg-btn');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].classList.toggle('is-active', buttons[i].getAttribute('data-tool') === state.tool);
    }
  }

  function bindEvents() {
    el.pick.addEventListener('click', openPicker);
    el.pickMain.addEventListener('click', openPicker);
    el.file.addEventListener('change', onFileChosen);

    el.preview.addEventListener('pointerdown', onPointerDown);
    el.preview.addEventListener('pointermove', onPointerMove);
    el.preview.addEventListener('pointerup', onPointerUp);
    el.preview.addEventListener('pointercancel', onPointerUp);
    el.preview.addEventListener('pointerleave', function () { if (stroke) stroke = null; });

    bindSegClicks(el.sizeSeg, function (id) {
      state.sizeId = id;
      rebuild(true);
      layoutStage();
      updateStatus();
    });

    bindSegClicks(el.colorSeg, function (id) {
      state.colorId = id;
      if (!colorDef().value) {
        state.alpha = null;
        state.base = null;
        state.undo = [];
      }
      refreshColorTools();
      rebuild(true);
      updateStatus();
      checkBgRatio();
      if (colorDef().value && !state.hinted) {
        state.hinted = true;
        toast('背景和衣服颜色接近时容易误判，可用「补回」刷回来');
      }
    });

    bindSegClicks(el.toolSeg, function (id) {
      state.tool = id;
      refreshColorTools();
      syncToolButtons();
    });

    el.zoom.addEventListener('input', function () {
      state.zoom = Number(el.zoom.value) / 100;
      el.zoomVal.textContent = state.zoom.toFixed(1) + '×';
      scheduleRebuild();
    });

    el.tol.addEventListener('input', function () {
      state.tolerance = Number(el.tol.value);
      el.tolVal.textContent = String(state.tolerance);
      scheduleRebuild();
    });

    el.btnReset.addEventListener('click', function () {
      if (!state.base) return;
      state.alpha = new Float32Array(state.base);
      state.undo = [];
      recompose();
      toast('已恢复自动识别结果');
    });

    el.btnReward.addEventListener('click', function () {
      window.XhsBridge.reward().then(function (res) {
        if (res && res.ok) toast('谢谢你的支持');
      });
    });

    var resizeTimer = null;
    window.addEventListener('resize', function () {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(layoutStage, 120);
    });
    window.addEventListener('orientationchange', function () {
      setTimeout(layoutStage, 250);
    });
  }

  /* ---------- 导出、保存与发笔记 ---------- */

  function currentDataUrl() {
    if (state.dirty || (!state.alpha && colorDef().value)) rebuild(true);
    return work.toDataURL('image/jpeg', JPEG_QUALITY);
  }

  function exportKey() {
    var def = sizeDef();
    return [state.imageSeq, def.id, state.colorId, state.zoom.toFixed(3), state.ox.toFixed(4), state.oy.toFixed(4),
      state.tolerance, state.undo.length].join('|');
  }

  function isOk(res) {
    return !!res && /:ok$/.test(res.errMsg || '');
  }

  function setBusy(busy) {
    state.busy = busy;
    updateActionState();
  }

  function bindSave() {
    el.save.addEventListener('click', function () {
      if (!state.image || state.busy) return;
      var miniTool = window.xhs && window.xhs.miniTool;
      if (!miniTool || typeof miniTool.saveImageToPhotosAlbum !== 'function') {
        toast('请在小红书 App 内使用保存功能');
        return;
      }
      if (state.saveBlocked === true) {
        toast('当前小红书版本不支持保存到相册，请升级后重试');
        return;
      }
      setBusy(true);
      setStatus('正在保存…');
      var dataUrl = currentDataUrl();
      window.XhsBridge.toFilePath(dataUrl).then(function (filePath) {
        return miniTool.saveImageToPhotosAlbum({ filePath: filePath }).then(function (res) {
          if (isOk(res)) return true;
          if (filePath === dataUrl) return false;
          // 临时文件失效时，改为直接传图片数据再试一次
          return miniTool.saveImageToPhotosAlbum({ filePath: dataUrl }).then(isOk, function () { return false; });
        }, function () {
          return miniTool.saveImageToPhotosAlbum({ filePath: dataUrl }).then(isOk, function () { return false; });
        });
      }).then(function (saved) {
        setBusy(false);
        updateStatus();
        toast(saved ? '已保存到相册' : '没有保存成功，请检查相册权限后重试');
      });
    });
  }

  function bindPost() {
    el.post.addEventListener('click', function () {
      if (!state.image || state.busy) return;
      var miniTool = window.xhs && window.xhs.miniTool;
      if (!miniTool || typeof miniTool.postNote !== 'function') {
        toast('请在小红书 App 内使用发笔记功能');
        return;
      }
      setBusy(true);
      setStatus('正在打开发布页…');
      var dataUrl = currentDataUrl();
      window.XhsBridge.toFilePath(dataUrl).then(function (filePath) {
        return miniTool.postNote({
          title: '证件照换底色',
          content: '用「证件照换底色」做的标准尺寸证件照，底色随时换。',
          pageType: 'photo_publish',
          mediaInfo: { image_resources: [{ url: filePath }] }
        });
      }).then(function (res) {
        setBusy(false);
        updateStatus();
        if (!isOk(res)) toast('没有打开发布页，请重试');
      }, function () {
        setBusy(false);
        updateStatus();
        toast('没有打开发布页，请重试');
      });
    });
  }

  /* ---------- 启动 ---------- */

  function loadSample() {
    loadImage('./assets/sample.jpg').then(function (img) {
      setImage(img, true);
      setStatus('示例照片 · 换个底色、拖一拖看看');
    }, function () {
      setStatus('示例照片加载失败，请点「选择照片」');
      el.stageHint.classList.remove('is-hidden');
    });
  }

  function init() {
    el.app = $('app');
    el.topbar = document.querySelector('.topbar');
    el.panel = document.querySelector('.panel');
    el.actions = document.querySelector('.actions');
    el.stage = $('stage');
    el.preview = $('preview');
    el.guides = $('guides');
    el.badge = $('badge');
    el.stageHint = $('stageHint');
    el.dragTip = $('dragTip');
    el.status = $('status');
    el.sizeSeg = $('sizeSeg');
    el.colorSeg = $('colorSeg');
    el.tolRow = $('tolRow');
    el.toolRow = $('toolRow');
    el.toolSeg = $('toolSeg');
    el.zoom = $('zoom');
    el.zoomVal = $('zoomVal');
    el.tol = $('tol');
    el.tolVal = $('tolVal');
    el.btnReset = $('btnReset');
    el.btnReward = $('btnReward');
    el.pick = $('pick');
    el.pickMain = $('pickMain');
    el.save = $('save');
    el.post = $('post');
    el.file = $('file');
    el.toast = $('toast');

    detectSafeAreaSupport();
    buildSizeSeg();
    buildColorSeg();
    bindEvents();
    bindSave();
    bindPost();
    applyContentTop();
    refreshColorTools();

    el.save.disabled = true;
    el.post.disabled = true;
    updateActionState();

    window.XhsBridge.saveUnsupported().then(function (blocked) {
      state.saveBlocked = blocked;
    });
    window.XhsBridge.canReward().then(function (ok) {
      if (ok) el.btnReward.hidden = false;
    });
    window.XhsBridge.setCloseRetention(true);

    layoutStage();
    loadSample();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();