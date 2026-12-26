// The button group's playground content: its named item sets and its registry entry.
import type { ButtonGroupConfig } from 'material/components/button-group';
import { sizes, variants } from '../button';
import { type ComponentState, type Scenario, bool, choose, disabled, iconByName, pick, section, shape, size, square, string, toggle } from './types';

// Bold and Italic start selected. The guidelines (read 8 October 2026): "Connected
// button groups should be used for single or multi-select patterns that use toggle
// buttons. Avoid using a connected group when none of the buttons can be toggled."
const groupItems = [
  { value: 'bold', text: '粗体', selected: true },
  { value: 'italic', text: '斜体', selected: true },
  { value: 'underline', text: '下划线' },
];

interface GroupSet {
  name: string;
  items: readonly { value: string; text: string; selected?: boolean }[];
}

/** Named groups from the saved figures. `default` is not here: Bold, Italic and Underline stay as they were. */
const groupSets: Record<string, GroupSet> = {
  'select-size': {
    name: '选择大小',
    items: [
      { value: '8oz', text: '8oz', selected: true },
      { value: '12oz', text: '12oz' },
      { value: '16oz', text: '16oz' },
    ],
  },
  price: {
    name: '价格',
    items: [
      { value: '$', text: '$', selected: true },
      { value: '$$', text: '$$', selected: true },
      { value: '$$$', text: '$$$' },
      { value: '$$$$', text: '$$$$' },
    ],
  },
};

const groupSet = (state: ComponentState): GroupSet | undefined => groupSets[string(state, 'groupSet')];

/**
 * The button group's scenarios, from m3.material.io (read 7 October 2026). Options name
 * playground controls only. Add to cart, and the Sort by group, are not this component.
 */
const buttonGroupScenarios: readonly Scenario[] = [
  {
    id: 'select-size', name: '选择大小', source: 'https://m3.material.io/components/button-groups/guidelines',
    description: '连接的杯大小选择, 选择 8oz 。',
    options: { groupSet: 'select-size', kind: 'connected', selection: 'single' },
  },
  {
    id: 'price', name: '价格', source: 'https://m3.material.io/components/button-groups/guidelines',
    description: 'A connected choice of price, where $ and $$ can both be selected.',
    options: { groupSet: 'price', kind: 'connected', selection: 'multi' },
  },
];

const itemsControl = {
  ...choose('groupSet', '项目', ['default', 'select-size', 'price'], 'default', 'select'),
  labels: { default: 'Default', 'select-size': 'Select size', price: 'Price' },
};

export const buttonGroupComponent = {
  group: '操作', name: '按钮组', factory: 'createButtonGroup', variable: 'buttonGroup',
  description: '将相关动作相接到一起. 探索相接的形状和单或多选择.',
  summary: '相关动作 共享形状 灵活选择',
  styles: ['progress', 'button', 'icon-button', 'button-group'],
  scenarios: buttonGroupScenarios,
  controls: [
    ...section('外观', [choose('kind', '温柔', ['standard', 'connected'], 'connected'), choose('variant', '变体', variants, 'filled', 'select'), size, square]),
    ...section('版式', [choose('orientation', '方向', ['horizontal', 'vertical'], 'horizontal'),
      choose('density', '密度', ['default', 'comfortable', 'compact'], 'default', 'select'), toggle('equalWidth', '等宽')]),
    ...section('内容', [itemsControl,
      { ...choose('content', '内容', ['text', 'icons', 'both'], 'text'), enabledWhen: 'groupDefault' },
      { ...choose('labels', '标签', ['always', 'selected'], 'always'), enabledWhen: 'groupDefault' }]),
    ...section('行为', [choose('selection', '选择', ['none', 'single', 'multi'], 'multi'), toggle('required', '需要选择'), disabled]),
  ],
  config: (state: ComponentState): ButtonGroupConfig => {
    const set = groupSet(state);
    return {
      kind: pick(state, 'kind', ['standard', 'connected'], 'standard'), selection: pick(state, 'selection', ['none', 'single', 'multi'], 'none'),
      variant: pick(state, 'variant', variants, 'outlined'), size: pick(state, 'size', sizes, 's'), shape: shape(state),
      orientation: pick(state, 'orientation', ['horizontal', 'vertical'], 'horizontal'), density: pick(state, 'density', ['default', 'comfortable', 'compact'], 'default'),
      labels: pick(state, 'labels', ['always', 'selected'], 'always'), required: bool(state, 'required'), equalWidth: bool(state, 'equalWidth'), disabled: bool(state, 'disabled'),
      ariaLabel: set ? set.name : 'Text formatting',
      buttons: set
        ? set.items.map(item => ({ value: item.value, text: item.text, ariaLabel: item.text, ...(item.selected ? { selected: true } : {}) }))
        : groupItems.map(item => ({ value: item.value, ariaLabel: item.text,
          ...(state.content !== 'icons' ? { text: item.text } : {}), ...(state.content !== 'text' ? { icon: iconByName(item.value) } : {}),
          ...(item.selected ? { selected: true } : {}),
        })),
    };
  },
};
