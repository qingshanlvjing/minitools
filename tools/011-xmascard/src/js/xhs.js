/* 圣诞贺卡 · 小红书小工具平台接口封装（能力检测 + 版本判断 + 失败处理）。
   说明：写入相册、唤起发布页的调用写在 app.js 的点击回调内部，以满足平台的用户手势要求。 */
(function (global) {
  'use strict';

  /* 保存到相册需要客户端 9.42+；赞赏按官方示例以 9.53.3 作为最低版本判断 */
  var MIN_SAVE_VERSION = 9420;
  var MIN_REWARD_VERSION = 9533;
  var saveSupport = null;
  var rewardSupport = null;
  var buildPromise = null;
  var memory = {};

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
    return isSafeInteger(version) ? version : null;
  }

  function isSafeInteger(value) {
    return typeof value === 'number' && isFinite(value) && Math.floor(value) === value;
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

  /* 当前环境是否明确不支持保存到相册（缺少方法或版本过低）。
     返回 Promise<boolean>：true 表示明确不支持；false 表示支持或版本未知。 */
  function saveUnsupported() {
    if (saveSupport) return saveSupport;
    var tool = miniTool();
    if (!tool || typeof tool.saveImageToPhotosAlbum !== 'function') {
      saveSupport = Promise.resolve(true);
      return saveSupport;
    }
    saveSupport = getBuildVersion().then(function (version) {
      return version !== null && !isClientVersionAtLeast(version, MIN_SAVE_VERSION);
    });
    return saveSupport;
  }

  /* 大图先写成临时文件，避免超长 base64；不支持时直接返回 data URL */
  function toFilePath(dataUrl) {
    var tool = miniTool();
    if (!tool || typeof tool.writeTempFile !== 'function') return Promise.resolve(dataUrl);
    return tool.writeTempFile({ data: dataUrl }).then(function (res) {
      return res && res.filePath ? res.filePath : dataUrl;
    }, function () {
      return dataUrl;
    });
  }

  /* ---------- 进度缓存（容器不可用时退回内存对象） ---------- */

  function getStorage(key) {
    var tool = miniTool();
    if (!tool || typeof tool.getStorage !== 'function') {
      return Promise.resolve(memory[key] === undefined ? null : memory[key]);
    }
    try {
      return tool.getStorage({ key: key }).then(function (res) {
        /* 部分客户端在 key 不存在时返回空字符串，按无缓存处理 */
        return res && typeof res.data === 'string' && res.data !== '' ? res.data : null;
      }, function () {
        return null;
      });
    } catch (err) {
      return Promise.resolve(null);
    }
  }

  function setStorage(key, data) {
    memory[key] = data;
    var tool = miniTool();
    if (!tool || typeof tool.setStorage !== 'function') return Promise.resolve(false);
    try {
      return tool.setStorage({ key: key, data: data }).then(function (res) {
        return !!res && res.errMsg === 'setStorage:ok';
      }, function () {
        return false;
      });
    } catch (err) {
      return Promise.resolve(false);
    }
  }

  /* ---------- 赞赏 ---------- */

  function canReward() {
    if (rewardSupport) return rewardSupport;
    var tool = miniTool();
    if (!tool || typeof tool.rewardAuthor !== 'function') {
      rewardSupport = Promise.resolve(false);
      return rewardSupport;
    }
    rewardSupport = getBuildVersion().then(function (version) {
      return version !== null && isClientVersionAtLeast(version, MIN_REWARD_VERSION);
    });
    return rewardSupport;
  }

  /* 调起赞赏流程；旧客户端可能一直不返回，因此带 20 秒超时 */
  function reward() {
    var tool = miniTool();
    if (!tool || typeof tool.rewardAuthor !== 'function') return Promise.resolve({ ok: false, code: 0 });
    return canReward().then(function (ok) {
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
    canReward().then(function (ok) {
      if (!ok) return;
      try { tool.setCloseRetentionEnabled({ enabled: !!on }).then(function () {}, function () {}); } catch (err) { /* 忽略 */ }
    });
  }

  /* 内容顶部留白：取安全区顶部与可见顶部按钮底边的较大值 */
  function readContentTop() {
    var tool = miniTool();
    if (!tool || typeof tool.getWindowInfo !== 'function') return Promise.resolve(null);
    return tool.getWindowInfo().then(function (info) {
      if (!info || typeof info !== 'object') return null;
      var buttons = info.menuButtons || {};
      var capsule = buttons.capsule;
      var safeTop = info.safeArea && typeof info.safeArea.top === 'number' ? info.safeArea.top : 0;
      var rects = [];
      var list = capsule && capsule.width > 0 && capsule.height > 0
        ? [capsule]
        : [buttons.back, buttons.me, buttons.share];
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
  }

  global.XhsBridge = {
    inContainer: inContainer,
    saveUnsupported: saveUnsupported,
    toFilePath: toFilePath,
    getStorage: getStorage,
    setStorage: setStorage,
    canReward: canReward,
    reward: reward,
    setCloseRetention: setCloseRetention,
    readContentTop: readContentTop
  };
})(window);
