/*
 * 图表渲染：把清洗后的图表规格转成 ECharts 配置，并提供导出图片。
 * 导出时用离屏容器单独渲染一张 720×540（2 倍像素）的大图，不影响当前预览。
 */
(function (global) {
  'use strict';

  var SV = global.SV = global.SV || {};

  var PALETTE = ['#ff2442', '#3b82f6', '#ffb020', '#10b981', '#8b5cf6', '#f97316'];
  var EXPORT_WIDTH = 720;
  var EXPORT_HEIGHT = 540;

  var instance = null;
  var container = null;

  function ready() {
    return !!(global.echarts && typeof global.echarts.init === 'function');
  }

  function mount(element) {
    container = element;
  }

  function ensure() {
    if (instance) return instance;
    if (!ready() || !container) return null;
    instance = global.echarts.init(container, null, { renderer: 'canvas' });
    return instance;
  }

  function legendStyle() {
    return {
      bottom: 6,
      type: 'scroll',
      itemWidth: 12,
      itemHeight: 8,
      textStyle: { fontSize: 11, color: '#5b616b' }
    };
  }

  function buildOption(spec, forExport) {
    var type = spec.chartType;
    var categories = spec.categories;
    var series = spec.series;
    var unit = spec.unit ? ' ' + spec.unit : '';
    var subLines = [];
    if (spec.note) subLines.push(spec.note);
    if (forExport && spec.insight) subLines.push('结论：' + spec.insight);
    var headLines = subLines.length;
    var i;

    var option = {
      backgroundColor: '#ffffff',
      color: PALETTE,
      animation: true,
      animationDuration: 450,
      title: {
        text: spec.title,
        subtext: subLines.join('\n'),
        left: 'center',
        top: 10,
        itemGap: 4,
        textStyle: { fontSize: 16, fontWeight: 600, color: '#1f2126' },
        subtextStyle: { fontSize: 11, color: '#8a8f99' }
      },
      tooltip: { trigger: 'axis', confine: true, textStyle: { fontSize: 12 } }
    };

    if (type === 'pie') {
      option.tooltip = {
        trigger: 'item',
        confine: true,
        formatter: '{b}：{c}' + unit + '（{d}%）',
        textStyle: { fontSize: 12 }
      };
      option.legend = legendStyle();
      option.series = [{
        name: series[0].name,
        type: 'pie',
        radius: ['38%', '62%'],
        center: ['50%', '58%'],
        avoidLabelOverlap: true,
        itemStyle: { borderColor: '#ffffff', borderWidth: 2 },
        label: { fontSize: 11, color: '#5b616b', formatter: '{b} {d}%' },
        data: categories.map(function (name, index) {
          return { name: name, value: series[0].values[index] };
        })
      }];
      return option;
    }

    if (type === 'radar') {
      var maxValue = 0;
      series.forEach(function (item) {
        item.values.forEach(function (value) {
          if (value > maxValue) maxValue = value;
        });
      });
      var max = maxValue > 0 ? Math.ceil(maxValue * 1.2) : 100;
      option.tooltip = { trigger: 'item', confine: true, textStyle: { fontSize: 12 } };
      option.radar = {
        center: ['50%', '60%'],
        radius: '54%',
        indicator: categories.map(function (name) {
          return { name: name, max: max };
        }),
        axisName: { fontSize: 11, color: '#5b616b' },
        splitLine: { lineStyle: { color: '#e5e7eb' } },
        splitArea: { areaStyle: { color: ['#ffffff', '#fafbfc'] } }
      };
      if (series.length > 1) option.legend = legendStyle();
      option.series = [{
        type: 'radar',
        symbolSize: 5,
        lineStyle: { width: 2 },
        areaStyle: { opacity: 0.18 },
        data: series.map(function (item) {
          return { name: item.name, value: item.values };
        })
      }];
      return option;
    }

    if (type === 'funnel') {
      var funnelData = categories.map(function (name, index) {
        return { name: name, value: series[0].values[index] };
      }).sort(function (a, b) {
        return b.value - a.value;
      });
      option.tooltip = {
        trigger: 'item',
        confine: true,
        formatter: '{b}：{c}' + unit,
        textStyle: { fontSize: 12 }
      };
      option.legend = legendStyle();
      option.series = [{
        type: 'funnel',
        left: '8%',
        top: headLines >= 2 ? 92 : (headLines === 1 ? 76 : 62),
        bottom: 40,
        width: '84%',
        sort: 'descending',
        gap: 3,
        label: { show: true, position: 'inside', fontSize: 11, color: '#ffffff', formatter: '{b} {c}' },
        itemStyle: { borderColor: '#ffffff', borderWidth: 1 },
        data: funnelData
      }];
      return option;
    }

    if (type === 'gauge') {
      var value = series[0].values[0] || 0;
      var gaugeMax = spec.unit === '%' ? 100 : Math.max(Math.ceil(Math.abs(value) * 1.25), 1);
      option.tooltip = { show: false };
      option.series = [{
        type: 'gauge',
        startAngle: 210,
        endAngle: -30,
        min: 0,
        max: gaugeMax,
        radius: '78%',
        center: ['50%', '60%'],
        progress: { show: true, width: 14 },
        axisLine: { lineStyle: { width: 14, color: [[1, '#f0f1f4']] } },
        axisTick: { show: false },
        splitLine: { show: false },
        axisLabel: { fontSize: 10, color: '#8a8f99', distance: 14 },
        pointer: { width: 4, length: '58%' },
        itemStyle: { color: PALETTE[0] },
        title: { fontSize: 12, color: '#5b616b', offsetCenter: [0, '72%'] },
        detail: {
          valueAnimation: true,
          fontSize: 28,
          color: '#1f2126',
          offsetCenter: [0, '38%'],
          formatter: function (current) {
            return Math.round(current * 10) / 10 + spec.unit;
          }
        },
        data: [{ value: value, name: categories[0] || '' }]
      }];
      return option;
    }

    var hasLegend = series.length > 1;
    var isHBar = type === 'hbar';
    option.grid = {
      left: 10,
      right: isHBar ? 28 : 14,
      top: headLines >= 2 ? 96 : (headLines === 1 ? 80 : 64),
      bottom: hasLegend ? 46 : (!isHBar && categories.length > 6 ? 34 : 22),
      containLabel: true
    };
    var categoryAxis = {
      type: 'category',
      data: categories,
      axisLine: { lineStyle: { color: '#e5e7eb' } },
      axisTick: { show: false },
      axisLabel: {
        interval: 0,
        rotate: !isHBar && categories.length > 6 ? 30 : 0,
        fontSize: 11,
        color: '#5b616b'
      }
    };
    var valueAxis = {
      type: 'value',
      name: spec.unit || '',
      nameTextStyle: { fontSize: 11, color: '#8a8f99' },
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: '#f0f1f4' } },
      axisLabel: { fontSize: 11, color: '#8a8f99' }
    };
    if (isHBar) {
      categoryAxis.inverse = true;
      option.yAxis = categoryAxis;
      option.xAxis = valueAxis;
    } else {
      option.xAxis = categoryAxis;
      option.yAxis = valueAxis;
    }
    if (hasLegend) option.legend = legendStyle();
    option.tooltip.valueFormatter = function (current) {
      return current + unit;
    };
    option.series = [];
    for (i = 0; i < series.length; i++) {
      var item = series[i];
      if (type === 'line') {
        option.series.push({
          name: item.name,
          type: 'line',
          data: item.values,
          smooth: true,
          symbol: 'circle',
          symbolSize: 6,
          lineStyle: { width: 3 },
          areaStyle: { opacity: 0.12 }
        });
      } else if (type === 'scatter') {
        option.series.push({
          name: item.name,
          type: 'scatter',
          data: item.values,
          symbolSize: 14,
          itemStyle: { opacity: 0.85 }
        });
      } else {
        var bar = {
          name: item.name,
          type: 'bar',
          data: item.values,
          barMaxWidth: 30
        };
        if (type === 'stack') {
          bar.stack = 'total';
          bar.itemStyle = { borderColor: '#ffffff', borderWidth: 1 };
          bar.label = {
            show: categories.length <= 8,
            position: 'inside',
            fontSize: 10,
            color: '#ffffff'
          };
        } else if (isHBar) {
          bar.itemStyle = { borderRadius: [0, 6, 6, 0] };
          bar.label = {
            show: true,
            position: 'right',
            fontSize: 10,
            color: '#5b616b'
          };
        } else {
          bar.itemStyle = { borderRadius: [6, 6, 0, 0] };
          bar.label = {
            show: categories.length <= 8,
            position: 'top',
            fontSize: 10,
            color: '#5b616b'
          };
        }
        option.series.push(bar);
      }
    }
    return option;
  }

  function render(spec) {
    var chart = ensure();
    if (!chart) return false;
    chart.setOption(buildOption(spec), true);
    return true;
  }

  function resize() {
    if (instance) instance.resize();
  }

  function dispose() {
    if (instance) {
      instance.dispose();
      instance = null;
    }
  }

  function exportPng(spec) {
    if (!ready()) return null;
    var host = document.createElement('div');
    host.style.position = 'fixed';
    host.style.left = '-9999px';
    host.style.top = '0';
    host.style.width = EXPORT_WIDTH + 'px';
    host.style.height = EXPORT_HEIGHT + 'px';
    document.body.appendChild(host);
    var temp = null;
    var url = null;
    try {
      temp = global.echarts.init(host, null, { renderer: 'canvas' });
      var option = buildOption(spec, true);
      option.animation = false;
      temp.setOption(option, true);
      url = temp.getDataURL({ type: 'png', pixelRatio: 2, backgroundColor: '#ffffff' });
    } catch (error) {
      url = null;
    }
    if (temp) temp.dispose();
    document.body.removeChild(host);
    return url;
  }

  SV.chart = {
    ready: ready,
    mount: mount,
    render: render,
    resize: resize,
    dispose: dispose,
    exportPng: exportPng
  };
}(window));
