// The extended FAB's playground content: its scenarios and its registry entry, moved
// from src/shared/components.ts.
import type { ExtendedFabConfig } from 'material/components/extended-fab';
import { type ComponentState, type Scenario, bool, choose, disabled, fabPosition, icon, iconMarkup, pick, position, section, string, text, toneControl, toggle } from './types';

/**
 * The extended FAB's scenarios. The first six were read 7 October 2026. Add to
 * basket was read 9 October 2026. Options name playground controls only. The
 * screen around the pill is not part of it.
 */
const extendedFabScenarios: readonly Scenario[] = [
  {
    id: 'baseline', name: '基线', source: 'https://m3.material.io/components/extended-fab/specs',
    // Read 2026-12-14: Expressive recommends the small Extended FAB.
    description: '以LabelLarge为基准的56分贝基线扩展式FAB。',
    options: { text: '创建', icon: 'add', size: 'baseline', variant: 'primary-container' },
  },
  {
    id: 'compose', name: '编曲', source: 'https://m3.material.io/components/extended-fab/guidelines',
    description: '宽的编曲按钮,用铅笔,用于启动一个消息。',
    options: { text: '编曲', icon: 'edit', variant: 'tertiary-container' },
  },
  {
    id: 'check-out', name: '检查出来', source: 'https://m3.material.io/components/extended-fab/guidelines',
    description: '宽的检查按钮 车,以中心, 支付篮子里的东西。',
    options: { text: '检查出来', icon: 'shoppingCart', variant: 'tertiary-container', position: 'center' },
  },
  {
    id: 'publish', name: '出版', source: 'https://m3.material.io/components/extended-fab/guidelines',
    description: '宽的出版按钮,上面有箭头,用于发送工作。',
    options: { text: '出版', icon: 'arrowUpward' },
  },
  {
    id: 'new-task', name: '新任务', source: 'https://m3.material.io/components/extended-fab/guidelines',
    description: '宽新任务按钮加加一加,用于添加任务 。',
    options: { text: '新任务', icon: 'add' },
  },
  {
    id: 'find-flights', name: '寻找飞行', source: 'https://m3.material.io/components/extended-fab/guidelines',
    description: '一个宽度的Find航班按钮, 配备一个飞机, 以中心为中心, 用于搜索旅行.',
    options: { text: '寻找飞行', icon: 'flight', variant: 'primary', position: 'center' },
  },
  {
    id: 'save-draft', name: '保存草稿', source: 'https://m3.material.io/components/extended-fab/guidelines',
    description: '宽保存草稿标签,没有图标,因为保留未完成的工作 。',
    options: { text: '保存草稿', icon: 'none' },
  },
  {
    // Size stays small: this product pill is the small one. The large Reply needs
    // a reply icon this control does not offer. Width stays fixed. The cart stays
    // on the left. The centred twin of this product is the same job.
    id: 'add-to-basket', name: '添加到篮子中', source: 'https://m3.material.io/components/extended-fab/guidelines',
    description: '唱片已经准备好买入。 加入篮子时, 坐在后方角落, 颜色更暗, 带有一辆车。',
    options: { scene: 'product', text: '添加到篮子中', icon: 'shoppingCart', variant: 'primary', position: 'bottom-right' },
  },
];

const sceneControl = {
  ...choose('scene', '场景', ['none', 'product'], 'none', 'select'),
  labels: { none: 'FAB only', product: 'Product page' },
};

export const extendedFabComponent = {
  group: '操作', name: '扩展浮动操作按钮', factory: 'createExtendedFab', variable: 'extendedFab',
  description: '给您主动作更多一些上下文。 尝试标签、 图标设置和崩溃状态 。',
  summary: '浮出水面的动作,还有标签的空间.',
  styles: ['extended-fab'],
  previewStyles: ['card', 'chips'],
  scenarios: extendedFabScenarios,
  controls: [
    ...section('外观', [toneControl, {
      ...choose('size', '尺寸', ['small', 'medium', 'large', 'baseline'], 'small'),
      labels: { baseline: 'Baseline' },
    },
      choose('width', '宽度', ['fixed', 'fluid'], 'fixed'), position, toggle('lowered', '低地高地')]),
    ...section('内容', [sceneControl, icon(['add', 'edit', 'heart', 'download', 'send', 'shoppingCart', 'arrowUpward', 'flight', 'none'], 'edit'), text('text', '文本', 'Compose'), choose('iconPosition', '图标位置', ['start', 'end'], 'start')]),
    ...section('行为', [toggle('collapsed', '折叠'), disabled]),
  ],
  config: (state: ComponentState): ExtendedFabConfig => {
    const icon = iconMarkup(state);
    return {
      variant: string(state, 'variant'), size: pick(state, 'size', ['small', 'medium', 'large', 'baseline'], 'small'), ...(icon ? { icon } : {}),
      text: string(state, 'text'), ariaLabel: string(state, 'text').trim() || 'Compose', disabled: bool(state, 'disabled'),
      iconPosition: pick(state, 'iconPosition', ['start', 'end'], 'start'), width: pick(state, 'width', ['fixed', 'fluid'], 'fixed'), ...fabPosition(state),
    };
  },
};
