import type { ColorPickerConfig } from 'material-addons';
import { section, string, text, toggle, type ComponentDefinition } from './types';

export const colorSwatches = [
  { color: '#6750A4', label: '紫罗兰' },
  { color: '#006493', label: '海洋' },
  { color: '#316949', label: '森林' },
  { color: '#984061', label: '萝丝' },
];

export const colorpickerComponent: ComponentDefinition<ColorPickerConfig> = {
  group: '扩展组件', name: '取色器', factory: 'createColorPicker', variable: 'picker',
  description: '从命名的表取出颜色或输入六分位值 。',
  summary: '选择表或微调颜色。',
  styles: ['text-field'],
  controls: [
    ...section('内容', [text('color', '十六进制颜色', '#6750A4')]),
    ...section('外观', [toggle('palette', '显示颜色和色调', true), toggle('opacity', '显示不透明', false)]),
  ],
  scenarios: [
    { id: 'brand-accent', name: '口音品牌', description: '调好口音的颜色,读出它的六分值。', options: { color: '#6750A4', palette: true }, source: 'https://github.com/floor/material-addons/tree/v3.2.0#colour-picker' },
    { id: 'chart-palette', name: '图表调色板', description: '选择预定义的图表颜色之一 。', options: { color: '#006493', palette: false }, source: 'https://github.com/floor/material-addons/tree/v3.2.0#colour-picker' },
  ],
  config: state => ({
    value: /^#[\da-f]{6}$/i.test(string(state, 'color')) ? string(state, 'color') : '#6750A4',
    variant: 'inline',
    inputLabel: 'Hex color',
    showPipette: false,
    showArea: state.palette === true,
    showHue: state.palette === true,
    showOpacity: state.opacity === true,
    swatches: colorSwatches,
  }),
};
