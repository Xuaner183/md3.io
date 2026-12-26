// The radio buttons' playground content: its named option sets and its registry
// entry, moved from src/shared/components.ts.
import type { RadiosConfig } from 'material/components/radios';
import { type ComponentState, type Control, type Scenario, bool, choose, disabled, pick, section, string, text, toggle } from './types';

export interface RadioOption {
  readonly value: string;
  readonly label: string;
  readonly disabled?: boolean;
}

export interface RadioOptionSet {
  readonly name: string;
  readonly groupName: string;
  readonly ariaLabel: string;
  readonly defaultValue: string;
  readonly options: readonly RadioOption[];
}

export const radioOptionSets: Record<string, RadioOptionSet> = {
  'express-delivery': {
    name: '快递',
    groupName: 'delivery',
    ariaLabel: '交付方法',
    defaultValue: 'express',
    options: [
      { value: 'standard', label: '标准' },
      { value: 'express', label: '运算' },
      { value: 'pickup', label: '接电话' },
    ],
  },
  'catalog-sort': {
    name: '目录排序',
    groupName: 'sort',
    ariaLabel: '排序为',
    defaultValue: 'relevance',
    options: [
      { value: 'relevance', label: '相关性' },
      { value: 'lowest-price', label: '最低价格' },
      { value: 'highest-rating', label: '最高评级' },
      { value: 'most-reviewed', label: '接受审查最多的' },
    ],
  },
  'phone-ringtone': {
    name: '电话铃声',
    groupName: 'ringtone',
    ariaLabel: '灵通克',
    defaultValue: 'callisto',
    options: [
      { value: 'none', label: '无' },
      { value: 'callisto', label: '歌词' },
      { value: 'ganymede', label: '甘美地岛' },
      { value: 'luna', label: '月花( 月花)' },
    ],
  },
  'app-language': {
    name: 'App 语言',
    groupName: 'language',
    ariaLabel: '语言',
    defaultValue: 'en',
    options: [
      { value: 'en', label: '英语' },
      { value: 'zh', label: '汉语 (普通话).' },
      { value: 'es', label: '西班牙语' },
    ],
  },
  // The settings figure in the guidelines (read 8 October 2026): two radios for
  // "Allow notifications" / "Turn off notifications" beside multi-select checkboxes.
  'notifications': {
    name: '通知',
    groupName: 'notifications',
    ariaLabel: '通知',
    defaultValue: 'allow',
    options: [
      { value: 'allow', label: '允许通知' },
      { value: 'off', label: '关闭通知' },
    ],
  },
};
radioOptionSets['delivery'] = radioOptionSets['express-delivery'];

export const radioAriaLabel = (state: ComponentState): string => {
  const set = radioOptionSets[string(state, 'optionSet')];
  return set ? set.ariaLabel : 'Delivery method';
};

const optionSetControl: Control = {
  ...choose('optionSet', '选项', ['default', 'express-delivery', 'catalog-sort', 'phone-ringtone', 'app-language', 'notifications'], 'default', 'select'),
  labels: {
    default: 'Default',
    'express-delivery': 'Express delivery',
    'catalog-sort': 'Catalog sort',
    'phone-ringtone': 'Phone ringtone',
    'app-language': 'App language',
    'notifications': 'Notifications',
  },
};

const allRadioValues = [
  'standard', 'express', 'pickup',
  'relevance', 'lowest-price', 'highest-rating', 'most-reviewed',
  'none', 'callisto', 'ganymede', 'luna',
  'en', 'zh', 'es',
  'allow', 'off',
] as const;

const radioValueControl: Control = {
  ...choose('value', '已选中', allRadioValues, 'standard', 'select'),
  labels: {
    standard: 'Standard', express: 'Express', pickup: 'Pick up',
    relevance: 'Relevance', 'lowest-price': 'Lowest price', 'highest-rating': 'Highest rating', 'most-reviewed': 'Most reviewed',
    none: 'None', callisto: 'Callisto', ganymede: 'Ganymede', luna: 'Luna',
    en: 'English', zh: 'Chinese (Mandarin)', es: 'Spanish',
    allow: 'Allow notifications', off: 'Turn off notifications',
  },
};

/**
 * The radio buttons' scenarios, from m3.material.io (read 8 October 2026). Options name
 * playground controls only. Radio buttons allow selecting a single option from a set of
 * five or fewer options. One option is always pre-selected across shipping methods,
 * catalog sorting, ringtone selection, language settings, and notification settings.
 * The guidelines' settings figure shows two radios for "Allow notifications" /
 * "Turn off notifications" beside multi-select checkboxes (caption: "Radio buttons are
 * single-select, unlike checkboxes which are multi-select"), and the page directs
 * "Radio buttons should be vertically listed and have one option always selected"
 * (caution figure: "Avoid using horizontal radio button lists") — so the notifications
 * group is vertical.
 */
const radiosScenarios: readonly Scenario[] = [
  {
    id: 'express-delivery', name: '快递', source: 'https://m3.material.io/components/radio-button/guidelines',
    description: '选择快速交货的运出速度。',
    options: { optionSet: 'express-delivery', value: 'express', name: 'delivery' },
  },
  {
    id: 'catalog-sort', name: '目录排序', source: 'https://m3.material.io/components/radio-button/guidelines',
    description: '选择搜索结果或目录列表的顺序,选择相关性。',
    options: { optionSet: 'catalog-sort', value: 'relevance', name: 'sort' },
  },
  {
    id: 'phone-ringtone', name: '电话铃声', source: 'https://m3.material.io/components/radio-button/guidelines',
    description: '从音频铃声列表中选择一个接通的呼叫铃声 。',
    options: { optionSet: 'phone-ringtone', value: 'callisto', name: 'ringtone' },
  },
  {
    id: 'app-language', name: 'App 语言', source: 'https://m3.material.io/components/radio-button/guidelines',
    description: '选择界面从支持的系统本地化显示语言.',
    options: { optionSet: 'app-language', value: 'en', name: 'language' },
  },
  {
    id: 'notifications', name: '通知', source: 'https://m3.material.io/components/radio-button/guidelines',
    description: '打开或关闭设置中的应用程序通知; 将两个选项读作完整的短语,因此该组被垂直列出, 并预选了允许通知 。',
    options: { optionSet: 'notifications', value: 'allow', name: 'notifications', direction: 'vertical' },
  },
];

export const radiosComponent = {
  group: 'Selection & input', name: '单选按钮', factory: 'createRadios', variable: 'radios',
  description: '从一个集中选择一个选项。 探索方向、 标签位置和禁用选项 。',
  summary: '相关组合中的一个选择。', styles: ['radios'],
  scenarios: radiosScenarios,
  controls: [
    ...section('版式', [choose('direction', '方向', ['vertical', 'horizontal'], 'vertical'), toggle('labelBefore', '标签前')]),
    ...section('内容', [optionSetControl, text('name', '名称', 'delivery'), radioValueControl]),
    ...section('行为', [toggle('disableExpress', '禁用一个选项', false, 'isDelivery'), disabled]),
  ],
  config: (state: ComponentState): RadiosConfig => {
    const set = radioOptionSets[string(state, 'optionSet')];
    const name = string(state, 'name') || (set ? set.groupName : 'delivery');
    const isDelivery = !set || set.groupName === 'delivery';
    const rawOptions = set
      ? set.options.map(option => ({
          ...option,
          ...(isDelivery && option.value === 'express' && bool(state, 'disableExpress') ? { disabled: true } : {}),
        }))
      : [
          { value: 'standard', label: '标准' },
          { value: 'express', label: '运算', disabled: bool(state, 'disableExpress') },
          { value: 'pickup', label: '接电话' },
        ];
    const defaultValue = set ? set.defaultValue : 'standard';
    let value = string(state, 'value') || defaultValue;
    if (isDelivery && bool(state, 'disableExpress') && value === 'express') value = 'standard';
    return {
      name,
      direction: pick(state, 'direction', ['vertical', 'horizontal'], 'vertical'),
      value,
      disabled: bool(state, 'disabled'),
      options: rawOptions.map(option => ({ ...option, labelBefore: bool(state, 'labelBefore') })),
    };
  },
};
