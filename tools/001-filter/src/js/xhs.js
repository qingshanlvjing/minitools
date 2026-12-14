/* 小滤镜 · 小红书小工具平台接口封装（能力检测 + 版本判断 + 失败处理）。 */
(function (global) {
  'use strict';

  /* 保存到相册需要客户端 9.42+，按官方文档用 9420 作最低版本判断 */
  var MIN_SAVE_VERSION = 9420;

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

  /* 当前环境是否支持保存到相册：版本达标且方法存在 */
  function canSave() {
    var tool = miniTool();
    if (!tool || typeof tool.saveImageToPhotosAlbum !== 'function') return Promise.resolve(false);
    return getBuildVersion().then(function (version) {
      return isClientVersionAtLeast(version, MIN_SAVE_VERSION);
    });
  }

  function canPost() {
    var tool = miniTool();
    return !!(tool && typeof tool.postNote === 'function');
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

  function saveImage(filePath) {
    return miniTool().saveImageToPhotosAlbum({ filePath: filePath }).then(function (res) {
      return res && /:ok$/.test(res.errMsg || '');
    });
  }

  /* 唤起笔记发布页并带入图片；是否发布由用户在发布页决定 */
  function postImage(filePath, title, content) {
    return miniTool().postNote({
      title: title,
      content: content,
      pageType: 'photo_publish',
      mediaInfo: { image_resources: [{ url: filePath }] }
    }).then(function (res) {
      return res && /:ok$/.test(res.errMsg || '');
    });
  }

  /* 内容顶部留白：取安全区顶部与可见顶部按钮底边的较大值，再加页面间距 */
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
    canSave: canSave,
    canPost: canPost,
    toFilePath: toFilePath,
    saveImage: saveImage,
    postImage: postImage,
    readContentTop: readContentTop
  };
})(window);
