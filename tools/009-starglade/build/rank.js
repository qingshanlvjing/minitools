(function () {
  var root = document.documentElement;
  var api = window.xhs && window.xhs.miniTool;
  var RANK_MIN = 9510;
  var STORE_KEY = "sg_wins_v1";
  var BOARD = 1;

  var wins = 0;
  var rankReady = false;
  var denied = false;
  var cache = null;
  var cacheAt = 0;
  var lastSim = null;
  var submitted = false;
  var bar = null;
  var rankBtn = null;

  function readBuildVersion(launchOptions) {
    var env = launchOptions && launchOptions.miniToolEnv;
    var value = env && env.buildVersion;
    if (typeof value !== "number" && typeof value !== "string") return null;
    if (!/^[1-9]\d{6,}$/.test(String(value))) return null;
    var version = Number(value);
    return Number.isSafeInteger(version) ? version : null;
  }

  function getClientVersion(buildVersion) {
    return Number.isSafeInteger(buildVersion) && buildVersion > 0
      ? Math.floor(buildVersion / 1000) : null;
  }

  function isAtLeast(buildVersion, min) {
    var v = getClientVersion(buildVersion);
    return v !== null && v >= min;
  }

  async function getBuildVersion() {
    var xhs = window.xhs;
    var sync = readBuildVersion(xhs && xhs.launchOptions);
    if (sync !== null) return sync;
    var miniTool = xhs && xhs.miniTool;
    if (!miniTool || typeof miniTool.getLaunchOptions !== "function") return null;
    try {
      return readBuildVersion(await miniTool.getLaunchOptions());
    } catch (e) {
      return null;
    }
  }

  async function loadWins() {
    try {
      if (api && typeof api.getStorage === "function") {
        var r = await api.getStorage({ key: STORE_KEY });
        var v = Number(JSON.parse(r && r.data ? r.data : "0"));
        if (isFinite(v) && v >= 0) return Math.floor(v);
      }
    } catch (e) { }
    return 0;
  }

  async function saveWins(n) {
    try {
      if (api && typeof api.setStorage === "function") {
        await api.setStorage({ key: STORE_KEY, data: String(n) });
      }
    } catch (e) { }
  }

  async function submitScore(n) {
    try {
      await api.submitScore({ board: BOARD, score: n });
      return true;
    } catch (e) {
      if (e && e.errCode === 1005) {
        denied = true;
        rankReady = false;
        if (rankBtn) rankBtn.style.display = "none";
      }
      return false;
    }
  }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function btn(text, onClick) {
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = text;
    b.style.cssText = "padding:6px 16px;border-radius:999px;border:1px solid rgba(245,235,212,.3);"
      + "background:rgba(6,21,36,.55);color:#f5ebd4;font-size:12px;line-height:1.2;"
      + "letter-spacing:.08em;opacity:.78;";
    b.addEventListener("click", onClick);
    return b;
  }

  function syncBar() {
    if (bar) bar.style.display = root.dataset.screen === "title" ? "flex" : "none";
    if (root.dataset.screen === "title") {
      if (!resumeTried) { resumeTried = true; checkResume(); }
    } else {
      resumeTried = false;
      hideResume();
    }
  }

  function updateLabel() {
    if (rankBtn) rankBtn.textContent = wins > 0 ? "排行榜 · 胜场 " + wins : "排行榜";
  }

  function mount() {
    if (bar || !document.body) return;
    bar = document.createElement("div");
    bar.id = "sg-bar";
    bar.style.cssText = "position:fixed;left:50%;bottom:calc(12px + env(safe-area-inset-bottom));"
      + "transform:translateX(-50%);z-index:200;display:none;gap:10px;";
    if (rankReady) {
      rankBtn = btn("排行榜", openPanel);
      bar.appendChild(rankBtn);
      updateLabel();
    }
    if (api && typeof api.rewardAuthor === "function") {
      bar.appendChild(btn("赞赏", function () {
        try {
          var p = api.rewardAuthor({});
          if (p && typeof p.catch === "function") p.catch(function () { });
        } catch (e) { }
      }));
    }
    if (!bar.childNodes.length) { bar = null; return; }
    document.body.appendChild(bar);
    new MutationObserver(syncBar).observe(root, { attributes: true, attributeFilter: ["data-screen"] });
    syncBar();
  }

  function retry(fn, left) {
    return fn().catch(function (e) {
      if (e && e.errCode === 2002 && left > 0) {
        return new Promise(function (resolve) {
          setTimeout(resolve, [500, 1000, 2000, 4000][4 - left] || 4000);
        }).then(function () { return retry(fn, left - 1); });
      }
      throw e;
    });
  }

  function openPanel() {
    if (!rankReady) return;
    var wrap = document.createElement("div");
    wrap.style.cssText = "position:fixed;left:0;top:0;right:0;bottom:0;z-index:10000;"
      + "background:rgba(3,10,20,.72);display:flex;align-items:center;justify-content:center;";
    var box = document.createElement("div");
    box.style.cssText = "width:min(86vw,430px);max-height:80vh;overflow:auto;border-radius:16px;"
      + "border:1px solid rgba(245,235,212,.25);background:#0b1c2e;color:#f5ebd4;"
      + "padding:16px;font-size:14px;line-height:1.5;";
    var head = document.createElement("div");
    head.style.cssText = "display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;";
    var title = document.createElement("b");
    title.textContent = "胜场排行榜";
    title.style.fontSize = "16px";
    var close = btn("关闭", function () { wrap.remove(); });
    head.appendChild(title);
    head.appendChild(close);
    var body = document.createElement("div");
    body.textContent = "加载中…";
    box.appendChild(head);
    box.appendChild(body);
    wrap.appendChild(box);
    wrap.addEventListener("click", function (e) { if (e.target === wrap) wrap.remove(); });
    document.body.appendChild(wrap);

    var now = Date.now();
    var cached = cache && now - cacheAt < 30000;
    var listP = cached ? Promise.resolve(cache.list) : retry(function () {
      return api.getRankList({ board: BOARD, period: "all" }).then(function (r) { return (r && r.data) || []; });
    }, 4);
    var mineP = cached ? Promise.resolve(cache.mine) : retry(function () {
      return api.getMyRank({ board: BOARD, period: "all" });
    }, 4);

    Promise.all([listP, mineP]).then(function (res) {
      var list = res[0] || [];
      var mine = res[1] || null;
      if (!cached) { cache = { list: list, mine: mine }; cacheAt = now; }
      var html = "";
      if (mine) {
        var rank = mine.status === "EXACT" ? "第 " + mine.rank + " 名"
          : mine.status === "OVER_LIMIT" ? "500 名以外"
          : mine.status === "NO_SCORE" ? "本期暂无成绩" : "尚未参与";
        html += '<div style="padding:8px 10px;margin-bottom:8px;border-radius:10px;'
          + 'background:rgba(245,235,212,.08)">我的排名：' + esc(rank)
          + (mine.score != null ? "　胜场：" + esc(mine.score) : "") + "</div>";
      }
      if (!list.length) {
        html += '<div style="padding:12px 0;text-align:center;opacity:.7">还没有人上榜，快去赢一局</div>';
      } else {
        for (var i = 0; i < list.length; i++) {
          var r = list[i];
          html += '<div style="display:flex;gap:10px;align-items:center;padding:6px 0;'
            + 'border-top:1px solid rgba(255,255,255,.08)">'
            + '<span style="width:38px;opacity:.8">' + esc(r.rank) + "</span>"
            + '<span style="flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">'
            + esc(r.nickname || "匿名玩家") + "</span>"
            + '<span style="opacity:.9">' + esc(r.score) + "</span></div>";
        }
      }
      body.innerHTML = html;
    }).catch(function (e) {
      if (e && e.errCode === 1005) {
        denied = true;
        rankReady = false;
        if (rankBtn) rankBtn.style.display = "none";
        wrap.remove();
        return;
      }
      body.textContent = "排行榜暂时无法加载，请稍后再试";
    });
  }

  // ---- 断点续玩：记录对局配置，退出后回来可以一键回到对局 ----
  var RESUME_KEY = "sg_resume_v1";
  var resumeBar = null;
  var resumeTried = false;
  var savedRec = null;

  async function loadResume() {
    try {
      if (!api || typeof api.getStorage !== "function") return null;
      var r = await api.getStorage({ key: RESUME_KEY });
      if (!r || !r.data) return null;
      var rec = JSON.parse(r.data);
      return rec && rec.champId ? rec : null;
    } catch (e) {
      return null;
    }
  }

  async function saveResume(rec) {
    try {
      if (!api || typeof api.setStorage !== "function") return;
      await api.setStorage({ key: RESUME_KEY, data: JSON.stringify(rec) });
    } catch (e) { }
  }

  async function clearResume() {
    try {
      if (!api || typeof api.setStorage !== "function") return;
      await api.setStorage({ key: RESUME_KEY, data: "" });
    } catch (e) { }
  }

  function matchRecord() {
    var g = window.__sgGetGame ? window.__sgGetGame() : null;
    if (!g || !g.sim || g.sim.winner) return null;
    var c = g.sim.champ;
    var id = (c && c.champId) || "";
    if (!id) return null;
    return { champId: id, difficulty: g.difficulty || "normal", at: Date.now() };
  }

  function wait(ms) {
    return new Promise(function (resolve) { setTimeout(resolve, ms); });
  }

  function hideResume() {
    if (resumeBar) resumeBar.style.display = "none";
  }

  async function resumeMatch(rec) {
    hideResume();
    var start = document.querySelector('button[data-action="start"]');
    if (!start) return;
    start.click();
    await wait(900);
    var p = document.querySelector('[data-pilot="' + rec.champId + '"]');
    if (p) p.click();
    await wait(400);
    var trig = document.querySelector("#rank");
    if (trig) {
      trig.click();
      await wait(400);
      var opt = document.querySelector("#rank-" + rec.difficulty);
      if (opt) opt.click();
      await wait(400);
    }
    var go = document.querySelector('button[data-action="launch"]');
    if (go) go.click();
  }

  function showResume(rec) {
    if (!resumeBar) {
      resumeBar = document.createElement("div");
      resumeBar.style.cssText = "position:fixed;left:50%;top:14px;transform:translateX(-50%);z-index:200;"
        + "display:none;align-items:center;gap:10px;padding:8px 12px;border-radius:12px;"
        + "border:1px solid rgba(245,235,212,.3);background:rgba(6,21,36,.86);color:#f5ebd4;"
        + "font-size:13px;line-height:1.3;white-space:nowrap;";
      document.body.appendChild(resumeBar);
    }
    resumeBar.innerHTML = "";
    var text = document.createElement("span");
    text.textContent = "上次对局还没结束";
    resumeBar.appendChild(text);
    resumeBar.appendChild(btn("继续对局", function () { resumeMatch(rec); }));
    resumeBar.appendChild(btn("忽略", function () { hideResume(); clearResume(); }));
    resumeBar.style.display = "flex";
  }

  function checkResume() {
    loadResume().then(function (rec) {
      if (!rec) return;
      if (Date.now() - (rec.at || 0) > 2 * 3600 * 1000) { clearResume(); return; }
      if (root.dataset.screen === "title") showResume(rec);
    });
  }

  function poll() {
    var g = window.__sgGetGame ? window.__sgGetGame() : null;
    if (!g || !g.sim) { lastSim = null; return; }
    if (g.sim !== lastSim) { lastSim = g.sim; submitted = false; }
    var rec = matchRecord();
    if (rec) {
      if (!savedRec || savedRec.champId !== rec.champId || savedRec.difficulty !== rec.difficulty) {
        savedRec = rec;
        saveResume(rec);
      }
    } else if (g.sim.winner && savedRec) {
      savedRec = null;
      clearResume();
    }
    if (submitted) return;
    var sim = g.sim;
    if (sim.winner && sim.playerTeam && sim.winner === sim.playerTeam) {
      submitted = true;
      wins += 1;
      saveWins(wins);
      updateLabel();
      if (rankReady) submitScore(wins);
    }
  }

  async function init() {
    if (!api) return;
    mount();
    var bv = await getBuildVersion();
    if (!isAtLeast(bv, RANK_MIN)) return;
    if (typeof api.submitScore !== "function" || typeof api.getRankList !== "function"
      || typeof api.getMyRank !== "function") return;
    if (denied) return;
    rankReady = true;
    wins = await loadWins();
    if (!bar) mount(); else if (!rankBtn) {
      rankBtn = btn("排行榜", openPanel);
      bar.insertBefore(rankBtn, bar.firstChild);
    }
    updateLabel();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
  setInterval(poll, 1500);
})();
