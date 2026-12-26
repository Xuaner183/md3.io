// The divider's playground content: its registry entry, moved from
// src/shared/components.ts.
import type { DividerConfig } from 'material/components/divider';
import { type ComponentState, type Scenario, choose, pick, range, section, string } from './types';

// https://m3.material.io/components/divider/guidelines (read 6 December 2026).
// Full-width lines separate different groups or a card's content from its
// actions. Inset lines separate related content, including inbox messages.
// The inbox uses the equal 16dp insets from the guidance and measurements at
// https://m3.material.io/components/divider/specs (read 6 December 2026).
const dividerScenarios: readonly Scenario[] = [
  {
    id: 'settings-sections', name: '设置区域', source: 'https://m3.material.io/components/divider/guidelines',
    description: '全宽分解器将网络设置与通知区分开来.',
    options: { scene: 'settings', variant: 'full-width', insetStart: '0', insetEnd: '0' },
  },
  {
    id: 'inbox-messages', name: '收件箱消息', source: 'https://m3.material.io/components/divider/guidelines',
    description: '一个内置分隔器在收件箱中将两个相关讯息相隔开来.',
    options: { scene: 'inbox', variant: 'middle-inset', insetStart: '16', insetEnd: '16' },
  },
  {
    id: 'card-actions', name: '纸牌动作', source: 'https://m3.material.io/components/divider/guidelines',
    description: '完全宽的分隔器将事件的细节与提醒行动分开。',
    options: { scene: 'card', variant: 'full-width', insetStart: '0', insetEnd: '0' },
  },
];

export const dividerComponent = {
  group: '内容容器', name: '分隔线', factory: 'createDivider', variable: 'divider',
  description: '单独相关内容 探索取向,入位,行重,和颜色.',
  summary: '隔开一段的平坦边界', styles: ['divider'],
  previewStyles: ['card', 'button'],
  previewOnly: ['.divider-scene-context'],
  scenarios: dividerScenarios,
  controls: [
    ...section('外观', [choose('variant', '变体', ['full-width', 'inset', 'middle-inset'], 'full-width', 'select'), choose('orientation', '方向', ['horizontal', 'vertical'], 'horizontal'), { ...range('thickness', '高处', '1'), min: 1, max: 8 }, choose('color', '颜色', ['outline-variant', 'outline', 'primary', 'secondary'], 'outline-variant', 'select')]),
    ...section('内容', [{ ...choose('scene', '场景', ['default', 'settings', 'inbox', 'card'], 'default', 'select'), labels: { default: 'Divider alone', settings: 'Settings', inbox: 'Inbox', card: 'Event card' } }]),
    ...section('版式', [{ ...range('insetStart', '开始设置', '16'), max: 64 }, { ...range('insetEnd', '结束设置', '16'), max: 64 }]),
  ],
  config: (state: ComponentState): DividerConfig => ({ variant: pick(state, 'variant', ['full-width', 'inset', 'middle-inset'], 'full-width'), orientation: pick(state, 'orientation', ['horizontal', 'vertical'], 'horizontal'), thickness: Number(state.thickness), insetStart: Number(state.insetStart), insetEnd: Number(state.insetEnd), color: `var(--mtrl-sys-color-${string(state, 'color')})` }),
};
