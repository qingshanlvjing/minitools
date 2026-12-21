/*
 * 平台能力封装：AI 文本生成、本地缓存、云存储、存相册、发笔记、赞赏。
 * 约定：先判断命名空间、方法与客户端版本；失败时返回结构化结果，不伪造成功，
 * 也不回退到浏览器存储或任何被容器禁用的 Web 能力。
 */
(function (global) {
  'use strict';

  var SV = global.SV = global.SV || {};

  var MODEL_ID = 'DeepSeek-V4.1-Flash-1017';
  var AI_TIMEOUT_MS = 30000;
  var STORAGE_MIN_VERSION = 9460;
  var REWARD_MIN_VERSION = 9533;

  var buildVersionPromise = null;

  function miniTool() {
    return global.xhs && global.xhs.miniTool;
  }

  function aiNamespace() {
    return global.xhs && global.xhs.AI;
  }

  /* ---------- 客户端版本 ---------- */

  function readBuildVersion(launchOptions) {
    var env = launchOptions && launchOptions.miniToolEnv;
    var value = env && env.buildVersion;
    if (typeof value !== 'number' && typeof value !== 'string') return null;
    if (!/^[1-9]\d{6,}$/.test(String(value))) return null;
    var version = Number(value);
    return isFinite(version) ? version : null;
  }

  function getBuildVersion() {
    if (buildVersionPromise) return buildVersionPromise;
    buildVersionPromise = new Promise(function (resolve) {
      var sync = readBuildVersion(global.xhs && global.xhs.launchOptions);
      if (sync !== null) {
        resolve(sync);
        return;
      }
      var mt = miniTool();
      if (!mt || typeof mt.getLaunchOptions !== 'function') {
        resolve(null);
        return;
      }
      var settled = false;
      function done(value) {
        if (settled) return;
        settled = true;
        resolve(value);
      }
      try {
        Promise.resolve(mt.getLaunchOptions()).then(function (options) {
          done(readBuildVersion(options));
        }, function () {
          done(null);
        });
      } catch (error) {
        done(null);
      }
      setTimeout(function () {
        done(null);
      }, 3000);
    });
    return buildVersionPromise;
  }

  function clientVersion(buildVersion) {
    return typeof buildVersion === 'number' && buildVersion > 0
      ? Math.floor(buildVersion / 1000)
      : null;
  }

  function isClientAtLeast(buildVersion, minimum) {
    var version = clientVersion(buildVersion);
    return version !== null && version >= minimum;
  }

  /* ---------- AI 文本生成 ---------- */

  function aiAvailable() {
    var ai = aiNamespace();
    return !!(ai && typeof ai.createModel === 'function');
  }

  function errorText(error) {
    if (!error) return '';
    var parts = [];
    if (error.errCode !== undefined && error.errCode !== null) parts.push(String(error.errCode));
    if (error.errMsg) parts.push(String(error.errMsg));
    if (error.message) parts.push(String(error.message));
    if (error.code) parts.push(String(error.code));
    parts.push(String(error));
    return parts.join(' ');
  }

  function classifyAIError(error) {
    var text = errorText(error);
    if (text.indexOf('AI_NOT_ALLOWED') >= 0) return 'AI_NOT_ALLOWED';
    if (text.indexOf('AI_QUOTA_EXCEEDED') >= 0) return 'AI_QUOTA_EXCEEDED';
    if (text.indexOf('AI_CONTENT_BLOCKED') >= 0) return 'AI_CONTENT_BLOCKED';
    return 'AI_UNKNOWN';
  }

  function describeAIError(code) {
    switch (code) {
      case 'AI_UNAVAILABLE':
        return '当前环境没有 AI 能力';
      case 'AI_NOT_ALLOWED':
        return 'AI 能力尚未加白';
      case 'AI_QUOTA_EXCEEDED':
        return '今日 AI 次数已用完';
      case 'AI_CONTENT_BLOCKED':
        return '内容未通过平台审核';
      case 'AI_TIMEOUT':
        return 'AI 响应超时';
      case 'AI_EMPTY':
        return 'AI 没有返回内容';
      default:
        return 'AI 调用失败';
    }
  }

  function generateText(messages, options) {
    return new Promise(function (resolve) {
      var ai = aiNamespace();
      if (!ai || typeof ai.createModel !== 'function') {
        resolve({ ok: false, code: 'AI_UNAVAILABLE' });
        return;
      }
      var opts = options || {};
      var settled = false;
      var timer = null;

      function done(result) {
        if (settled) return;
        settled = true;
        if (timer) clearTimeout(timer);
        resolve(result);
      }

      var model;
      try {
        model = ai.createModel(MODEL_ID);
      } catch (error) {
        done({ ok: false, code: 'AI_UNAVAILABLE' });
        return;
      }
      if (!model || typeof model.generateText !== 'function') {
        done({ ok: false, code: 'AI_UNAVAILABLE' });
        return;
      }

      timer = setTimeout(function () {
        done({ ok: false, code: 'AI_TIMEOUT' });
      }, AI_TIMEOUT_MS);

      var pending;
      try {
        pending = model.generateText({
          messages: messages,
          max_output_tokens: opts.maxTokens || 900,
          temperature: typeof opts.temperature === 'number' ? opts.temperature : 0.3
        });
      } catch (error) {
        done({ ok: false, code: classifyAIError(error) });
        return;
      }

      Promise.resolve(pending).then(function (result) {
        var text = result && result.choices && result.choices[0] &&
          result.choices[0].message && result.choices[0].message.content;
        if (typeof text !== 'string' || !text.replace(/\s/g, '')) {
          done({ ok: false, code: 'AI_EMPTY' });
          return;
        }
        done({ ok: true, text: text, requestId: result.request_id || '' });
      }, function (error) {
        done({ ok: false, code: classifyAIError(error), detail: errorText(error) });
      });
    });
  }

  /* ---------- 本地缓存 ---------- */

  function setStorage(key, value) {
    return getBuildVersion().then(function (buildVersion) {
      var mt = miniTool();
      if (!isClientAtLeast(buildVersion, STORAGE_MIN_VERSION) || !mt ||
        typeof mt.setStorage !== 'function') {
        return false;
      }
      var data;
      try {
        data = JSON.stringify(value);
      } catch (error) {
        return false;
      }
      if (typeof data !== 'string') return false;
      return Promise.resolve(mt.setStorage({ key: key, data: data })).then(function (res) {
        return !!(res && res.errMsg === 'setStorage:ok');
      }, function () {
        return false;
      });
    });
  }

  function getStorage(key) {
    return getBuildVersion().then(function (buildVersion) {
      var mt = miniTool();
      if (!isClientAtLeast(buildVersion, STORAGE_MIN_VERSION) || !mt ||
        typeof mt.getStorage !== 'function') {
        return null;
      }
      return Promise.resolve(mt.getStorage({ key: key })).then(function (res) {
        if (!res || typeof res.data !== 'string' || !res.data) return null;
        try {
          return JSON.parse(res.data);
        } catch (error) {
          return null;
        }
      }, function () {
        return null;
      });
    });
  }

  /* ---------- 云存储（内测，客户端 9.51+） ---------- */

  var CLOUD_MIN_VERSION = 9510;
  var CLOUD_METHODS = ['addCloudStorage', 'queryCloudStorage', 'updateCloudStorage', 'removeCloudStorage'];

  function cloudClient() {
    return getBuildVersion().then(function (buildVersion) {
      var mt = miniTool();
      if (!isClientAtLeast(buildVersion, CLOUD_MIN_VERSION) || !mt) return null;
      for (var i = 0; i < CLOUD_METHODS.length; i++) {
        if (typeof mt[CLOUD_METHODS[i]] !== 'function') return null;
      }
      return mt;
    });
  }

  function cloudSupported() {
    return cloudClient().then(function (mt) {
      return !!mt;
    });
  }

  function cloudFail(error) {
    var code = error && error.errCode !== undefined && error.errCode !== null ? Number(error.errCode) : null;
    return {
      ok: false,
      code: code === 1006 ? 'CLOUD_UNAUTHORIZED' : 'CLOUD_FAILED',
      detail: errorText(error)
    };
  }

  function cloudUnavailable() {
    return { ok: false, code: 'CLOUD_UNAVAILABLE', detail: '' };
  }

  /* contents：对象数组。返回 { ok, data: [{ id, status }] }，逐项 status 需由调用方判断 */
  function cloudAdd(collection, contents) {
    return cloudClient().then(function (mt) {
      if (!mt) return cloudUnavailable();
      var items = contents.map(function (content) {
        return { content: content };
      });
      return Promise.resolve(mt.addCloudStorage({ collection: collection, items: items })).then(function (res) {
        return { ok: true, data: res && Array.isArray(res.data) ? res.data : [] };
      }, cloudFail);
    });
  }

  /* 返回 { ok, items: [{ id, collection, content }], hasMore }；读失败时 ok 为 false，不能当成“没有数据” */
  function cloudQuery(collection, limit) {
    return cloudClient().then(function (mt) {
      if (!mt) return cloudUnavailable();
      var options = { collection: collection };
      if (limit) options.limit = limit;
      return Promise.resolve(mt.queryCloudStorage(options)).then(function (res) {
        if (!res || !Array.isArray(res.items)) {
          return { ok: false, code: 'CLOUD_FAILED', detail: 'items missing' };
        }
        return { ok: true, items: res.items, hasMore: !!res.hasMore };
      }, cloudFail);
    });
  }

  /* rows：[{ id, content }]，整行覆盖，content 必须是完整对象 */
  function cloudUpdate(collection, rows) {
    return cloudClient().then(function (mt) {
      if (!mt) return cloudUnavailable();
      return Promise.resolve(mt.updateCloudStorage({ collection: collection, items: rows })).then(function (res) {
        return { ok: true, data: res && Array.isArray(res.data) ? res.data : [] };
      }, cloudFail);
    });
  }

  function cloudRemove(collection, ids) {
    return cloudClient().then(function (mt) {
      if (!mt) return cloudUnavailable();
      return Promise.resolve(mt.removeCloudStorage({ collection: collection, ids: ids })).then(function (res) {
        return { ok: true, data: res && Array.isArray(res.data) ? res.data : [] };
      }, cloudFail);
    });
  }

  /* ---------- 图片：存相册 / 发笔记 ---------- */

  function toFilePath(dataUrl) {
    var mt = miniTool();
    if (!mt || typeof mt.writeTempFile !== 'function') return Promise.resolve(dataUrl);
    return Promise.resolve(mt.writeTempFile({ data: dataUrl })).then(function (res) {
      return res && res.filePath ? res.filePath : dataUrl;
    }, function () {
      return dataUrl;
    });
  }

  function saveImage(dataUrl) {
    var mt = miniTool();
    if (!mt || typeof mt.saveImageToPhotosAlbum !== 'function') {
      return Promise.resolve({ ok: false, code: 'UNSUPPORTED' });
    }
    return toFilePath(dataUrl).then(function (filePath) {
      return Promise.resolve(mt.saveImageToPhotosAlbum({ filePath: filePath })).then(function () {
        return { ok: true };
      }, function (error) {
        return { ok: false, code: 'SAVE_FAILED', detail: errorText(error) };
      });
    });
  }

  function postNote(options) {
    var mt = miniTool();
    if (!mt || typeof mt.postNote !== 'function') {
      return Promise.resolve({ ok: false, code: 'UNSUPPORTED' });
    }
    return toFilePath(options.image).then(function (filePath) {
      return Promise.resolve(mt.postNote({
        title: options.title,
        content: options.content,
        pageType: 'photo_publish',
        mediaInfo: { image_resources: [{ url: filePath }] }
      })).then(function () {
        return { ok: true };
      }, function (error) {
        return { ok: false, code: 'POST_FAILED', detail: errorText(error) };
      });
    });
  }

  /* ---------- 赞赏 ---------- */

  function rewardSupported() {
    return getBuildVersion().then(function (buildVersion) {
      var mt = miniTool();
      return isClientAtLeast(buildVersion, REWARD_MIN_VERSION) && !!mt &&
        typeof mt.rewardAuthor === 'function';
    });
  }

  function reward() {
    var mt = miniTool();
    if (!mt || typeof mt.rewardAuthor !== 'function') {
      return Promise.resolve({ ok: false, code: 'UNSUPPORTED' });
    }
    return Promise.resolve(mt.rewardAuthor()).then(function () {
      return { ok: true };
    }, function (error) {
      return { ok: false, code: 'REWARD_FAILED', detail: errorText(error) };
    });
  }

  SV.xhs = {
    MODEL_ID: MODEL_ID,
    aiAvailable: aiAvailable,
    generateText: generateText,
    describeAIError: describeAIError,
    getBuildVersion: getBuildVersion,
    setStorage: setStorage,
    getStorage: getStorage,
    cloudSupported: cloudSupported,
    cloudAdd: cloudAdd,
    cloudQuery: cloudQuery,
    cloudUpdate: cloudUpdate,
    cloudRemove: cloudRemove,
    saveImage: saveImage,
    postNote: postNote,
    reward: reward,
    rewardSupported: rewardSupported
  };
}(window));
