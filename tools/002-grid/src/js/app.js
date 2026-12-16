/* 九宫格切图 · 页面逻辑（选图、切图预览、拖动调整、导出、保存相册、发笔记）。兼容 ES2017。 */
(function () {
  'use strict';

  var JPEG_QUALITY = 0.92;
  var DEFAULT_TOP_RESERVE = 56; // 读不到容器顶部按钮位置时预留的高度
  var STAGE_MARGIN = 24;        // 预览区四周预留的空间

  var state = {
    image: null,       // 原始图片（全分辨率）
    isSample: true,
    layout: '3x3',     // 1x3 / 2x2 / 3x3
    gap: 0,            // 间隙宽度（按导出尺寸的像素）
    bg: '#ffffff',     // 间隙颜色
    fit: 'cover',      // cover 填满（可拖动） / blur 完整显示（模糊背景）
    ox: 0.5,           // 照片在裁切框内的位置（0–1）
    oy: 0.5,
    busy: false,
    imageSeq: 0,
    exportFiles: [],   // 提前导出好的每一格（filePath 优先，dataUrl 备用），按顺序排列
    exportKey: '',
    exportTimer: null,
    saveBlocked: null, // null 未知，true 表示当前客户端明确不支持保存到相册
    batchSave: false   // 是否支持一次保存多张图片
  };

  var el = {};
  var drag = null;

  function $(id) { return document.getElementById(id); }

  function yieldToUI() {
    return new Promise(function (resolve) { setTimeout(resolve, 30); });
  }

  function layoutInfo() {
    return window.MiniGrid.layout(state.layout);
  }

  function options() {
    return { layout: state.layout, gap: state.gap, bg: state.bg, fit: state.fit, ox: state.ox, oy: state.oy };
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

  function render() {
    if (!state.image) return;
    window.MiniGrid.drawPreview(el.preview, state.image, options());
    updateTiles();
    layoutStage();
    updateDragTip();
    updateStatus();
  }

  /* 下方按顺序显示切好的每一格（从预览画面上截取，仅用于展示顺序） */
  function rebuildTiles() {
    var total = layoutInfo().count;
    el.tilesRow.innerHTML = '';
    el.tileCanvases = [];
    var availW = el.app.clientWidth - 24 - (total - 1) * 6;
    var size = Math.max(24, Math.min(72, Math.floor(availW / total)));
    for (var i = 0; i < total; i++) {
      var cell = document.createElement('div');
      cell.className = 'tile';
      cell.style.width = size + 'px';
      cell.style.height = size + 'px';
      var canvas = document.createElement('canvas');
      canvas.width = 144;
      canvas.height = 144;
      var num = document.createElement('span');
      num.className = 'tile-num';
      num.textContent = String(i + 1);
      cell.appendChild(canvas);
      cell.appendChild(num);
      el.tilesRow.appendChild(cell);
      el.tileCanvases.push(canvas);
    }
  }

  function updateTiles() {
    if (!state.image || !el.tileCanvases) return;
    var item = layoutInfo();
    var unit = el.preview.width / item.cols;
    for (var i = 0; i < el.tileCanvases.length; i++) {
      var col = i % item.cols;
      var row = Math.floor(i / item.cols);
      var ctx = el.tileCanvases[i].getContext('2d');
      ctx.clearRect(0, 0, 144, 144);
      ctx.drawImage(el.preview, col * unit, row * unit, unit, unit, 0, 0, 144, 144);
    }
  }

  /* 预览区按样式比例贴合，最大不超过扣除顶栏、设置面板、图片顺序和底部按钮后的剩余空间
     （同时扣掉为小红书顶部按钮预留的留白，否则小屏手机上底部按钮会被顶出屏幕） */
  function layoutStage() {
    if (!state.image) return;
    var item = layoutInfo();
    var appStyle = window.getComputedStyle(el.app);
    var padTop = parseFloat(appStyle.paddingTop) || 0;
    var padBottom = parseFloat(appStyle.paddingBottom) || 0;
    var availW = el.app.clientWidth - STAGE_MARGIN;
    var availH = el.app.clientHeight - padTop - padBottom - el.topbar.offsetHeight - el.panel.offsetHeight -
      el.tiles.offsetHeight - el.actions.offsetHeight - STAGE_MARGIN - 6;
    if (availW <= 0 || availH <= 0) return;
    var ratio = item.cols / item.rows;
    var cssW = Math.min(availW, availH * ratio);
    var cssH = cssW / ratio;
    el.stage.style.width = Math.max(1, Math.floor(cssW)) + 'px';
    el.stage.style.height = Math.max(1, Math.floor(cssH)) + 'px';
  }

  /* 照片可以拖动的余量（预览区的 CSS 像素） */
  function dragSlack() {
    if (!state.image || state.fit !== 'cover') return { x: 0, y: 0 };
    var img = state.image;
    var item = layoutInfo();
    var slack = window.MiniGrid.slack(img.naturalWidth, img.naturalHeight, item.cols, item.rows);
    return { x: slack.x * el.stage.clientWidth, y: slack.y * el.stage.clientHeight };
  }

  function updateDragTip() {
    var slack = dragSlack();
    var movable = slack.x > 0.5 || slack.y > 0.5;
    el.dragTip.classList.toggle('is-hidden', !movable);
  }

  function isExportReady() {
    return state.exportFiles.length === layoutInfo().count && state.exportKey === exportKey();
  }

  function updateStatus() {
    if (!state.image) return;
    var item = layoutInfo();
    if (!isExportReady()) {
      setStatus('正在准备 ' + item.count + ' 张图片…');
    } else if (state.isSample) {
      setStatus('示例照片 · ' + item.name + ' ' + item.count + ' 张，选一张照片开始');
    } else {
      setStatus(item.name + ' ' + item.count + ' 张已切好，可以保存或发笔记');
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

  function setImage(img, isSample) {
    state.image = img;
    state.isSample = isSample;
    state.ox = 0.5;
    state.oy = 0.5;
    state.imageSeq += 1;
    el.badge.classList.toggle('is-hidden', !isSample);
    el.stageHint.classList.add('is-hidden');
    render();
    scheduleExport();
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

  /* ---------- 拖动调整 ---------- */

  function onPointerDown(event) {
    if (!state.image || state.fit !== 'cover' || drag) return;
    var slack = dragSlack();
    if (slack.x <= 0.5 && slack.y <= 0.5) return;
    drag = { x: event.clientX, y: event.clientY, ox: state.ox, oy: state.oy, moved: false };
    el.preview.classList.add('is-dragging');
    if (typeof el.preview.setPointerCapture === 'function') {
      try { el.preview.setPointerCapture(event.pointerId); } catch (error) { /* 忽略 */ }
    }
    event.preventDefault();
  }

  function onPointerMove(event) {
    if (!drag) return;
    var slack = dragSlack();
    var dx = event.clientX - drag.x;
    var dy = event.clientY - drag.y;
    if (Math.abs(dx) + Math.abs(dy) < 2 && !drag.moved) return;
    if (!drag.moved) {
      drag.moved = true;
      invalidateExport();
    }
    if (slack.x > 0.5) state.ox = window.MiniGrid.clamp01(drag.ox + dx / slack.x);
    if (slack.y > 0.5) state.oy = window.MiniGrid.clamp01(drag.oy + dy / slack.y);
    window.MiniGrid.drawPreview(el.preview, state.image, options());
    updateTiles();
    updateStatus();
  }

  function onPointerUp() {
    if (!drag) return;
    var moved = drag.moved;
    drag = null;
    el.preview.classList.remove('is-dragging');
    if (moved) scheduleExport();
  }

  /* ---------- 导出预生成 ---------- */

  function exportKey() {
    return [state.imageSeq, state.layout, state.gap, state.bg, state.fit,
      state.ox.toFixed(4), state.oy.toFixed(4)].join('|');
  }

  function updateActionState() {
    var ready = isExportReady() && !state.busy;
    el.save.disabled = !ready;
    el.post.disabled = !ready;
    el.pick.disabled = state.busy;
  }

  function invalidateExport() {
    state.exportFiles = [];
    state.exportKey = '';
    updateActionState();
  }

  /* 调整后提前导出，这样点击保存时可以在点击回调内直接写入相册 */
  function scheduleExport() {
    if (!state.image) return;
    if (state.exportTimer) clearTimeout(state.exportTimer);
    invalidateExport();
    updateStatus();
    state.exportTimer = setTimeout(generateExport, 350);
  }

  async function generateExport() {
    state.exportTimer = null;
    if (!state.image) return;
    var key = exportKey();
    var total = layoutInfo().count;
    var files = [];
    var canvas = document.createElement('canvas');
    try {
      for (var i = 0; i < total; i++) {
        await yieldToUI();
        window.MiniGrid.drawTile(canvas, state.image, options(), i);
        var dataUrl = canvas.toDataURL('image/jpeg', JPEG_QUALITY);
        var filePath = await window.XhsBridge.toFilePath(dataUrl);
        if (key !== exportKey()) return; // 期间又做了调整，丢弃过期结果
        files.push({ filePath: filePath, dataUrl: dataUrl });
        setStatus('正在准备 ' + (i + 1) + '/' + total + '…');
      }
      state.exportFiles = files;
      state.exportKey = key;
    } catch (error) {
      toast('切图没有成功，请重新选择照片后再试');
    }
    updateActionState();
    updateStatus();
  }

  function setBusy(busy) {
    state.busy = busy;
    updateActionState();
  }

  function isOk(res) {
    return !!res && /:ok$/.test(res.errMsg || '');
  }

  /* ---------- 保存与发笔记 ---------- */

  function bindSave() {
    el.save.addEventListener('click', function () {
      var files = state.exportFiles;
      if (!files.length || !isExportReady() || state.busy) return;
      var miniTool = window.xhs && window.xhs.miniTool;
      if (!miniTool || typeof miniTool.saveImageToPhotosAlbum !== 'function') {
        toast('请在小红书 App 内使用保存功能');
        return;
      }
      if (state.saveBlocked === true) {
        toast('当前小红书版本不支持保存到相册，请升级后重试');
        return;
      }
      var total = files.length;
      var done = 0;

      function finish() {
        setBusy(false);
        updateStatus();
        toast(done === total
          ? '已按顺序保存 ' + total + ' 张到相册'
          : '保存了 ' + done + '/' + total + ' 张，请检查相册权限后重试');
      }

      // 逐张保存（客户端不支持批量保存时使用）。
      // 平台要求写入相册必须由用户点击直接触发，因此这些调用都写在这个点击回调内
      function saveOneByOne(index) {
        if (index >= total) {
          finish();
          return;
        }
        var file = files[index];
        setStatus('正在保存 ' + (index + 1) + '/' + total + '…');
        miniTool.saveImageToPhotosAlbum({ filePath: file.filePath })
          .then(function (res) {
            if (isOk(res)) return true;
            if (file.dataUrl === file.filePath) return false;
            // 临时文件失效时，改为直接传入图片数据再试一次
            return miniTool.saveImageToPhotosAlbum({ filePath: file.dataUrl }).then(isOk, function () { return false; });
          }, function () { return false; })
          .then(function (saved) {
            if (saved) done += 1;
            saveOneByOne(index + 1);
          });
      }

      setBusy(true);
      setStatus('正在保存…');
      if (state.batchSave && typeof miniTool.saveMediaToPhotosAlbum === 'function') {
        // 支持时一次保存全部图片，顺序与切图顺序一致
        var items = [];
        for (var i = 0; i < total; i++) {
          items.push({ type: 'image', filePath: files[i].filePath });
        }
        miniTool.saveMediaToPhotosAlbum({ items: items }).then(function (res) {
          if (!isOk(res) || !res.results) {
            saveOneByOne(0);
            return;
          }
          for (var j = 0; j < res.results.length; j++) {
            if (res.results[j] && res.results[j].errCode === 0) done += 1;
          }
          finish();
        }, function () {
          saveOneByOne(0);
        });
      } else {
        saveOneByOne(0);
      }
    });
  }

  function bindPost() {
    el.post.addEventListener('click', function () {
      var files = state.exportFiles;
      if (!files.length || !isExportReady() || state.busy) return;
      var miniTool = window.xhs && window.xhs.miniTool;
      if (!miniTool || typeof miniTool.postNote !== 'function') {
        toast('请在小红书 App 内使用发笔记功能');
        return;
      }
      // 按切图顺序带入发布页，发布后拼起来就是一张完整的照片
      var resources = [];
      for (var i = 0; i < files.length; i++) {
        resources.push({ url: files[i].filePath });
      }
      setBusy(true);
      setStatus('正在打开发布页…');
      miniTool.postNote({
        title: '九宫格切图',
        content: '用「九宫格切图」切出来的拼图，按顺序发出来就是一张完整的照片。',
        pageType: 'photo_publish',
        mediaInfo: { image_resources: resources }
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

  function bindSeg(container, onPick) {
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
      onPick(target.dataset || {});
    });
  }

  function bindEvents() {
    el.pick.addEventListener('click', openPicker);
    el.pickMain.addEventListener('click', openPicker);
    el.file.addEventListener('change', onFileChosen);

    el.preview.addEventListener('pointerdown', onPointerDown);
    el.preview.addEventListener('pointermove', onPointerMove);
    el.preview.addEventListener('pointerup', onPointerUp);
    el.preview.addEventListener('pointercancel', onPointerUp);

    bindSeg(el.layoutSeg, function (data) {
      state.layout = data.layout;
      rebuildTiles();
      render();
      scheduleExport();
    });
    bindSeg(el.gapSeg, function (data) {
      state.gap = Number(data.gap) || 0;
      state.bg = data.bg || '#ffffff';
      render();
      scheduleExport();
    });
    bindSeg(el.fitSeg, function (data) {
      state.fit = data.fit;
      render();
      scheduleExport();
    });

    bindSave();
    bindPost();

    var resizeTimer = null;
    window.addEventListener('resize', function () {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(layoutStage, 120);
    });
    window.addEventListener('orientationchange', function () {
      setTimeout(layoutStage, 250);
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
    el.preview = $('preview');
    el.badge = $('badge');
    el.stageHint = $('stageHint');
    el.dragTip = $('dragTip');
    el.status = $('status');
    el.tiles = document.querySelector('.tiles');
    el.tilesRow = $('tilesRow');
    el.layoutSeg = $('layoutSeg');
    el.gapSeg = $('gapSeg');
    el.fitSeg = $('fitSeg');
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
    window.XhsBridge.saveUnsupported().then(function (blocked) {
      state.saveBlocked = blocked;
    });
    window.XhsBridge.batchSaveSupported().then(function (supported) {
      state.batchSave = supported;
    });
    bindEvents();
    rebuildTiles();
    loadSample();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
