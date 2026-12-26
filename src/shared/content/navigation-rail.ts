// The navigation rail's playground content: the destinations the rail, the drawer and
// the tabs share, its named destination sets, and its registry entry.
import type { NavigationRailConfig } from 'material/components/navigation-rail';
import { symbols } from '../icons';
import { type ComponentState, type Control, type Scenario, bool, choose, iconByName, pick, range, section, string, toggle } from './types';

export const destinations = [{ id: 'inbox', label: '收件箱', icon: iconByName('inbox') }, { id: 'favorites', label: '喜欢', icon: iconByName('heart') }, { id: 'sent', label: '发送', icon: iconByName('send') }];

/** One destination on a named rail. */
interface RailItem {
  id: string;
  label: string;
  icon: string;
}

/** The FAB the guidelines put in the rail's header. `text` makes it an extended FAB. */
export interface RailHeader {
  icon: string;
  text?: string;
  ariaLabel: string;
}

interface RailSet {
  name: string;
  ariaLabel: string;
  /** The destination the set opens on. */
  active: string;
  header?: RailHeader;
  items: readonly RailItem[];
}

/**
 * Named destination sets from m3.material.io/components/navigation-rail/guidelines
 * (read 6 October 2026). `default` is not here: today's Inbox, Favorites and Sent
 * stay exactly as they were. The expanded clock's "Sleep well" subhead is not in
 * a set: a rail item has no section type (material/.../navigation-rail/types.ts).
 */
const railSets: Record<string, RailSet> = {
  timer: {
    name: '计时器',
    ariaLabel: '时钟导航',
    active: 'timer',
    // The collapsed half of the figure is an hourglass button with no words.
    // The expanded half writes "Add timer", which the expanded-clock header shows.
    header: { icon: symbols.hourglassBottom, ariaLabel: '添加计时器' },
    items: [
      { id: 'alarm', label: '警报', icon: symbols.alarm },
      { id: 'clock', label: '时钟', icon: symbols.schedule },
      { id: 'timer', label: '计时器', icon: symbols.hourglassBottom },
      { id: 'stopwatch', label: '停止监视', icon: symbols.timer },
    ],
  },
  'expanded-clock': {
    name: '扩展时钟',
    ariaLabel: '时钟导航',
    active: 'timer',
    header: { icon: symbols.hourglassBottom, text: '添加计时器', ariaLabel: '添加计时器' },
    items: [
      { id: 'alarm', label: '警报', icon: symbols.alarm },
      { id: 'clock', label: '时钟', icon: symbols.schedule },
      { id: 'timer', label: '计时器', icon: symbols.hourglassBottom },
      { id: 'stopwatch', label: '停止监视', icon: symbols.timer },
      { id: 'schedule', label: '时间表', icon: symbols.bedtime },
      { id: 'stats', label: '状态', icon: symbols.barChart },
      { id: 'sleep-sounds', label: '睡觉的声音', icon: symbols.musicNote },
    ],
  },
};

const railSet = (state: ComponentState): RailSet | undefined => railSets[string(state, 'destinations')];

/** The Selected control's options for the destinations on the stage. */
export function railActiveOptions(state: ComponentState): { value: string; label: string }[] {
  const set = railSet(state);
  const items = set ? set.items : destinations;
  return items.map(item => ({ value: item.id, label: item.label }));
}

/** The header FAB a named set shows, or none for today's mail rail. */
export function railHeader(state: ComponentState): RailHeader | undefined {
  return railSet(state)?.header;
}

/**
 * The header the page actually builds. A text header is the extended FAB only while
 * the rail is expanded; collapsed, it is the icon-only FAB with the same icon and
 * the same accessible name. An icon-only header stays that FAB in both states.
 */
export function railHeaderForm(state: ComponentState):
  | { kind: 'extended'; icon: string; text: string; ariaLabel: string }
  | { kind: 'fab'; icon: string; ariaLabel: string }
  | undefined {
  const header = railHeader(state);
  if (!header) return;
  if (header.text && bool(state, 'expanded')) return { kind: 'extended', icon: header.icon, text: header.text, ariaLabel: header.ariaLabel };
  return { kind: 'fab', icon: header.icon, ariaLabel: header.ariaLabel };
}

const activeIds = [...destinations.map(item => item.id), ...Object.values(railSets).flatMap(set => set.items.map(item => item.id))];
const activeLabels = Object.fromEntries([...destinations, ...Object.values(railSets).flatMap(set => set.items)].map(item => [item.id, item.label]));

const destinationControl: Control = {
  ...choose('destinations', '目标', ['default', 'timer', 'expanded-clock'], 'default', 'select'),
  labels: { default: 'Default', timer: 'Timer', 'expanded-clock': 'Expanded clock' },
};

const activeControl: Control = {
  ...choose('active', '已选中', [...new Set(activeIds)], 'inbox', 'select'),
  labels: activeLabels,
};

/**
 * The rail's scenarios, from m3.material.io (read 6 October 2026). Options name
 * playground controls only. Timer is the collapsed clock rail; Expanded clock
 * opens it and adds the sleep destinations under the same tools.
 */
const navigationRailScenarios: readonly Scenario[] = [
  {
    id: 'timer', name: '计时器', source: 'https://m3.material.io/components/navigation-rail/guidelines',
    description: '平板电脑上切换时钟工具:警报,时钟,计时器和Stopwatch.',
    options: { destinations: 'timer', layout: 'standard', expanded: false, active: 'timer', badges: false, showToggle: true },
  },
  {
    id: 'expanded-clock', name: '扩展时钟', source: 'https://m3.material.io/components/navigation-rail/guidelines',
    description: '钟表栏杆扩大了所以工具名称显示 和睡觉目的地旁边。',
    options: { destinations: 'expanded-clock', layout: 'standard', expanded: true, expandedWidth: '280', active: 'timer', badges: false, showToggle: true },
  },
];

export const navigationRailComponent = {
  group: '导航', name: '侧边导航栏', factory: 'createNavigationRail', variable: 'rail',
  description: '移动到目的地之间 探索一下坍塌、扩建和模式铁路',
  summary: '一条快递铁路的主要目的地。', styles: ['navigation-rail', 'button', 'progress'],
  // The header FAB's styles: the preview only. Vanilla imports them when a set has a header.
  previewStyles: ['fab', 'extended-fab'],
  scenarios: navigationRailScenarios,
  controls: [
    ...section('版式', [choose('layout', '版式', ['standard', 'modal'], 'standard'), toggle('expanded', '已扩展'), { ...range('expandedWidth', '扩展宽度', '280'), min: 220, max: 360, step: 20 }, toggle('hideWhenCollapsed', '隐藏已崩溃')]),
    ...section('内容', [destinationControl, activeControl, toggle('badges', '徽标', true), toggle('showToggle', '菜单按钮', true)]),
    ...section('行为', [toggle('ripple', '连线', true)]),
  ],
  config: (state: ComponentState): NavigationRailConfig => {
    const set = railSet(state);
    const items = set ? set.items : destinations;
    const active = items.some(item => item.id === state.active) ? state.active : (set?.active ?? 'inbox');
    return {
      layout: pick(state, 'layout', ['standard', 'modal'], 'standard'), expanded: bool(state, 'expanded'), expandedWidth: Number(state.expandedWidth), hideWhenCollapsed: bool(state, 'hideWhenCollapsed'), showToggle: bool(state, 'showToggle'), ripple: bool(state, 'ripple'),
      ariaLabel: set?.ariaLabel ?? 'Mail navigation',
      items: items.map(item => ({
        ...item,
        active: active === item.id,
        // Today's mail rail writes `disabled: false` on every destination, as it did when Disable Sent was off.
        ...(!set ? { disabled: false } : {}),
        ...(state.badges && !set && item.id === 'inbox' ? { badge: 8, badgeLabel: '8 unread messages' } : {}),
      })),
    };
  },
};
