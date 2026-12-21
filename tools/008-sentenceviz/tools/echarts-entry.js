// ECharts 精简入口：只打包小工具实际用到的图表与组件，输出经典脚本（IIFE），挂到 window.echarts。
// 依赖：echarts@5.6.0（Apache-2.0），构建命令见同目录 build-vendor.ps1。
import * as echarts from 'echarts/core';
import {
  BarChart,
  LineChart,
  PieChart,
  RadarChart,
  ScatterChart,
  FunnelChart,
  GaugeChart
} from 'echarts/charts';
import {
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent,
  RadarComponent,
  MarkLineComponent,
  MarkPointComponent
} from 'echarts/components';
import { CanvasRenderer } from 'echarts/renderers';

echarts.use([
  BarChart,
  LineChart,
  PieChart,
  RadarChart,
  ScatterChart,
  FunnelChart,
  GaugeChart,
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent,
  RadarComponent,
  MarkLineComponent,
  MarkPointComponent,
  CanvasRenderer
]);

window.echarts = echarts;
