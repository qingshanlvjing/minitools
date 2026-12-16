/* 疾风环道 · 小红书小工具平台接口封装（能力检测 + 版本判断 + 失败降级）。
   只调用在线文档公开的接口；不使用浏览器自带的本地存储，只用容器缓存。 */
(function (global) {
  'use strict';

  var MIN_STORAGE = 9460;
  var MIN_WINDOW_INFO = 9490;
  var MIN_VIBRATE = 9500;
  var MIN_SHARE = 9530;
  var MIN_KEEP_SCREEN = 9550;
  var MIN_REWARD = 9533;
  var MIN_RANK = 9510;
  var memory = {};          /* 只在本轮会话有效，未持久化 */
  var buildPromise = null;
  var lastVibrate = 0;

  function noop() { /* 什么都不做 */ }

  function miniTool() {
    var xhs = global.xhs;
    return xhs && xhs.miniTool ? xhs.miniTool : null;
  }

  function inContainer() {
    return !!miniTool();
  }

  /* buildVersion 末 3 位是编译序号，比较时忽略（官方示例写法） */
  function readBuildVersion(launchOptions) {
    var miniToolEnv = launchOptions && launchOptions.miniToolEnv;
    var value = miniToolEnv && miniToolEnv.buildVersion;
    if (typeof value !== 'number' && typeof value !== 'string') return null;
    if (!/^[1-9]\d{6,}$/.test(String(value))) return null;
    var version = Number(value);
    return isFinite(version) && Math.floor(version) === version ? version : null;
  }

  function getBuildVersion() {
    if (buildPromise) return buildPromise;
    var xhs = global.xhs;
    var syncVersion = readBuildVersion(xhs && xhs.launchOptions);
    if (syncVersion !== null) {
      buildPromise = Promise.resolve(syncVersion);
      return buildPromise;
    }
    var tool = miniTool();
    if (!tool || typeof tool.getLaunchOptions !== 'function') {
      buildPromise = Promise.resolve(null);
      return buildPromise;
    }
    buildPromise = tool.getLaunchOptions().then(function (launchOptions) {
      return readBuildVersion(launchOptions);
    }, function () {
      return null;
    });
    return buildPromise;
  }

  function isClientVersionAtLeast(buildVersion, minimum) {
    if (typeof buildVersion !== 'number' || buildVersion <= 0) return false;
    return Math.floor(buildVersion / 1000) >= minimum;
  }

  /* 方法存在且版本满足要求（版本未知时视为不满足，宁可降级也不报错） */
  function supports(minimum, method) {
    var tool = miniTool();
    if (!tool || typeof tool[method] !== 'function') return Promise.resolve(false);
    return getBuildVersion().then(function (version) {
      return version !== null && isClientVersionAtLeast(version, minimum);
    });
  }

  /* ---------- 本地缓存 ----------
     读取结果 status：ok = 有数据；empty = 确实没有；fail = 读取失败（不能当成没有）。
     unsaved = 只在内存里，未持久化。 */

  function memRead(key) {
    return { status: memory[key] === undefined ? 'empty' : 'ok', data: memory[key] === undefined ? null : memory[key], unsaved: true };
  }

  function getStorage(key) {
    var tool = miniTool();
    if (!tool || typeof tool.getStorage !== 'function') return Promise.resolve(memRead(key));
    return getBuildVersion().then(function (version) {
      if (version !== null && !isClientVersionAtLeast(version, MIN_STORAGE)) return memRead(key);
      try {
        return tool.getStorage({ key: key }).then(function (res) {
          if (res && typeof res.data === 'string' && res.data !== '') return { status: 'ok', data: res.data, unsaved: false };
          return { status: 'empty', data: null, unsaved: false };
        }, function () {
          return { status: 'fail', data: null, unsaved: false };
        });
      } catch (err) {
        return { status: 'fail', data: null, unsaved: false };
      }
    });
  }

  /* 返回 true 表示已写入容器缓存；false 表示只在内存里保留 */
  function setStorage(key, data) {
    memory[key] = data;
    var tool = miniTool();
    if (!tool || typeof tool.setStorage !== 'function') return Promise.resolve(false);
    return getBuildVersion().then(function (version) {
      if (version !== null && !isClientVersionAtLeast(version, MIN_STORAGE)) return false;
      try {
        return tool.setStorage({ key: key, data: data }).then(function (res) {
          return !!res && res.errMsg === 'setStorage:ok';
        }, function () {
          return false;
        });
      } catch (err) {
        return false;
      }
    });
  }

  /* ---------- 振动 / 屏幕常亮 / 分享 ---------- */

  function vibrate(type) {
    var now = Date.now();
    if (now - lastVibrate < 150) return;
    lastVibrate = now;
    var tool = miniTool();
    if (!tool) return;
    if (type === 'long') {
      if (typeof tool.vibrateLong !== 'function') return;
      supports(MIN_VIBRATE, 'vibrateLong').then(function (ok) {
        if (ok) {
          try { tool.vibrateLong().then(noop, noop); } catch (err) { noop(); }
        }
      });
      return;
    }
    if (typeof tool.vibrateShort !== 'function') return;
    supports(MIN_VIBRATE, 'vibrateShort').then(function (ok) {
      if (!ok) return;
      var kind = type === 'heavy' ? 'heavy' : (type === 'light' ? 'light' : 'medium');
      try { tool.vibrateShort({ type: kind }).then(noop, noop); } catch (err) { noop(); }
    });
  }

  function setKeepScreenOn(on) {
    var tool = miniTool();
    if (!tool || typeof tool.setKeepScreenOn !== 'function') return;
    supports(MIN_KEEP_SCREEN, 'setKeepScreenOn').then(function (ok) {
      if (!ok) return;
      try { tool.setKeepScreenOn({ keepScreenOn: !!on }).then(noop, noop); } catch (err) { noop(); }
    });
  }

  function canShare() {
    return supports(MIN_SHARE, 'share');
  }

  function shareCard() {
    var tool = miniTool();
    if (!tool || typeof tool.share !== 'function') return Promise.resolve({ ok: false, code: 0 });
    return supports(MIN_SHARE, 'share').then(function (ok) {
      if (!ok) return { ok: false, code: 0 };
      try {
        return tool.share({ type: 'card' }).then(function () {
          return { ok: true, code: 0 };
        }, function (err) {
          return { ok: false, code: err && typeof err.errCode === 'number' ? err.errCode : 0 };
        });
      } catch (err2) {
        return { ok: false, code: 0 };
      }
    });
  }

  /* ---------- 窗口信息 ---------- */

  /* 内容顶部留白：取安全区顶部与可见顶部按钮底边的较大值；不可用时返回 null */
  function readContentTop() {
    var tool = miniTool();
    if (!tool || typeof tool.getWindowInfo !== 'function') return Promise.resolve(null);
    return supports(MIN_WINDOW_INFO, 'getWindowInfo').then(function (ok) {
      if (!ok) return null;
      return tool.getWindowInfo().then(function (info) {
        if (!info || typeof info !== 'object') return null;
        var buttons = info.menuButtons || {};
        var capsule = buttons.capsule;
        var safeTop = info.safeArea && typeof info.safeArea.top === 'number' ? info.safeArea.top : 0;
        var rects = [];
        var list = capsule && capsule.width > 0 && capsule.height > 0 ? [capsule] : [buttons.back, buttons.me, buttons.share];
        for (var i = 0; i < list.length; i++) {
          var rect = list[i];
          if (rect && rect.width > 0 && rect.height > 0) rects.push(rect);
        }
        var top = safeTop;
        for (var j = 0; j < rects.length; j++) {
          if (rects[j].bottom > top) top = rects[j].bottom;
        }
        return top;
      }, function () {
        return null;
      });
    });
  }

  /* ---------- 赞赏（打赏） ---------- */

  /* 当前客户端是否支持赞赏：方法存在且版本不低于 9.53.3 */
  function canReward() {
    return supports(MIN_REWARD, 'rewardAuthor');
  }

  /* 调起赞赏流程；成功结果不含支付信息，调用方不要据此判断是否已付款。
     旧客户端可能一直不返回，因此带 20 秒超时。 */
  function reward() {
    var tool = miniTool();
    if (!tool || typeof tool.rewardAuthor !== 'function') return Promise.resolve({ ok: false, code: 0 });
    return supports(MIN_REWARD, 'rewardAuthor').then(function (ok) {
      if (!ok) return { ok: false, code: 0 };
      return new Promise(function (resolve) {
        var done = false;
        function finish(r) {
          if (!done) { done = true; resolve(r); }
        }
        var timer = setTimeout(function () { finish({ ok: false, code: -1, timeout: true }); }, 20000);
        try {
          tool.rewardAuthor().then(function (res) {
            clearTimeout(timer);
            finish({ ok: !!res && res.errMsg === 'rewardAuthor:ok' });
          }, function (err) {
            clearTimeout(timer);
            finish({ ok: false, code: err && typeof err.errCode === 'number' ? err.errCode : 0 });
          });
        } catch (err2) {
          clearTimeout(timer);
          finish({ ok: false, code: 0 });
        }
      });
    });
  }

  /* 允许容器在用户关闭小工具时展示赞赏挽留（是否展示由客户端决定） */
  function setCloseRetention(on) {
    var tool = miniTool();
    if (!tool || typeof tool.setCloseRetentionEnabled !== 'function') return;
    supports(MIN_REWARD, 'setCloseRetentionEnabled').then(function (ok) {
      if (!ok) return;
      try { tool.setCloseRetentionEnabled({ enabled: !!on }).then(noop, noop); } catch (err) { noop(); }
    });
  }

  /* ---------- 排行榜 ---------- */

  var RANK_METHODS = ['submitScore', 'getRankList', 'getMyRank'];

  /* 客户端 9.51 及以上且三个接口都存在 */
  function rankSupported() {
    return getBuildVersion().then(function (version) {
      if (version === null || !isClientVersionAtLeast(version, MIN_RANK)) return false;
      var tool = miniTool();
      if (!tool) return false;
      for (var i = 0; i < RANK_METHODS.length; i++) {
        if (typeof tool[RANK_METHODS[i]] !== 'function') return false;
      }
      return true;
    });
  }

  /* 结果：{ ok, code, data }。code 为平台错误码：1005 未授权、2002 榜单未就绪、2009 调用过频 */
  function rankCall(method, params) {
    return rankSupported().then(function (ok) {
      if (!ok) return { ok: false, code: -1, data: null };
      var tool = miniTool();
      try {
        return tool[method](params).then(function (res) {
          return { ok: true, code: 0, data: res || {} };
        }, function (err) {
          return { ok: false, code: err && typeof err.errCode === 'number' ? err.errCode : 0, data: null };
        });
      } catch (err2) {
        return { ok: false, code: -1, data: null };
      }
    });
  }

  /* 提交成绩（榜位 1：综合评分）；各周期只保留最好成绩。原值提交，不缩放不取整 */
  function submitScore(score) {
    var value = Number(score);
    if (!isFinite(value) || value < -1000000 || value > 1000000) return Promise.resolve({ ok: false, code: 1004, data: null });
    return rankCall('submitScore', { board: 1, score: value });
  }

  function getRankList(period) {
    return rankCall('getRankList', { board: 1, period: period || 'all' });
  }

  function getMyRank(period) {
    return rankCall('getMyRank', { board: 1, period: period || 'all' });
  }

  global.XhsBridge = {
    inContainer: inContainer,
    getStorage: getStorage,
    setStorage: setStorage,
    vibrate: vibrate,
    setKeepScreenOn: setKeepScreenOn,
    canShare: canShare,
    shareCard: shareCard,
    canReward: canReward,
    reward: reward,
    setCloseRetention: setCloseRetention,
    rankSupported: rankSupported,
    submitScore: submitScore,
    getRankList: getRankList,
    getMyRank: getMyRank,
    readContentTop: readContentTop
  };
})(window);
