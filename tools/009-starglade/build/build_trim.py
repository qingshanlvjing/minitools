# -*- coding: utf-8 -*-
"""精简版构建：把 Starglade 改造成符合小红书小工具容器约束、体积可控的离线包。

在可行性验证脚本的基础上追加：
- 角色名册裁剪到 30 个（10 个剧情角色 + 20 个手工角色），只保留对应美术
- 锁定战场主题为 Aster Reach，去掉另外两个主题的入口和资源
- 美术资源重新编码（sharp），字体与地图贴图按原样复制
- 增加赞赏入口脚本、站点图标、隐藏主题切换的样式
"""
import base64
import json
import os
import re
import shutil
import subprocess
import sys

try:
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
except Exception:
    pass

WORK = r"D:\Data\TeleAgent的工作空间\.temp"
PRETTY = os.path.join(WORK, "pretty")
SRC = os.path.join(WORK, "starglade-src")
SPIKE = os.path.join(WORK, "spike")
SRCDIR = os.path.join(SPIKE, "src-trim")
OUT = os.path.join(SPIKE, "out-trim")
ESBUILD = os.path.join(WORK, "build", "node_modules", "esbuild", "bin", "esbuild")
NODE = r"D:\TeleAgent\data\runtimes\node\node.exe"
DECODER = os.path.join(WORK, "build", "meshopt-decoder.js")
OPT_ART = os.path.join(SPIKE, "opt_art.js")
I18N_TEMPLATE = os.path.join(SPIKE, "i18n_template.js")
LANDSCAPE_JS = os.path.join(SPIKE, "landscape.js")
RANK_JS = os.path.join(SPIKE, "rank.js")
DICT_JSON = os.path.join(WORK, "dict.json")
IDS_JSON = os.path.join(WORK, "ids.json")
VERSION = "1.1.8"

SKIP_COPY = {"online.js", "models-Dr93gRH9.js",
             "index-U97CIbDW.js", "game-DE1mvYfk.js", "select-BShSb4GV.js",
             "portrait-c5KAWIZH.js"}

PILOTS = ["sola", "vesk", "kiri", "orro", "vela", "pip", "rook", "ossa", "luma", "nix",
          "tor", "brin", "senn", "eira", "tarn", "ibis", "fen", "quin", "muir", "rue",
          "arlo", "nera", "lyra", "elio", "kest", "zuri", "coda", "wynn", "paz", "tess"]

SURFACE_DATA = {"geo", "paths", "irradiance", "penumbra"}


def log(msg):
    print(msg)


def patch(text, pattern, repl, name, flags=re.S):
    new, n = re.subn(pattern, repl, text, count=1, flags=flags)
    if n != 1:
        raise SystemExit("PATCH FAILED [%s]: no match" % name)
    return new


def patch_all(text, pattern, repl, name):
    new, n = re.subn(pattern, repl, text, flags=re.S)
    if n < 1:
        raise SystemExit("PATCH FAILED [%s]: no match" % name)
    return new


def replace_exact(text, old, new, name):
    if old not in text:
        raise SystemExit("PATCH FAILED [%s]: pattern not found" % name)
    return text.replace(old, new)


def build_src():
    if os.path.isdir(SRCDIR):
        shutil.rmtree(SRCDIR)
    os.makedirs(SRCDIR)
    for fn in sorted(os.listdir(PRETTY)):
        if not fn.endswith(".js") or fn in SKIP_COPY:
            continue
        shutil.copy2(os.path.join(PRETTY, fn), os.path.join(SRCDIR, fn))
    shutil.copy2(DECODER, os.path.join(SRCDIR, "meshopt-decoder.js"))


ONLINE_STUB = """var Online = class {
  constructor() {
  }
  get enabled() {
    return false;
  }
  get mode() {
    return false;
  }
  get session() {
    return void 0;
  }
  get dialog() {
    return { open: false };
  }
  boot() {
  }
  back() {
    return false;
  }
  menu() {
  }
  submit() {
  }
};"""

SW_STUB = """var t = void 0, n = false, r;
function i() {
}
function a() {
}
function o() {
}
function s() {
}
function c() {
}
function l(e2) {
  return e2 < 1e6 ? Math.max(1, Math.ceil(e2 / 1e3)) + ` KB` : (e2 / 1e6).toFixed(1) + ` MB`;
}
function u() {
  return ``;
}
function d() {
  return () => {
  };
}
"""

STORE_SHIM = """var __sgStore = (function() {
  var mem = new Map();
  return {
    getItem(k) {
      return mem.has(k) ? mem.get(k) : null;
    },
    setItem(k, v) {
      mem.set(k, String(v));
    },
    removeItem(k) {
      mem.delete(k);
    }
  };
})();
"""


def patch_index(path):
    t = open(path, "r", encoding="utf-8").read()
    t = replace_exact(t, 'import { Online } from "./online.js";', ONLINE_STUB, "online stub")
    t = replace_exact(t, "const __vite__mapDeps", STORE_SHIM + "const __vite__mapDeps", "store shim")
    t = patch(t, r"\(function\(\) \{\s*let e2 = document\.createElement\(`link`\)\.relList;.*?\n\}\)\(\);\n",
              "", "modulepreload polyfill")
    t = patch(t, r"function e\(\) \{\n  if \(window\.isSecureContext\) try \{.*?\nvar f = class \{",
              SW_STUB + "var f = class {", "service worker block")
    t = replace_exact(t, "i2 = await fetch(r2, { signal: this.loading.signal });",
                      "i2 = window.__sgAudio(r2);", "score mp3")
    t = replace_exact(t, "let t2 = await fetch(`./art/score/menu.mp3`);",
                      "let t2 = window.__sgAudio(`./art/score/menu.mp3`);", "menu mp3")
    # 对局中也保持背景音乐（原本只在标题页播放）
    t = replace_exact(t, "function De() {\n  !U && !H && Ee.update(Y, A(V));\n}",
                      "function De() {\n  !H && Ee.update(Y, A(V));\n}", "menu music in match")
    t = replace_exact(t, "U ? V?.sound.unlock(Y) : (e2.sfx && !H && X.warm(Y), De());",
                      "U ? (V?.sound.unlock(Y), De()) : (e2.sfx && !H && X.warm(Y), De());", "menu music unlock")
    # 开局时不要停掉背景音乐（原版在开局时会调用 Ee.stop()）
    t = replace_exact(t, "H = true, Ee.stop(), ke(),", "H = true, ke(),", "keep music in match")
    t = t.replace("localStorage.", "__sgStore.")
    if "localStorage" in t:
        raise SystemExit("PATCH FAILED: localStorage still present")
    t = patch(t, r"function k\(\) \{\n  if \(typeof navigator > `u`\) return false;\n  let e2 = navigator\.connection;\n.*?\n\}",
              "function k() {\n  return false;\n}", "navigator.connection")
    t = replace_exact(t, "let t2 = document.fullscreenEnabled;", "let t2 = false;", "fullscreenEnabled")
    t = patch_all(t, r"document\.fullscreenElement \? `Exit full screen` : `Full screen`, document\.fullscreenElement \? `shrink` : `full`",
                  "`Full screen`, `full`", "fullscreen labels")
    t = replace_exact(t, "document.addEventListener(`fullscreenchange`, Q), ", "", "fullscreenchange")
    t = patch(t, r"case `full`:\n      \(document\.fullscreenElement[\s\S]*?\.catch\(\(\) => \{\n      \}\);",
              "case `full`:\n      break;", "fullscreen action")
    t = patch(t, r"var ye = `modulepreload`[\s\S]*?\}, I = \(e2\) => document\.getElementById\(e2\)",
              "var F = (e2) => e2(), I = (e2) => document.getElementById(e2)", "vite preload helper")
    t = patch_all(t, r",\s*(?:__vite__mapDeps\(\[[\d, ]*\]\)|\[\]),\s*import\.meta\.url\)", ")", "import.meta call sites")
    t = patch_all(t, r'<source type="image/avif"[^>]*>', "", "avif source")
    # 暴露对局实例，供排行榜脚本判断胜负
    t = replace_exact(t,
                      "export { _, C as a, D as c, k as d, O as f, g, b as h, pe as i, re as l, ee as m, M as n, S as o, x as p, fe as r, ie as s, F as t, A as u };",
                      "window.__sgGetGame = () => V;\nexport { _, C as a, D as c, k as d, O as f, g, b as h, pe as i, re as l, ee as m, M as n, S as o, x as p, fe as r, ie as s, F as t, A as u };",
                      "expose game")
    open(path, "w", encoding="utf-8").write(t)
    log("patched index entry")


def patch_game(path):
    t = open(path, "r", encoding="utf-8").read()
    t = replace_exact(t, 'import { t as At } from "./models-Dr93gRH9.js";',
                      'import { t as At } from "./models-patched.js";', "models import")
    t = patch(t, r"function ca\(\) \{\n  return sa \?\?= fetch\(ia \+ `bank\.json`\)[\s\S]*?\n\}",
              "function ca() {\n  return sa ??= Promise.resolve({ clips: {}, beds: [], events: {}, lengths: {}, end: {} });\n}",
              "audio bank")
    t = replace_exact(t, "let n3 = await fetch(ia + e4 + `.mp3`);",
                      "let n3 = { ok: false, status: 404 };", "audio mp3")
    # 去掉音频后，结算播报事件不存在，需要加保护，否则对局结束时会报错
    t = replace_exact(t,
                      "    this.settings.voice && this.trigger(i2, a2.clips[0], this.speech, n2, a2.gain, 20);",
                      "    a2 && this.settings.voice && this.trigger(i2, a2.clips[0], this.speech, n2, a2.gain, 20);",
                      "finale guard")
    t = replace_exact(t, "let n2 = 0n;", "let n2 = 0;", "bigint init")
    t = replace_exact(t, "(n2 |= 1n << BigInt(Nt.indexOf(t3.champ)));",
                      "(n2 |= 1 << Nt.indexOf(t3.champ));", "bigint shift")
    t = patch_all(t, r",\s*(?:__vite__mapDeps\(\[[\d, ]*\]\)|\[\]),\s*import\.meta\.url\)", ")", "game import.meta")
    t = patch_all(t, r"\.fetch\(", ".load(", "rename fetch method calls")
    t = patch_all(t, r"async fetch\(e4, t2\) \{", "async load(e4, t2) {", "rename fetch method")
    if "fetch(" in t:
        raise SystemExit("PATCH FAILED: fetch( still present in game module")
    open(path, "w", encoding="utf-8").write(t)
    log("patched game module")


def find_balanced(text, start):
    """从 start（指向 '['）开始扫描，返回配对 ']' 的下标。"""
    depth = 0
    in_str = False
    quote = ""
    esc = False
    i = start
    while i < len(text):
        ch = text[i]
        if in_str:
            if esc:
                esc = False
            elif ch == "\\":
                esc = True
            elif ch == quote:
                in_str = False
        else:
            if ch in "\"'`":
                in_str = True
                quote = ch
            elif ch == "[":
                depth += 1
            elif ch == "]":
                depth -= 1
                if depth == 0:
                    return i
        i += 1
    raise SystemExit("unbalanced array")


def patch_formation(path):
    t = open(path, "r", encoding="utf-8").read()
    t = patch(t, r"async function y\(e2, t2 = false\) \{\n  let n2 = _ \+ e2, r2 = await fetch\(n2, t2 \? \{ priority: `low` \} : \{\}\);\n.*?\n  return i2;\n\}",
              "async function y(e2, t2 = false) {\n  let i2 = window.__sgAsset(e2);\n  if (i2.byteLength < 48) throw Error(`Empty pack ` + e2);\n  return i2;\n}",
              "asset loader")
    # 角色名册：去掉 170 个批量生成的 Pilot，只留 30 个
    key = "const cast = ["
    s = t.index(key)
    e = find_balanced(t, s + len(key) - 1)
    t = t[:s] + "const cast = []" + t[e + 1:]
    # 确认手工添加的 20 个角色仍然存在
    for pid in PILOTS:
        if ('"%s"' % pid) not in t and ("`%s`" % pid) not in t:
            raise SystemExit("pilot id missing in formation: " + pid)
    open(path, "w", encoding="utf-8").write(t)
    log("patched formation module (roster trimmed to %d pilots)" % len(PILOTS))


def patch_world(path):
    t = open(path, "r", encoding="utf-8").read()
    t = replace_exact(t, "fetch(`./art/surface/arena.json`).then((e4) => e4.json()).then(s)",
                      "Promise.resolve(JSON.parse(window.__sgText(`surface/arena.json`))).then(s)",
                      "arena.json")
    open(path, "w", encoding="utf-8").write(t)


def patch_select(path):
    t = open(path, "r", encoding="utf-8").read()
    t = patch_all(t, r",\s*(?:__vite__mapDeps\(\[[\d, ]*\]\)|\[\]),\s*import\.meta\.url\)", ")", "select import.meta")
    t = replace_exact(t, 'const themeIndex = (key) => key === "jackpot" ? 2 : key === "palma";',
                      "const themeIndex = (key) => 0;", "lock theme")
    open(path, "w", encoding="utf-8").write(t)
    log("patched select module (theme locked to Aster Reach)")


def patch_portrait(path):
    t = open(path, "r", encoding="utf-8").read()
    t = replace_exact(t, 'import { n as le } from "./models-Dr93gRH9.js";',
                      'import { n as le } from "./models-patched.js";', "portrait models import")
    # 名册裁剪后，被移除的 Pilot 在外观表里没有定义，跳过即可
    t = replace_exact(t, "const def = ce[id], base = def.family;",
                      "const def = ce[id];\n    if (!def) return;\n    const base = def.family;",
                      "portrait fit guard")
    open(path, "w", encoding="utf-8").write(t)


def build_models_patched():
    src = open(os.path.join(PRETTY, "models-Dr93gRH9.js"), "r", encoding="utf-8").read()
    cut = src.index(", a = (function() {")
    body = src[:cut] + """
import * as dec from "./meshopt-decoder.js";
var __decoder = {
  ready: dec.ready,
  supported: dec.supported,
  useWorkers: dec.useWorkers,
  decodeVertexBuffer: dec.decodeVertexBuffer,
  decodeIndexBuffer: dec.decodeIndexBuffer,
  decodeIndexSequence: dec.decodeIndexSequence,
  decodeGltfBuffer: dec.decodeGltfBuffer,
  decodeGltfBufferAsync: dec.decodeGltfBufferAsync
};
export { i as n, __decoder as t };
"""
    open(os.path.join(SRCDIR, "models-patched.js"), "w", encoding="utf-8").write(body)


def bundle():
    entry = os.path.join(SRCDIR, "index-BUc-f9XV.js")
    out = os.path.join(OUT, "app.js")
    cmd = [NODE, ESBUILD, entry, "--bundle", "--format=iife", "--target=chrome61",
           "--minify", "--legal-comments=none", "--outfile=" + out]
    p = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="ignore")
    for line in (p.stderr or "").strip().splitlines()[:20]:
        log("  esbuild: " + line)
    if p.returncode != 0:
        raise SystemExit("esbuild failed")
    log("app.js size: %.2f MB" % (os.path.getsize(out) / 1048576))


DATA_BINARY = [
    "arbor/district.bin.gz", "arbor/plots.bin.gz",
    "arcana/court.arc.gz", "arcana/emberCore.arc.gz", "arcana/emberPylon.arc.gz",
    "arcana/emberRelay.arc.gz", "arcana/tideCore.arc.gz", "arcana/tidePylon.arc.gz",
    "arcana/tideRelay.arc.gz", "legion/company.lgr.gz", "wildlife/spirits.wld.gz",
]
DATA_TEXT = ["surface/arena.json"]
DATA_AUDIO = ["score/0.mp3", "score/menu.mp3"]


def build_data():
    assets = os.path.join(OUT, "assets")
    os.makedirs(assets, exist_ok=True)
    scripts = []
    total = 0
    for i, rel in enumerate(DATA_BINARY):
        raw = open(os.path.join(SRC, "art", rel.replace("/", os.sep)), "rb").read()
        b64 = base64.b64encode(raw).decode("ascii")
        total += len(b64)
        chunk = 1500000
        parts = [b64[j:j + chunk] for j in range(0, len(b64), chunk)]
        for n, part in enumerate(parts):
            fn = "data-%02d-%d.js" % (i, n)
            with open(os.path.join(assets, fn), "w", encoding="utf-8") as f:
                f.write("window.__SG_DATA__=window.__SG_DATA__||{};\n")
                f.write("var __k=%s;\n" % json.dumps(rel))
                f.write("(window.__SG_DATA__[__k]=window.__SG_DATA__[__k]||[]).push(%s);\n" % json.dumps(part))
            scripts.append(fn)
    for rel in DATA_TEXT:
        text = open(os.path.join(SRC, "art", rel.replace("/", os.sep)), "r", encoding="utf-8").read()
        fn = "data-%s.js" % rel.replace("/", "-").replace(".", "-")
        with open(os.path.join(assets, fn), "w", encoding="utf-8") as f:
            f.write("window.__SG_DATA__=window.__SG_DATA__||{};\n")
            f.write("window.__SG_DATA__[%s]=%s;\n" % (json.dumps(rel), json.dumps(text)))
        scripts.append(fn)
        total += len(text)
    log("embedded %d data files, %.2f MB" % (len(scripts), total / 1048576))
    # 背景音乐与菜单音效（内嵌，避免任何网络请求）
    audio = {}
    for rel in DATA_AUDIO:
        raw = open(os.path.join(SRC, "art", rel.replace("/", os.sep)), "rb").read()
        audio[rel] = base64.b64encode(raw).decode("ascii")
    fn = "data-audio.js"
    with open(os.path.join(assets, fn), "w", encoding="utf-8") as f:
        f.write("window.__SG_AUDIO__=%s;\n" % json.dumps(audio))
    scripts.append(fn)
    log("embedded audio: %s" % ", ".join(DATA_AUDIO))
    return scripts


SHIM = """(function () {
  var DATA = (window.__SG_DATA__ = window.__SG_DATA__ || {});
  function key(name) {
    return String(name).replace(/^\\.\\//, "").replace(/^art\\//, "").split("?")[0];
  }
  function bytes(b64) {
    var bin = atob(b64), n = bin.length, out = new Uint8Array(n);
    for (var i = 0; i < n; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  function value(k) {
    var v = DATA[k];
    return typeof v === "string" ? v : v.join("");
  }
  window.__sgAsset = function (name) {
    var k = key(name);
    if (!Object.prototype.hasOwnProperty.call(DATA, k)) throw new Error("Missing game assets " + k);
    return bytes(value(k)).buffer;
  };
  window.__sgText = function (name) {
    var k = key(name);
    if (!Object.prototype.hasOwnProperty.call(DATA, k)) throw new Error("Missing game data " + k);
    return DATA[k];
  };
  window.__sgAudio = function (url) {
    var k = key(url);
    if (/^score\/\d+\.mp3$/.test(k)) k = "score/0.mp3";
    var b64 = (window.__SG_AUDIO__ || {})[k];
    if (!b64) return { ok: false, status: 404 };
    var bin = atob(b64), n = bin.length, out = new Uint8Array(n);
    for (var i = 0; i < n; i++) out[i] = bin.charCodeAt(i);
    return { ok: true, status: 200, arrayBuffer: function () { return Promise.resolve(out.buffer); } };
  };
})();
"""

BOOT = """document.addEventListener("DOMContentLoaded", function () {
  var launch = document.getElementById("launch");
  if (document.documentElement.dataset.screen && getComputedStyle(launch).getPropertyValue("--serif")) return;
  document.getElementById("welcome").hidden = true;
  var box = document.getElementById("oops");
  box.innerHTML = '<p>毁灭峡谷加载失败，请重试。</p><a href="">重试</a>';
  box.hidden = false;
  box.querySelector("a").addEventListener("click", function (e) {
    e.preventDefault();
    location.reload();
  });
}, { once: true });
"""

REWARD = """(function () {
  var api = window.xhs && window.xhs.miniTool;
  if (!api || typeof api.rewardAuthor !== "function") return;
  var button = null;
  function show(on) {
    if (button) button.style.display = on ? "block" : "none";
  }
  function mount() {
    if (button) return;
    button = document.createElement("button");
    button.type = "button";
    button.textContent = "\\u8d4e\\u8d5e";
    button.style.cssText = "position:fixed;left:50%;bottom:calc(10px + env(safe-area-inset-bottom));"
      + "transform:translateX(-50%);z-index:60;padding:6px 16px;border-radius:999px;"
      + "border:1px solid rgba(245,235,212,.28);background:rgba(6,21,36,.5);color:#f5ebd4;"
      + "font-size:12px;line-height:1.2;letter-spacing:.08em;opacity:.7;display:none;";
    button.addEventListener("click", function () {
      try {
        var p = api.rewardAuthor({});
        if (p && typeof p.catch === "function") p.catch(function () {});
      } catch (e) {
      }
    });
    document.body.appendChild(button);
    var root = document.documentElement;
    var sync = function () {
      show(root.dataset.screen === "title");
    };
    new MutationObserver(sync).observe(root, { attributes: true, attributeFilter: ["data-screen"] });
    sync();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();
"""

EXTRA_CSS = """#launch .pick-arena [data-arena="palma"],
#launch .pick-arena [data-arena="jackpot"],
#launch .pick-arena .theme-choice,
#launch .sg-list[data-field="theme"] { display: none !important; }
"""

BASE_STYLE = (":root{--lightningcss-light: ;--lightningcss-dark:initial;color-scheme:dark;color:#f5ebd4;"
              "-webkit-user-select:none;user-select:none;touch-action:manipulation;background:#061524;"
              "font-family:system-ui}html,body,#frame,#deck,#arena,#launch{width:100%;height:100%;margin:0;"
              "position:absolute;inset:0;overflow:hidden}#arena{touch-action:none;outline:0;display:block}"
              "#deck{pointer-events:none}[hidden]{display:none!important}#launch{z-index:100;background:#061524}"
              ".sky-key{object-fit:cover;object-position:69% 36%;width:100%;height:100%;position:absolute;inset:0}"
              "#oops{z-index:5000;box-sizing:border-box;color:#ffe3b8;text-align:center;background:#071624f7;"
              "border:1px solid #bb956680;width:min(27rem,100vw - 32px);max-height:calc(100dvh - 32px);padding:25px;"
              "line-height:1.55;position:absolute;top:50%;left:50%;overflow:auto;transform:translate(-50%,-50%);"
              "box-shadow:0 3px 50px #06101b}#oops p{margin:0 0 12px}#oops a{color:#a4f4fe;border:1px solid #7fc9df80;"
              "padding:10px 22px;display:inline-block}"
              "@media (max-aspect-ratio:10/11){.sky-key{object-position:50% 38%;height:71%}}")


def write_html(data_scripts):
    assets = os.path.join(OUT, "assets")
    dict_json = open(DICT_JSON, "r", encoding="utf-8").read()
    ids_json = open(IDS_JSON, "r", encoding="utf-8").read()
    tpl = open(I18N_TEMPLATE, "r", encoding="utf-8").read()
    if "/*__DICT__*/" not in tpl or "/*__IDS__*/" not in tpl:
        raise SystemExit("i18n template placeholder missing")
    i18n = tpl.replace("/*__DICT__*/", dict_json).replace("/*__IDS__*/", ids_json)
    for name, body in (("shim.js", SHIM), ("boot.js", BOOT), ("i18n.js", i18n)):
        with open(os.path.join(assets, name), "w", encoding="utf-8") as f:
            f.write(body)
    shutil.copy2(LANDSCAPE_JS, os.path.join(assets, "landscape.js"))
    shutil.copy2(RANK_JS, os.path.join(assets, "rank.js"))
    with open(os.path.join(assets, "extra.css"), "w", encoding="utf-8") as f:
        f.write(EXTRA_CSS)
    tags = ["<script src=\"./assets/landscape.js\"></script>",
            "<script src=\"./assets/shim.js\"></script>",
            "<script src=\"./assets/i18n.js\"></script>"]
    for fn in data_scripts:
        tags.append("<script src=\"./assets/%s\"></script>" % fn)
    tags.append("<script src=\"./app.js\"></script>")
    tags.append("<script src=\"./assets/boot.js\"></script>")
    tags.append("<script src=\"./assets/rank.js\"></script>")
    html = """<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">
<title>毁灭峡谷</title>
<link rel="icon" href="./art/start/icon.png">
<style>%s</style>
<link rel="stylesheet" href="./assets/index-m5UqC7Ds.css">
<link rel="stylesheet" href="./assets/choices.css">
<link rel="stylesheet" href="./assets/select-DW32hrnA.css">
<link rel="stylesheet" href="./assets/game-71j0XDET.css">
<link rel="stylesheet" href="./assets/extra.css">
</head>
<body>
<main id="frame" hidden><canvas id="arena" tabindex="0" aria-label="Battle arena"></canvas><section id="deck"></section></main>
<section id="launch" aria-label="Starglade">
  <picture id="sky-picture">
    <source media="(max-aspect-ratio: 10/11)" type="image/webp" srcset="./art/start/dawn.webp">
    <img class="sky-key" fetchpriority="high" width="1672" height="941" src="./art/start/sky.webp" alt="">
  </picture>
  <div id="welcome"></div>
</section>
<div id="oops" role="alert" hidden></div>
%s
</body>
</html>
""" % (viewport_units_to_vars(media_to_container(BASE_STYLE)), "\n".join(tags))
    open(os.path.join(OUT, "index.html"), "w", encoding="utf-8").write(html)
    log("wrote index.html")


CSS_FILES = ["index-m5UqC7Ds.css", "choices.css", "select-DW32hrnA.css", "game-71j0XDET.css"]

SIZE_FEATURE = re.compile(r"(width|height|aspect-ratio|orientation)")
DEVICE_FEATURE = re.compile(
    r"(pointer|hover|prefers-|forced-colors|any-pointer|any-hover|update|scan|"
    r"monochrome|resolution|grid|color-gamut|scripting)")


def media_to_container(text):
    """把只含尺寸条件的 @media 改成指向根容器的 @container，让它们跟随旋转后的可视区域。"""
    def repl(m):
        query = m.group(1).strip()
        if DEVICE_FEATURE.search(query) or not SIZE_FEATURE.search(query):
            return m.group(0)
        return "@container sgroot " + query + " {"
    return re.sub(r"@media\s+([^{]+)\{", repl, text)


def viewport_units_to_vars(text):
    """把 vw/vh（含 d/s/l 变体）换成根节点上的可视区域变量，避免容器查询单位在子容器里解析错误。"""
    def fmt(v):
        s = ("%.6f" % v).rstrip("0").rstrip(".")
        return s or "0"
    text = re.sub(r"(\d+(?:\.\d+)?)(?:d|s|l)?vw\b",
                  lambda m: "calc(var(--sg-vw) * %s)" % fmt(float(m.group(1)) / 100), text)
    text = re.sub(r"(\d+(?:\.\d+)?)(?:d|s|l)?vh\b",
                  lambda m: "calc(var(--sg-vh) * %s)" % fmt(float(m.group(1)) / 100), text)
    return text


def build_css():
    assets = os.path.join(OUT, "assets")
    os.makedirs(assets, exist_ok=True)
    for fn in CSS_FILES:
        text = open(os.path.join(SRC, "assets", fn), "r", encoding="utf-8").read()

        def fix_imageset(m):
            inner = m.group(1)
            mm = re.search(r"url\(\s*([^)]*\.webp)\s*\)", inner) or re.search(r'"([^"]*\.webp)"', inner)
            if not mm:
                raise SystemExit("image-set without webp in " + fn)
            return "url(%s)" % mm.group(1)

        text = re.sub(r"image-set\(((?:[^()]|\([^()]*\))*)\)", fix_imageset, text)
        if ".avif" in text:
            raise SystemExit("avif left in " + fn)
        text = media_to_container(text)
        text = viewport_units_to_vars(text)
        open(os.path.join(assets, fn), "w", encoding="utf-8").write(text)
    log("copied %d css files (avif removed, size media -> container)" % len(CSS_FILES))


def art_manifest():
    items = []
    for pid in PILOTS:
        items.append({"rel": "art/start/%s.webp" % pid, "kind": "portrait"})
        items.append({"rel": "art/start/%s-expressions.webp" % pid, "kind": "expressions"})
    start_misc = {
        "sky.webp": "sky", "dawn.webp": "dawn", "logo-648.webp": "logo", "logo-1112.webp": "logo",
        "moves.webp": "moves", "encore.webp": "encore", "flight.webp": "flight",
        "gallery.webp": "gallery", "vault.webp": "vault", "star.png": "star",
        "icon.png": "icon",
    }
    for fn, kind in start_misc.items():
        items.append({"rel": "art/start/" + fn, "kind": kind})
    for fn in ["items.webp", "map.webp", "spells.webp"]:
        items.append({"rel": "art/deck/" + fn, "kind": "deck"})
    for fn in ["dawn.webp", "dusk.webp"]:
        items.append({"rel": "art/outcome/" + fn, "kind": "outcome"})
    surf = os.path.join(SRC, "art", "surface")
    for fn in sorted(os.listdir(surf)):
        if not fn.endswith(".webp"):
            continue
        name = fn[:-5]
        if name == "insignia":
            kind = "surfaceBig"
        else:
            kind = "surfaceData" if name in SURFACE_DATA else "surfaceColor"
        items.append({"rel": "art/surface/" + fn, "kind": kind})
    return items


def build_art():
    items = art_manifest()
    manifest = os.path.join(SPIKE, "art-manifest.json")
    with open(manifest, "w", encoding="utf-8") as f:
        json.dump(items, f)
    p = subprocess.run([NODE, OPT_ART, SRC, OUT, manifest], capture_output=True, text=True,
                       encoding="utf-8", errors="ignore")
    lines = (p.stdout or "").strip().splitlines()
    for line in lines[-1:]:
        log("art: " + line)
    if p.returncode != 0:
        log((p.stderr or "")[:2000])
        raise SystemExit("art optimisation failed")
    # 字体与地图贴图原样复制
    fonts_src = os.path.join(SRC, "art", "deck", "fonts")
    fonts_dst = os.path.join(OUT, "art", "deck", "fonts")
    os.makedirs(fonts_dst, exist_ok=True)
    for fn in os.listdir(fonts_src):
        if fn.endswith(".woff2"):
            shutil.copy2(os.path.join(fonts_src, fn), os.path.join(fonts_dst, fn))
    map_dst = os.path.join(OUT, "assets", "map")
    os.makedirs(map_dst, exist_ok=True)
    for fn in ["walk.png", "water.png"]:
        shutil.copy2(os.path.join(SRC, "assets", "map", fn), os.path.join(map_dst, fn))
    # 新标题 logo（毁灭峡谷）覆盖原来的 STAR GLADE 图片
    logo_dir = os.path.join(SPIKE, "logo")
    for fn in ["logo-648.webp", "logo-1112.webp"]:
        src_logo = os.path.join(logo_dir, fn)
        if os.path.exists(src_logo):
            shutil.copy2(src_logo, os.path.join(OUT, "art", "start", fn))
            log("logo replaced: " + fn)


BANNED_SCAN = ["fetch(", "XMLHttpRequest", "new WebSocket", "EventSource", "RTCPeerConnection",
               "serviceWorker", "localStorage", "sessionStorage", "indexedDB", "caches.",
               "new Worker", "SharedWorker", "eval(", "new Function", "WebAssembly",
               "window.open", "requestFullscreen", "fullscreenEnabled", "fullscreenElement",
               "exitFullscreen", "fullscreenchange", "navigator.clipboard", "execCommand",
               "navigator.connection", "getBattery", "geolocation", "import.meta", "import(",
               "type=\"module\"", "<iframe", "<object", "target=\"_blank\"", "javascript:"]


def scan_out():
    bad = []
    for root, dirs, names in os.walk(OUT):
        for fn in names:
            p = os.path.join(root, fn)
            rel = os.path.relpath(p, OUT).replace(os.sep, "/")
            if fn.endswith((".js", ".css", ".html")):
                text = open(p, "r", encoding="utf-8", errors="ignore").read()
                for pat in BANNED_SCAN:
                    if pat in text:
                        bad.append((rel, pat, text.count(pat)))
                for m in re.finditer(r"https?://[^\s\"'`)]+", text):
                    if "w3.org" not in m.group(0):
                        bad.append((rel, "URL " + m.group(0)[:60], 1))
            elif fn.endswith((".avif", ".mp3", ".gz", ".txt", ".ico", ".mjs", ".webmanifest")):
                bad.append((rel, "banned file type", 1))
    if bad:
        log("!! static scan findings:")
        for rel, pat, c in bad[:60]:
            log("   %-40s %s x%d" % (rel, pat, c))
    else:
        log("static scan clean")
    return bad


def make_zip():
    import zipfile
    zip_path = os.path.join(SPIKE, "minitool-009-starglade-%s.zip" % VERSION)
    if os.path.exists(zip_path):
        os.remove(zip_path)
    files = []
    for root, dirs, names in os.walk(OUT):
        for fn in sorted(names):
            full = os.path.join(root, fn)
            rel = os.path.relpath(full, OUT).replace(os.sep, "/")
            files.append((rel, full))
    with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        for rel, full in files:
            z.write(full, rel)
    size = os.path.getsize(zip_path)
    log("zip: %s  %.2f MB (%d files)" % (zip_path, size / 1048576, len(files)))
    return zip_path


def main():
    if os.path.isdir(OUT):
        shutil.rmtree(OUT)
    os.makedirs(OUT)
    build_src()
    build_models_patched()
    patch_index(os.path.join(SRCDIR, "index-BUc-f9XV.js"))
    patch_game(os.path.join(SRCDIR, "game-D4p1ukqj.js"))
    patch_formation(os.path.join(SRCDIR, "formation-BJ2HbTJH.js"))
    patch_world(os.path.join(SRCDIR, "world-nTRmKwOz.js"))
    patch_select(os.path.join(SRCDIR, "select-BbWM0qqh.js"))
    patch_portrait(os.path.join(SRCDIR, "portrait-BIrRc5Aw.js"))
    bundle()
    scripts = build_data()
    build_css()
    write_html(scripts)
    build_art()
    scan_out()
    total = 0
    for root, dirs, names in os.walk(OUT):
        for fn in names:
            total += os.path.getsize(os.path.join(root, fn))
    log("TOTAL unpacked size: %.2f MB" % (total / 1048576))
    make_zip()


if __name__ == "__main__":
    main()
