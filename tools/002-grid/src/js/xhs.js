/* 九宫格切图 · 小红书小工具平台接口封装（能力检测 + 版本判断 + 失败处理）。
   说明：写入相册、唤起发布页的调用写在 app.js 的点击回调内部，以满足平台的用户手势要求。 */
(function (global) {
  'use strict';

  /* 保存到相册需要客户端 9.42+，批量保存按官方示例以 9.56 作为最低版本判断 */
  var MIN_SAVE_VERSION = 9420;
  var MIN_BATCH_SAVE_VERSION = 9560;
  var saveSupport = null;
  var batchSupport = null;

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
    var xhs = global.xhs;
    var syncVersion = readBuildVersion(xhs && xhs.launchOptions);
    if (syncVersion !== null) return Promise.resolve(syncVersion);

    var tool = miniTool();
    if (!tool || typeof tool.getLaunchOptions !== 'function') return Promise.resolve(null);
    return tool.getLaunchOptions().then(function (launchOptions) {
      return readBuildVersion(launchOptions);
    }, function () {
      return null;
    });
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

  /* 是否支持一次保存多张图片（saveMediaToPhotosAlbum，客户端 9.56+）；不支持时逐张保存 */
  function batchSaveSupported() {
    if (batchSupport) return batchSupport;
    var tool = miniTool();
    if (!tool || typeof tool.saveMediaToPhotosAlbum !== 'function') {
      batchSupport = Promise.resolve(false);
      return batchSupport;
    }
    batchSupport = getBuildVersion().then(function (version) {
      return version !== null && isClientVersionAtLeast(version, MIN_BATCH_SAVE_VERSION);
    });
    return batchSupport;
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
    batchSaveSupported: batchSaveSupported,
    toFilePath: toFilePath,
    readContentTop: readContentTop
  };
})(window);
