// The slider's playground content: its registry entry, moved from
// src/shared/components.ts.
import type { SliderConfig } from 'material/components/slider';
import { symbols } from '../icons';
import { type ComponentState, type Scenario, bool, choose, disabled, pick, range, section, string, text, toggle } from './types';

/**
 * The slider's scenarios, from m3.material.io (read 5 October 2026). Options name
 * playground controls only. Sliders select values along continuous or discrete tracks
 * across call volume, typographic font size scale, price budget ranges, and room climate controls.
 */
const sliderScenarios: readonly Scenario[] = [
  {
    id: 'baseline-volume', name: '基线量', source: 'https://m3.material.io/components/sliders/specs',
    // The discrete preview specified in https://github.com/floor/material/pull/1725.
    description: '以基线变量调整10级的体积。',
    options: { variant: 'baseline', label: '音量', value: '40', step: '10', ticks: true, showValue: true },
  },
  {
    id: 'call-volume', name: '调用音量', source: 'https://m3.material.io/components/sliders/guidelines',
    description: '调整收到的呼叫的响度, 并设置一个零时变音的不设声道扬声器图标 。',
    options: { scene: 'call-volume', label: '调用音量', value: '40', size: 'M', insetIcon: true },
  },
  {
    id: 'font-size', name: '字体大小', source: 'https://m3.material.io/components/sliders/guidelines',
    description: '选择可读体型大小,按照相离的打字比例递增.',
    options: { scene: 'font-size', label: '字体大小', value: '30', ticks: true, step: '10' },
  },
  {
    id: 'price-budget', name: '价格预算', source: 'https://m3.material.io/components/sliders/guidelines',
    description: '在搜索过滤器中定义最小和最大支出限额。',
    options: { scene: 'price-budget', label: '价格范围', configuration: 'range', value: '20', secondValue: '80' },
  },
  {
    id: 'living-room-climate', name: '客厅气候', source: 'https://m3.material.io/components/sliders/guidelines',
    description: '在专门的智能家庭气候屏幕上设定目标温标。',
    options: { scene: 'living-room-climate', label: '生活室( 生活室)', size: 'XL', value: '72', step: '1', showValue: true },
  },
];

const sceneControl = {
  ...choose('scene', '场景', ['none', 'call-volume', 'font-size', 'price-budget', 'living-room-climate'], 'none', 'select'),
  labels: {
    none: 'Slider only',
    'call-volume': 'Call volume',
    'font-size': 'Font size',
    'price-budget': 'Price budget',
    'living-room-climate': 'Living room climate',
  },
};

export const sliderComponent = {
  group: 'Selection & input', name: '滑动条', factory: 'createSlider', variable: 'slider',
  description: '选择一个值或一个范围。探索轨道大小、步骤、颜色和值指标。',
  summary: '沿轨道值和范围。', styles: ['slider'],
  previewStyles: ['card', 'button', 'icon-button', 'divider'],
  scenarios: sliderScenarios,
  controls: [
    ...section('外观', [
      { ...choose('variant', '变体', ['expressive', 'baseline'], 'expressive'), labels: { expressive: 'Expressive', baseline: 'Baseline' } },
      { ...choose('size', '尺寸', ['XS', 'S', 'M', 'L', 'XL'], 'XS'), enabledWhen: 'sliderExpressive' },
      choose('orientation', '方向', ['horizontal', 'vertical'], 'horizontal'),
      choose('color', '颜色', ['primary', 'secondary', 'tertiary', 'error'], 'primary', 'select'),
      toggle('ticks', '滴记'),
      toggle('showValue', '数值指标', true),
    ]),
    ...section('内容', [sceneControl, text('label', '标签', 'Volume'), { ...range('value', '值', '40'), stepFrom: 'step' }, { ...range('secondValue', '范围结束', '80'), enabledWhen: 'range', stepFrom: 'step' }, toggle('insetIcon', '设置图标', false, 'insetIconAllowed')]),
    ...section('行为', [choose('configuration', '配置', ['standard', 'centered', 'range'], 'standard'), choose('step', '步骤', ['1', '5', '10'], '10'), disabled]),
  ],
  config: (state: ComponentState): SliderConfig => {
    const label = string(state, 'label');
    const name = string(state, 'name') || label.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'volume';
    return {
      ...(state.configuration === 'centered' ? { min: -50, max: 50, value: Number(state.value) - 50, centered: true } : { min: 0, max: 100, value: Number(state.value) }),
      ...(state.configuration === 'range' ? { secondValue: Number(state.secondValue) } : {}),
      variant: state.variant === 'baseline' ? 'baseline' : 'expressive',
      step: Number(state.step), range: state.configuration === 'range',
      ...(state.orientation === 'vertical' ? { orientation: 'vertical' as const } : {}),
      // The guidelines' example: volume, swapping to mute at the minimum.
      ...(state.insetIconAllowed && state.insetIcon ? { insetIcon: symbols.volumeUp, insetIconAtMin: symbols.volumeOff } : {}),
      ...(state.variant === 'baseline' ? {} : { size: pick(state, 'size', ['XS', 'S', 'M', 'L', 'XL'], 'XS') }),
      color: pick(state, 'color', ['primary', 'secondary', 'tertiary', 'error'], 'primary'),
      ticks: bool(state, 'ticks'), showValue: bool(state, 'showValue'), label, ariaLabel: label.trim() || 'Volume', disabled: bool(state, 'disabled'), name,
    };
  },
};
