/* 超能爆发特效 · 页面逻辑（选图、照片位置、能量形态、强度、保护笔刷、字幕、存相册、发笔记）。
   兼容 Chrome 61 基线：只用 ES2017 语法与 Canvas 2D。 */
(function () {
  'use strict';

  var JPEG_QUALITY = 0.94;
  var DEFAULT_TOP_RESERVE = 56;   // 读不到容器顶部按钮位置时预留的高度
  var STAGE_MARGIN = 20;          // 预览区四周预留的空间
  var BRUSH_CSS = 26;             // 保护画笔在屏幕上的半径（CSS 像素）
  var previewBudget = 800000;    // 预览画布像素预算，避免低端机掉帧；连续掉帧时自动下调
  var MAX_T = 60;                 // 动画时间循环长度（秒）

  var state = {
    image: null,
    isSample: true,
    mode: 'void',
    power: 0.8,
    zoom: 1,
    ox: 0.5,
    oy: 0.5,
    seed: 20261220,
    t: 0,
    playing: true,
    tool: 'move',
    face: true,
    cut: true,
    imageId: 0,
    protect: null,
    protectTouched: false,
    showProtect: false,
    caption: '这一刻，能量觉醒',
    bars: true,
    busy: false,
    needsDraw: true,
    rafId: 0,
    lastTs: 0,
    saveBlocked: null
  };

  var el = {};
  var drag = null;
  var stroke = null;

  function $(id) { return document.getElementById(id); }

  function modeDef() {
    var list = window.MiniFx.MODES;
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === state.mode) return list[i];
    }
    return list[0];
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
      layoutStage();
    });
  }

  /* ---------- 渲染 ---------- */

  function fxOptions() {
    return {
      image: state.image,
      crop: window.MiniFx.cropRect(state.image, window.MiniFx.EXPORT_W, window.MiniFx.EXPORT_H,
        state.zoom, state.ox, state.oy),
      mode: state.mode,
      power: state.power,
      seed: state.seed,
      t: state.t,
      protect: state.protectTouched ? state.protect : null,
      face: state.face,
      cut: state.cut,
      imageId: state.imageId,
      caption: state.caption,
      bars: state.bars
    };
  }

  function requestDraw() {
    state.needsDraw = true;
  }

  function drawPreview() {
    if (!state.image) return;
    var cssW = el.preview.clientWidth;
    var cssH = el.preview.clientHeight;
    if (!cssW || !cssH) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var pw = Math.round(cssW * dpr);
    var ph = Math.round(cssH * dpr);
    if (pw * ph > previewBudget) {
      var k = Math.sqrt(previewBudget / (pw * ph));
      pw = Math.round(pw * k);
      ph = Math.round(ph * k);
    }
    if (el.preview.width !== pw || el.preview.height !== ph) {
      el.preview.width = pw;
      el.preview.height = ph;
      ensureProtect();
    }
    var ctx = el.preview.getContext('2d');
    window.MiniFx.render(ctx, pw, ph, fxOptions());
    if (state.showProtect && state.protect) {
      ctx.save();
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 0.32;
      ctx.drawImage(state.protect, 0, 0, pw, ph);
      ctx.restore();
    }
  }

  var slowFrames = 0;

  function loop(ts) {
    state.rafId = window.requestAnimationFrame(loop);
    if (!state.lastTs) state.lastTs = ts;
    var raw = (ts - state.lastTs) / 1000;
    var dt = Math.min(0.05, raw);
    state.lastTs = ts;
    if (state.playing && state.image && raw > 0) {
      /* 连续掉帧就降低预览分辨率，保证动效流畅 */
      if (raw > 0.045) slowFrames++; else if (slowFrames > 0) slowFrames--;
      if (slowFrames > 20 && previewBudget > 260000) {
        previewBudget = Math.max(260000, Math.round(previewBudget * 0.7));
        slowFrames = 0;
      }
      state.t = (state.t + dt) % MAX_T;
      state.needsDraw = true;
    }
    if (state.needsDraw) {
      state.needsDraw = false;
      drawPreview();
    }
  }

  function startLoop() {
    if (state.rafId) return;
    state.lastTs = 0;
    state.rafId = window.requestAnimationFrame(loop);
  }

  function stopLoop() {
    if (!state.rafId) return;
    window.cancelAnimationFrame(state.rafId);
    state.rafId = 0;
  }

  function layoutStage() {
    var appStyle = window.getComputedStyle(el.app);
    var padTop = parseFloat(appStyle.paddingTop) || 0;
    var padBottom = parseFloat(appStyle.paddingBottom) || 0;
    var availW = el.app.clientWidth - STAGE_MARGIN;
    var availH = el.app.clientHeight - padTop - padBottom - el.topbar.offsetHeight -
      el.panel.offsetHeight - el.actions.offsetHeight - STAGE_MARGIN - 10;
    if (availW <= 0 || availH <= 0) return;
    var ratio = window.MiniFx.EXPORT_W / window.MiniFx.EXPORT_H;
    var cssW = Math.min(availW, availH * ratio);
    var cssH = cssW / ratio;
    el.stage.style.width = Math.max(1, Math.floor(cssW)) + 'px';
    el.stage.style.height = Math.max(1, Math.floor(cssH)) + 'px';
    requestDraw();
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
    var text = modeDef().name + ' · 强度 ' + Math.round(state.power * 100);
    if (state.tool === 'protect') text += ' · 涂抹人物区域可挡住裂纹碎石';
    if (state.cut) {
      var seg = window.MiniFx.segment(state.image, window.MiniFx.cropRect(state.image, window.MiniFx.EXPORT_W,
        window.MiniFx.EXPORT_H, state.zoom, state.ox, state.oy), state.imageId);
      text += seg && seg.ok ? ' · 已抠出人物' : ' · 背景非纯色，抠图未生效';
    }
    text += state.isSample ? ' · 示例照片' : ' · 我的照片';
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

  function buildModeSeg() {
    el.modeSeg.innerHTML = '';
    var list = window.MiniFx.MODES;
    for (var i = 0; i < list.length; i++) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'seg-btn' + (list[i].id === state.mode ? ' is-active' : '');
      b.setAttribute('data-mode', list[i].id);
      var dot = document.createElement('span');
      dot.className = 'dot';
      dot.style.background = list[i].dot;
      b.appendChild(dot);
      b.appendChild(document.createTextNode(list[i].name));
      el.modeSeg.appendChild(b);
    }
  }

  function bindSegClicks(container, attr, callback) {
    container.addEventListener('click', function (event) {
      var target = event.target;
      while (target && target !== container && target.tagName !== 'BUTTON') {
        target = target.parentNode;
      }
      if (!target || target === container) return;
      var value = target.getAttribute(attr);
      if (value === null) return;
      var buttons = container.querySelectorAll('.seg-btn');
      for (var i = 0; i < buttons.length; i++) {
        buttons[i].classList.toggle('is-active', buttons[i] === target);
      }
      callback(value);
    });
  }

  function syncToolUi() {
    el.preview.classList.toggle('is-brush', state.tool === 'protect');
    if (state.tool === 'move' && state.image) showDragTip(); else hideDragTip();
    updateStatus();
  }

  /* 拖动提示：只显示几秒，避免长期压住成品预览里的字幕 */
  var tipTimer = null;

  function showDragTip() {
    el.dragTip.classList.remove('is-hidden');
    if (tipTimer) clearTimeout(tipTimer);
    tipTimer = setTimeout(hideDragTip, 3200);
  }

  function hideDragTip() {
    if (tipTimer) clearTimeout(tipTimer);
    tipTimer = null;
    el.dragTip.classList.add('is-hidden');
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

  function clearProtect() {
    state.protectTouched = false;
    if (state.protect) {
      var g = state.protect.getContext('2d');
      g.clearRect(0, 0, state.protect.width, state.protect.height);
    }
  }

  function setImage(img, isSample) {
    state.image = img;
    state.isSample = isSample;
    state.imageId += 1;
    state.ox = 0.5;
    state.oy = 0.5;
    state.zoom = 1;
    el.zoom.value = '100';
    el.zoomVal.textContent = '1.0×';
    clearProtect();
    el.badge.classList.toggle('is-hidden', !isSample);
    el.stageHint.classList.add('is-hidden');
    syncToolUi();
    requestDraw();
    updateActionState();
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
      toast('照片已换上，选个能量形态试试');
    }, function (error) {
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      updateStatus();
      toast(error && error.message ? error.message : '读取失败，请换一张试试');
    });
  }

  /* ---------- 保护笔刷 ---------- */

  function ensureProtect() {
    var pw = el.preview.width || 300;
    var ph = el.preview.height || 400;
    var w = Math.max(60, Math.round(pw / 3));
    var h = Math.max(80, Math.round(ph / 3));
    if (state.protect && state.protect.width === w && state.protect.height === h) return;
    var c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    if (state.protect && state.protectTouched) {
      c.getContext('2d').drawImage(state.protect, 0, 0, w, h);
    }
    state.protect = c;
  }

  function paintProtect(nx, ny) {
    var c = state.protect;
    var g = c.getContext('2d');
    var rect = el.preview.getBoundingClientRect();
    var radius = Math.max(3, BRUSH_CSS * (c.width / (rect.width || 1)));
    g.globalCompositeOperation = 'source-over';
    g.globalAlpha = 1;
    g.fillStyle = '#ffffff';
    g.beginPath();
    g.arc(nx * c.width, ny * c.height, radius, 0, Math.PI * 2);
    g.fill();
    state.protectTouched = true;
    requestDraw();
  }

  /* ---------- 拖动与画笔 ---------- */

  function previewPoint(event) {
    var rect = el.preview.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) / rect.width,
      y: (event.clientY - rect.top) / rect.height
    };
  }

  function onPointerDown(event) {
    if (!state.image) return;
    var p = previewPoint(event);
    if (state.tool === 'move') {
      var r = window.MiniFx.cropRect(state.image, window.MiniFx.EXPORT_W, window.MiniFx.EXPORT_H,
        state.zoom, state.ox, state.oy);
      drag = { x: event.clientX, y: event.clientY, ox: state.ox, oy: state.oy, slackX: r.slackX, slackY: r.slackY };
      el.preview.classList.add('is-dragging');
      hideDragTip();
    } else {
      ensureProtect();
      stroke = { last: { x: p.x, y: p.y } };
      state.showProtect = true;
      paintProtect(p.x, p.y);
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
      var rect = el.preview.getBoundingClientRect();
      if (drag.slackX > 0.5) {
        state.ox = clamp01(drag.ox - dx * (window.MiniFx.EXPORT_W / rect.width) / drag.slackX);
      }
      if (drag.slackY > 0.5) {
        state.oy = clamp01(drag.oy - dy * (window.MiniFx.EXPORT_H / rect.height) / drag.slackY);
      }
      requestDraw();
      return;
    }
    if (stroke) {
      var p = previewPoint(event);
      paintProtect(p.x, p.y);
      stroke.last = { x: p.x, y: p.y };
    }
  }

  function onPointerUp() {
    if (drag) {
      drag = null;
      el.preview.classList.remove('is-dragging');
    }
    if (stroke) {
      stroke = null;
      state.showProtect = false;
      requestDraw();
    }
  }

  function clamp01(v) {
    return v < 0 ? 0 : (v > 1 ? 1 : v);
  }

  /* ---------- 事件绑定 ---------- */

  function bindEvents() {
    el.pick.addEventListener('click', openPicker);
    el.pickMain.addEventListener('click', openPicker);
    el.file.addEventListener('change', onFileChosen);

    el.preview.addEventListener('pointerdown', onPointerDown);
    el.preview.addEventListener('pointermove', onPointerMove);
    el.preview.addEventListener('pointerup', onPointerUp);
    el.preview.addEventListener('pointercancel', onPointerUp);
    el.preview.addEventListener('pointerleave', onPointerUp);

    bindSegClicks(el.modeSeg, 'data-mode', function (id) {
      state.mode = id;
      requestDraw();
      updateStatus();
      toast(modeDef().name + '：' + modeDef().hint);
    });

    bindSegClicks(el.toolSeg, 'data-tool', function (id) {
      state.tool = id;
      syncToolUi();
      if (id === 'protect') toast('在人物身上涂抹，裂纹碎石就不会挡住人');
    });

    el.power.addEventListener('input', function () {
      state.power = Number(el.power.value) / 100;
      el.powerVal.textContent = el.power.value;
      requestDraw();
      updateStatus();
    });

    el.zoom.addEventListener('input', function () {
      state.zoom = Number(el.zoom.value) / 100;
      el.zoomVal.textContent = state.zoom.toFixed(1) + '×';
      requestDraw();
    });

    el.btnReseed.addEventListener('click', function () {
      state.seed = Math.floor(Math.random() * 1000000) + 1;
      requestDraw();
      toast('换了一批裂纹与粒子');
    });

    el.btnFace.addEventListener('click', function () {
      state.face = !state.face;
      el.btnFace.classList.toggle('is-on', state.face);
      if (!state.face) {
        clearProtect();
        toast('已关闭护脸，特效铺满全画面');
      } else {
        toast('已开启护脸，人物中心保持清晰');
      }
      requestDraw();
    });

    el.btnCut.addEventListener('click', function () {
      state.cut = !state.cut;
      el.btnCut.classList.toggle('is-on', state.cut);
      requestDraw();
      if (!state.cut) {
        toast('已关闭抠图，特效铺满全画面');
        updateStatus();
        return;
      }
      var seg = window.MiniFx.segment(state.image, window.MiniFx.cropRect(state.image, window.MiniFx.EXPORT_W,
        window.MiniFx.EXPORT_H, state.zoom, state.ox, state.oy), state.imageId);
      toast(seg && seg.ok ? '已抠出人物，能量在身后迸发' : '背景不是纯色，抠图未生效，可用「护脸」');
      updateStatus();
    });

    el.caption.addEventListener('input', function () {
      state.caption = el.caption.value.replace(/[\r\n]/g, '').slice(0, 18);
      requestDraw();
    });

    el.btnBars.addEventListener('click', function () {
      state.bars = !state.bars;
      el.btnBars.classList.toggle('is-on', state.bars);
      requestDraw();
    });

    el.btnPlay.addEventListener('click', function () {
      state.playing = !state.playing;
      el.btnPlay.textContent = state.playing ? '暂停' : '播放';
      requestDraw();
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

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stopLoop(); else startLoop();
    });
  }

  /* ---------- 导出、保存与发笔记 ---------- */

  function exportDataUrl() {
    var canvas = document.createElement('canvas');
    canvas.width = window.MiniFx.EXPORT_W;
    canvas.height = window.MiniFx.EXPORT_H;
    var options = fxOptions();
    options.protect = state.protectTouched ? state.protect : null;
    window.MiniFx.render(canvas.getContext('2d'), canvas.width, canvas.height, options);
    return canvas.toDataURL('image/jpeg', JPEG_QUALITY);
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
      setStatus('正在生成高清图…');
      var dataUrl = exportDataUrl();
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
        window.MiniFx.trimLayers();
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
      var dataUrl = exportDataUrl();
      window.XhsBridge.toFilePath(dataUrl).then(function (filePath) {
        return miniTool.postNote({
          title: '超能爆发特效',
          content: '用「超能爆发特效」给照片加了一层能量爆发，随手一拍就是大片。',
          pageType: 'photo_publish',
          mediaInfo: { image_resources: [{ url: filePath }] }
        });
      }).then(function (res) {
        window.MiniFx.trimLayers();
        setBusy(false);
        updateStatus();
        if (!isOk(res)) toast('没有打开发布页，请重试');
      }, function () {
        window.MiniFx.trimLayers();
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
    el.badge = $('badge');
    el.stageHint = $('stageHint');
    el.dragTip = $('dragTip');
    el.status = $('status');
    el.modeSeg = $('modeSeg');
    el.toolSeg = $('toolSeg');
    el.power = $('power');
    el.powerVal = $('powerVal');
    el.zoom = $('zoom');
    el.zoomVal = $('zoomVal');
    el.btnReseed = $('btnReseed');
    el.btnFace = $('btnFace');
    el.btnCut = $('btnCut');
    el.caption = $('caption');
    el.btnBars = $('btnBars');
    el.btnPlay = $('btnPlay');
    el.btnReward = $('btnReward');
    el.pick = $('pick');
    el.pickMain = $('pickMain');
    el.save = $('save');
    el.post = $('post');
    el.file = $('file');
    el.toast = $('toast');

    detectSafeAreaSupport();
    buildModeSeg();
    bindEvents();
    bindSave();
    bindPost();
    applyContentTop();
    syncToolUi();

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
    startLoop();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
