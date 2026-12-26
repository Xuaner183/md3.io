// The badge's playground content: its registry entry, moved from
// src/shared/components.ts.
import type { BadgeConfig } from 'material/components/badge';
import { type ComponentState, type Scenario, bool, choose, section, string, text, toggle } from './types';

const badgeScenarios: readonly Scenario[] = [
  {
    id: 'packed-inbox', name: '装入的收件箱', source: 'https://m3.material.io/components/badges/guidelines',
    description: 'Inbox 目的地封顶其未读邮件计数为 999+.',
    options: { scene: 'mail', variant: 'large', label: '1250', max: '999' },
  },
  {
    id: 'ten-unread', name: '十个未读', source: 'https://m3.material.io/components/badges/guidelines',
    description: '一个对话行尾的徽章显示有十条未读消息.',
    options: { scene: 'chat', variant: 'large', label: '10' },
  },
  {
    id: 'new-mail', name: '新通知', source: 'https://m3.material.io/components/badges/guidelines',
    description: '应用栏铃声上的点表示新的通知。',
    options: { scene: 'notifications', variant: 'small', label: '新通知' },
  },
];

export const badgeComponent = {
  group: '信息传达', name: '徽标', factory: 'createBadge', variable: 'badge',
  description: '提醒注意新事物。 尝试一个动作的点、 计数和标签 。',
  summary: '用于更新和计数的小型信号 。', styles: ['icon-button', 'badge'],
  previewStyles: ['list', 'navigation-bar', 'top-app-bar'],
  scenarios: badgeScenarios,
  controls: [
    ...section('外观', [choose('variant', '变体', ['small', 'large'], 'large'), choose('color', '颜色', ['error', 'primary', 'secondary', 'tertiary', 'success', 'warning', 'info'], 'error', 'select'), { ...choose('position', '职位', ['top-right', 'top-left', 'bottom-right', 'bottom-left'], 'top-right', 'select'), enabledWhen: 'badgeHasTarget' }]),
    ...section('内容', [
      { ...choose('scene', '场景', ['default', 'mail', 'chat', 'notifications'], 'default', 'select'), labels: { default: 'Inbox icon', mail: 'Mail', chat: 'Chats', notifications: 'App bar' } },
      { ...text('label', '标签', '8'), enabledWhen: 'hasLabel' },
      { ...choose('max', '最大数', ['9', '99', '999'], '99'), enabledWhen: 'hasLabel' },
    ]),
    ...section('行为', [toggle('visible', '可见', true)]),
  ],
  config: (state: ComponentState): BadgeConfig => ({ variant: string(state, 'variant'), color: string(state, 'color'), position: string(state, 'position'), label: string(state, 'label'), max: Number(state.max), visible: bool(state, 'visible') }),
};
