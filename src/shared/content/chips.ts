// The chips' playground content: its named chip sets and its registry entry, moved
// from src/shared/components.ts.
import type { ChipsConfig } from 'material/components/chips';
import { symbols } from '../icons';
import { type ComponentState, type Control, type Scenario, bool, choose, disabled, iconByName, pick, section, string, text, toggle } from './types';

export interface ChipItemData {
  value: string;
  label: string;
  type?: 'assist' | 'filter' | 'input' | 'suggestion';
  selected?: boolean;
  avatar?: string;
  leadingIcon?: string;
}

export interface ChipSetDefinition {
  name: string;
  label: string;
  type: 'assist' | 'filter' | 'input' | 'suggestion';
  chips: readonly ChipItemData[];
}

export const chipSets: Record<string, ChipSetDefinition> = {
  'email-recipients': {
    name: '电子邮件收件人',
    label: 'To',
    type: 'input',
    chips: [
      { value: 'ziad', label: '齐阿德·阿瓦德', type: 'input', avatar: symbols.accountCircle },
      { value: 'mohammad', label: '穆罕默德', type: 'input', avatar: symbols.accountCircle },
    ],
  },
  'experience-actions': {
    name: '二. 经验行动',
    // No group label: the m3.material.io figure shows the chips alone.
    label: '',
    type: 'assist',
    chips: [
      { value: 'photos', label: '添加相片( E)', type: 'assist', leadingIcon: symbols.addAPhoto },
      { value: 'dishes', label: '添加盘子', type: 'assist', leadingIcon: symbols.restaurant },
      { value: 'rate', label: '费率地点', type: 'assist', leadingIcon: symbols.star },
    ],
  },
  'quick-replies': {
    name: '快速回复',
    // No group label: the m3.material.io figure shows the chips alone.
    label: '',
    type: 'suggestion',
    chips: [
      { value: 'agree', label: '我同意,我同意你的话', type: 'suggestion' },
      { value: 'looks-good', label: '对我来说不错', type: 'suggestion' },
      { value: 'thank-you', label: '谢谢', type: 'suggestion' },
    ],
  },
  'category-filters': {
    name: '类别过滤器',
    label: '类别',
    type: 'filter',
    chips: [
      { value: 'apartment', label: '公寓', type: 'filter' },
      { value: 'accessories', label: '附属设备', type: 'filter' },
      { value: 'tops', label: '顶端', type: 'filter', selected: true },
      { value: 'shoes', label: '鞋类', type: 'filter' },
    ],
  },
};
chipSets['catalog-filters'] = chipSets['category-filters'];

const defaultChipSet: ChipSetDefinition = {
  name: '默认值',
  label: '权益',
  type: 'filter',
  chips: [
    { value: 'hiking', label: '徒步旅行', type: 'filter', selected: true },
    { value: 'music', label: '音乐', type: 'filter', selected: false },
    { value: 'food', label: '粮食', type: 'filter', selected: false },
  ],
};

const chipSetControl: Control = {
  ...choose('chipSet', '芯片集( T)', ['default', 'email-recipients', 'experience-actions', 'quick-replies', 'category-filters'], 'default', 'select'),
  labels: { default: 'Default', ...Object.fromEntries(Object.entries(chipSets).map(([id, set]) => [id, set.name])) },
};

/**
 * The chips' scenarios, from m3.material.io (read 5 October 2026). Options name
 * playground controls only. Named chip sets provide authentic situations for each
 * chip variant: contact input chips with avatars and remove buttons, assist chips
 * with action icons, quick replies for chat suggestions, and catalog filter chips
 * with active multi-selection.
 */
const chipsScenarios: readonly Scenario[] = [
  {
    id: 'email-recipients', name: '电子邮件收件人', source: 'https://m3.material.io/components/chips/guidelines',
    description: '用显示相机的收件人联系芯片对电子邮件草稿进行访问并删除按钮 。',
    options: { chipSet: 'email-recipients', type: 'input', label: 'To' },
  },
  {
    id: 'experience-actions', name: '二. 经验行动', source: 'https://m3.material.io/components/chips/guidelines',
    description: '推动后续行动(增加照片、增加盘子、收费地点),',
    options: { chipSet: 'experience-actions', type: 'assist', label: '' },
  },
  {
    id: 'quick-replies', name: '快速回复', source: 'https://m3.material.io/components/chips/guidelines',
    description: '提示在信件下面的一塔普对话响应短语 。',
    options: { chipSet: 'quick-replies', type: 'suggestion', label: '' },
  },
  {
    id: 'catalog-filters', name: '类别过滤器', source: 'https://m3.material.io/components/chips/guidelines',
    description: '在过滤结果表中过滤部门分类目录,并选择Tops.',
    options: { chipSet: 'category-filters', type: 'filter', label: '类别', multiSelect: true },
  },
];
export const chipsComponent = {
  group: 'Selection & input', name: '标签块', factory: 'createChips', variable: 'chips',
  description: '探索紧凑的选择和行动。尝试四个芯片类型、高地、图标和相机,以及单或多选择。',
  summary: '紧凑的选择,过滤器,和行动。', styles: ['chips'],
  scenarios: chipsScenarios,
  controls: [
    // The four M3 chip types. Elevation is for assist, filter and suggestion chips; an
    // avatar for input chips; selection for filter and input chips.
    ...section('外观', [choose('type', '类型', ['assist', 'filter', 'input', 'suggestion'], 'filter', 'select'), toggle('elevated', '升华', false, 'elevatedAllowed'), toggle('vertical', '垂直布局'), toggle('icons', '引导图标'), { ...toggle('avatar', '有远见', false, 'inputType'), replaced: 'chipSetDefault' }, toggle('trailingMenu', '拖曳菜单', false, 'filterType'), toggle('draggable', '可拖动')]),
    ...section('内容', [chipSetControl, text('label', '组标签', 'Interests')]),
    ...section('行为', [toggle('multiSelect', '多重选择', true, 'selectable'), toggle('selectionRequired', '需要选择', false, 'selectable'), disabled]),
  ],
  config: (state: ComponentState): ChipsConfig => {
    const set = chipSets[string(state, 'chipSet')] ?? defaultChipSet;
    const isDefault = set === defaultChipSet;
    let singleSelectedSeen = false;
    return {
      label: string(state, 'label') || set.label,
      vertical: bool(state, 'vertical'),
      multiSelect: bool(state, 'multiSelect'),
      selectionRequired: bool(state, 'selectionRequired'),
      chips: set.chips.map(chip => {
        let isSelected = typeof state.selectedChips === 'string'
          ? state.selectedChips === '__none__'
            ? false
            : state.selectedChips.split(',').filter(Boolean).includes(chip.value)
          : chip.selected === true;
        if (!bool(state, 'multiSelect')) {
          if (isSelected && !singleSelectedSeen) {
            singleSelectedSeen = true;
          } else {
            isSelected = false;
          }
        }
        return {
          ...chip,
          type: pick(state, 'type', ['assist', 'filter', 'input', 'suggestion'], set.type),
          ...(state.elevatedAllowed && bool(state, 'elevated') ? { elevated: true } : {}),
          ...(state.selectable ? { selected: isSelected } : {}),
          disabled: bool(state, 'disabled'),
          ...(state.filterType && bool(state, 'trailingMenu') ? { trailingMenu: true } : {}),
          ...(isDefault && state.inputType && bool(state, 'avatar') ? { avatar: symbols.accountCircle } : {}),
          ...(isDefault && bool(state, 'icons') ? { leadingIcon: iconByName('heart') } : {}),
        };
      }),
    };
  },
};
