// The FAB menu's playground content: its named item sets and its registry entry.
import type { FabMenuConfig, FabMenuItem } from 'material/components/fab-menu';
import { symbols } from '../icons';
import { type ComponentState, type Scenario, choose, iconByName, pick, section, string, toggle } from './types';

interface MenuSet {
  name: string;
  /** Accessible name of the FAB. It is not drawn. */
  ariaLabel: string;
  items: readonly FabMenuItem[];
}

/**
 * Named menus from the saved figures. `default` is not here: Reply, Forward,
 * Favorite, Bookmark, Download and Archive stay exactly as they were.
 */
const menuSets: Record<string, MenuSet> = {
  'new-music': {
    name: '新音乐',
    ariaLabel: '创建',
    items: [
      { id: 'playlist', text: '新建播放列表', icon: symbols.musicNote },
      { id: 'collection', text: '新收藏库', icon: symbols.libraryMusic },
      { id: 'station', text: '新站点', icon: symbols.radio },
    ],
  },
  'photo-categories': {
    name: '图片类别',
    ariaLabel: '图片类别',
    items: [
      { id: 'pets', text: '宠物', icon: symbols.pets },
      { id: 'landscapes', text: '地貌', icon: symbols.landscape },
      { id: 'food', text: '粮食', icon: symbols.restaurant },
      { id: 'people', text: '人员', icon: symbols.person },
      { id: 'nature', text: '性质', icon: symbols.forest },
    ],
  },
  share: {
    name: '份额',
    ariaLabel: '份额',
    items: [
      { id: 'email', text: '电子邮件', icon: symbols.mail },
      { id: 'message', text: '消息', icon: symbols.chat },
      { id: 'folder', text: '共享文件夹', icon: symbols.folderShared },
    ],
  },
  'add-to-the-trip': {
    name: '添加到行程中',
    ariaLabel: '添加到行程中',
    items: [
      { id: 'album', text: '专辑', icon: symbols.photoLibrary },
      { id: 'photo', text: '照片', icon: symbols.image },
      { id: 'video', text: '视频', icon: symbols.videocam },
    ],
  },
};

const menuSet = (state: ComponentState): MenuSet | undefined => menuSets[string(state, 'menuSet')];

const defaultItems = (state: ComponentState): FabMenuItem[] =>
  [['reply', 'Reply', 'send'], ['forward', 'Forward', 'send'], ['star', 'Favorite', 'heart'], ['save', 'Bookmark', 'bookmark'], ['download', 'Download', 'download'], ['inbox', 'Archive', 'inbox']]
    .slice(0, Number(state.items))
    .map(([id, text, icon]) => ({ id: id!, text: text!, ...(state.itemIcons ? { icon: iconByName(icon!) } : {}) }));

/**
 * The FAB menu's scenarios. New music, Photo categories, and Share were read
 * 7 October 2026. Add to the trip was read 9 October 2026. Options name
 * playground controls only. Each menu is open: every tab declares it.
 */
const fabMenuScenarios: readonly Scenario[] = [
  {
    id: 'new-music', name: '新音乐', source: 'https://m3.material.io/components/fab-menu/guidelines',
    description: '开出播放列表,集或站的开放菜单.',
    options: { menuSet: 'new-music', color: 'tertiary', open: true },
  },
  {
    id: 'photo-categories', name: '图片类别', source: 'https://m3.material.io/components/fab-menu/guidelines',
    description: '图片组的开放菜单:宠物,地貌,食物,人和自然.',
    options: { menuSet: 'photo-categories', color: 'primary', open: true },
  },
  {
    id: 'share', name: '份额', source: 'https://m3.material.io/components/fab-menu/guidelines',
    description: '以电子邮件、信件或共享文件夹共享的打开菜单 。',
    options: { menuSet: 'share', color: 'primary', open: true },
  },
  {
    // Size stays default: the note's button is the square one. Medium and large
    // are the measurement diagrams, and the page uses one menu size for every FAB.
    // Presentation stays the list. Item icons stay on: the page says not to remove them.
    id: 'add-to-the-trip', name: '添加到行程中', source: 'https://m3.material.io/components/fab-menu/guidelines',
    description: '出行记提供相册,相相片,或相相相相相片. 菜单使用次色相,并坐后角.',
    options: { menuSet: 'add-to-the-trip', color: 'secondary', placement: 'bottom-end', open: true },
  },
];

const itemsControl = {
  ...choose('menuSet', '项目', ['default', 'new-music', 'photo-categories', 'share', 'add-to-the-trip'], 'default', 'select'),
  labels: { default: 'Default', 'new-music': 'New music', 'photo-categories': 'Photo categories', share: 'Share', 'add-to-the-trip': 'Add to the trip' },
};

export const fabMenuComponent = {
  group: '操作', name: '浮动操作菜单', factory: 'createFabMenu', variable: 'fabMenu',
  description: '提供一个 FAB 中的一些相关动作。 尝试表达式列表、 网络使用的菜单和颜色集 。',
  summary: '由财务局开通的2至6起相关行动。', styles: ['fab', 'menu', 'fab-menu'],
  scenarios: fabMenuScenarios,
  controls: [
    ...section('外观', [choose('presentation', '列报', ['list', 'menu', 'auto'], 'list'), choose('color', '颜色', ['primary', 'secondary', 'tertiary'], 'primary'), choose('size', '尺寸', ['default', 'medium', 'large'], 'default', 'select'),
      choose('placement', '安置情况', ['none', 'bottom-end', 'bottom-start'], 'none', 'select')]),
    ...section('内容', [itemsControl, { ...choose('items', '项目计数', ['2', '3', '4', '5', '6'], '3'), enabledWhen: 'menuSetDefault' }, toggle('itemIcons', '项目图标', true)]),
    ...section('行为', [toggle('open', '打开')]),
  ],
  config: (state: ComponentState): FabMenuConfig => {
    const set = menuSet(state);
    const placement = pick(state, 'placement', ['none', 'bottom-end', 'bottom-start'], 'none');
    return {
      icon: iconByName('edit'), ariaLabel: set ? set.ariaLabel : 'Reply options',
      presentation: pick(state, 'presentation', ['list', 'menu', 'auto'], 'list'),
      color: pick(state, 'color', ['primary', 'secondary', 'tertiary'], 'primary'),
      size: pick(state, 'size', ['default', 'medium', 'large'], 'default'),
      ...(placement === 'none' ? {} : { placement }),
      items: set
        ? set.items.map(item => ({ id: item.id, text: item.text, ...(state.itemIcons && item.icon ? { icon: item.icon } : {}) }))
        : defaultItems(state),
    };
  },
};
