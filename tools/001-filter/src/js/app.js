/* 小滤镜 · 页面逻辑（选图、滤镜预览、导出、保存相册、发笔记）。兼容 ES2017。 */
(function () {
  'use strict';

  var PREVIEW_MAX = 1000;   // 预览图最长边（像素）
  var THUMB_PX = 168;       // 滤镜缩略图像素尺寸（84 CSS px × 2）
  var EXPORT_MAX = 2048;    // 导出图最长边（像素）
  var JPEG_QUALITY = 0.92;
  var DEFAULT_TOP_RESERVE = 56; // 读不到容器顶部按钮位置时预留的高度
  // 这些画布会被反复读取像素，按浏览器建议使用软件缓冲；不识别该参数的内核会自动忽略
  var READ_BACK = { willReadFrequently: true };

  var state = {
    image: null,       // 原始图片（全分辨率）
    srcData: null,     // 预览尺寸的原始像素
    thumbData: null,   // 缩略图尺寸的原始像素
    presetIndex: 0,
    strength: 1,
    busy: false,
    isSample: true
  };

  var el = {};

  function $(id) { return document.getElementById(id); }

  function clamp(value, lo, hi) {
    return value < lo ? lo : (value > hi ? hi : value);
  }

  function yieldToUI() {
    return new Promise(function (resolve) { setTimeout(resolve, 30); });
  }

  function currentParams() {
    var preset = window.MiniFilter.PRESETS[state.presetIndex];
    return window.MiniFilter.scaleParams(preset.p, state.strength);
  }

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
    });
  }

  /* ---------- 图片载入与布局 ---------- */

  function fitSize(width, height, maxLong) {
    var scale = Math.min(1, maxLong / Math.max(width, height));
    return { w: Math.max(1, Math.round(width * scale)), h: Math.max(1, Math.round(height * scale)) };
  }

  function drawToCanvas(img, width, height, sx, sy, sw, sh) {
    var canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    var ctx = canvas.getContext('2d', READ_BACK);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);
    if (sw) {
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, width, height);
    } else {
      ctx.drawImage(img, 0, 0, width, height);
    }
    return canvas;
  }

  function setImage(img, isSample) {
    state.image = img;
    state.isSample = isSample;

    var preview = fitSize(img.naturalWidth, img.naturalHeight, PREVIEW_MAX);
    var previewCanvas = drawToCanvas(img, preview.w, preview.h);
    state.srcData = previewCanvas.getContext('2d', READ_BACK).getImageData(0, 0, preview.w, preview.h);
    el.preview.width = preview.w;
    el.preview.height = preview.h;

    var side = Math.min(img.naturalWidth, img.naturalHeight);
    var thumbCanvas = drawToCanvas(img, THUMB_PX, THUMB_PX,
      (img.naturalWidth - side) / 2, (img.naturalHeight - side) / 2, side, side);
    state.thumbData = thumbCanvas.getContext('2d', READ_BACK).getImageData(0, 0, THUMB_PX, THUMB_PX);

    el.stagePhoto.classList.add('is-hidden');
    el.badge.classList.toggle('is-hidden', !isSample);
    el.stageHint.classList.toggle('is-hidden', !isSample);
    el.save.disabled = false;
    el.post.disabled = false;

    layoutCanvas();
    renderThumbs();
    render();
  }

  /* 预览卡片贴合照片比例，最大不超过扣除顶栏、滤镜面板和底部按钮后的剩余空间 */
  function layoutCanvas() {
    if (!state.srcData) return;
    var availW = el.app.clientWidth - 24;
    var availH = el.app.clientHeight - el.topbar.offsetHeight - el.panel.offsetHeight - el.actions.offsetHeight - 24;
    if (availW <= 0 || availH <= 0) return;
    var scale = Math.min(availW / state.srcData.width, availH / state.srcData.height);
    var cssW = Math.max(1, Math.floor(state.srcData.width * scale));
    var cssH = Math.max(1, Math.floor(state.srcData.height * scale));
    el.stage.style.width = cssW + 'px';
    el.stage.style.height = cssH + 'px';
    el.preview.style.width = cssW + 'px';
    el.preview.style.height = cssH + 'px';
  }

  /* ---------- 渲染 ---------- */

  function render() {
    if (!state.srcData) return;
    var params = currentParams();
    var ctx = el.preview.getContext('2d', READ_BACK);
    ctx.putImageData(state.srcData, 0, 0);
    if (state.presetIndex !== 0 && state.strength > 0) {
      var out = ctx.getImageData(0, 0, state.srcData.width, state.srcData.height);
      window.MiniFilter.apply(out, params);
      ctx.putImageData(out, 0, 0);
    }
    updateStatus();
  }

  function renderThumbs() {
    if (!state.thumbData) return;
    var presets = window.MiniFilter.PRESETS;
    for (var i = 0; i < presets.length; i++) {
      var canvas = el.thumbs[i];
      if (!canvas) continue;
      var ctx = canvas.getContext('2d', READ_BACK);
      ctx.putImageData(state.thumbData, 0, 0);
      var out = ctx.getImageData(0, 0, THUMB_PX, THUMB_PX);
      window.MiniFilter.apply(out, presets[i].p);
      ctx.putImageData(out, 0, 0);
    }
  }

  function buildStrip() {
    var presets = window.MiniFilter.PRESETS;
    el.thumbs = [];
    var buttons = [];
    for (var i = 0; i < presets.length; i++) {
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'filter';
      button.setAttribute('aria-label', presets[i].name);
      var canvas = document.createElement('canvas');
      canvas.className = 'filter-thumb';
      canvas.width = THUMB_PX;
      canvas.height = THUMB_PX;
      var name = document.createElement('span');
      name.className = 'filter-name';
      name.textContent = presets[i].name;
      button.appendChild(canvas);
      button.appendChild(name);
      el.strip.appendChild(button);
      el.thumbs.push(canvas);
      buttons.push(button);
    }
    el.buttons = buttons;
    el.strip.addEventListener('click', function (event) {
      var target = event.target;
      while (target && target !== el.strip && target.tagName !== 'BUTTON') {
        target = target.parentNode;
      }
      if (!target || target === el.strip) return;
      var index = buttons.indexOf(target);
      if (index >= 0) selectPreset(index);
    });
    updateStrip();
  }

  function selectPreset(index) {
    state.presetIndex = index;
    updateStrip();
    render();
  }

  function updateStrip() {
    if (!el.buttons) return;
    for (var i = 0; i < el.buttons.length; i++) {
      el.buttons[i].classList.toggle('is-active', i === state.presetIndex);
      el.buttons[i].setAttribute('aria-pressed', i === state.presetIndex ? 'true' : 'false');
    }
    var off = state.presetIndex === 0;
    el.strengthRow.classList.toggle('is-off', off);
    el.strength.disabled = off;
  }

  function updateStatus() {
    if (!state.image) return;
    var preset = window.MiniFilter.PRESETS[state.presetIndex];
    if (state.presetIndex === 0 || state.strength === 0) {
      setStatus(state.isSample ? '示例照片 · 原图，选一张照片开始' : '原图');
    } else {
      setStatus(preset.name + ' · 强度 ' + Math.round(state.strength * 100));
    }
  }

  function setStatus(text) {
    el.status.textContent = text;
  }

  var toastTimer = null;
  function toast(message) {
    el.toast.textContent = message;
    el.toast.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.toast.classList.remove('is-visible');
    }, 2200);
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

  function onFileChosen() {
    var file = el.file.files && el.file.files[0];
    el.file.value = '';
    if (!file) return;
    if (!/^image\//.test(file.type)) {
      toast('只能选择图片');
      return;
    }
    var useObjectUrl = typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function';
    if (!useObjectUrl && !window.FileReader) {
      toast('当前环境不支持读取图片');
      return;
    }

    setStatus('正在读取照片…');
    var loadPromise;
    var objectUrl = null;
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

  /* ---------- 导出、保存、发笔记 ---------- */

  function exportDataUrl() {
    var img = state.image;
    var size = fitSize(img.naturalWidth, img.naturalHeight, EXPORT_MAX);
    var canvas = drawToCanvas(img, size.w, size.h);
    if (state.presetIndex !== 0 && state.strength > 0) {
      var ctx = canvas.getContext('2d', READ_BACK);
      var out = ctx.getImageData(0, 0, size.w, size.h);
      window.MiniFilter.apply(out, currentParams());
      ctx.putImageData(out, 0, 0);
    }
    return canvas.toDataURL('image/jpeg', JPEG_QUALITY);
  }

  async function withExport(loadingText, action) {
    state.busy = true;
    el.save.disabled = true;
    el.post.disabled = true;
    el.pick.disabled = true;
    setStatus(loadingText);
    try {
      await yieldToUI();
      var filePath = await window.XhsBridge.toFilePath(exportDataUrl());
      await action(filePath);
    } catch (error) {
      toast(error && error.message ? error.message : '操作未完成，请重试');
    } finally {
      state.busy = false;
      el.save.disabled = false;
      el.post.disabled = false;
      el.pick.disabled = false;
      updateStatus();
    }
  }

  function handleSave() {
    if (!state.image || state.busy) return;
    if (!window.XhsBridge.inContainer()) {
      toast('请在小红书 App 内使用保存功能');
      return;
    }
    window.XhsBridge.canSave().then(function (allowed) {
      if (!allowed) {
        toast('当前小红书版本不支持保存到相册，请升级后重试');
        return;
      }
      return withExport('正在处理…', function (filePath) {
        return window.XhsBridge.saveImage(filePath).then(function (ok) {
          if (!ok) throw new Error('没有保存成功，请检查相册权限后重试');
          toast('已保存到相册');
        });
      });
    });
  }

  function handlePost() {
    if (!state.image || state.busy) return;
    if (!window.XhsBridge.canPost()) {
      toast('请在小红书 App 内使用发笔记功能');
      return;
    }
    return withExport('正在处理…', function (filePath) {
      return window.XhsBridge.postImage(filePath, '小滤镜', '用「小滤镜」处理的照片，你喜欢这个效果吗？').then(function (ok) {
        if (!ok) throw new Error('没有打开发布页，请重试');
      });
    });
  }

  /* ---------- 启动 ---------- */

  function bindEvents() {
    el.pick.addEventListener('click', openPicker);
    el.pickMain.addEventListener('click', openPicker);
    el.file.addEventListener('change', onFileChosen);
    el.save.addEventListener('click', handleSave);
    el.post.addEventListener('click', handlePost);

    var renderQueued = false;
    el.strength.addEventListener('input', function () {
      state.strength = clamp(Number(el.strength.value) || 0, 0, 100) / 100;
      el.strengthValue.textContent = String(Math.round(state.strength * 100));
      if (renderQueued) return;
      renderQueued = true;
      window.requestAnimationFrame(function () {
        renderQueued = false;
        render();
      });
    });

    var resizeTimer = null;
    window.addEventListener('resize', function () {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(layoutCanvas, 120);
    });
    window.addEventListener('orientationchange', function () {
      setTimeout(layoutCanvas, 250);
    });
  }

  function loadSample() {
    loadImage('./assets/sample.jpg').then(function (img) {
      setImage(img, true);
    }, function () {
      setStatus('示例照片加载失败，请选择自己的照片');
    });
  }

  function init() {
    el.app = $('app');
    el.topbar = document.querySelector('.topbar');
    el.panel = document.querySelector('.panel');
    el.actions = document.querySelector('.actions');
    el.stage = $('stage');
    el.stagePhoto = $('stagePhoto');
    el.preview = $('preview');
    el.badge = $('badge');
    el.stageHint = $('stageHint');
    el.status = $('status');
    el.strip = $('strip');
    el.strengthRow = $('strengthRow');
    el.strength = $('strength');
    el.strengthValue = $('strengthValue');
    el.pick = $('pick');
    el.pickMain = $('pickMain');
    el.save = $('save');
    el.post = $('post');
    el.file = $('file');
    el.toast = $('toast');

    el.save.disabled = true;
    el.post.disabled = true;

    detectSafeAreaSupport();
    applyContentTop();
    bindEvents();
    buildStrip();
    loadSample();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
