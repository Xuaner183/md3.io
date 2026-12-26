// The checkbox's playground content: its parent-and-children sets and its registry
// entry, moved from src/shared/components.ts.
import type { CheckboxConfig } from 'material/components/checkbox';
import { type ComponentState, type Control, type Scenario, bool, choose, disabled, pick, section, string, text, toggle } from './types';

/** The children of the checkbox playground's parent, from the m3.material.io guidelines. */
export const checkboxChildren = [
  { label: '腌菜', value: 'pickles' }, { label: '番茄酱', value: 'tomato' },
  { label: '生菜( 低调)', value: 'lettuce' }, { label: '奶酪( 奶酪)', value: 'cheese' },
] as const;

export interface CheckboxChild {
  readonly label: string;
  readonly value: string;
  readonly checkedWhenMixed?: boolean;
}

export interface CheckboxFamily {
  readonly name: string;
  readonly parent: string;
  readonly groupName: string;
  readonly children: readonly CheckboxChild[];
}

export const checkboxFamilies: Record<string, CheckboxFamily> = {
  'burger-additions': {
    name: '汉堡加剂',
    parent: 'Additions',
    groupName: 'additions',
    children: [
      { label: '腌菜', value: 'pickles' },
      { label: '番茄酱', value: 'tomato', checkedWhenMixed: true },
      { label: '生菜( 低调)', value: 'lettuce' },
    ],
  },
  'email-frequency': {
    name: '电子邮件通知',
    parent: 'Receive emails',
    groupName: 'notifications',
    children: [
      { label: '每日', value: 'daily' },
      { label: '每周活动', value: 'weekly', checkedWhenMixed: true },
      { label: '每月', value: 'monthly' },
    ],
  },
};
checkboxFamilies['email-notifications'] = checkboxFamilies['email-frequency'];

const familySetControl: Control = {
  ...choose('familySet', '选项', ['default', 'burger-additions', 'email-frequency'], 'default', 'select'),
  labels: {
    default: 'Default',
    'burger-additions': 'Burger additions',
    'email-frequency': 'Email notifications',
  },
};

/**
 * The checkbox's scenarios, from m3.material.io (read 5 October 2026). Options name
 * playground controls only. Parent and children sets can have all items selected or
 * unselected, or represent real-world toppings or notification cadences.
 */
const checkboxScenarios: readonly Scenario[] = [
  {
    id: 'burger-additions', name: '汉堡加剂', source: 'https://m3.material.io/components/checkbox/guidelines',
    description: '在不确定的父复选框下自定义带有可选上标的食品顺序 。',
    options: { familySet: 'burger-additions', family: true, label: '增额', name: 'additions', state: 'indeterminate' },
  },
  {
    id: 'email-frequency', name: '电子邮件通知', source: 'https://m3.material.io/components/checkbox/guidelines',
    description: '设定邮件摘要频率, 使用父切换和孩子的幼稚节 。',
    options: { familySet: 'email-frequency', family: true, label: '接收电子邮件', name: 'notifications', state: 'indeterminate' },
  },
];

/** The children of the current checkbox family, or the default burger toppings. */
export const currentCheckboxChildren = (state: ComponentState): readonly CheckboxChild[] => {
  const family = checkboxFamilies[string(state, 'familySet')];
  return family ? family.children : checkboxChildren;
};

/**
 * Whether a child is checked. A checked or unchecked parent settles every child.
 * Otherwise the page's stored mix (`checkedChildren`, a comma list, or `__none__`)
 * wins; with no mix, the family's mixed child, or Tomato.
 */
export const checkboxChildChecked = (state: ComponentState, value: string): boolean => {
  if (state.state === 'checked') return true;
  if (state.state === 'unchecked') return false;
  if (typeof state.checkedChildren === 'string' && state.checkedChildren !== '') {
    return state.checkedChildren !== '__none__' && state.checkedChildren.split(',').includes(value);
  }
  const children = currentCheckboxChildren(state);
  const child = children.find(c => c.value === value);
  if (child && 'checkedWhenMixed' in child) return !!child.checkedWhenMixed;
  return value === 'tomato';
};

/** State, the option set, and the family clear a stored mix. Checked and unchecked then write a new one. */
export const checkboxEditClearsCheckedSet = (key: string): boolean =>
  key === 'state' || key === 'family' || key === 'familySet';

export const checkboxComponent = {
  group: 'Selection & input', name: '复选框', factory: 'createCheckbox', variable: 'checkbox',
  description: '选择, 或代表部分选择。 探索复选框状态、 标签和行为 。',
  summary: '单选和混合选取.',
  styles: ['checkbox'],
  scenarios: checkboxScenarios,
  controls: [
    ...section('外观', [choose('labelPosition', '标签位置', ['start', 'end'], 'end')]),
    // The m3.material.io checkbox guidelines' parent and children: the label names
    // the parent, the children are the guideline's own.
    // Value names the one standalone box's submitted value; a family's boxes carry
    // their own, so the control waits for a standalone box (`standalone`, derived).
    ...section('内容', [toggle('family', '父母和子女', true), familySetControl, text('label', '标签', 'Additions'), text('name', '名称', 'additions'), { ...text('value', '值', 'on'), enabledWhen: 'standalone' }]),
    ...section('行为', [choose('state', '状态', ['unchecked', 'checked', 'indeterminate'], 'indeterminate', 'select'), toggle('error', '错误'), toggle('required', '所需'), disabled]),
  ],
  config: (state: ComponentState): CheckboxConfig => ({
    label: string(state, 'label'), name: string(state, 'name'), value: string(state, 'value') || 'on',
    labelPosition: pick(state, 'labelPosition', ['start', 'end'], 'end'),
    checked: state.state === 'checked', indeterminate: state.state === 'indeterminate',
    // withInput writes boolean attributes by presence, so omit them when false.
    ...(bool(state, 'disabled') ? { disabled: true } : {}),
    ...(bool(state, 'required') ? { required: true } : {}),
    ...(bool(state, 'error') ? { error: true } : {}),
  }),
};
