// The text field's playground content: its trailing-button behaviour, its scenarios
// and its registry entry, moved from src/shared/components.ts.
import type { TextFieldConfig } from 'material/components/text-field';
import { type ComponentState, type Scenario, bool, choose, disabled, icon, iconByName, iconMarkup, range, section, string, text, toggle } from './types';

/** What a labelled trailing icon does on the text field. */
export type TrailingBehaviour = 'clear' | 'show-password';
/**
 * The behaviour of the text field's trailing button, from the trailing icon control's value:
 * the stable key, so a label a visitor types cannot turn an arbitrary icon into a clear
 * button or a password toggle. The label stays what it is in the config — the button's
 * accessible name — and the icon, not the label, decides what activating it does. One
 * behaviour per icon, shared by the preview and by the generator rule below.
 */
export function trailingBehaviour(state: ComponentState): TrailingBehaviour | undefined {
  const icon = string(state, 'trailingIcon');
  if (icon === 'close') return 'clear';
  if (icon === 'visibility') return 'show-password';
  return undefined;
}
/**
 * The text field's scenarios, from m3.material.io (read 3 October 2026). Options name
 * playground controls only; applying one is `normalizeComponentState(slug, { ...initials,
 * ...options })`. The password's show or hide button rides on the 3.0.0 factory's
 * `trailingIconLabel`; the element has no `trailing-icon-label` attribute yet, so the
 * element tabs' snippet cannot name the button, and the description says so.
 */
const textFieldScenarios: readonly Scenario[] = [
  {
    id: 'amount', name: '数额', source: 'https://m3.material.io/components/text-fields/guidelines',
    description: '数额中有一个美元前缀和一个美元后缀。',
    options: { scene: 'amount', type: 'number', label: '数额', prefixText: '$', suffixText: 'USD', placeholder: '', supportingText: '', value: '45.00', icon: 'none' },
  },
  {
    id: 'password', name: '密码', source: 'https://m3.material.io/components/text-fields/accessibility',
    description: 'A password with a show or hide button. In the element, the button\'s label waits on `trailing-icon-label`, 3.1.0.',
    options: { scene: 'password', type: 'password', label: '密码', placeholder: '', supportingText: '', value: '', icon: 'none', trailingIcon: 'visibility', trailingIconLabel: 'Show password' },
  },
  {
    id: 'email', name: '电子邮件', source: 'https://m3.material.io/components/text-fields/guidelines',
    description: '错误的电子邮件地址, 并带有一个主要图标 。',
    options: { scene: 'email', type: 'email', label: '电子邮件', icon: 'mail', trailingIcon: 'error', error: true, supportingText: '输入电子邮件地址', placeholder: '', value: '' },
  },
  {
    id: 'search', name: '搜索', source: 'https://m3.material.io/components/text-fields/guidelines',
    description: '带有清晰按钮的搜索区域 。',
    options: { scene: 'search', type: 'search', label: '搜索', value: 'Trail', placeholder: '', supportingText: '', icon: 'none', trailingIcon: 'close', trailingIconLabel: 'Clear' },
  },
  {
    id: 'message', name: '消息', source: 'https://m3.material.io/components/text-fields/guidelines',
    description: '带有字符计数器的多行消息 。',
    options: { scene: 'message', type: 'multiline', label: '消息', value: 'Hello', placeholder: '', supportingText: '', maxLength: '200' },
  },
];

const sceneControl = {
  ...choose('scene', '场景', ['none', 'amount', 'password', 'email', 'search', 'message'], 'none', 'select'),
  labels: { none: 'Field only', amount: 'Amount', password: 'Password', email: 'Email', search: '搜索', message: 'Message' },
};

export const textFieldComponent = {
  group: 'Selection & input', name: '文本字段', factory: 'createTextField', variable: 'textField',
  description: '输入有帮助上下文的文本。探索字段样式、输入类型、图标和验证状态。',
  summary: '带有标签和反馈的文本条目.', styles: ['text-field'],
  previewStyles: ['card', 'button', 'list', 'divider'],
  scenarios: textFieldScenarios,
  controls: [
    ...section('外观', [choose('variant', '变体', ['filled', 'outlined', 'baseline'], 'outlined'), choose('density', '密度', ['default', 'compact'], 'default'), icon(['none', 'heart', 'edit', 'send', 'mail', 'search'], 'none'),
      choose('trailingIcon', '拖曳图标', ['none', 'close', 'error', 'visibility'], 'none', 'icons'), { ...text('trailingIconLabel', '拖曳图标标签', ''), enabledWhen: 'hasTrailingIcon' }]),
    ...section('内容', [sceneControl, choose('type', '输入类型', ['text', 'password', 'email', 'number', 'tel', 'url', 'search', 'multiline'], 'text', 'select'), text('label', '标签', 'Name'), text('value', '值', ''), text('placeholder', '占位符', 'Enter your name'), text('prefixText', '前缀', ''), text('suffixText', '后缀', ''), text('supportingText', '辅助文本', 'As you would like it displayed'),
      { ...range('maxLength', '最大长度', '0'), max: 500, step: 10 }]),
    ...section('行为', [toggle('error', '错误'), toggle('required', '所需'), toggle('readonly', '仅读'), disabled]),
  ],
  config: (state: ComponentState): TextFieldConfig => ({ variant: string(state, 'variant'), density: string(state, 'density'), type: string(state, 'type'), label: string(state, 'label'),
    value: string(state, 'value'), placeholder: string(state, 'placeholder'), supportingText: string(state, 'supportingText'), name: 'name', ...(iconMarkup(state) ? { leadingIcon: iconMarkup(state) } : {}),
    // A trailing icon is decorative until it has a label, which makes it a button emitting `trailing` (clear, show password)
    ...(iconByName(string(state, 'trailingIcon')) ? { trailingIcon: iconByName(string(state, 'trailingIcon')) } : {}),
    ...(iconByName(string(state, 'trailingIcon')) && string(state, 'trailingIconLabel').trim() ? { trailingIconLabel: string(state, 'trailingIconLabel').trim() } : {}),
    // Prefix and suffix text ("$", "kg") sit beside the input; only set when given, so the default field has neither
    ...(string(state, 'prefixText') ? { prefixText: string(state, 'prefixText') } : {}), ...(string(state, 'suffixText') ? { suffixText: string(state, 'suffixText') } : {}),
    // The counter shows `count/max` while the input has a maxlength; 0 leaves the field unlimited
    ...(Number(state.maxLength) > 0 ? { maxLength: Number(state.maxLength) } : {}),
    error: bool(state, 'error'), required: bool(state, 'required'), readonly: bool(state, 'readonly'), disabled: bool(state, 'disabled') }),
};
