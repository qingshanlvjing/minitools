/* 圣诞贺卡 · 交互与状态（模板/配色切换、文字、贴纸拖动、进度缓存、保存相册、发笔记）。
   兼容 Chrome 61 基线：只用 ES2017 及更早语法；所有 Web API 先做能力检测再降级。 */
(function () {
  'use strict';

  var W = 1080;
  var H = 1440;
  var MAX_STICKERS = 10;
  var STICKER_SIZE = 170;
  var STORAGE_KEY = 'xmascard_state_v1';
  var DEFAULT_TOP = 42;
  var MAX_TO = 10;
  var MAX_BODY = 80;
  var MAX_FROM = 10;

  /* 预留祝福语：10 条原创文案 */
  var QUOTES = [
    '愿这个冬天的每一场雪，都替你把烦恼轻轻盖住；愿炉火旁的每一刻，都有你想见的人在身旁。',
    '圣诞的钟声敲响时，愿你所有的等待都有回音，所有的努力都被温柔以待。',
    '把一整年的奔波都留在门外，愿你的圣诞夜只有灯光、热茶和好梦。',
    '愿你像松树一样，在任何季节都保有自己的绿；愿这个节日，为你添一点暖。',
    '雪落下来的时候，愿你心里那件小事也能慢慢开花。',
    '愿你收到的每一份礼物，都恰好是你没说出口的心愿。',
    '新的一年就要来了，愿你带着今年的收获，从容地走向下一段旅程。',
    '愿平安夜的那颗星，照着你回家的路，也照着你心里的愿望。',
    '愿你在寒冷的季节里，总有一盏灯为你亮着，总有一双手为你暖着。',
    '圣诞快乐，愿你把今天过成一个可以反复回味的温暖夜晚。'
  ];

  /* 新贴纸的候选落位（画布坐标）：按视觉平衡排序，逐个挑第一个不压文字、不压已有贴纸的 */
  var CANDIDATES = [
    [150, 340], [930, 340], [540, 540], [150, 740], [930, 740],
    [345, 340], [735, 340], [345, 740], [735, 740], [540, 340], [540, 740],
    [150, 540], [930, 540], [345, 540], [735, 540],
    [150, 150], [930, 150], [540, 150], [345, 150], [735, 150],
    [150, 1140], [930, 1140], [540, 1140], [345, 1140], [735, 1140],
    [150, 940], [930, 940], [540, 940], [345, 940], [735, 940],
    [150, 1320], [930, 1320], [540, 1320], [345, 1320], [735, 1320]
  ];
  /* 避让用的半边长：贴纸本体约 ±0.5size（含白色描边约 ±0.7size） */
  var ZONE_RATIO = 0.6;
  var BOX_RATIO = 0.5;

  var Art = window.CardArt;
  var Bridge = window.XhsBridge;
  var Sfx = window.CardAudio;

  var state = {
    tpl: 'night',
    pal: 'red',
    to: '亲爱的你',
    body: QUOTES[0],
    from: '你的朋友',
    quote: 0,
    stickers: [],
    sel: -1,
    music: true
  };

  var el = {};
  var canvas = null;
  var ctx = null;
  var bg = null;
  var bgCtx = null;
  var scale = 0.25;
  var bgDirty = true;
  var rafId = 0;
  var busy = false;
  var saveBlocked = null;
  var saveTimer = null;
  var toastTimer = null;
  var layoutTimer = null;
  var drag = null;

  function $(id) { return document.getElementById(id); }

  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }

  function sfx(name) {
    if (Sfx && typeof Sfx.play === 'function') {
      try { Sfx.play(name); } catch (err) { /* 忽略 */ }
    }
  }

  function toast(msg) {
    if (!el.toast) return;
    el.toast.textContent = msg;
    el.toast.classList.remove('is-hidden');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.toast.classList.add('is-hidden'); }, 1800);
  }

  /* 按字符（不拆代理对）截断 */
  function chars(s) {
    return String(s === null || s === undefined ? '' : s).match(/[\ud800-\udbff][\udc00-\udfff]|[\s\S]/g) || [];
  }

  function cut(s, max, keepBreak) {
    var list = chars(s);
    if (!keepBreak) {
      for (var i = 0; i < list.length; i++) {
        if (list[i] === '\n' || list[i] === '\r') list[i] = ' ';
      }
    }
    return (list.length > max ? list.slice(0, max) : list).join('');
  }

  /* ---------- 绘制 ---------- */

  function renderBackground() {
    var tpl = Art.templateById(state.tpl);
    var pal = Art.paletteById(state.pal);
    bgCtx.clearRect(0, 0, W, H);
    Art.drawScene(bgCtx, tpl.id, pal);
    Art.drawText(bgCtx, tpl, pal, { to: state.to, body: state.body, from: state.from });
    bgDirty = false;
  }

  function compose() {
    var pal = Art.paletteById(state.pal);
    var i, s;
    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(bg, 0, 0);
    if (!state.stickers.length) return;
    ctx.save();
    ctx.shadowColor = 'rgba(12,20,48,0.38)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 8;
    for (i = 0; i < state.stickers.length; i++) {
      s = state.stickers[i];
      Art.drawSprite(ctx, Art.sprite(s.id, pal), s.x, s.y, s.size);
    }
    ctx.restore();
  }

  function frame() {
    rafId = 0;
    if (bgDirty) renderBackground();
    compose();
    updateSelBox();
  }

  function schedule(backgroundToo) {
    if (backgroundToo) bgDirty = true;
    if (rafId) return;
    if (typeof window.requestAnimationFrame === 'function') {
      rafId = window.requestAnimationFrame(frame);
    } else {
      rafId = -1;
      setTimeout(frame, 16);
    }
  }

  /* 立刻把挂起的绘制做完（导出前调用，保证图片是最新的） */
  function flush() {
    if (rafId) {
      if (rafId > 0 && typeof window.cancelAnimationFrame === 'function') window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    frame();
  }

  function updateSelBox() {
    var s = state.sel >= 0 ? state.stickers[state.sel] : null;
    var half;
    if (!el.selBox) return;
    if (!s) {
      el.selBox.hidden = true;
      return;
    }
    half = s.size * 0.62 * scale;
    el.selBox.hidden = false;
    el.selBox.style.left = (s.x * scale - half) + 'px';
    el.selBox.style.top = (s.y * scale - half) + 'px';
    el.selBox.style.width = (half * 2) + 'px';
    el.selBox.style.height = (half * 2) + 'px';
  }

  /* ---------- 预览区自适应（不出现滚动条） ---------- */

  function layout() {
    var cs, padX, padY, aw, ah, cw, ch;
    if (!el.stage || !el.cardWrap || !canvas) return;
    cs = window.getComputedStyle(el.stage);
    padX = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
    padY = (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0);
    aw = el.stage.clientWidth - padX;
    ah = el.stage.clientHeight - padY;
    if (!(aw > 0) || !(ah > 0)) return;
    scale = Math.min(aw / W, ah / H);
    cw = Math.max(45, Math.floor(W * scale));
    ch = Math.max(60, Math.floor(H * scale));
    el.cardWrap.style.width = cw + 'px';
    el.cardWrap.style.height = ch + 'px';
    canvas.style.width = cw + 'px';
    canvas.style.height = ch + 'px';
    scale = cw / W;
    updateSelBox();
  }

  function layoutLater() {
    if (layoutTimer) clearTimeout(layoutTimer);
    layoutTimer = setTimeout(layout, 120);
  }

  /* ---------- 界面同步 ---------- */

  function markActive(seg, attr, value) {
    var list = seg.querySelectorAll('[' + attr + ']');
    for (var i = 0; i < list.length; i++) {
      var on = list[i].getAttribute(attr) === value;
      list[i].classList.toggle('is-active', on);
    }
  }

  function syncUI() {
    markActive(el.tplSeg, 'data-tpl', state.tpl);
    markActive(el.palSeg, 'data-pal', state.pal);
    el.stkCount.textContent = '贴纸 ' + state.stickers.length + '/' + MAX_STICKERS;
    el.btnDelSticker.classList.toggle('is-off', state.sel < 0 || !state.stickers[state.sel]);
    el.btnClearStickers.classList.toggle('is-off', !state.stickers.length);
    el.bodyCount.textContent = chars(state.body).length + '/' + MAX_BODY;
    syncMusicButton();
  }

  function syncMusicButton() {
    el.btnMusic.textContent = state.music ? '音乐 开' : '音乐 关';
    el.btnMusic.classList.toggle('is-off', !state.music);
  }

  function syncInputs() {
    el.inTo.value = state.to;
    el.inFrom.value = state.from;
    el.inBody.value = state.body;
  }

  /* ---------- 贴纸 ---------- */

  function isStickerId(id) {
    for (var i = 0; i < Art.STICKERS.length; i++) {
      if (Art.STICKERS[i].id === id) return true;
    }
    return false;
  }

  /* 当前模板的文字区（收件人、祝福语、文本框、落款），新贴纸默认避开 */
  function textZones() {
    var L = Art.templateById(state.tpl).layout;
    var z = [
      { x: L.to.x - L.to.maxW / 2, y: L.to.y - L.to.size, w: L.to.maxW, h: L.to.size * 2 },
      { x: L.body.x, y: L.body.y, w: L.body.w, h: L.body.h },
      { x: L.from.x - L.from.maxW / 2, y: L.from.y - L.from.size, w: L.from.maxW, h: L.from.size * 2 }
    ];
    if (L.plate) z.push({ x: L.plate.x, y: L.plate.y, w: L.plate.w, h: L.plate.h });
    return z;
  }

  function hitsZones(x, y, half, zones) {
    var i, z;
    for (i = 0; i < zones.length; i++) {
      z = zones[i];
      if (x + half > z.x && x - half < z.x + z.w && y + half > z.y && y - half < z.y + z.h) return true;
    }
    return false;
  }

  function hitsStickers(x, y, half) {
    var i, s;
    for (i = 0; i < state.stickers.length; i++) {
      s = state.stickers[i];
      if (Math.abs(x - s.x) < half + s.size * BOX_RATIO && Math.abs(y - s.y) < half + s.size * BOX_RATIO) return true;
    }
    return false;
  }

  function freeSlot() {
    var zones = textZones();
    var half = STICKER_SIZE * ZONE_RATIO;
    var box = STICKER_SIZE * BOX_RATIO;
    var i, c;
    /* 第一轮：既不压文字，也不压已有贴纸 */
    for (i = 0; i < CANDIDATES.length; i++) {
      c = CANDIDATES[i];
      if (!hitsZones(c[0], c[1], half, zones) && !hitsStickers(c[0], c[1], box)) return [c[0], c[1]];
    }
    /* 第二轮：至少不压已有贴纸 */
    for (i = 0; i < CANDIDATES.length; i++) {
      c = CANDIDATES[i];
      if (!hitsStickers(c[0], c[1], box)) return [c[0], c[1]];
    }
    return [200 + Math.round(Math.random() * 680), 240 + Math.round(Math.random() * 900)];
  }

  function addSticker(id) {
    var pos;
    if (!isStickerId(id)) return false;
    if (state.stickers.length >= MAX_STICKERS) {
      toast('最多添加 ' + MAX_STICKERS + ' 个贴纸');
      return false;
    }
    pos = freeSlot();
    state.stickers.push({ id: id, x: pos[0], y: pos[1], size: STICKER_SIZE });
    state.sel = state.stickers.length - 1;
    sfx('add');
    schedule(false);
    syncUI();
    saveSoon();
    return true;
  }

  function removeSelected() {
    if (state.sel < 0 || !state.stickers[state.sel]) {
      toast('先点一下卡片上的贴纸');
      return false;
    }
    state.stickers.splice(state.sel, 1);
    state.sel = -1;
    sfx('remove');
    schedule(false);
    syncUI();
    saveSoon();
    return true;
  }

  function clearStickers() {
    if (!state.stickers.length) return false;
    state.stickers = [];
    state.sel = -1;
    sfx('remove');
    schedule(false);
    syncUI();
    saveSoon();
    return true;
  }

  function hitTest(x, y) {
    var i, s, half;
    for (i = state.stickers.length - 1; i >= 0; i--) {
      s = state.stickers[i];
      half = s.size * 0.46;
      if (Math.abs(x - s.x) <= half && Math.abs(y - s.y) <= half) return i;
    }
    return -1;
  }

  function pointFromClient(clientX, clientY) {
    var r = canvas.getBoundingClientRect();
    if (!(r.width > 0) || !(r.height > 0)) return null;
    return { x: (clientX - r.left) / r.width * W, y: (clientY - r.top) / r.height * H };
  }

  function onDown(clientX, clientY) {
    var p = pointFromClient(clientX, clientY);
    var idx, s;
    if (!p) return;
    idx = hitTest(p.x, p.y);
    if (idx < 0) {
      if (state.sel !== -1) {
        state.sel = -1;
        syncUI();
        updateSelBox();
      }
      return;
    }
    /* 选中的贴纸置顶 */
    if (idx !== state.stickers.length - 1) {
      s = state.stickers.splice(idx, 1)[0];
      state.stickers.push(s);
      idx = state.stickers.length - 1;
    }
    s = state.stickers[idx];
    state.sel = idx;
    drag = { idx: idx, dx: s.x - p.x, dy: s.y - p.y };
    sfx('tap');
    syncUI();
    updateSelBox();
  }

  function onMove(clientX, clientY) {
    var p, s;
    if (!drag) return;
    p = pointFromClient(clientX, clientY);
    if (!p) return;
    s = state.stickers[drag.idx];
    if (!s) {
      drag = null;
      return;
    }
    s.x = clamp(p.x + drag.dx, 60, W - 60);
    s.y = clamp(p.y + drag.dy, 60, H - 60);
    schedule(false);
  }

  function onUp() {
    if (!drag) return;
    drag = null;
    saveSoon();
  }

  function bindPointer() {
    if (window.PointerEvent) {
      canvas.addEventListener('pointerdown', function (e) {
        if (e.button && e.button !== 0) return;
        try {
          if (typeof canvas.setPointerCapture === 'function') canvas.setPointerCapture(e.pointerId);
        } catch (err) { /* 忽略 */ }
        onDown(e.clientX, e.clientY);
      });
      canvas.addEventListener('pointermove', function (e) { onMove(e.clientX, e.clientY); });
      canvas.addEventListener('pointerup', onUp);
      canvas.addEventListener('pointercancel', onUp);
      return;
    }
    canvas.addEventListener('touchstart', function (e) {
      var t = e.changedTouches[0];
      if (!t) return;
      if (e.cancelable) e.preventDefault();
      onDown(t.clientX, t.clientY);
    }, { passive: false });
    canvas.addEventListener('touchmove', function (e) {
      var t = e.changedTouches[0];
      if (!t) return;
      if (drag && e.cancelable) e.preventDefault();
      onMove(t.clientX, t.clientY);
    }, { passive: false });
    canvas.addEventListener('touchend', onUp);
    canvas.addEventListener('touchcancel', onUp);
    canvas.addEventListener('mousedown', function (e) { onDown(e.clientX, e.clientY); });
    window.addEventListener('mousemove', function (e) { onMove(e.clientX, e.clientY); });
    window.addEventListener('mouseup', onUp);
  }

  /* ---------- 进度缓存（只用容器缓存，不碰 localStorage） ---------- */

  function snapshot() {
    var list = [];
    for (var i = 0; i < state.stickers.length; i++) {
      list.push({
        id: state.stickers[i].id,
        x: Math.round(state.stickers[i].x),
        y: Math.round(state.stickers[i].y),
        size: state.stickers[i].size
      });
    }
    return {
      v: 1,
      tpl: state.tpl,
      pal: state.pal,
      to: state.to,
      body: state.body,
      from: state.from,
      quote: state.quote,
      music: state.music,
      stickers: list
    };
  }

  function saveNow() {
    if (saveTimer) {
      clearTimeout(saveTimer);
      saveTimer = null;
    }
    if (!Bridge || typeof Bridge.setStorage !== 'function') return;
    try { Bridge.setStorage(STORAGE_KEY, JSON.stringify(snapshot())); } catch (err) { /* 忽略 */ }
  }

  function saveSoon() {
    if (saveTimer) clearTimeout(saveTimer);
    saveTimer = setTimeout(saveNow, 300);
  }

  function applyStored(text) {
    var o, list, i, s, q;
    if (!text) return false;
    try { o = JSON.parse(text); } catch (err) { return false; }
    if (!o || typeof o !== 'object') return false;

    if (Art.templateById(o.tpl).id === o.tpl) state.tpl = o.tpl;
    if (Art.paletteById(o.pal).id === o.pal) state.pal = o.pal;
    if (typeof o.to === 'string') state.to = cut(o.to, MAX_TO, false);
    if (typeof o.body === 'string') state.body = cut(o.body, MAX_BODY, true);
    if (typeof o.from === 'string') state.from = cut(o.from, MAX_FROM, false);
    if (typeof o.music === 'boolean') state.music = o.music;

    state.quote = -1;
    for (q = 0; q < QUOTES.length; q++) {
      if (QUOTES[q] === state.body) state.quote = q;
    }

    list = [];
    if (Object.prototype.toString.call(o.stickers) === '[object Array]') {
      for (i = 0; i < o.stickers.length && list.length < MAX_STICKERS; i++) {
        s = o.stickers[i];
        if (!s || !isStickerId(s.id)) continue;
        if (typeof s.x !== 'number' || typeof s.y !== 'number' || !isFinite(s.x) || !isFinite(s.y)) continue;
        list.push({
          id: s.id,
          x: clamp(s.x, 60, W - 60),
          y: clamp(s.y, 60, H - 60),
          size: typeof s.size === 'number' && isFinite(s.size) ? clamp(s.size, 100, 260) : STICKER_SIZE
        });
      }
    }
    state.stickers = list;
    state.sel = -1;
    return true;
  }

  function restore() {
    if (!Bridge || typeof Bridge.getStorage !== 'function') return;
    Bridge.getStorage(STORAGE_KEY).then(function (text) {
      if (!applyStored(text)) return;
      syncInputs();
      syncUI();
      if (Sfx && typeof Sfx.setMusicEnabled === 'function' && !Sfx.isStarted()) Sfx.setMusicEnabled(state.music);
      schedule(true);
    }, function () { /* 读取失败就用默认内容 */ });
  }

  /* ---------- 事件绑定 ---------- */

  function findAttr(node, root, attr) {
    while (node && node !== root) {
      if (node.getAttribute && node.getAttribute(attr)) return node;
      node = node.parentNode;
    }
    return null;
  }

  function setTemplate(id) {
    if (Art.templateById(id).id !== id || state.tpl === id) return;
    state.tpl = id;
    sfx('tap');
    schedule(true);
    syncUI();
    saveSoon();
  }

  function setPalette(id) {
    if (Art.paletteById(id).id !== id || state.pal === id) return;
    state.pal = id;
    sfx('tap');
    schedule(true);
    syncUI();
    saveSoon();
  }

  function nextQuote() {
    state.quote = (state.quote + 1) % QUOTES.length;
    state.body = QUOTES[state.quote];
    el.inBody.value = state.body;
    sfx('tap');
    schedule(true);
    syncUI();
    saveSoon();
  }

  function isOk(res) {
    return !!res && /:ok$/.test(res.errMsg || '');
  }

  function exportDataUrl() {
    flush();
    return canvas.toDataURL('image/png');
  }

  /* 保存到相册：调用必须写在点击回调内部（平台要求用户手势） */
  function bindSave() {
    el.btnSave.addEventListener('click', function () {
      var miniTool = window.xhs && window.xhs.miniTool;
      if (!miniTool || typeof miniTool.saveImageToPhotosAlbum !== 'function') {
        toast('请在小红书 App 内使用保存功能');
        return;
      }
      if (saveBlocked === true) {
        toast('当前小红书版本不支持保存到相册，请升级后重试');
        return;
      }
      if (busy) return;
      busy = true;
      var dataUrl = exportDataUrl();
      Bridge.toFilePath(dataUrl).then(function (filePath) {
        return miniTool.saveImageToPhotosAlbum({ filePath: filePath }).then(function (res) {
          if (isOk(res)) return true;
          if (filePath === dataUrl) return false;
          /* 临时文件失效时，改为直接传图片数据再试一次 */
          return miniTool.saveImageToPhotosAlbum({ filePath: dataUrl }).then(isOk, function () { return false; });
        }, function () {
          return miniTool.saveImageToPhotosAlbum({ filePath: dataUrl }).then(isOk, function () { return false; });
        });
      }).then(function (saved) {
        busy = false;
        if (saved) sfx('chime');
        toast(saved ? '已保存到相册' : '没有保存成功，请检查相册权限后重试');
      }, function () {
        busy = false;
        toast('没有保存成功，请检查相册权限后重试');
      });
    });
  }

  /* 发笔记：调用同样写在点击回调内部 */
  function bindPost() {
    el.btnPost.addEventListener('click', function () {
      var miniTool = window.xhs && window.xhs.miniTool;
      if (!miniTool || typeof miniTool.postNote !== 'function') {
        toast('请在小红书 App 内使用发笔记功能');
        return;
      }
      if (busy) return;
      busy = true;
      var dataUrl = exportDataUrl();
      Bridge.toFilePath(dataUrl).then(function (filePath) {
        return miniTool.postNote({
          title: '圣诞贺卡',
          content: '用「圣诞贺卡」做了一张圣诞祝福卡，送给你。',
          pageType: 'photo_publish',
          mediaInfo: { image_resources: [{ url: filePath }] }
        });
      }).then(function (res) {
        busy = false;
        if (!isOk(res)) toast('没有打开发布页，请重试');
      }, function () {
        busy = false;
        toast('没有打开发布页，请重试');
      });
    });
  }

  function bindMusic() {
    /* 首次点击页面任意位置后开始播放背景音乐 */
    function firstGesture(e) {
      if (!Sfx || Sfx.isStarted() || !state.music) return;
      if (e && e.target && el.btnMusic && (e.target === el.btnMusic || el.btnMusic.contains(e.target))) return;
      if (!Sfx.startMusic()) toast('当前环境不支持音乐播放');
    }
    document.addEventListener('touchstart', firstGesture, { passive: true });
    document.addEventListener('mousedown', firstGesture, true);
    document.addEventListener('click', firstGesture, true);

    el.btnMusic.addEventListener('click', function () {
      if (!Sfx) return;
      if (!Sfx.isStarted()) {
        /* 第一次点的是音乐按钮：直接开声，不做开关切换 */
        state.music = true;
        if (!Sfx.startMusic()) toast('当前环境不支持音乐播放');
      } else {
        state.music = !state.music;
        Sfx.setMusicEnabled(state.music);
        if (state.music) Sfx.startMusic();
      }
      syncMusicButton();
      saveSoon();
    });

    document.addEventListener('visibilitychange', function () {
      if (!Sfx) return;
      Sfx.setPageVisible(!document.hidden);
      if (document.hidden) saveNow();
    });
  }

  function bind() {
    el.tplSeg.addEventListener('click', function (e) {
      var b = findAttr(e.target, el.tplSeg, 'data-tpl');
      if (b) setTemplate(b.getAttribute('data-tpl'));
    });
    el.palSeg.addEventListener('click', function (e) {
      var b = findAttr(e.target, el.palSeg, 'data-pal');
      if (b) setPalette(b.getAttribute('data-pal'));
    });
    el.stickerBar.addEventListener('click', function (e) {
      var b = findAttr(e.target, el.stickerBar, 'data-stk');
      if (b) addSticker(b.getAttribute('data-stk'));
    });
    el.btnDelSticker.addEventListener('click', removeSelected);
    el.btnClearStickers.addEventListener('click', function () {
      if (!clearStickers()) toast('卡片上还没有贴纸');
    });
    el.btnQuote.addEventListener('click', nextQuote);

    el.inTo.addEventListener('input', function () {
      state.to = cut(el.inTo.value, MAX_TO, false);
      schedule(true);
      syncUI();
      saveSoon();
    });
    el.inFrom.addEventListener('input', function () {
      state.from = cut(el.inFrom.value, MAX_FROM, false);
      schedule(true);
      syncUI();
      saveSoon();
    });
    el.inBody.addEventListener('input', function () {
      state.body = cut(el.inBody.value, MAX_BODY, true);
      state.quote = -1;
      schedule(true);
      syncUI();
      saveSoon();
    });

    bindPointer();
    bindSave();
    bindPost();
    bindMusic();

    el.btnReward.addEventListener('click', function () {
      if (!Bridge || typeof Bridge.reward !== 'function') return;
      Bridge.reward().then(function (res) {
        if (res && res.ok) toast('谢谢你的支持');
      }, function () { /* 忽略 */ });
    });

    window.addEventListener('resize', layoutLater);
    window.addEventListener('orientationchange', function () { setTimeout(layout, 250); });
    window.addEventListener('pagehide', saveNow);
  }

  /* 面板里的贴纸缩略图：直接复用卡片上的贴纸绘制结果 */
  function drawThumbs() {
    var pal = Art.PALETTES[0];
    var list = el.stickerBar.querySelectorAll('[data-stk]');
    for (var i = 0; i < list.length; i++) {
      var c = list[i].querySelector('canvas');
      var sp = Art.sprite(list[i].getAttribute('data-stk'), pal);
      var tc = c && c.getContext ? c.getContext('2d') : null;
      if (!tc || !sp) continue;
      tc.clearRect(0, 0, c.width, c.height);
      tc.drawImage(sp.canvas, 0, 0, c.width, c.height);
    }
  }

  function applyContentTop() {
    if (!Bridge || typeof Bridge.readContentTop !== 'function') return;
    Bridge.readContentTop().then(function (top) {
      var value;
      if (typeof top !== 'number' || !isFinite(top)) return;
      value = Math.round(top + 6);
      if (value < DEFAULT_TOP) value = DEFAULT_TOP;
      document.documentElement.style.setProperty('--content-top', value + 'px');
      layout();
    }, function () { /* 读不到就沿用默认留白 */ });
  }

  function init() {
    el.app = $('app');
    el.stage = $('stage');
    el.cardWrap = $('cardWrap');
    el.selBox = $('selBox');
    el.tplSeg = $('tplSeg');
    el.palSeg = $('palSeg');
    el.stickerBar = $('stickerBar');
    el.stkCount = $('stkCount');
    el.btnDelSticker = $('btnDelSticker');
    el.btnClearStickers = $('btnClearStickers');
    el.btnQuote = $('btnQuote');
    el.inTo = $('inTo');
    el.inFrom = $('inFrom');
    el.inBody = $('inBody');
    el.bodyCount = $('bodyCount');
    el.btnSave = $('btnSave');
    el.btnPost = $('btnPost');
    el.btnReward = $('btnReward');
    el.btnMusic = $('btnMusic');
    el.toast = $('toast');
    canvas = $('card');

    if (!Art || !canvas || typeof canvas.getContext !== 'function' || !el.stage) {
      if (el.toast) toast('当前环境不支持画布');
      return;
    }
    ctx = canvas.getContext('2d');
    bg = document.createElement('canvas');
    bg.width = W;
    bg.height = H;
    bgCtx = bg.getContext('2d');
    if (!ctx || !bgCtx) {
      toast('当前环境不支持画布');
      return;
    }

    drawThumbs();
    bind();
    syncInputs();
    syncUI();
    layout();
    frame();

    applyContentTop();
    restore();

    if (Bridge && typeof Bridge.canReward === 'function') {
      Bridge.canReward().then(function (ok) {
        if (ok) el.btnReward.classList.remove('is-hidden');
      }, function () { /* 隐藏赞赏入口，不影响其他功能 */ });
    }
    if (Bridge && typeof Bridge.saveUnsupported === 'function') {
      Bridge.saveUnsupported().then(function (blocked) { saveBlocked = blocked; }, function () { saveBlocked = null; });
    }
    if (Bridge && typeof Bridge.setCloseRetention === 'function') Bridge.setCloseRetention(true);
  }

  /* 调试接口：导出图片、读写状态，便于自测 */
  window.__card = {
    exportDataUrl: exportDataUrl,
    exportSize: function () { return { width: canvas ? canvas.width : 0, height: canvas ? canvas.height : 0 }; },
    getState: snapshot,
    setTemplate: setTemplate,
    setPalette: setPalette,
    setText: function (to, body, from) {
      if (typeof to === 'string') state.to = cut(to, MAX_TO, false);
      if (typeof body === 'string') state.body = cut(body, MAX_BODY, true);
      if (typeof from === 'string') state.from = cut(from, MAX_FROM, false);
      syncInputs();
      syncUI();
      schedule(true);
    },
    addSticker: addSticker,
    selectSticker: function (index) {
      state.sel = (index >= 0 && index < state.stickers.length) ? index : -1;
      syncUI();
      updateSelBox();
    },
    moveSticker: function (index, x, y) {
      var s = state.stickers[index];
      if (!s) return false;
      s.x = clamp(x, 60, W - 60);
      s.y = clamp(y, 60, H - 60);
      schedule(false);
      return true;
    },
    clearStickers: clearStickers,
    render: flush,
    quotes: QUOTES
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
