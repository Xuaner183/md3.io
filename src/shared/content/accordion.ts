import { choose, pick, section, toggle, type ComponentDefinition } from './types';

export type AccordionLayout = 'sections' | 'table';
export type AccordionVariant = 'plain' | 'surface' | 'surface-container';
export type AccordionDividers = 'full' | 'inset' | 'none';
export type AccordionChevron = 'start' | 'end';
export type AccordionDensity = 0 | -1 | -2 | -3;

export interface AccordionColumn {
  key: string;
  title: string;
  align?: 'start' | 'end';
  width?: string;
  sortable?: boolean;
}

export interface AccordionRowConfig {
  id: string;
  title?: string;
  supportingText?: string;
  badge?: string;
  expandable?: boolean;
  expanded?: boolean;
  disabled?: boolean;
  cells?: Record<string, string | number>;
  children?: readonly { id: string; cells: Record<string, string | number> }[];
  content?: string;
}

export interface AccordionConfig {
  rows?: readonly AccordionRowConfig[];
  layout?: AccordionLayout;
  columns?: readonly AccordionColumn[];
  total?: false | Record<string, string | number>;
  sort?: false | 'auto' | { key: string; direction?: 'ascending' | 'descending' };
  expandable?: 'all' | 'none';
  multiple?: boolean;
  density?: AccordionDensity;
  variant?: AccordionVariant;
  dividers?: AccordionDividers;
  chevron?: AccordionChevron;
  motion?: boolean;
  onOpen?: (detail: { id: string; expanded: boolean }) => void;
  onClose?: (detail: { id: string; expanded: boolean }) => void;
  onToggle?: (detail: { id: string; expanded: boolean }) => void;
  onSort?: (detail: { key: string; direction: 'ascending' | 'descending' }) => void;
}

const layouts = ['sections', 'table'] as const;
const variants = ['plain', 'surface', 'surface-container'] as const;
const dividers = ['full', 'inset', 'none'] as const;
const chevrons = ['end', 'start'] as const;
const densities = ['0', '-1', '-2', '-3'] as const;

export const ACCORDION_README_URL =
  'https://github.com/floor/material-addons/blob/9a47dd80e43e79d46268ca84adec6bbb232e7bf8/src/components/accordion/README.md';

export const accordionSectionRows: readonly AccordionRowConfig[] = [
  {
    id: 'schedule',
    title: '时间表',
    supportingText: 'Tuesday, 10:00–12:00',
    expanded: true,
    content: 'Doors open at 09:45. Bring a laptop for the working session.',
  },
  {
    id: 'venue',
    title: '地点',
    badge: 'Room 4',
    content: 'The workshop meets in the second-floor studio.',
  },
  {
    id: 'materials',
    title: '材料',
    supportingText: '抵达时提供',
    content: 'Printed guides, colour swatches and sample kits are ready at each table.',
  },
];

export const accordionCompactRows: readonly AccordionRowConfig[] = [
  {
    id: 'schedule',
    title: '时间表',
    supportingText: 'Tuesday, 10:00–12:00',
    expanded: true,
    content: 'Doors open at 09:45. Bring a laptop for the working session.',
  },
  {
    id: 'venue',
    title: '地点',
    badge: 'Room 4',
    content: 'The workshop meets in the second-floor studio.',
  },
];

export const accordionCardRows: readonly AccordionRowConfig[] = [
  {
    id: 'schedule',
    title: '时间表',
    supportingText: 'Tuesday, 10:00–12:00',
    content: 'Doors open at 09:45. Bring a laptop for the working session.',
  },
  {
    id: 'venue',
    title: '地点',
    badge: 'Room 4',
    content: 'The workshop meets in the second-floor studio.',
  },
];

export const accordionTableColumns: readonly AccordionColumn[] = [
  { key: 'category', title: '类别', sortable: true },
  { key: 'items', title: '项目', align: 'end', sortable: true },
  { key: 'budget', title: '预算', align: 'end', sortable: true },
];

export const accordionTableRows: readonly AccordionRowConfig[] = [
  {
    id: 'design',
    expanded: true,
    cells: { category: 'Design', items: 4, budget: '$12,400' },
    children: [
      { id: 'design-typography', cells: { category: 'Typography audit', items: 2, budget: '$4,200' } },
      { id: 'design-tokens', cells: { category: 'Component tokens', items: 2, budget: '$8,200' } },
    ],
  },
  {
    id: 'engineering',
    cells: { category: 'Engineering', items: 6, budget: '$18,600' },
    children: [
      { id: 'engineering-runtime', cells: { category: 'Core runtime', items: 4, budget: '$12,100' } },
      { id: 'engineering-accessibility', cells: { category: 'Accessibility tests', items: 2, budget: '$6,500' } },
    ],
  },
];

export const accordionTableTotal: Record<string, string | number> = {
  category: 'Total',
  items: 10,
  budget: '$31,000',
};

export type AccordionPreset = 'card' | 'sections' | 'compact' | 'table';

export const accordionPresets: Record<AccordionPreset, Pick<AccordionConfig, 'rows' | 'columns' | 'total'>> = {
  card: { rows: accordionCardRows },
  sections: { rows: accordionSectionRows },
  compact: { rows: accordionCompactRows },
  table: { rows: accordionTableRows, columns: accordionTableColumns, total: accordionTableTotal },
};

export const accordionComponent: ComponentDefinition<AccordionConfig> = {
  group: '扩展组件',
  name: '手风琴',
  factory: 'createAccordion',
  variable: 'accordion',
  description: '与 Draver 一起的表格形状的披露列表中的相关章节 显示运动 。',
  summary: '将分组的章节或表格行显示在位 。',
  styles: ['drawer'],
  previewLayout: 'fill',
  controls: [
    ...section('内容', [
      choose('layout', '版式', layouts, 'sections'),
      toggle('multiple', '允许多个打开', false),
      toggle('sort', '可排序列', false),
    ]),
    ...section('外观', [
      choose('variant', '变体', variants, 'surface'),
      choose('dividers', '分割符', dividers, 'full'),
      choose('chevron', '雪佛龙', chevrons, 'end'),
      choose('density', '密度', densities, '0'),
      toggle('motion', '动议', true),
    ]),
  ],
  scenarios: [
    {
      id: 'workshop-details',
      name: '讲习班详情',
      description: '在一个一栏披露表中的分组相关活动部分。',
      options: { layout: 'sections', variant: 'surface', dividers: 'full' },
      source: ACCORDION_README_URL,
    },
    {
      id: 'quarterly-budget',
      name: '季度预算',
      description: '比较可排序表格中分组数字与子行和行总数。',
      options: { layout: 'table', variant: 'surface-container', sort: true, multiple: true },
      source: ACCORDION_README_URL,
    },
  ],
  config: (state): AccordionConfig => {
    const layout = pick(state, 'layout', layouts, 'sections');
    const variant = pick(state, 'variant', variants, 'surface');
    const divider = pick(state, 'dividers', dividers, 'full');
    const chevron = pick(state, 'chevron', chevrons, 'end');
    const density = Number(pick(state, 'density', densities, '0')) as AccordionDensity;
    const multiple = state.multiple === true;
    const motion = state.motion !== false;
    const sort = layout === 'table' && state.sort === true ? 'auto' : false;
    return {
      rows: layout === 'table' ? accordionTableRows : accordionSectionRows,
      ...(layout !== 'sections' ? { layout } : {}),
      ...(layout === 'table' ? { columns: accordionTableColumns, total: accordionTableTotal } : {}),
      ...(sort ? { sort } : {}),
      ...(multiple ? { multiple } : {}),
      ...(density !== 0 ? { density } : {}),
      ...(variant !== 'surface' ? { variant } : {}),
      ...(divider !== 'full' ? { dividers: divider } : {}),
      ...(chevron !== 'end' ? { chevron } : {}),
      ...(!motion ? { motion: false } : {}),
    };
  },
};
