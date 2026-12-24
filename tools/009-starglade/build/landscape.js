(function () {
  var root = document.documentElement;

  function desc(obj, name) {
    var d = Object.getOwnPropertyDescriptor(obj, name);
    var p = obj;
    while (!d && p) {
      p = Object.getPrototypeOf(p);
      if (!p) break;
      d = Object.getOwnPropertyDescriptor(p, name);
    }
    return d;
  }

  var dW = desc(window, "innerWidth");
  var dH = desc(window, "innerHeight");
  function realW() { return dW && dW.get ? dW.get.call(window) : window.innerWidth; }
  function realH() { return dH && dH.get ? dH.get.call(window) : window.innerHeight; }

  var rotated = false;
  var box = { at: 0, ab: 0, ar: 0, al: 0, W: 0, H: 0, lw: 0, lh: 0 };
  var host = { t: 0, r: 0, gest: 0 };
  var mqls = [];

  function readEnv() {
    var probe = document.createElement("div");
    probe.style.cssText = "position:fixed;left:0;top:0;width:0;height:0;visibility:hidden;"
      + "padding-top:env(safe-area-inset-top);padding-right:env(safe-area-inset-right);"
      + "padding-bottom:env(safe-area-inset-bottom);padding-left:env(safe-area-inset-left)";
    (document.body || root).appendChild(probe);
    var cs = getComputedStyle(probe);
    var out = {
      top: parseFloat(cs.paddingTop) || 0,
      right: parseFloat(cs.paddingRight) || 0,
      bottom: parseFloat(cs.paddingBottom) || 0,
      left: parseFloat(cs.paddingLeft) || 0
    };
    probe.remove();
    return out;
  }

  function recompute() {
    var W = realW();
    var H = realH();
    rotated = H > W;
    var env = readEnv();
    var at;
    var ab;
    var ar;
    var al;
    if (rotated) {
      // 旋转后：本地左 = 竖屏上（状态栏与宿主按钮都在这一条带上），本地下 = 竖屏左（侧滑热区）
      at = Math.max(env.top, host.t, 0);
      ab = Math.max(env.bottom, host.gest, 0);
      ar = Math.max(env.right, 0);
      al = Math.max(env.left, 0);
    } else {
      at = Math.max(env.top, 0);
      ab = Math.max(env.bottom, 0);
      ar = Math.max(env.right, host.r, 0);
      al = Math.max(env.left, host.gest, 0);
    }
    box = { at: at, ab: ab, ar: ar, al: al, W: W, H: H, lw: 0, lh: 0 };
    box.lw = rotated ? H - at - ab : W - al - ar;
    box.lh = rotated ? W - ar - al : H - at - ab;
    if (box.lw < 120) box.lw = 120;
    if (box.lh < 120) box.lh = 120;
    root.style.setProperty("--sg-box-t", at + "px");
    root.style.setProperty("--sg-box-b", ab + "px");
    root.style.setProperty("--sg-box-r", ar + "px");
    root.style.setProperty("--sg-box-l", al + "px");
    root.style.setProperty("--sg-vw", box.lw + "px");
    root.style.setProperty("--sg-vh", box.lh + "px");
    var wasRotated = root.classList.contains("sg-rot");
    root.classList.toggle("sg-rot", rotated);
    if (wasRotated !== rotated) {
      refreshMqls();
      hint();
    }
  }

  function readHost() {
    var api = window.xhs && window.xhs.miniTool;
    if (!api || typeof api.getWindowInfo !== "function") return;
    try {
      api.getWindowInfo().then(function (info) {
        if (!info) return;
        var W = realW();
        var mb = info.menuButtons || {};
        var t = 0;
        var r = 0;
        ["back", "me", "share", "capsule"].forEach(function (k) {
          var rect = mb[k];
          if (!rect) return;
          if (typeof rect.bottom === "number") t = Math.max(t, rect.bottom);
          if (typeof rect.left === "number") r = Math.max(r, W - rect.left);
        });
        var ga = info.gestureArea || {};
        host = {
          t: t ? t + 8 : 0,
          r: r ? r + 8 : 0,
          gest: typeof ga.right === "number" && ga.right > 0 ? ga.right + 8 : 0
        };
        recompute();
      }).catch(function () { });
    } catch (e) { }
  }

  // 1) 视口尺寸：按避让后的可视区域上报
  try {
    Object.defineProperty(window, "innerWidth", { configurable: true, get: function () { return box.lw; } });
    Object.defineProperty(window, "innerHeight", { configurable: true, get: function () { return box.lh; } });
  } catch (e) { }

  try {
    Object.defineProperty(root, "clientWidth", { configurable: true, get: function () { return box.lw; } });
    Object.defineProperty(root, "clientHeight", { configurable: true, get: function () { return box.lh; } });
  } catch (e) { }

  // 2) 元素矩形：换算回未旋转、未偏移的坐标系
  var origRect = Element.prototype.getBoundingClientRect;
  Element.prototype.getBoundingClientRect = function () {
    var r = origRect.call(this);
    var left;
    var top;
    var width;
    var height;
    if (rotated) {
      left = r.top - box.at;
      width = r.height;
      top = (box.W - box.ar) - (r.left + r.width);
      height = r.width;
    } else {
      left = r.left - box.al;
      top = r.top - box.at;
      width = r.width;
      height = r.height;
    }
    return {
      left: left, top: top, width: width, height: height,
      right: left + width, bottom: top + height, x: left, y: top
    };
  };

  // 3) 指针坐标：同样换算
  function fixEvent(e) {
    if (!e) return;
    var cx = e.clientX;
    var cy = e.clientY;
    if (typeof cx !== "number" || typeof cy !== "number") return;
    var nx;
    var ny;
    if (rotated) {
      nx = cy - box.at;
      ny = (box.W - box.ar) - cx;
    } else {
      nx = cx - box.al;
      ny = cy - box.at;
    }
    try {
      Object.defineProperty(e, "clientX", { configurable: true, get: function () { return nx; } });
      Object.defineProperty(e, "clientY", { configurable: true, get: function () { return ny; } });
    } catch (err) { }
  }
  ["pointerdown", "pointermove", "pointerup", "pointercancel", "mousedown", "mousemove",
   "mouseup", "click", "dblclick", "contextmenu", "wheel", "touchstart", "touchmove",
   "touchend", "touchcancel"].forEach(function (type) {
    window.addEventListener(type, fixEvent, { capture: true, passive: true });
  });

  // 4) matchMedia：尺寸类查询按可视区域求值
  function evalOne(q, w, h) {
    var s = q.trim();
    var negate = false;
    if (/^not\s+/i.test(s)) { negate = true; s = s.replace(/^not\s+/i, "").trim(); }
    if (/^only\s+/i.test(s)) s = s.replace(/^only\s+/i, "").trim();
    var parts = s.split(/\s+and\s+/i);
    var result = true;
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i].trim().replace(/^\(/, "").replace(/\)$/, "").trim();
      var m;
      var ok;
      if ((m = /^(max|min)-width\s*:\s*([\d.]+)px$/.exec(p))) {
        ok = m[1] === "max" ? w <= parseFloat(m[2]) : w >= parseFloat(m[2]);
      } else if ((m = /^(max|min)-height\s*:\s*([\d.]+)px$/.exec(p))) {
        ok = m[1] === "max" ? h <= parseFloat(m[2]) : h >= parseFloat(m[2]);
      } else if ((m = /^(max|min)-aspect-ratio\s*:\s*([\d.]+)\s*\/\s*([\d.]+)$/.exec(p))) {
        var ar = w / h;
        var lim = parseFloat(m[2]) / parseFloat(m[3]);
        ok = m[1] === "max" ? ar <= lim : ar >= lim;
      } else if ((m = /^orientation\s*:\s*(landscape|portrait)$/.exec(p))) {
        ok = (m[1] === "landscape") === (w > h);
      } else {
        return null;
      }
      if (!ok) { result = false; break; }
    }
    return negate ? !result : result;
  }

  function evalQuery(q) {
    var parts = String(q).split(",");
    var any = false;
    for (var i = 0; i < parts.length; i++) {
      var r = evalOne(parts[i], box.lw, box.lh);
      if (r === null) return null;
      if (r) any = true;
    }
    return any;
  }

  function fakeMql(q) {
    var mql = {
      media: q,
      matches: evalQuery(q) === true,
      onchange: null,
      addEventListener: function (type, fn) {
        if (type === "change" && fn) mqls.push({ mql: mql, fn: fn });
      },
      removeEventListener: function (type, fn) {
        if (type !== "change") return;
        for (var i = mqls.length - 1; i >= 0; i--) {
          if (mqls[i].mql === mql && mqls[i].fn === fn) mqls.splice(i, 1);
        }
      },
      addListener: function (fn) { mql.addEventListener("change", fn); },
      removeListener: function (fn) { mql.removeEventListener("change", fn); },
      dispatchEvent: function () { return true; }
    };
    return mql;
  }

  function refreshMqls() {
    for (var i = 0; i < mqls.length; i++) {
      var item = mqls[i];
      var next = evalQuery(item.mql.media) === true;
      if (next !== item.mql.matches) {
        item.mql.matches = next;
        try { item.fn({ matches: next, media: item.mql.media }); } catch (e) { }
      }
    }
  }

  var origMM = window.matchMedia ? window.matchMedia.bind(window) : null;
  if (origMM) {
    window.matchMedia = function (q) {
      var r = evalQuery(q);
      if (r === null) return origMM(q);
      return fakeMql(q);
    };
  }

  // 5) visualViewport：用普通对象代理，避免继承访问器在代理对象上抛 Illegal invocation
  try {
    var vv = window.visualViewport;
    if (vv) {
      var proxy = {
        offsetLeft: 0,
        offsetTop: 0,
        pageLeft: 0,
        pageTop: 0,
        scale: vv.scale || 1,
        onresize: null,
        onscroll: null,
        addEventListener: function (type, fn, opts) { return vv.addEventListener(type, fn, opts); },
        removeEventListener: function (type, fn, opts) { return vv.removeEventListener(type, fn, opts); },
        dispatchEvent: function (e) { return vv.dispatchEvent(e); }
      };
      Object.defineProperty(proxy, "width", { configurable: true, get: function () { return box.lw; } });
      Object.defineProperty(proxy, "height", { configurable: true, get: function () { return box.lh; } });
      Object.defineProperty(window, "visualViewport", { configurable: true, get: function () { return proxy; } });
    }
  } catch (e) { }

  // 6) 样式：容器查询 + 竖屏时整体旋转 90 度（并避开状态栏与宿主按钮）
  var css = "html{container-type:size;container-name:sgroot}"
    + "html.sg-rot{width:calc(100vh - var(--sg-box-t,0px) - var(--sg-box-b,0px))!important;"
    + "height:calc(100vw - var(--sg-box-r,0px) - var(--sg-box-l,0px))!important;overflow:hidden!important;"
    + "transform:rotate(90deg) translateY(calc(-100% - var(--sg-box-l,0px))) translateX(var(--sg-box-t,0px));"
    + "transform-origin:0 0}"
    + "html:not(.sg-rot) #frame,html:not(.sg-rot) #deck,html:not(.sg-rot) #arena,html:not(.sg-rot) #launch{"
    + "top:var(--sg-box-t,0px)!important;right:var(--sg-box-r,0px)!important;"
    + "bottom:var(--sg-box-b,0px)!important;left:var(--sg-box-l,0px)!important;"
    + "width:auto!important;height:auto!important}"
    // 旋转后可视区域已经避开安全区，游戏自带的安全区变量归零，避免重复留白
    + "html.sg-rot #launch,html.sg-rot .sky-dialog,html.sg-rot .sky-final{--top:16px;--bottom:16px;--left:22px;--right:22px}"
    + "html.sg-rot #launch,html.sg-rot .sky-dialog{--top:8px;--bottom:8px;--left:15px;--right:15px}"
    + "html.sg-rot #launch{--top:12px;--right:12px}"
    + "html.sg-rot #launch .sky-home .sky-tools{left:12px}"
    + "html.sg-rot .sky-dialog{width:min(calc(var(--sg-vw) - 24px),calc(var(--sg-vw) - 12px));height:min(810px,calc(var(--sg-vh) - var(--top) - var(--bottom)))}"
    + "html.sg-rot #launch .sky-draft{--side-a:11px;--side-b:11px}"
    + "html.sg-rot .pick-tail{padding-inline:8px 8px}"
    + "html.sg-rot .z-outcome,html.sg-rot .zt-dock{inset:0}"
    + "html.sg-rot .z-portable{--pt:0px;--pl:0px;--pr:0px;--pb:0px}"
    // 标题页字号略小，避免显示不全
    + "html.sg-rot #launch .sky-title h1{font-size:13cqw}"
    + "html.sg-rot .sky-title .sky-sub{font-size:clamp(14px,3.2cqw,19px);padding-top:2cqw}"
    + "html.sg-rot :where(#launch,.sky-dialog) .sky-gem{--w:clamp(176px,50cqw,300px);"
    + "font-size:clamp(19px,4.8cqw,26px);min-height:52px}"
    + "html.sg-rot :where(#launch,.sky-dialog) .sky-quiet{font-size:clamp(14px,3cqw,17px);"
    + "min-height:38px;padding:8px 12px}"
    + "html.sg-rot #launch .sky-title{top:52%}"
    // 去掉英雄搜索框；去掉所有主题切换入口（只保留一个战场）
    + "#launch .roster-filter > label{display:none!important}"
    + ".z-filters input[type=search]{display:none!important}"
    + "#launch .pick-arena{display:none!important}"
    + ".z-gallery [data-action=arena]{display:none!important}"
    // 计分板：改成能接收触摸，并关闭原生滚动（改由脚本统一处理拖动）；同时压缩排版，尽量一屏显示完
    + ".z-score-position{pointer-events:auto!important}"
    + ".z-score-position,.z-summary-position{touch-action:none!important;overflow-y:auto!important;"
    + "-webkit-overflow-scrolling:touch;padding:2px 6px!important}"
    + ".z-score-position .z-roll,.z-summary-position .z-roll{padding-bottom:0!important}"
    + ".z-score-position header{min-height:28px!important}"
    // 压缩表格：隐藏装备槽、缩小头像和字号、收紧行距
    + ".z-score-position .z-gear,.z-summary-position .z-gear{display:none!important}"
    + ".z-score-position .z-medal,.z-summary-position .z-medal{width:20px!important;height:20px!important}"
    + ".z-score-position .z-face,.z-summary-position .z-face{width:20px!important;height:20px!important}"
    // 单元格里重复的列名原本是英文，这里改成中文；计分板里直接隐藏（表头已有）
    + ".z-portable .z-table td:nth-child(3):before{content:\"等级\"!important}"
    + ".z-portable .z-table td:nth-child(4):before{content:\"击杀/死亡/助攻\"!important}"
    + ".z-portable .z-table td:nth-child(5):before{content:\"小兵\"!important}"
    + ".z-portable .z-table td:nth-child(6):before{content:\"金币\"!important}"
    + ".z-portable .z-table td:nth-child(7):before{content:\"伤害\"!important}"
    + ".z-portable .z-table td:nth-child(8):before{content:\"防御塔\"!important}"
    + ".z-score-position .z-table td:before,.z-summary-position .z-table td:before{display:none!important}"
    // 压成一行：所有单元格排在同一行，隐藏装备列；表头在手机布局里原本被隐藏，这里重新显示
    + ".z-score-position .z-table thead,.z-summary-position .z-table thead{"
    + "display:block!important;clip-path:none!important;width:100%!important;height:auto!important;"
    + "position:static!important;overflow:visible!important}"
    + ".z-score-position .z-table tbody tr,.z-summary-position .z-table tbody tr{"
    + "grid-template-rows:auto!important;grid-template-columns:1.6fr .7fr .6fr 1.5fr .8fr .8fr .9fr .8fr!important;"
    + "padding:0 4px!important;gap:0 3px!important}"
    + ".z-score-position .z-table thead tr,.z-summary-position .z-table thead tr{"
    + "display:grid!important;align-items:center;width:100%!important;"
    + "grid-template-columns:1.6fr .7fr .6fr 1.5fr .8fr .8fr .9fr .8fr!important;"
    + "padding:0 4px!important;gap:0 3px!important}"
    + ".z-score-position .z-table tbody td,.z-score-position .z-table tbody th,"
    + ".z-summary-position .z-table tbody td,.z-summary-position .z-table tbody th{"
    + "grid-row:auto!important;grid-area:auto!important;font-size:11px!important;line-height:1.25!important;padding:0 2px!important}"
    + ".z-score-position .z-table thead th,.z-summary-position .z-table thead th{"
    + "display:block!important;grid-row:auto!important;grid-area:auto!important;width:auto!important;"
    + "font-size:11px!important;line-height:1.25!important;padding:0 2px!important;text-align:center}"
    + ".z-score-position .z-table thead th:last-child,.z-summary-position .z-table thead th:last-child{display:none!important}"
    + ".z-score-position .z-table tbody td:last-child,.z-summary-position .z-table tbody td:last-child{display:none!important}"
    + ".z-score-position .z-table tbody td,.z-score-position .z-table tbody th,"
    + ".z-summary-position .z-table tbody td,.z-summary-position .z-table tbody th{"
    + "grid-row:auto!important;grid-area:auto!important;font-size:12px!important;line-height:1.3!important;padding:0 2px!important}"
    + ".z-score-position .z-table tbody td:last-child,.z-summary-position .z-table tbody td:last-child{display:none!important}"
    // 上下翻页按钮已去掉
    + ".sg-scroll-btns{display:none!important}"
    // 顶层对话框（设置、提示）不跟随根节点旋转，这里单独转 90 度并对齐到可视区域中心
    + "html.sg-rot dialog[open]{left:50%!important;top:50%!important;right:auto!important;bottom:auto!important;margin:0!important;"
    + "transform:translate(calc((var(--sg-box-l,0px) - var(--sg-box-r,0px)) / 2),"
    + "calc((var(--sg-box-t,0px) - var(--sg-box-b,0px)) / 2)) translate(-50%,-50%) rotate(90deg)!important}"
    + "#sg-hint{position:absolute;left:0;top:50%;z-index:9999;padding:8px 14px;border-radius:999px;"
    + "background:rgba(6,21,36,.82);color:#f5ebd4;font-size:13px;line-height:1.3;white-space:nowrap;"
    + "transform:translateY(-50%) rotate(-90deg);transform-origin:center;pointer-events:none;opacity:0;"
    + "transition:opacity .4s}"
    + "#sg-hint.on{opacity:1}";
  var st = document.createElement("style");
  st.textContent = css;
  (document.head || root).appendChild(st);

  // 7) 竖握时提示横屏（不拦截操作，几秒后自动消失）
  var hintEl = null;
  var hintTimer = 0;
  function hint() {
    if (!hintEl) {
      hintEl = document.createElement("div");
      hintEl.id = "sg-hint";
      hintEl.textContent = "请将手机横过来";
      root.appendChild(hintEl);
    }
    var so = window.screen && screen.orientation && screen.orientation.type;
    var upright = !so || /portrait/.test(so);
    if (!rotated || !upright) {
      hintEl.classList.remove("on");
      return;
    }
    hintEl.classList.add("on");
    clearTimeout(hintTimer);
    hintTimer = setTimeout(function () { hintEl.classList.remove("on"); }, 6000);
  }

  window.addEventListener("resize", function () { recompute(); readHost(); });
  window.addEventListener("orientationchange", function () { recompute(); readHost(); });
  recompute();
  readHost();
  setTimeout(function () { recompute(); readHost(); }, 600);

  // 8) 计分板：文档级捕获的拖动滚动（指针和触摸都处理），并加上/下按钮
  var btns = null;
  var dragging = false;
  var dragPanel = null;
  var startY = 0;
  var startTop = 0;

  function panelList() {
    return document.querySelectorAll(".z-score-position, .z-summary-position");
  }
  function visiblePanel() {
    var list = panelList();
    for (var i = 0; i < list.length; i++) {
      if (list[i].offsetParent !== null) return list[i];
    }
    return null;
  }
  // 真正可滚动的是面板里的 .z-roll（或更深层的元素），不是面板本身
  function scrollablePanel() {
    var list = panelList();
    var best = null;
    var bestGap = 4;
    for (var i = 0; i < list.length; i++) {
      var p = list[i];
      if (p.offsetParent === null) continue;
      var nodes = [p].concat([].slice.call(p.querySelectorAll("*")));
      for (var j = 0; j < nodes.length; j++) {
        var el = nodes[j];
        var gap = el.scrollHeight - el.clientHeight;
        if (gap > bestGap) { best = el; bestGap = gap; }
      }
    }
    return best;
  }
  function localY(e) {
    var cx;
    var cy;
    if (e.touches && e.touches.length) {
      cx = e.touches[0].clientX;
      cy = e.touches[0].clientY;
    } else if (e.changedTouches && e.changedTouches.length) {
      cx = e.changedTouches[0].clientX;
      cy = e.changedTouches[0].clientY;
    } else {
      return e.clientY;
    }
    return rotated ? (box.W - box.ar) - cx : cy - box.at;
  }
  function onDown(e) {
    if (e.target && e.target.closest && e.target.closest(".sg-scroll-btns")) return;
    var p = scrollablePanel();
    if (!p) return;
    dragging = true;
    dragPanel = p;
    startY = localY(e);
    startTop = p.scrollTop;
  }
  function onMove(e) {
    if (!dragging || !dragPanel) return;
    if (e.pointerType === "mouse" && e.buttons === 0) { onUp(); return; }
    if (e.touches && e.touches.length === 0) { onUp(); return; }
    dragPanel.scrollTop = startTop - (localY(e) - startY);
  }
  function onUp() {
    dragging = false;
    dragPanel = null;
  }
  document.addEventListener("pointerdown", onDown, true);
  document.addEventListener("pointermove", onMove, true);
  document.addEventListener("pointerup", onUp, true);
  document.addEventListener("pointercancel", onUp, true);
  document.addEventListener("touchstart", onDown, { capture: true, passive: true });
  document.addEventListener("touchmove", onMove, { capture: true, passive: true });
  document.addEventListener("touchend", onUp, { capture: true, passive: true });
  document.addEventListener("touchcancel", onUp, { capture: true, passive: true });

  function ensureBtns() {
    if (btns) return btns;
    btns = document.createElement("div");
    btns.className = "sg-scroll-btns";
    btns.innerHTML = '<button type="button" data-dir="-1" aria-label="上翻">\u25b2</button>'
      + '<button type="button" data-dir="1" aria-label="下翻">\u25bc</button>';
    btns.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("button") : null;
      if (!b) return;
      var p = scrollablePanel() || visiblePanel();
      if (!p) return;
      p.scrollTop += Number(b.dataset.dir) * Math.max(120, p.clientHeight * 0.8);
    });
    document.body.appendChild(btns);
    return btns;
  }
  function syncScroll() {
    var box2 = ensureBtns();
    box2.style.display = visiblePanel() ? "flex" : "none";
  }
  setInterval(syncScroll, 400);
})();
