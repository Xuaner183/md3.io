// The menu's playground content: its named item sets and its registry entry.
import type { MenuConfig, MenuContent } from 'material/components/menu';
import { symbols } from '../icons';
import { type ComponentState, type Control, type Scenario, bool, choose, iconByName, pick, section, string, text, toggle } from './types';

/** A named menu: the items, the row it marks selected, and a submenu it opens. */
interface MenuSet {
  name: string;
  /** The item `setSelected` marks. One id: the menu keeps a single selection. */
  selected?: string;
  items: readonly MenuContent[];
}

/**
 * Named menus from m3.material.io/components/menus/guidelines (read 6 October
 * 2026). `default` is not here: today's Save, Share and Download stay exactly
 * as they were. Dietary marks only Nut-free: `setSelected` takes one id
 * (material/.../menu/features/controller.ts). Share and Download open real
 * submenus on the stage (Copy link and Email; PDF and Plain text): an arrow
 * that opens nothing is a false affordance, whatever the file figure shows.
 */
const menuSets: Record<string, MenuSet> = {
  'link-context': {
    name: '链接背景',
    items: [
      { id: 'new-window', text: '在新窗口中打开', icon: symbols.openInNew },
      { id: 'save-link', text: '链接另存为', icon: symbols.save },
      { id: 'copy-address', text: '复制地址', icon: symbols.contentCopy },
      { id: 'inspect', text: '检查', icon: symbols.search },
    ],
  },
  'text-actions': {
    name: '文本动作',
    items: [
      { id: 'undo', text: '撤销', icon: symbols.undo },
      { id: 'redo', text: '重做( R)', icon: symbols.redo, disabled: true },
      { type: 'divider' },
      { id: 'cut', text: '剪切( E)', icon: symbols.contentCut },
      { id: 'copy', text: '复制', icon: symbols.contentCopy },
      { id: 'paste', text: '粘贴', icon: symbols.contentPaste },
    ],
  },
  'file-actions': {
    name: '文件动作',
    selected: 'offline',
    items: [
      { id: 'open', text: '打开', icon: symbols.folderOpen },
      { id: 'make-copy', text: '复制一个', icon: symbols.contentCopy },
      { id: 'create', text: '创建', icon: symbols.edit, hasSubmenu: true, submenu: [
        { id: 'document', text: '文档' },
        { id: 'image', text: '图像' },
        { id: 'slides', text: '幻灯片' },
      ] },
      { id: 'offline', text: '离线模式', icon: symbols.check },
      { id: 'share', text: '份额', icon: symbols.share, hasSubmenu: true, submenu: [
        { id: 'link', text: '复制链接' },
        { id: 'email', text: '电子邮件' },
      ] },
      { id: 'download', text: '下载', icon: symbols.download, hasSubmenu: true, submenu: [
        { id: 'pdf', text: 'PDF' },
        { id: 'plain-text', text: '纯文本' },
      ] },
    ],
  },
  'dietary-filter': {
    name: '饮食过滤器',
    selected: 'nut-free',
    items: [
      { id: 'gluten-free', text: 'Gluten-free' },
      { id: 'kosher', text: '科舍尔' },
      { id: 'nut-free', text: 'Nut-free', icon: symbols.check },
      { id: 'vegan', text: '维干' },
      { id: 'vegetarian', text: '植物学家' },
    ],
  },
};

const menuSet = (state: ComponentState): MenuSet | undefined => menuSets[string(state, 'menuSet')];

/** The item a named menu marks selected, if it marks one. */
export function menuSelectedId(state: ComponentState): string | undefined {
  return menuSet(state)?.selected;
}

const stripIcon = (item: MenuContent, icons: boolean): MenuContent => {
  // A section label has text too (material 3.20.0) but no icon.
  if (!('text' in item) || !('icon' in item) || icons || !item.icon) return item;
  const { icon: _icon, ...rest } = item;
  return rest;
};

const defaultItems = (state: ComponentState): MenuContent[] => [
  { id: 'save', text: '保存', ...(state.icons ? { icon: iconByName('bookmark') } : {}), ...(state.supportingText ? { supportingText: '以后再用,你先别走' } : {}) },
  { id: 'share', text: '份额', ...(state.icons ? { icon: iconByName('send') } : {}), ...(state.submenu ? { hasSubmenu: true, submenu: [{ id: 'link', text: '复制链接' }, { id: 'email', text: '电子邮件' }] } : {}) },
  { type: state.variant === 'gap' ? 'gap' : 'divider' },
  { id: 'download', text: '下载', disabled: false, ...(state.icons ? { icon: iconByName('download') } : {}) },
];

const menuSetControl: Control = {
  ...choose('menuSet', '菜单', ['default', 'link-context', 'text-actions', 'file-actions', 'dietary-filter'], 'default', 'select'),
  labels: { default: 'Default', ...Object.fromEntries(Object.entries(menuSets).map(([id, set]) => [id, set.name])) },
};

/**
 * The menu's scenarios, from m3.material.io (read 6 October 2026). Options name
 * playground controls only. Each one opens. Create's, Share's and Download's
 * children are in the file menu; a panel opens on hover or ArrowRight and is
 * not open on the stage.
 * Dietary marks Nut-free; the figure's second check is a gap.
 */
const menuScenarios: readonly Scenario[] = [
  {
    id: 'link-context', name: '链接背景', source: 'https://m3.material.io/components/menus/guidelines',
    description: '在一个链接上行事:打开,保存,复制地址,或者检查.',
    options: { menuSet: 'link-context', text: '链接', variant: 'standard', icons: true, submenu: false },
  },
  {
    id: 'text-actions', name: '文本动作', source: 'https://m3.material.io/components/menus/guidelines',
    description: '编辑文本:撤消,一个已禁用的重做,然后剪接,复制和粘贴.',
    options: { menuSet: 'text-actions', text: '编辑', variant: 'standard', icons: true, submenu: false },
  },
  {
    id: 'file-actions', name: '文件动作', source: 'https://m3.material.io/components/menus/guidelines',
    description: '文件菜单:打开,复制,创建,离线模式选中,共享和下载.',
    options: { menuSet: 'file-actions', text: '文件', variant: 'standard', icons: true, submenu: true },
  },
  {
    id: 'dietary-filter', name: '饮食过滤器', source: 'https://m3.material.io/components/menus/guidelines',
    description: '选择一种饮食,选择无坚果,菜单保持开放.',
    options: { menuSet: 'dietary-filter', text: '饮食', variant: 'vibrant', icons: true, closeOnSelect: false },
  },
];

export const menuComponent = {
  group: '导航', name: '菜单', factory: 'createMenu', variable: 'menu',
  description: '打开动作菜单。 尝试放置、 颜色、 支持文本和子菜单 。',
  summary: '行动和依需要选择。', styles: ['menu', 'button', 'progress'],
  scenarios: menuScenarios,
  controls: [
    ...section('外观', [choose('variant', '变体', ['standard', 'vibrant', 'gap', 'baseline'], 'standard', 'select'), toggle('dense', '深色')]),
    ...section('版式', [choose('position', '职位', ['bottom-start', 'bottom-end', 'top-start', 'top-end', 'right-start', 'left-start'], 'bottom-start', 'select')]),
    ...section('内容', [menuSetControl, text('text', '按钮标签', 'Open menu'), toggle('icons', '图标', true), toggle('supportingText', '辅助文本', false, 'itemsDefault'), toggle('submenu', '子菜单', false, 'itemsDefault')]),
    ...section('行为', [toggle('closeOnSelect', '关闭选中内容', true)]),
  ],
  config: (state: ComponentState): MenuConfig => {
    const named = menuSet(state);
    const items = named ? named.items.map(item => stripIcon(item, state.icons === true)) : defaultItems(state);
    return {
      opener: '#menu-trigger', variant: state.variant === 'baseline' ? 'baseline' : 'vertical', color: state.variant === 'vibrant' ? 'vibrant' : 'standard', position: pick(state, 'position', ['bottom-start', 'bottom-end', 'top-start', 'top-end', 'right-start', 'left-start'], 'bottom-start'), dense: bool(state, 'dense'), closeOnSelect: bool(state, 'closeOnSelect'),
      ...(named ? { visible: true } : {}),
      items,
    };
  },
};
