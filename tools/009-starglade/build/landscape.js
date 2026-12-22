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
  var VW = 0;
  var mqls = [];

  function update() {
    var w = realW();
    var h = realH();
    var next = h > w;
    VW = w;
    if (next !== rotated) {
      rotated = next;
      root.classList.toggle("sg-rot", rotated);
      refreshMqls();
      hint();
    }
  }

  // 1) 视口尺寸
  try {
    Object.defineProperty(window, "innerWidth", {
      configurable: true,
      get: function () { return rotated ? realH() : realW(); }
    });
    Object.defineProperty(window, "innerHeight", {
      configurable: true,
      get: function () { return rotated ? realW() : realH(); }
    });
  } catch (e) { }

  // 根元素的 clientWidth/clientHeight 反映的是视口，这里同样换算
  try {
    Object.defineProperty(root, "clientWidth", {
      configurable: true,
      get: function () { return rotated ? realH() : realW(); }
    });
    Object.defineProperty(root, "clientHeight", {
      configurable: true,
      get: function () { return rotated ? realW() : realH(); }
    });
  } catch (e) { }

  // 2) 元素矩形：旋转后换算回未旋转坐标系
  var origRect = Element.prototype.getBoundingClientRect;
  Element.prototype.getBoundingClientRect = function () {
    var r = origRect.call(this);
    if (!rotated) return r;
    var left = r.top;
    var top = VW - (r.left + r.width);
    var width = r.height;
    var height = r.width;
    return {
      left: left, top: top, width: width, height: height,
      right: left + width, bottom: top + height, x: left, y: top
    };
  };

  // 3) 指针坐标：换算回未旋转坐标系
  function fixEvent(e) {
    if (!rotated || !e) return;
    var cx = e.clientX;
    var cy = e.clientY;
    if (typeof cx !== "number" || typeof cy !== "number") return;
    var nx = cy;
    var ny = VW - cx;
    try {
      Object.defineProperty(e, "clientX", { configurable: true, get: function () { return nx; } });
      Object.defineProperty(e, "clientY", { configurable: true, get: function () { return ny; } });
    } catch (err) { }
  }
  ["pointerdown", "pointermove", "pointerup", "pointercancel", "mousedown", "mousemove",
   "mouseup", "click", "dblclick", "contextmenu", "wheel", "touchstart", "touchmove",
   "touchend", "touchcancel"].forEach(function (type) {
    window.addEventListener(type, fixEvent, true);
  });

  // 4) matchMedia：尺寸类查询按横屏盒子求值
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
      var r = evalOne(parts[i], realH(), realW());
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
      if (!rotated) return origMM(q);
      var r = evalQuery(q);
      if (r === null) return origMM(q);
      return fakeMql(q);
    };
  }

  // 5) visualViewport
  try {
    var vv = window.visualViewport;
    if (vv) {
      var vdW = desc(vv, "width");
      var vdH = desc(vv, "height");
      var proxy = Object.create(vv);
      Object.defineProperty(proxy, "width", {
        configurable: true,
        get: function () { return rotated ? realH() : (vdW && vdW.get ? vdW.get.call(vv) : vv.width); }
      });
      Object.defineProperty(proxy, "height", {
        configurable: true,
        get: function () { return rotated ? realW() : (vdH && vdH.get ? vdH.get.call(vv) : vv.height); }
      });
      Object.defineProperty(window, "visualViewport", { configurable: true, get: function () { return proxy; } });
    }
  } catch (e) { }

  // 6) 样式：容器查询 + 竖屏时整体旋转 90 度
  var css = "html{container-type:size}"
    + "html.sg-rot{width:100vh!important;height:100vw!important;overflow:hidden!important;"
    + "transform:rotate(90deg) translateY(-100%);transform-origin:0 0}"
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

  window.addEventListener("resize", update);
  window.addEventListener("orientationchange", update);
  update();
  setTimeout(update, 300);
})();
