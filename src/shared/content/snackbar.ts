// The snackbar's playground content: its registry entry, moved from
// src/shared/components.ts.
import type { SnackbarConfig } from 'material/components/snackbar';
import { type ComponentState, type Scenario, bool, choose, pick, section, string, text, toggle } from './types';

/**
 * The snackbar's scenarios, from m3.material.io (read 7 October 2026). Each bar
 * carries the figure's words. The close icon is off: no figure shows one. The
 * page shows the bar open.
 */
const snackbarScenarios: readonly Scenario[] = [
  {
    id: 'email-archived-undo', name: '电子邮件存档', source: 'https://m3.material.io/components/snackbar/guidelines',
    description: '简短确认电子邮件已存档, 并带有 Undo , 以便恢复 。',
    options: { message: 'Email archived', hasAction: true, action: 'Undo', dismissible: false, visible: true },
  },
  {
    id: 'saved-to-album', name: '保存到相册', source: 'https://m3.material.io/components/snackbar/guidelines',
    description: '静静地确认一张相片被保存在"假期"相册上,没有其他事可做.',
    options: { message: 'Saved in “Vacation” album', hasAction: false, dismissible: false, visible: true },
  },
  {
    id: 'all-changes-saved', name: '所有更改已保存', source: 'https://m3.material.io/components/snackbar/guidelines',
    description: '证实作品已经保存下来,所以吧台不提供任何行动.',
    options: { message: 'All changes saved', hasAction: false, dismissible: false, visible: true },
  },
  {
    id: 'photo-added', name: '图片已添加', source: 'https://m3.material.io/components/snackbar/guidelines',
    description: '确认"自然之光"相册中增加了一张照片,如果有错误,则与"Undo"相册相接.',
    options: { message: 'Photo added to “Natural Light” album', hasAction: true, action: 'Undo', dismissible: false, visible: true },
  },
];

export const snackbarComponent = {
  group: '信息传达', name: '消息提示条', factory: 'createSnackbar', variable: 'snackbar',
  description: '确定一个行动而不中断 显示一个信息,提供一个撤销,并尝试解雇行为。',
  summary: '简要反馈,附带可选行动。', styles: ['progress', 'button', 'icon-button', 'snackbar'],
  scenarios: snackbarScenarios,
  controls: [
    ...section('版式', [choose('position', '职位', ['start', 'center', 'end'], 'center')]),
    ...section('内容', [text('message', '消息', 'Your changes have been saved.'), toggle('hasAction', '显示动作', true), { ...text('action', '行动文本', 'Undo'), enabledWhen: 'hasAction' }, { ...text('closeLabel', '解雇标签', 'Dismiss'), enabledWhen: 'dismissible' }]),
    ...section('行为', [choose('duration', '会期', ['short', 'long', 'indefinite'], 'indefinite', 'select'), toggle('dismissible', '关闭按钮', true), toggle('visible', '可见')]),
  ],
  config: (state: ComponentState): SnackbarConfig => ({ message: string(state, 'message').trim() || 'Your changes have been saved.', ...(state.hasAction ? { action: string(state, 'action') } : {}), closeLabel: string(state, 'closeLabel').trim() || 'Dismiss', position: pick(state, 'position', ['start', 'center', 'end'], 'center'), duration: pick(state, 'duration', ['short', 'long', 'indefinite'], 'indefinite'), dismissible: bool(state, 'dismissible') }),
};
