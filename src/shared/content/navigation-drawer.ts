// The drawer's playground content: its named destination sets and its registry entry.
// The default is a photos app, from the page's accessibility figures (read 8 October
// 2026): Photos, Albums, Recents, Trash — "A navigation drawer item's label text and
// accessibility label both read “photos.” The role is “tab.”" and "While the visible
// label text reads Recents, the accessibility label for this destination clarifies its
// function: Recent images". The mail drawer the default used to be is the mailbox set
// below, built from the destinations the rail and the tabs share.
import type { NavigationDrawerConfig, NavigationDrawerItemConfig } from 'material/components/drawer';
import { symbols } from '../icons';
import { destinations } from './navigation-rail';
import { type ComponentState, type Control, type Scenario, bool, choose, range, section, string, text, toggle } from './types';

/** One row of a named drawer: a destination, a divider, or a section label. */
type DrawerRow = NavigationDrawerItemConfig;

interface DrawerSet {
  name: string;
  /** The destination the set opens on. */
  active: string;
  items: readonly DrawerRow[];
}

/** The default drawer's destinations: the photos app of the page's accessibility figures. */
const defaultDestinations = [
  { id: 'photos', label: '照片', icon: symbols.image },
  { id: 'albums', label: '相册', icon: symbols.album },
  { id: 'recents', label: '最近的情况', icon: symbols.schedule },
  { id: 'trash', label: '废件箱', icon: symbols.delete },
] as const;

/**
 * Named destination sets from m3.material.io/components/navigation-drawer/guidelines
 * (read 8 October 2026). `default` is not here: today's photos app stays exactly as it
 * was. mailbox is the mail drawer the default used to be (the rail's Inbox, Favorites,
 * Sent under "Your mailbox", eight unread on Inbox). mailbox-folders follows the
 * desktop figure: Mail, Inbox 24, Outbox 100+, Favorites, Trash, then Personal Folders.
 */
const drawerSets: Record<string, DrawerSet> = {
  mailbox: {
    name: '邮箱',
    active: 'inbox',
    items: [
      { type: 'section', sectionLabel: 'Your mailbox' },
      ...destinations.map(item => ({
        id: item.id, label: item.label, icon: item.icon, disabled: false,
        ...(item.id === 'inbox' ? { badge: '8' } : {}),
      })),
    ],
  },
  'mailbox-folders': {
    name: '邮箱文件夹',
    active: 'inbox',
    items: [
      { id: 'inbox', label: '收件箱', icon: symbols.inbox, badge: '24' },
      { id: 'outbox', label: '发件箱', icon: symbols.send, badge: '100+' },
      { id: 'favorites', label: '喜欢', icon: symbols.heart },
      { id: 'trash', label: '废件箱', icon: symbols.delete },
      { type: 'divider' },
      { type: 'section', sectionLabel: 'Personal Folders' },
      { id: 'friends', label: '朋友们', icon: symbols.folder },
      { id: 'volunteering', label: '志愿工作', icon: symbols.folder },
      { id: 'work', label: '工作', icon: symbols.folder },
    ],
  },
  // badge-m3-5. Photos is `image`, Fonts is `font_download` (A in a square),
  // Documents is `article` (a square of text lines), Delete is `delete`.
  files: {
    name: '文件',
    active: 'photos',
    items: [
      { id: 'photos', label: '照片', icon: symbols.image, badge: '999+' },
      { id: 'fonts', label: '字体', icon: symbols.fontDownload },
      { id: 'documents', label: '文档', icon: symbols.article },
      { id: 'delete', label: '删除', icon: symbols.delete },
    ],
  },
};

const drawerSet = (state: ComponentState): DrawerSet | undefined => drawerSets[string(state, 'destinations')];

/** The rows on the stage: the photos app, or the named set with the toggles applied. */
function drawerItems(state: ComponentState): NavigationDrawerItemConfig[] {
  const set = drawerSet(state);
  if (!set) {
    return defaultDestinations.map(item => ({
      id: item.id, label: item.label, ...(state.icons ? { icon: item.icon } : {}), active: state.active === item.id, disabled: false,
    }));
  }
  const active = set.items.some(item => item.id === state.active) ? state.active : set.active;
  return set.items.flatMap(item => {
    if (!state.sections && (item.type === 'section' || item.type === 'divider')) return [];
    if (item.type === 'section' || item.type === 'divider') return [{ ...item }];
    const { icon, badge, ...rest } = item;
    return [{
      ...rest,
      ...(state.icons && icon ? { icon } : {}),
      ...(state.badges && badge ? { badge } : {}),
      active: active === item.id,
    }];
  });
}

/** The Selected control's options for the destinations on the stage. */
export function drawerActiveOptions(state: ComponentState): { value: string; label: string }[] {
  return drawerItems(state).flatMap(item => item.id && item.label ? [{ value: item.id, label: item.label }] : []);
}

const selectable = [
  ...destinations.map(item => [item.id, item.label] as const),
  ['outbox', 'Outbox'], ['trash', 'Trash'], ['friends', 'Friends'], ['volunteering', 'Volunteering'], ['work', 'Work'],
  ['photos', 'Photos'], ['albums', 'Albums'], ['recents', 'Recents'], ['fonts', 'Fonts'], ['documents', 'Documents'], ['delete', 'Delete'],
] as const;

const destinationControl: Control = {
  ...choose('destinations', '目标', ['default', 'mailbox', 'mailbox-folders', 'files'], 'default', 'select'),
  labels: { default: 'Default', mailbox: 'Mailbox', 'mailbox-folders': 'Mailbox folders', files: 'Files' },
};

const activeControl: Control = {
  ...choose('active', '已选中', [...new Set(selectable.map(([id]) => id))], 'photos', 'select'),
  labels: Object.fromEntries(selectable),
};

/**
 * The drawer's scenarios, from m3.material.io (read 8 October 2026). Options name
 * playground controls only. Mailbox is the mail drawer the default used to be;
 * mailbox folders is the desktop drawer's mail list.
 */
const drawerScenarios: readonly Scenario[] = [
  {
    id: 'mailbox', name: '邮箱', source: 'https://m3.material.io/components/navigation-drawer/guidelines',
    description: 'A mail app\'s drawer: Inbox with eight unread, Favorites, and Sent under a "Your mailbox" label.',
    options: { destinations: 'mailbox', variant: 'standard', headline: '邮件', active: 'inbox', icons: true, badges: true, sections: true, open: true },
  },
  {
    id: 'mailbox-folders', name: '邮箱文件夹', source: 'https://m3.material.io/components/navigation-drawer/guidelines',
    description: '一个邮件抽屉:有计数的收件箱和出件箱,Favorites和Trash,然后是个人文件夹.',
    options: { destinations: 'mailbox-folders', variant: 'standard', headline: '邮件', active: 'inbox', icons: true, badges: true, sections: true, open: true },
  },
  {
    id: 'files', name: '文件', source: 'https://m3.material.io/components/badges/guidelines',
    description: '带有所选照片的文件抽屉,并点出它持有的,然后是字体、文档和删除。',
    options: { destinations: 'files', variant: 'standard', headline: '文件', active: 'photos', icons: true, badges: true, sections: false, open: true },
  },
];

export const navigationDrawerComponent = {
  group: '导航', name: '导航抽屉', factory: 'createNavigationDrawer', variable: 'drawer',
  description: '探索带有目的地,区块标签和徽章的导航抽屉.',
  summary: '分组的目的地在一个侧面板。', styles: ['drawer', 'button', 'progress'],
  scenarios: drawerScenarios,
  controls: [
    ...section('外观', [choose('variant', '变体', ['standard', 'modal'], 'standard'), toggle('dense', '深色')]),
    ...section('版式', [choose('position', '职位', ['start', 'end'], 'start'), { ...range('width', '宽度', '280'), min: 220, max: 360, step: 20 }]),
    // The photos default has no badge and no section, so those toggles do nothing there.
    // They stay, greyed, until Destinations is a named set (the panel's enabledWhen).
    ...section('内容', [destinationControl, text('headline', '标题', 'Photos'), activeControl, toggle('icons', '图标', true), toggle('badges', '徽标', true, 'namedDestinations'), toggle('sections', '区域标签', true, 'namedDestinations')]),
    ...section('行为', [toggle('open', '打开', true), toggle('dismissible', '开除', true)]),
  ],
  config: (state: ComponentState): NavigationDrawerConfig => ({ variant: string(state, 'variant'), position: string(state, 'position'), width: Number(state.width), dense: bool(state, 'dense'), headline: string(state, 'headline'), open: bool(state, 'open'), dismissible: bool(state, 'dismissible'),
    items: drawerItems(state) }),
};
