// The tabs' playground content: its named tab sets and its registry entry.
// The default destinations come from the navigation rail, the set the rail and the drawer share.
import type { TabsConfig } from 'material/components/tabs';
import { symbols } from '../icons';
import { destinations } from './navigation-rail';
import { type ComponentState, type Control, type Scenario, bool, choose, iconByName, section, string, toggle } from './types';

/** One tab in a named set. */
interface TabItem {
  id: string;
  label: string;
  icon?: string;
  badge?: string | number;
}

interface TabSet {
  name: string;
  /** The tab list's accessible name. */
  ariaLabel: string;
  /** The tab the set opens on. */
  active: string;
  items: readonly TabItem[];
}

/**
 * Named tab sets from m3.material.io/components/tabs/guidelines (read 6 October
 * 2026). `default` is not here: today's mailbox views stay exactly as they were.
 * Saved media badges is not a set: a badge passed when the tab is created never
 * attaches, because the tab button has no parent yet
 * (material/src/components/badge/features.ts, withAttachment).
 */
const tabSets: Record<string, TabSet> = {
  'trip-planner': {
    name: '旅行规划员',
    ariaLabel: '旅费',
    active: 'flights',
    items: [
      { id: 'flights', label: '飞行', icon: symbols.flight },
      { id: 'trips', label: '旅行', icon: symbols.luggage },
      { id: 'explore', label: '探索', icon: symbols.explore },
    ],
  },
  'media-gallery': {
    name: '媒体画廊',
    ariaLabel: '已保存的媒体',
    active: 'video',
    items: [
      { id: 'video', label: '视频', icon: symbols.videocam },
      { id: 'photos', label: '照片', icon: symbols.photoLibrary },
      { id: 'audio', label: '音频', icon: symbols.musicNote },
    ],
  },
  'recipe-sections': {
    name: '食谱部分',
    ariaLabel: '食谱',
    active: 'overview',
    items: [
      { id: 'overview', label: '概览' },
      { id: 'ingredients', label: '成份数' },
      { id: 'instructions', label: '说明' },
    ],
  },
};

const tabSet = (state: ComponentState): TabSet | undefined => tabSets[string(state, 'tabSet')];

const extraTabs = ['Drafts', 'Archive', 'Trash'].map(label => ({ id: label.toLowerCase(), label, icon: iconByName('inbox') }));

/** The tabs on the stage: today's mailbox, or the named set. */
function currentTabs(state: ComponentState): TabItem[] {
  const set = tabSet(state);
  if (!set) return [...destinations, ...(state.count === '6' ? extraTabs : [])];
  return set.items.map(item => ({ ...item }));
}

/** The tab list's accessible name. Default stays "Mailbox views". */
export function tabsAriaLabel(state: ComponentState): string {
  return tabSet(state)?.ariaLabel ?? 'Mailbox views';
}

/** The Selected control's options for the tabs on the stage. */
export function tabActiveOptions(state: ComponentState): { value: string; label: string }[] {
  return currentTabs(state).map(item => ({ value: item.id, label: item.label }));
}

const selectable = [
  ...destinations.map(item => [item.id, item.label] as const),
  ...extraTabs.map(item => [item.id, item.label] as const),
  ...Object.values(tabSets).flatMap(set => set.items.map(item => [item.id, item.label] as const)),
];

const tabSetControl: Control = {
  ...choose('tabSet', '选项卡', ['default', 'trip-planner', 'media-gallery', 'recipe-sections'], 'default', 'select'),
  labels: { default: 'Default', ...Object.fromEntries(Object.entries(tabSets).map(([id, set]) => [id, set.name])) },
};

const activeControl: Control = {
  ...choose('active', '已选中', [...new Set(selectable.map(([id]) => id))], 'inbox', 'select'),
  labels: Object.fromEntries(selectable),
};

/**
 * The tabs' scenarios, from m3.material.io (read 6 October 2026). Options name
 * playground controls only. Trip planner is the travel bar, Media gallery the
 * library, and Recipe sections the text bar.
 */
const tabsScenarios: readonly Scenario[] = [
  {
    id: 'trip-planner', name: '旅行规划员', source: 'https://m3.material.io/components/tabs/guidelines',
    description: '选择旅行视图:飞行,出行或探索.',
    options: { tabSet: 'trip-planner', variant: 'primary', icons: true, badges: false, active: 'flights' },
  },
  {
    id: 'media-gallery', name: '媒体画廊', source: 'https://m3.material.io/components/tabs/guidelines',
    description: '切换视频,相片和音频之间的被保存媒体库.',
    options: { tabSet: 'media-gallery', variant: 'primary', icons: true, badges: false, active: 'video' },
  },
  {
    id: 'recipe-sections', name: '食谱部分', source: 'https://m3.material.io/components/tabs/guidelines',
    description: '通取一出"食谱":"概论","入物","训导".',
    options: { tabSet: 'recipe-sections', variant: 'secondary', icons: false, badges: false, active: 'overview' },
  },
];

export const tabsComponent = {
  group: '导航', name: '选项卡', factory: 'createTabs', variable: 'tabs',
  description: '切换到相关取景区相关相关相关的相关相关取景地. 试取主和副分页,图标和徽章.',
  summary: '相关视图,一个活动标签 。', styles: ['progress', 'button', 'badge', 'tabs'],
  scenarios: tabsScenarios,
  controls: [
    ...section('外观', [choose('variant', '变体', ['primary', 'secondary'], 'primary'), toggle('showDivider', '分隔线', true)]),
    ...section('内容', [tabSetControl, activeControl, toggle('icons', '图标', true), toggle('badges', '徽标'), { ...choose('count', '标签计数', ['3', '6'], '3'), enabledWhen: 'tabsDefault', replaced: 'tabsDefault' }]),
    ...section('行为', [toggle('scrollable', '可滚动'), toggle('autoActivate', '在箭头键上选择')]),
  ],
  config: (state: ComponentState): TabsConfig => {
    const named = tabSet(state);
    const items = currentTabs(state);
    const active = items.some(item => item.id === state.active) ? state.active : (named?.active ?? 'inbox');
    return {
      variant: string(state, 'variant'), showDivider: bool(state, 'showDivider'), scrollable: bool(state, 'scrollable'), ...(state.autoActivate ? { autoActivate: true } : {}),
      tabs: items.map(item => ({
        text: item.label, value: item.id, state: active === item.id ? 'active' as const : 'inactive' as const,
        ...(!named ? { disabled: false } : {}),
        ...(state.icons && item.icon ? { icon: item.icon } : {}),
        ...(state.badges && !named && item.id === 'inbox' ? { badge: 8 } : {}),
        ...(state.badges && named && item.badge !== undefined ? { badge: item.badge } : {}),
      })),
    };
  },
};
