import type { AvatarConfig } from 'material-addons/components/avatar';
import { choose, pick, section, string, text, type ComponentDefinition } from './types';

const sizes = ['small', 'medium', 'large'] as const;
const shapes = ['round', 'square'] as const;

export const avatarComponent: ComponentDefinition<AvatarConfig> = {
  group: '扩展组件',
  name: '有远见',
  factory: 'createAvatar',
  variable: 'avatar',
  description: '识别一个带有假人、姓名和佐证文本的人。',
  summary: '显示一个带有单词、名称和辅助文本的人。',
  styles: [],
  controls: [
    ...section('内容', [text('text', '缩写', 'AL'), text('label', '名称', 'Ada Lovelace'), text('supportingText', '辅助文本', 'Editor')]),
    ...section('外观', [choose('size', '尺寸', sizes, 'large'), choose('shape', '形状', shapes, 'round')]),
  ],
  scenarios: [
    { id: 'team-profile', name: '团队简介', description: '在一个共享的工作空间中识别编辑器 。', options: { text: 'AL', label: '艾达·洛芙蕾丝', supportingText: '编辑器' }, source: 'https://github.com/floor/material-addons/tree/v3.2.0#avatar' },
    { id: 'mail-sender', name: '邮件发送者', description: '在一个紧凑的收件箱行中识别发送者。', options: { text: 'GH', label: '格蕾丝·霍普', supportingText: '业务', size: 'small', shape: 'square' }, source: 'https://github.com/floor/material-addons/tree/v3.2.0#avatar' },
  ],
  config: (state): AvatarConfig => ({
    variant: 'text',
    text: [...string(state, 'text')].slice(0, 2).join(''),
    label: string(state, 'label') || 'Team member',
    supportingText: string(state, 'supportingText'),
    size: pick(state, 'size', sizes, 'large'),
    shape: pick(state, 'shape', shapes, 'round'),
  }),
};
