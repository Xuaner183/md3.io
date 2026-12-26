// The switch's playground content: its registry entry, moved from
// src/shared/components.ts.
import type { SwitchConfig } from 'material/components/switch';
import { symbols } from '../icons';
import { type ComponentState, type Scenario, bool, choose, disabled, pick, section, string, text, toggle } from './types';

/**
 * The switch's scenarios, from m3.material.io (read 5 October 2026). Options name
 * playground controls only. Switches toggle settings on and off immediately. The handle
 * can show no icon, a checkmark when selected, or both on and off icons; the element
 * snippet omits the unselected icon because it is not yet exposed by <m-switch>.
 */
const switchScenarios: readonly Scenario[] = [
  {
    id: 'play-over-notifications', name: '播放通知时', source: 'https://m3.material.io/components/switch/guidelines',
    description: '询问音频回放是否在接收到的通知中不间断地继续播放 。',
    options: { scene: 'play-over-notifications', label: '播放通知时', supportingText: '继续播放,即使其他应用程序,如通知或导航,播放声音', checked: true, icons: 'selected', name: 'play-over-notifications' },
  },
  {
    id: 'camera-access', name: '相机访问', source: 'https://m3.material.io/components/switch/guidelines',
    description: '允许或取消一个应用程序的相机传感器硬件权限。',
    options: { scene: 'camera-access', label: '相机访问', supportingText: 'App可以访问相机', checked: true, icons: 'both', name: 'camera-access' },
  },
  {
    id: 'show-password', name: '显示密码', source: 'https://m3.material.io/components/switch/guidelines',
    description: '以登录形式正在将纯文本密码字符的能见度调取出。',
    options: { scene: 'show-password', label: '显示密码', supportingText: '', checked: false, icons: 'none', name: 'show-password' },
  },
  {
    id: 'airplane-mode', name: '飞机模式', source: 'https://m3.material.io/components/switch/guidelines',
    description: '设备系统偏好中禁用无线传输功能.',
    options: { scene: 'airplane-mode', label: '飞机模式', supportingText: '', checked: true, icons: 'none', name: 'airplane-mode' },
  },
];

const sceneControl = {
  ...choose('scene', '场景', ['none', 'play-over-notifications', 'camera-access', 'show-password', 'airplane-mode'], 'none', 'select'),
  labels: {
    none: 'Switch only',
    'play-over-notifications': 'Play over notifications',
    'camera-access': 'Camera access',
    'show-password': 'Show password',
    'airplane-mode': 'Airplane mode',
  },
};

export const switchComponent = {
  group: 'Selection & input', name: '开关', factory: 'createSwitch', variable: 'toggle',
  description: '打开或关闭一个设置。 尝试标签、 支持文本和交互状态 。',
  summary: '立即生效的设置 。', styles: ['switch'],
  previewStyles: ['card', 'list', 'divider', 'text-field', 'button'],
  scenarios: switchScenarios,
  controls: [
    ...section('外观', [choose('icons', '图标', ['none', 'selected', 'both'], 'selected'), choose('labelPosition', '标签位置', ['start', 'end'], 'start')]),
    ...section('内容', [sceneControl, text('label', '标签', 'Notifications'), text('supportingText', '辅助文本', 'Stay up to date'), text('name', '名称', 'notifications')]),
    ...section('行为', [toggle('checked', '已检查', true), toggle('error', '错误'), toggle('required', '所需'), disabled]),
  ],
  config: (state: ComponentState): SwitchConfig => ({ label: string(state, 'label'), ariaLabel: string(state, 'label').trim() || 'Notifications',
    labelPosition: pick(state, 'labelPosition', ['start', 'end'], 'start'),
    // M3's three configurations: no icons, an icon when on, icons on both.
    ...(state.icons === 'none' ? { icon: 'none' } : { icon: symbols.check }), ...(state.icons === 'both' ? { unselectedIcon: symbols.close } : {}),
    supportingText: string(state, 'supportingText'), name: string(state, 'name'), checked: bool(state, 'checked'), error: bool(state, 'error'),
    ...(bool(state, 'required') ? { required: true } : {}), ...(bool(state, 'disabled') ? { disabled: true } : {}) }),
};
