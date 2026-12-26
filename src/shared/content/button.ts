// The button's playground content: its scenarios and its registry entry, moved from
// src/shared/components.ts.
import { buttonConfig, icons as buttonIcons, normalizeState, variants } from '../button';
import { type ComponentState, type Scenario, choose, disabled, icon, section, shape, size, square, text, toggle } from './types';

/**
 * The button's scenarios, from m3.material.io (read 3 October 2026). Options name
 * playground controls only. Favorite uses the factory's `toggle` and `selected`;
 * the element has no toggle attribute, so the element snippet cannot select it,
 * and the description says so.
 */
const buttonScenarios: readonly Scenario[] = [
  {
    id: 'save', name: '保存', source: 'https://m3.material.io/components/buttons/guidelines',
    description: '填充按钮适用于保存等重要的最终操作。',
    options: { variant: 'filled', text: '保存', icon: 'none' },
  },
  {
    id: 'download', name: '下载', source: 'https://m3.material.io/components/buttons/guidelines',
    description: '在填充按钮的文字前添加图标。',
    options: { variant: 'filled', text: '下载', icon: 'download' },
  },
  {
    id: 'secondary', name: '次要操作', source: 'https://m3.material.io/components/buttons/guidelines',
    description: '用描边按钮提供次要操作。',
    options: { variant: 'outlined', text: '下一部电影', icon: 'none' },
  },
  {
    id: 'cancel', name: '取消', source: 'https://m3.material.io/components/buttons/guidelines',
    description: '文本按钮适用于优先级最低的操作。',
    options: { variant: 'text', text: '取消', icon: 'none' },
  },
  {
    id: 'favorite', name: '收藏', source: 'https://m3.material.io/components/buttons/guidelines',
    description: '切换按钮用于在两种状态间切换，此处显示选中状态。自定义元素不支持切换属性，因此元素示例无法预设选中状态。',
    options: { variant: 'filled', text: '收藏', icon: 'heart', toggle: true, selected: true },
  },
  {
    id: 'large', name: '大号按钮', source: 'https://m3.material.io/components/buttons/overview',
    description: '带前置图标和文字的大号按钮。',
    options: { variant: 'filled', size: 'l', text: '下载', icon: 'download' },
  },
];
export const buttonComponent = {
  group: '操作', name: '按钮', factory: 'createButton', variable: 'button',
  description: '根据操作的重要程度选择合适的按钮样式。',
  summary: '提供五种样式和五种尺寸。',
  styles: ['progress', 'button'],
  // The named scenarios place the live button on a card or a list row.
  previewStyles: ['card', 'list'],
  scenarios: buttonScenarios,
  controls: [
    ...section('外观', [choose('variant', '变体', variants, 'filled', 'select'), size, square]),
    ...section('内容', [icon(Object.keys(buttonIcons), 'none'), text('text', '文本', 'Button')]),
    ...section('行为', [toggle('toggle', '切换按钮', false, 'toggleAllowed'), toggle('selected', '已选中', false, 'toggle'), disabled]),
  ],
  config: (state: ComponentState) => buttonConfig(normalizeState({ ...state, shape: shape(state) })),
};
