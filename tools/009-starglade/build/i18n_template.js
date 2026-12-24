(function () {
  var DICT = /*__DICT__*/;
  var IDS = /*__IDS__*/;
  var OVERRIDE = {
    "Return": "回城",
    "Crossing": "中路",
    "Gardens": "野区",
    "Guide": "玩法",
    "Position": "定位",
    "Back to title": "返回主菜单",
    "Lower carry": "下路射手",
    "Controls": "操作",
    "How to play": "玩法说明",
    "Search 200": "搜索英雄",
    "Start match": "开始对局",
    "Battle arena": "对战场景",
    "No matches \u00b7 Clear filters": "无匹配结果 · 清除筛选",
    "Calling your squad": "正在集结队伍",
    "camera": "镜头",
    "Camera": "镜头",
    "Home": "主菜单",
    "Kills / Deaths / Assists": "击杀 / 死亡 / 助攻",
    "bots": "电脑",
    "Frames per second, up to your display\u2019s refresh rate.": "每秒帧数，上限为屏幕刷新率。",
    "slot": "栏位",
    "Slot": "栏位",
    "View": "查看",
    "Item": "装备",
    "Items": "装备",
    "attack": "攻击",
    "power": "法术强度",
    "armour": "护甲",
    "resist": "魔法抗性",
    "attackSpeed": "攻击速度",
    "haste": "急速",
    "hp": "生命",
    "moveSpeed": "移动速度",
    "shop": "商店",
    "beacon": "信标",
    "hero": "英雄",
    "Starglade": "Starglade"
  };
  for (var ok in OVERRIDE) DICT[ok] = OVERRIDE[ok];
  for (var ik in IDS) DICT[ik] = IDS[ik];

  var LOWER = {};
  for (var lk in DICT) {
    var low = lk.toLowerCase();
    if (LOWER[low] === undefined) LOWER[low] = DICT[lk];
  }

  var KEYS = Object.keys(DICT).filter(function (k) {
    return k && DICT[k] && DICT[k] !== k && k.length >= 2;
  }).sort(function (a, b) { return b.length - a.length; });

  var RX = {};
  function rx(key) {
    if (!RX[key]) {
      var esc = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      RX[key] = new RegExp("(^|[^A-Za-z])" + esc + "(?![A-Za-z])", "g");
    }
    return RX[key];
  }

  // 动态拼接文本的规则（先于短语替换）
  var RULES = [
    [/^(\d+) pilots?, page (\d+) of (\d+)$/, "$1 位英雄，第 $2 / $3 页"],
    [/^(\d+) pilots?$/, "$1 位英雄"],
    [/^Preview (.+)$/, "预览 $1"],
    [/^Level (\d+)$/, "等级 $1"],
    [/^(\d+)s cooldown$/, "冷却 $1 秒"],
    [/^(\d+)s left$/, "剩余 $1 秒"],
    [/^Respawning in (\d+)$/, "$1 秒后复活"],
    [/^Ready in (\d+)$/, "$1 秒后就绪"],
    [/^Rank (\d+)$/, "$1 阶"],
    [/^(\d+) gold$/, "$1 金币"]
  ];

  var cache = new Map();
  var DEBUG = /sgdebug/.test(location.hash || "");
  var miss = [];
  var missSeen = {};

  function note(s) {
    if (!DEBUG || miss.length > 800 || missSeen[s]) return;
    missSeen[s] = 1;
    miss.push(s);
  }

  function tr(s) {
    if (typeof s !== "string" || !s) return s;
    var hit = cache.get(s);
    if (hit !== undefined) return hit;
    var t = s.trim();
    var out = s;
    if (t && DICT[t] !== undefined) {
      out = DICT[t];
    } else if (t && LOWER[t.toLowerCase()] !== undefined) {
      out = LOWER[t.toLowerCase()];
    } else if (t && /[A-Za-z]/.test(t) && t.length <= 160) {
      var done = false;
      var km = /^(.+?)\s*\(([A-Za-z])\)$/.exec(t);
      if (km) {
        var base = tr(km[1]);
        if (base !== km[1]) { out = base + " (" + km[2] + ")"; done = true; }
      }
      if (!done) {
        for (var r = 0; r < RULES.length; r++) {
          if (RULES[r][0].test(t)) {
            out = t.replace(RULES[r][0], RULES[r][1]);
            done = true;
            break;
          }
        }
      }
      if (!done) {
        var body = s;
        for (var i = 0; i < KEYS.length; i++) {
          var k = KEYS[i];
          if (body.indexOf(k) < 0) continue;
          body = body.replace(rx(k), function (m, pre) { return pre + DICT[k]; });
        }
        out = body;
      }
      if (out === s && /[A-Za-z]{2,}/.test(t) && t.length >= 2) note(t);
    }
    if (cache.size > 4000) cache.clear();
    cache.set(s, out);
    return out;
  }

  window.__sgT = tr;
  window.__sgMiss = miss;

  // 画布文字
  var proto = window.CanvasRenderingContext2D && CanvasRenderingContext2D.prototype;
  if (proto) {
    ["fillText", "strokeText"].forEach(function (name) {
      var orig = proto[name];
      if (!orig) return;
      proto[name] = function (text) {
        arguments[0] = tr(String(text));
        return orig.apply(this, arguments);
      };
    });
    var origMeasure = proto.measureText;
    if (origMeasure) {
      proto.measureText = function (text) {
        return origMeasure.call(this, tr(String(text)));
      };
    }
  }

  // 弹窗
  if (typeof window.alert === "function") {
    var origAlert = window.alert;
    window.alert = function (msg) { return origAlert.call(window, tr(String(msg))); };
  }
  if (typeof window.confirm === "function") {
    var origConfirm = window.confirm;
    window.confirm = function (msg) { return origConfirm.call(window, tr(String(msg))); };
  }

  // DOM 文本与属性
  var ATTRS = ["title", "aria-label", "placeholder", "alt", "data-tip"];

  function trAttr(name, value) {
    if (name === "data-tip") {
      var m = /^([a-z]+\/)([\s\S]*)$/.exec(value);
      if (m) return m[1] + tr(m[2]);
      return tr(value);
    }
    return tr(value);
  }

  function walk(node) {
    if (!node) return;
    if (node.nodeType === 3) {
      var v = node.nodeValue;
      var t = tr(v);
      if (t !== v) node.nodeValue = t;
      return;
    }
    if (node.nodeType !== 1) return;
    for (var i = 0; i < ATTRS.length; i++) {
      var a = ATTRS[i];
      var val = node.getAttribute(a);
      if (val) {
        var nv = trAttr(a, val);
        if (nv !== val) node.setAttribute(a, nv);
      }
    }
    var kids = node.childNodes;
    if (!kids) return;
    for (var j = 0; j < kids.length; j++) walk(kids[j]);
  }

  function start() {
    walk(document.body);
    var mo = new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var m = muts[i];
        if (m.type === "childList") {
          for (var j = 0; j < m.addedNodes.length; j++) walk(m.addedNodes[j]);
        } else if (m.type === "characterData") {
          var v = m.target.nodeValue;
          var t = tr(v);
          if (t !== v) m.target.nodeValue = t;
        } else if (m.type === "attributes") {
          var val = m.target.getAttribute(m.attributeName);
          if (val) {
            var nv = trAttr(m.attributeName, val);
            if (nv !== val) m.target.setAttribute(m.attributeName, nv);
          }
        }
      }
    });
    mo.observe(document, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ATTRS
    });
  }

  if (document.body) start();
  else document.addEventListener("DOMContentLoaded", start);

  // 保险：定期整页补扫一次，防止个别节点没被观察器捕获
  setInterval(function () {
    if (document.body) walk(document.body);
  }, 1500);
})();
