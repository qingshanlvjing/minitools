/*
 * 一句话出图 · 主流程：输入一句话 → AI 或本地规则生成规格 → 渲染 → 调整 → 导出。
 */
(function (global) {
  'use strict';

  var SV = global.SV = global.SV || {};
  var doc = global.document;

  var STORAGE_KEY = 'sentenceviz-history-v1';
  var HISTORY_LIMIT = 20;
  var CLOUD_COLLECTION = 'works';
  var VENDOR = {
    chart: './js/vendor/echarts.bundle.js',
    scene: './js/vendor/three.bundle.js'
  };
  var SINGLE_SERIES_TYPES = ['pie', 'funnel', 'gauge'];
  var PLACEHOLDERS = {
    chart: '例如：2024 年各月奶茶消费，1 月 120、2 月 200、3 月 160',
    scene: '例如：一个金色的旋转立方体，周围 5 个蓝色小球环绕'
  };

  var el = {};
  var loaders = {};
  var toastTimer = 0;
  var titleTimer = 0;
  var resizeTimer = 0;
  var sizeTimer = 0;
  var lastSize = '';

  var state = {
    mode: 'chart',
    spec: null,
    sentence: '',
    source: '',
    variant: 0,
    busy: false,
    aiState: 'probing',
    aiNote: '',
    history: [],
    entry: null
  };

  function byId(id) {
    return doc.getElementById(id);
  }

  function each(list, fn) {
    Array.prototype.forEach.call(list, fn);
  }

  function toast(message) {
    el.toast.textContent = message;
    el.toast.classList.add('is-on');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.toast.classList.remove('is-on');
    }, 2400);
  }

  function currentSize() {
    return el.stageBox.clientWidth + 'x' + el.stageBox.clientHeight;
  }

  function syncSize() {
    var key = currentSize();
    if (key === lastSize) return;
    lastSize = key;
    if (!state.spec) return;
    if (state.spec.kind === 'scene') SV.scene.resize();
    else SV.chart.resize();
  }

  function startSizeWatch() {
    if (sizeTimer) return;
    sizeTimer = setInterval(function () {
      if (!doc.hidden) syncSize();
    }, 500);
  }

  function stopSizeWatch() {
    if (!sizeTimer) return;
    clearInterval(sizeTimer);
    sizeTimer = 0;
  }

  function setTip(text) {
    el.stageTip.textContent = text;
  }

  function isSingleSeries(type) {
    return SINGLE_SERIES_TYPES.indexOf(type) >= 0;
  }

  function clone(value) {
    try {
      return JSON.parse(JSON.stringify(value));
    } catch (error) {
      return null;
    }
  }

  /* ---------- 渲染库按需加载 ---------- */

  function loadScript(src) {
    if (loaders[src]) return loaders[src];
    loaders[src] = new Promise(function (resolve, reject) {
      var script = doc.createElement('script');
      script.src = src;
      script.onload = function () {
        resolve(true);
      };
      script.onerror = function () {
        delete loaders[src];
        reject(new Error('load failed: ' + src));
      };
      doc.head.appendChild(script);
    });
    return loaders[src];
  }

  function ensureLib(mode) {
    if (mode === 'chart') {
      if (SV.chart.ready()) return Promise.resolve(true);
      return loadScript(VENDOR.chart).then(function () {
        SV.chart.mount(el.chartWrap);
        return SV.chart.ready();
      });
    }
    if (global.THREE) return Promise.resolve(true);
    return loadScript(VENDOR.scene).then(function () {
      return !!global.THREE;
    });
  }

  /* ---------- 状态显示 ---------- */

  function renderAiState() {
    var text;
    var cls = '';
    if (state.aiState === 'probing') {
      text = '正在检测 AI 能力…';
    } else if (state.aiState === 'ready') {
      text = 'AI 已接入 · 平台模型';
      cls = 'is-ok';
    } else {
      text = (state.aiNote || 'AI 暂不可用') + ' · 已用本地规则';
      cls = 'is-warn';
    }
    el.aiState.textContent = text;
    el.aiState.className = 'ai-state' + (cls ? ' ' + cls : '');
  }

  function renderBadge() {
    if (!state.spec) {
      el.badge.hidden = true;
      return;
    }
    el.badge.hidden = false;
    el.badge.textContent = state.source === 'ai' ? 'AI 生成' : '本地规则生成';
  }

  function renderControls() {
    var spec = state.spec;
    if (!spec) return;
    if (spec.kind === 'chart') {
      each(el.typeSeg.querySelectorAll('.seg-btn'), function (button) {
        button.classList.toggle('is-active', button.getAttribute('data-type') === spec.chartType);
      });
      if (doc.activeElement !== el.titleInput) {
        el.titleInput.value = spec.title;
      }
    } else {
      each(el.bgSeg.querySelectorAll('.seg-btn'), function (button) {
        button.classList.toggle('is-active', button.getAttribute('data-bg') === spec.background);
      });
    }
  }

  function renderHistory() {
    el.history.textContent = '';
    if (!state.history.length) {
      el.historyCard.hidden = true;
      return;
    }
    el.historyCard.hidden = false;
    state.history.forEach(function (entry, index) {
      var chip = doc.createElement('button');
      chip.type = 'button';
      chip.className = 'chip';
      chip.textContent = (entry.mode === 'scene' ? '3D · ' : '图 · ') + (entry.spec && entry.spec.title ? entry.spec.title : '未命名');
      chip.setAttribute('data-index', String(index));
      el.history.appendChild(chip);
    });
  }

  function renderActions() {
    var has = !!state.spec;
    el.btnSave.disabled = !has;
    el.btnPost.disabled = !has;
    el.btnAgain.disabled = !has || state.busy;
  }

  /* ---------- 一句话结论 ---------- */

  function formatValue(value) {
    return String(Math.round(value * 100) / 100);
  }

  /* 没有 AI 结论、或数据被手动改过时，按当前数据现算一句结论 */
  function localInsight(spec) {
    if (!spec || spec.kind !== 'chart') return '';
    var unit = spec.unit || '';
    var categories = spec.categories;
    var values = spec.series[0].values;
    var i;
    if (spec.chartType === 'gauge') {
      return (categories[0] || '当前值') + ' ' + formatValue(values[0] || 0) + unit;
    }
    var maxIndex = 0;
    var minIndex = 0;
    for (i = 1; i < values.length; i++) {
      if (values[i] > values[maxIndex]) maxIndex = i;
      if (values[i] < values[minIndex]) minIndex = i;
    }
    if (maxIndex === minIndex) return '';
    if (spec.chartType === 'pie') {
      var total = 0;
      for (i = 0; i < values.length; i++) {
        if (values[i] > 0) total += values[i];
      }
      var percent = total > 0 ? Math.round(values[maxIndex] / total * 100) : 0;
      return categories[maxIndex] + '占比最高，约 ' + percent + '%';
    }
    var text = categories[maxIndex] + '最高（' + formatValue(values[maxIndex]) + unit + '），' +
      categories[minIndex] + '最低（' + formatValue(values[minIndex]) + unit + '）';
    if (spec.chartType === 'line' && values.length > 2) {
      var last = values[values.length - 1];
      text = '整体' + (last > values[0] ? '上升' : (last < values[0] ? '下降' : '持平')) + '，' + text;
    }
    return text.length > 30 ? text.slice(0, 30) : text;
  }

  function renderInsight() {
    var text = state.spec && state.spec.kind === 'chart' ? (state.spec.insight || '') : '';
    el.insight.hidden = !text;
    el.insight.textContent = text ? '结论：' + text : '';
  }

  function resetStage() {
    state.spec = null;
    state.source = '';
    state.entry = null;
    el.empty.hidden = false;
    el.chartWrap.hidden = true;
    var canvas = byId('sceneCanvas');
    if (canvas) canvas.hidden = true;
    el.panel.hidden = true;
    el.btnPause.hidden = true;
    SV.scene.setActive(false);
    renderBadge();
    renderActions();
    renderInsight();
    setTip('生成后会显示在这里');
  }

  function showStage(mode) {
    el.empty.hidden = true;
    el.chartWrap.hidden = mode !== 'chart';
    var canvas = byId('sceneCanvas');
    if (canvas) canvas.hidden = mode !== 'scene';
    el.panel.hidden = false;
    el.panelChart.hidden = mode !== 'chart';
    el.panelScene.hidden = mode !== 'scene';
    el.btnPause.hidden = mode !== 'scene';
    SV.scene.setActive(mode === 'scene');
    if (mode === 'scene') {
      SV.scene.resize();
    } else {
      SV.chart.resize();
    }
  }

  /* ---------- 模式切换 ---------- */

  function setMode(mode) {
    state.mode = mode;
    el.tabChart.classList.toggle('is-active', mode === 'chart');
    el.tabScene.classList.toggle('is-active', mode === 'scene');
    el.tabChart.setAttribute('aria-selected', mode === 'chart' ? 'true' : 'false');
    el.tabScene.setAttribute('aria-selected', mode === 'scene' ? 'true' : 'false');
    each(el.examples.querySelectorAll('.chip'), function (chip) {
      chip.hidden = chip.getAttribute('data-mode') !== mode;
    });
    el.prompt.placeholder = PLACEHOLDERS[mode];
    SV.scene.setActive(mode === 'scene' && !!state.spec && state.spec.kind === 'scene');
    if (!state.spec || (state.spec.kind === 'scene') !== (mode === 'scene')) {
      resetStage();
    }
  }

  /* ---------- 生成 ---------- */

  /* AI 生成规格；第一次输出不合规时让模型按同一句话重写一次，避免直接退回本地规则 */
  function requestSpec(mode, sentence, variant, prevSpec) {
    return SV.xhs.generateText(SV.ai.buildMessages(mode, sentence, variant, prevSpec), {
      maxTokens: 1400,
      temperature: variant > 0 ? 0.9 : 0.3
    }).then(function (res) {
      if (!res.ok) {
        return { spec: null, code: res.code, note: SV.xhs.describeAIError(res.code) };
      }
      var parsed = SV.ai.parseSpec(mode, res.text);
      if (parsed.spec) return { spec: parsed.spec, note: '' };
      el.aiState.textContent = 'AI 正在重新整理…';
      return SV.xhs.generateText(SV.ai.buildRepairMessages(mode, sentence), {
        maxTokens: 1400,
        temperature: 0.1
      }).then(function (retry) {
        if (!retry.ok) {
          return { spec: null, code: retry.code, note: SV.xhs.describeAIError(retry.code) };
        }
        var again = SV.ai.parseSpec(mode, retry.text);
        if (again.spec) return { spec: again.spec, note: '' };
        return { spec: null, code: '', note: 'AI 返回的内容无法解析' };
      });
    });
  }

  function generate(isVariant) {
    var sentence = el.prompt.value.replace(/^\s+|\s+$/g, '');
    if (!sentence) {
      toast('先写一句话吧');
      return;
    }
    if (state.busy) return;

    state.busy = true;
    state.sentence = sentence;
    state.variant = isVariant ? state.variant + 1 : 0;
    el.btnGenerate.disabled = true;
    renderActions();
    setTip('正在生成…');

    var mode = state.mode;
    var chain;

    if (SV.xhs.aiAvailable() && state.aiState !== 'off') {
      el.aiState.textContent = 'AI 正在生成…';
      chain = requestSpec(mode, sentence, state.variant, state.spec).then(function (outcome) {
        if (outcome.spec) return { spec: outcome.spec, note: '' };
        if (outcome.code === 'AI_NOT_ALLOWED' || outcome.code === 'AI_UNAVAILABLE' ||
          outcome.code === 'AI_QUOTA_EXCEEDED') {
          state.aiState = 'off';
          state.aiNote = SV.xhs.describeAIError(outcome.code);
        }
        return { spec: null, note: outcome.note };
      });
    } else {
      chain = Promise.resolve({
        spec: null,
        note: state.aiState === 'off' ? state.aiNote : '当前环境没有 AI 能力'
      });
    }

    chain.then(function (outcome) {
      var spec = outcome.spec;
      var source = 'ai';
      if (!spec) {
        spec = SV.ai.sanitize(mode, SV.fallback.build(mode, sentence, state.variant), 'local');
        source = 'local';
      }
      return ensureLib(mode).then(function (ok) {
        if (!ok) {
          toast('渲染库加载失败，请重试');
          return;
        }
        applySpec(spec, source, sentence);
        if (outcome.note) {
          toast(outcome.note + '，已改用本地规则');
        }
      });
    }).catch(function () {
      toast('生成失败，请重试');
    }).then(function () {
      state.busy = false;
      el.btnGenerate.disabled = false;
      renderAiState();
      renderActions();
    });
  }

  function applySpec(spec, source, sentence, existingEntry) {
    state.spec = spec;
    state.source = source;
    state.sentence = sentence || '';
    if (spec.kind === 'chart' && !spec.insight) {
      spec.insight = localInsight(spec);
    }

    var mode = spec.kind === 'scene' ? 'scene' : 'chart';
    if (mode !== state.mode) {
      setMode(mode);
    }
    showStage(mode);

    if (mode === 'chart') {
      SV.chart.render(spec);
      setTip(spec.note ? spec.note + ' · 点「改数据」可手动调整' : '点「改数据」可手动调整');
    } else {
      var result = SV.scene.render(spec);
      if (!result.ok) {
        resetStage();
        toast('当前设备无法显示 3D 场景');
        return;
      }
      el.btnPause.textContent = SV.scene.isPaused() ? '继续' : '暂停';
      setTip(result.mode === '2d'
        ? '当前设备不支持 3D，已切换为 2D 简版'
        : '拖动旋转，双指缩放 · ' + (spec.note || ''));
    }

    renderBadge();
    renderControls();
    renderActions();
    renderInsight();
    lastSize = currentSize();
    if (existingEntry) {
      state.entry = existingEntry;
    } else {
      pushHistory();
    }
  }

  function pushHistory() {
    var spec = clone(state.spec);
    if (!spec) return;
    var mode = spec.kind === 'scene' ? 'scene' : 'chart';
    var entry = {
      uid: makeUid(),
      mode: mode,
      sentence: state.sentence,
      spec: spec,
      source: state.source,
      time: Date.now()
    };
    var stale = state.history.filter(function (item) {
      return item.sentence === entry.sentence && item.mode === entry.mode;
    });
    state.history = state.history.filter(function (item) {
      return !(item.sentence === entry.sentence && item.mode === entry.mode);
    });
    stale.forEach(cloudRemoveEntry);
    state.history.unshift(entry);
    if (state.history.length > HISTORY_LIMIT) {
      state.history.length = HISTORY_LIMIT;
    }
    state.entry = entry;
    renderHistory();
    persistHistory();
    cloudAddEntry(entry);
  }

  /* ---------- 云同步：作品存到平台云存储，同账号换设备可恢复 ---------- */

  var cloud = {
    supported: false,
    unauthorized: false,
    busy: false,
    failed: false
  };

  function makeUid() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }

  function entryKey(entry) {
    return entry.uid || (entry.mode + '|' + entry.sentence + '|' + entry.time);
  }

  function persistHistory() {
    SV.xhs.setStorage(STORAGE_KEY, state.history);
  }

  function cloudContent(entry) {
    return {
      v: 1,
      uid: entry.uid || '',
      mode: entry.mode,
      sentence: entry.sentence,
      spec: entry.spec,
      source: entry.source,
      time: entry.time
    };
  }

  function fromCloudItem(item) {
    if (!item || !item.id || !item.content || typeof item.content !== 'object') return null;
    var content = item.content;
    if (!content.spec || typeof content.spec !== 'object') return null;
    var mode = content.mode === 'scene' ? 'scene' : 'chart';
    var source = content.source === 'local' ? 'local' : 'ai';
    var spec = SV.ai.sanitize(mode, content.spec, source);
    if (mode === 'chart' && !spec.insight) {
      spec.insight = localInsight(spec);
    }
    var time = Number(content.time);
    return {
      id: item.id,
      uid: typeof content.uid === 'string' ? content.uid : '',
      mode: mode,
      sentence: SV.ai.cleanText(content.sentence, 200, ''),
      spec: spec,
      source: source,
      time: isFinite(time) && time > 0 ? time : Date.now()
    };
  }

  function renderCloudState() {
    var text;
    if (!cloud.supported) {
      text = '作品只保存在这台手机';
    } else if (cloud.unauthorized) {
      text = '云同步未开启，作品只保存在这台手机';
    } else if (cloud.busy) {
      text = '正在同步到云端…';
    } else if (cloud.failed) {
      text = '云同步没成功，下次生成时会再试';
    } else {
      text = '已同步到云端，换手机也能找回 · 只同步数据和文字，不上传图片';
    }
    el.cloudState.textContent = text;
  }

  function markCloudResult(res) {
    if (res.ok) {
      cloud.failed = false;
      return true;
    }
    if (res.code === 'CLOUD_UNAUTHORIZED') {
      cloud.unauthorized = true;
    } else if (res.code !== 'CLOUD_UNAVAILABLE') {
      cloud.failed = true;
    }
    return false;
  }

  function cloudAddEntry(entry) {
    if (!cloud.supported || cloud.unauthorized) return;
    cloud.busy = true;
    renderCloudState();
    SV.xhs.cloudAdd(CLOUD_COLLECTION, [cloudContent(entry)]).then(function (res) {
      cloud.busy = false;
      if (!markCloudResult(res)) {
        renderCloudState();
        return;
      }
      var first = res.data && res.data[0];
      if (first && first.status === 'SUCCESS' && first.id) {
        entry.id = first.id;
        persistHistory();
      } else {
        cloud.failed = true;
      }
      renderCloudState();
    });
  }

  function cloudUpdateEntry(entry) {
    if (!cloud.supported || cloud.unauthorized || !entry || !entry.id) return;
    SV.xhs.cloudUpdate(CLOUD_COLLECTION, [{ id: entry.id, content: cloudContent(entry) }]).then(function (res) {
      if (!markCloudResult(res)) {
        renderCloudState();
        return;
      }
      var first = res.data && res.data[0];
      cloud.failed = !(first && first.status === 'SUCCESS');
      renderCloudState();
    });
  }

  function cloudRemoveEntry(entry) {
    if (!cloud.supported || cloud.unauthorized || !entry || !entry.id) return;
    SV.xhs.cloudRemove(CLOUD_COLLECTION, [entry.id]);
  }

  /* 启动时把云端作品并入本地列表：本地已有的不覆盖，只补上云端 id */
  function loadCloud() {
    if (!cloud.supported || cloud.unauthorized) return;
    cloud.busy = true;
    renderCloudState();
    SV.xhs.cloudQuery(CLOUD_COLLECTION, HISTORY_LIMIT).then(function (res) {
      cloud.busy = false;
      if (!markCloudResult(res)) {
        renderCloudState();
        return;
      }
      var byKey = {};
      state.history.forEach(function (entry) {
        byKey[entryKey(entry)] = entry;
      });
      res.items.forEach(function (item) {
        var entry = fromCloudItem(item);
        if (!entry) return;
        var key = entryKey(entry);
        if (byKey[key]) {
          byKey[key].id = entry.id;
        } else {
          byKey[key] = entry;
        }
      });
      state.history = Object.keys(byKey).map(function (key) {
        return byKey[key];
      }).sort(function (a, b) {
        return (b.time || 0) - (a.time || 0);
      }).slice(0, HISTORY_LIMIT);
      renderHistory();
      persistHistory();
      renderCloudState();
    });
  }

  /* 手动调整（改数据、换类型、改标题、换背景）后，把当前作品回写到本地与云端 */
  function updateCurrentEntry() {
    var entry = state.entry;
    if (!entry || !state.spec) return;
    entry.spec = clone(state.spec);
    entry.source = state.source;
    renderHistory();
    persistHistory();
    cloudUpdateEntry(entry);
  }

  /* ---------- 导出 ---------- */

  function currentImage() {
    if (!state.spec) return null;
    if (state.spec.kind === 'scene') return SV.scene.exportPng();
    return SV.chart.exportPng(state.spec);
  }

  function postNote() {
    var url = currentImage();
    if (!url) {
      toast('导出失败，请重试');
      return;
    }
    var title = state.spec.title || '一句话出图';
    var content = '我用「一句话出图」生成了一张图：' + state.sentence;
    SV.xhs.postNote({ title: title, content: content, image: url }).then(function (res) {
      if (res.ok) {
        toast('已打开发布页');
      } else if (res.code === 'UNSUPPORTED') {
        toast('需在小红书 App 内打开才能发笔记');
      } else {
        toast('打开发布页失败');
      }
    });
  }

  /* ---------- 数据编辑 ---------- */

  function parseNumber(text, fallback) {
    var cleaned = String(text).replace(/[^0-9.\-]/g, '');
    if (!cleaned) return fallback;
    var number = Number(cleaned);
    return isFinite(number) ? number : fallback;
  }

  function createCell(type, value, role, index, series) {
    var input = doc.createElement('input');
    input.type = 'text';
    input.className = 'data-cell';
    input.value = value;
    if (type === 'category') {
      input.maxLength = 10;
    } else {
      input.setAttribute('inputmode', 'decimal');
    }
    input.setAttribute('data-role', role);
    input.setAttribute('data-index', String(index));
    if (series !== undefined) input.setAttribute('data-series', String(series));
    return input;
  }

  function renderDataRows() {
    var spec = state.spec;
    if (!spec || spec.kind !== 'chart') return;
    var seriesCount = isSingleSeries(spec.chartType) ? 1 : spec.series.length;

    el.dataHead.textContent = '';
    var headTexts = ['类别'];
    for (var s = 0; s < seriesCount; s++) {
      headTexts.push(spec.series[s].name);
    }
    headTexts.forEach(function (text) {
      var cell = doc.createElement('div');
      cell.className = 'data-cell';
      cell.textContent = text;
      el.dataHead.appendChild(cell);
    });

    el.dataRows.textContent = '';
    spec.categories.forEach(function (name, index) {
      var row = doc.createElement('div');
      row.className = 'data-row';
      row.appendChild(createCell('category', name, 'category', index));
      for (var k = 0; k < seriesCount; k++) {
        row.appendChild(createCell('value', String(spec.series[k].values[index]), 'value', index, k));
      }
      var remove = doc.createElement('button');
      remove.type = 'button';
      remove.className = 'data-del';
      remove.textContent = '×';
      remove.setAttribute('data-index', String(index));
      remove.setAttribute('aria-label', '删除这一行');
      row.appendChild(remove);
      el.dataRows.appendChild(row);
    });
  }

  function openDataModal() {
    if (!state.spec || state.spec.kind !== 'chart') return;
    renderDataRows();
    el.dataModal.hidden = false;
  }

  function closeDataModal() {
    el.dataModal.hidden = true;
  }

  function addDataRow() {
    var spec = state.spec;
    if (!spec) return;
    if (spec.categories.length >= 12) {
      toast('最多 12 行');
      return;
    }
    var index = spec.categories.length + 1;
    spec.categories.push('类别' + index);
    spec.series.forEach(function (item) {
      item.values.push(0);
    });
    renderDataRows();
  }

  function removeDataRow(index) {
    var spec = state.spec;
    if (!spec) return;
    if (spec.categories.length <= 2) {
      toast('至少保留两行');
      return;
    }
    spec.categories.splice(index, 1);
    spec.series.forEach(function (item) {
      item.values.splice(index, 1);
    });
    renderDataRows();
  }

  function applyData() {
    var spec = state.spec;
    if (!spec) return;
    var rows = el.dataRows.querySelectorAll('.data-row');
    var categories = [];
    var values = [];
    var i;
    for (i = 0; i < spec.series.length; i++) {
      values.push([]);
    }
    for (var r = 0; r < rows.length; r++) {
      var categoryInput = rows[r].querySelector('[data-role="category"]');
      categories.push(SV.ai.cleanText(categoryInput.value, 10, '类别' + (r + 1)));
      var inputs = rows[r].querySelectorAll('[data-role="value"]');
      for (var k = 0; k < inputs.length; k++) {
        var seriesIndex = Number(inputs[k].getAttribute('data-series'));
        values[seriesIndex].push(parseNumber(inputs[k].value, spec.series[seriesIndex].values[r]));
      }
    }
    if (categories.length < 2) {
      toast('至少保留两行');
      return;
    }
    spec.categories = categories;
    for (i = 0; i < spec.series.length; i++) {
      if (values[i].length === categories.length) {
        spec.series[i].values = values[i];
      }
    }
    if (spec.note.indexOf('示例') >= 0) {
      spec.note = '数据已手动调整';
    }
    spec.insight = localInsight(spec);
    closeDataModal();
    SV.chart.render(spec);
    setTip(spec.note + ' · 点「改数据」可手动调整');
    renderControls();
    renderInsight();
    updateCurrentEntry();
  }

  /* ---------- 事件绑定 ---------- */

  function bindEvents() {
    el.tabChart.addEventListener('click', function () {
      setMode('chart');
    });
    el.tabScene.addEventListener('click', function () {
      setMode('scene');
      ensureLib('scene').catch(function () {
        /* 预加载失败不阻塞，生成时会再试并提示 */
      });
    });

    el.btnGenerate.addEventListener('click', function () {
      generate(false);
    });
    el.btnAgain.addEventListener('click', function () {
      generate(true);
    });
    // 相册写入必须直接发生在点击回调里（平台安全检测的要求），所以不抽成独立函数
    el.btnSave.addEventListener('click', function () {
      var url = currentImage();
      if (!url) {
        toast('导出失败，请重试');
        return;
      }
      var mt = SV.xhs.bridge();
      if (!mt || typeof mt.saveImageToPhotosAlbum !== 'function') {
        toast('需在小红书 App 内打开才能保存');
        return;
      }
      var pending;
      try {
        pending = mt.saveImageToPhotosAlbum({ filePath: url });
      } catch (error) {
        toast('保存失败，请检查相册权限');
        return;
      }
      Promise.resolve(pending).then(function () {
        toast('已保存到相册');
      }, function () {
        toast('保存失败，请检查相册权限');
      });
    });
    el.btnPost.addEventListener('click', postNote);

    el.prompt.addEventListener('keydown', function (event) {
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
        event.preventDefault();
        generate(false);
      }
    });

    el.examples.addEventListener('click', function (event) {
      var chip = event.target.closest ? event.target.closest('.chip') : null;
      if (!chip) return;
      el.prompt.value = chip.textContent;
      el.prompt.focus();
    });

    el.typeSeg.addEventListener('click', function (event) {
      var button = event.target.closest ? event.target.closest('.seg-btn') : null;
      if (!button || !state.spec || state.spec.kind !== 'chart') return;
      state.spec.chartType = button.getAttribute('data-type');
      state.spec.insight = localInsight(state.spec);
      SV.chart.render(state.spec);
      renderControls();
      renderInsight();
      updateCurrentEntry();
    });

    el.titleInput.addEventListener('input', function () {
      if (!state.spec || state.spec.kind !== 'chart') return;
      state.spec.title = SV.ai.cleanText(el.titleInput.value, 16, '未命名图表');
      if (titleTimer) clearTimeout(titleTimer);
      titleTimer = setTimeout(function () {
        if (!state.spec) return;
        SV.chart.render(state.spec);
        updateCurrentEntry();
      }, 220);
    });

    el.btnEditData.addEventListener('click', openDataModal);
    el.btnCloseModal.addEventListener('click', closeDataModal);
    el.btnAddRow.addEventListener('click', addDataRow);
    el.btnApplyData.addEventListener('click', applyData);
    el.dataRows.addEventListener('click', function (event) {
      var button = event.target.closest ? event.target.closest('.data-del') : null;
      if (!button) return;
      removeDataRow(Number(button.getAttribute('data-index')));
    });
    el.dataModal.addEventListener('click', function (event) {
      if (event.target === el.dataModal) closeDataModal();
    });

    el.speed.addEventListener('input', function () {
      var value = Number(el.speed.value) / 100;
      el.speedVal.textContent = value.toFixed(1) + '×';
      SV.scene.setSpeed(value);
    });
    el.bgSeg.addEventListener('click', function (event) {
      var button = event.target.closest ? event.target.closest('.seg-btn') : null;
      if (!button || !state.spec || state.spec.kind !== 'scene') return;
      var color = button.getAttribute('data-bg');
      state.spec.background = color;
      SV.scene.setBackground(color);
      renderControls();
      updateCurrentEntry();
    });
    el.btnResetView.addEventListener('click', function () {
      SV.scene.resetView();
    });
    el.btnPause.addEventListener('click', function () {
      var paused = !SV.scene.isPaused();
      SV.scene.setPaused(paused);
      el.btnPause.textContent = paused ? '继续' : '暂停';
    });

    el.btnReward.addEventListener('click', function () {
      SV.xhs.reward().then(function (res) {
        if (!res.ok) toast('赞赏暂不可用');
      });
    });

    el.history.addEventListener('click', function (event) {
      var chip = event.target.closest ? event.target.closest('.chip') : null;
      if (!chip) return;
      var entry = state.history[Number(chip.getAttribute('data-index'))];
      if (!entry || !entry.spec) return;
      var spec = clone(entry.spec);
      if (!spec) return;
      el.prompt.value = entry.sentence || '';
      ensureLib(entry.mode === 'scene' ? 'scene' : 'chart').then(function (ok) {
        if (!ok) {
          toast('渲染库加载失败，请重试');
          return;
        }
        applySpec(spec, entry.source || 'local', entry.sentence || '', entry);
      });
    });

    global.addEventListener('resize', function () {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(syncSize, 120);
    });
    doc.addEventListener('visibilitychange', function () {
      if (doc.hidden) {
        stopSizeWatch();
      } else {
        startSizeWatch();
        syncSize();
      }
    });
  }

  /* ---------- 启动 ---------- */

  function init() {
    el = {
      tabChart: byId('tabChart'),
      tabScene: byId('tabScene'),
      prompt: byId('prompt'),
      aiState: byId('aiState'),
      btnGenerate: byId('btnGenerate'),
      examples: byId('examples'),
      stageBox: byId('stageBox'),
      empty: byId('empty'),
      chartWrap: byId('chartWrap'),
      badge: byId('badge'),
      btnPause: byId('btnPause'),
      stageTip: byId('stageTip'),
      insight: byId('insight'),
      panel: byId('panel'),
      panelChart: byId('panelChart'),
      panelScene: byId('panelScene'),
      typeSeg: byId('typeSeg'),
      titleInput: byId('titleInput'),
      btnEditData: byId('btnEditData'),
      speed: byId('speed'),
      speedVal: byId('speedVal'),
      bgSeg: byId('bgSeg'),
      btnResetView: byId('btnResetView'),
      historyCard: byId('historyCard'),
      cloudState: byId('cloudState'),
      history: byId('history'),
      btnSave: byId('btnSave'),
      btnPost: byId('btnPost'),
      btnAgain: byId('btnAgain'),
      btnReward: byId('btnReward'),
      toast: byId('toast'),
      dataModal: byId('dataModal'),
      dataHead: byId('dataHead'),
      dataRows: byId('dataRows'),
      btnCloseModal: byId('btnCloseModal'),
      btnAddRow: byId('btnAddRow'),
      btnApplyData: byId('btnApplyData')
    };

    SV.chart.mount(el.chartWrap);
    SV.scene.mount(byId('sceneCanvas'));
    SV.scene.setStatusHandler(function (status) {
      if (status === 'lost') toast('3D 画面被系统回收，正在恢复…');
      if (status === 'restored') toast('3D 画面已恢复');
    });

    bindEvents();
    setMode('chart');
    startSizeWatch();

    if (SV.xhs.aiAvailable()) {
      state.aiState = 'ready';
    } else {
      state.aiState = 'off';
      state.aiNote = '当前环境没有 AI 能力';
    }
    renderAiState();

    SV.xhs.rewardSupported().then(function (ok) {
      el.btnReward.hidden = !ok;
    });

    renderCloudState();
    SV.xhs.getStorage(STORAGE_KEY).then(function (list) {
      if (Array.isArray(list)) {
        state.history = list.slice(0, HISTORY_LIMIT);
        renderHistory();
      }
      return SV.xhs.cloudSupported();
    }).then(function (ok) {
      cloud.supported = !!ok;
      renderCloudState();
      if (cloud.supported) loadCloud();
    });

    setTimeout(function () {
      ensureLib('chart').catch(function () {
        /* 预加载失败不阻塞，生成时会再试并提示 */
      });
    }, 80);
  }

  if (doc.readyState === 'loading') {
    doc.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
}(window));
