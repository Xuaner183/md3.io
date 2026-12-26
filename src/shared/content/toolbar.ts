// The toolbar's playground content: its named action sets, its scenarios and its
// registry entry, moved from src/shared/components.ts.
import type { IconButtonConfig } from 'material/components/icon-button';
import type { ToolbarConfig, ToolbarItem } from 'material/components/toolbar';
import type { FabConfig } from 'material/components/fab';
import { symbols } from '../icons';
import { type ComponentState, type Control, type Scenario, choose, iconByName, pick, section, string, toggle } from './types';

/** The toolbar preview's items: formatting toggles, or actions. */
const toolbarItems = (state: ComponentState): IconButtonConfig[] =>
  (state.toggles
    ? [['bold', 'Bold'], ['italic', 'Italic'], ['underline', 'Underline'], ['edit', 'Edit'], ['add', 'Add']]
    : [['heart', 'Favorite'], ['bookmark', 'Bookmark'], ['send', 'Share'], ['inbox', 'Archive'], ['edit', 'Edit']])
    .slice(0, Number(state.items))
    .map(([icon, ariaLabel], index) => ({ icon: iconByName(icon!), ariaLabel, ...(state.toggles && index < 3 ? { toggle: true, selected: index === 0 } : {}) }));
/** What a named action set adds beside the toolbar's config: the FAB some sets pair with, and the trailing overflow menu's items. */
export interface ToolbarContent {
  fab?: FabConfig;
  fabPosition?: 'start' | 'end';
  /** The items of the menu the toolbar's own trailing more button opens. */
  overflow?: { id: string; text: string }[];
  /**
   * Where that menu opens. A vertical rail's more button sits at its bottom, and the
   * menu's default below-the-opener placement lands on top of the tools; beside the
   * rail, on its inline end, is the natural side.
   */
  overflowPosition?: 'right-start';
}
/** One named action set: a real situation's items, with the FAB or overflow menu some call for. */
export interface ToolbarActionSet extends ToolbarContent {
  /** The set's name, as the Actions control shows it. */
  name: string;
  /** The toolbar's accessible name. */
  ariaLabel: string;
  items: ToolbarItem[];
}
/**
 * The toolbar playground's named action sets, the situations of m3.material.io's toolbars
 * figure (read 5 October 2026, /components/toolbars/guidelines): call controls with an
 * end-call FAB, text formatting, browser navigation, a document editing rail, step
 * navigation, and an open email's actions. Purely data — the preview and the generated
 * code build the FAB and the overflow menu from them, and the element tabs slot the
 * items and the FAB. No set is chosen (`default`) and these are all skipped: today's
 * formatting and action sets stay exactly as they were.
 */
const toolbarActionSets: Record<string, ToolbarActionSet> = {
  'video-call': {
    name: '视频通话',
    ariaLabel: '调用控制',
    items: [
      { icon: symbols.videocamOff, ariaLabel: '关闭相机' },
      { icon: symbols.mic, ariaLabel: '麦克风' },
      { icon: symbols.frontHand, ariaLabel: '举起手来', toggle: true, selected: true },
    ],
    // The figure's end-call button reads red; the FAB has no error colour, so it pairs as tertiary-container.
    fab: { icon: symbols.callEnd, ariaLabel: '结束呼叫', variant: 'tertiary-container' },
    fabPosition: 'end',
    overflow: [
      { id: 'chat', text: '聊天' },
      { id: 'participants', text: '与会者' },
      { id: 'settings', text: '设置' },
    ],
  },
  'text-formatting': {
    name: '文本格式化',
    ariaLabel: '格式化',
    items: [
      { icon: symbols.bold, ariaLabel: '粗体', toggle: true, selected: true },
      { icon: symbols.italic, ariaLabel: '斜体', toggle: true },
      { icon: symbols.underline, ariaLabel: '下划线', toggle: true },
      { icon: symbols.formatColorText, ariaLabel: '文本颜色' },
      { icon: symbols.formatColorFill, ariaLabel: '填充颜色' },
    ],
  },
  browser: {
    name: '浏览器',
    ariaLabel: '页面导航',
    items: [
      { icon: symbols.arrowBack, ariaLabel: '后退 转' },
      { icon: symbols.arrowForward, ariaLabel: '前进' },
      // The guidelines' one emphasized action: filled and wide, mid-bar by item order.
      { icon: symbols.add, ariaLabel: '新建标签', variant: 'filled', width: 'wide' },
      { icon: symbols.tab, ariaLabel: '选项卡' },
    ],
    overflow: [
      { id: 'bookmarks', text: '书签' },
      { id: 'downloads', text: '下载' },
      { id: 'history', text: '历史' },
    ],
  },
  'document-editing': {
    name: '文件编辑',
    ariaLabel: '编辑工具',
    items: [
      { icon: symbols.undo, ariaLabel: '撤销' },
      { icon: symbols.redo, ariaLabel: '重做( R)' },
      { icon: symbols.add, ariaLabel: '添加' },
      { icon: symbols.formatColorText, ariaLabel: '文本颜色' },
    ],
    overflow: [
      { id: 'link', text: '插入链接' },
      { id: 'image', text: '插入图像' },
      { id: 'find', text: '查找和替换' },
    ],
    // The rail's tools sit under the more button; its menu opens beside the rail
    // instead (the menu's position, inline end of a vertical bar) — read in the
    // menu's MENU_POSITION: 'right-start' places it right of the opener, top-aligned.
    overflowPosition: 'right-start',
  },
  'step-navigation': {
    name: '步态导航',
    ariaLabel: '步态导航',
    items: [{ text: '后退 转', variant: 'text' }, { text: 'Next', variant: 'filled' }],
  },
  'email-actions': {
    name: '电子邮件动作',
    ariaLabel: '电子邮件动作',
    items: [
      { icon: symbols.archive, ariaLabel: '存档' },
      { icon: symbols.delete, ariaLabel: '删除' },
      { icon: symbols.markEmailUnread, ariaLabel: '标记为未读' },
      { icon: symbols.snooze, ariaLabel: '斯努兹语Name' },
      { icon: symbols.star, ariaLabel: '星号' },
    ],
  },
};
const toolbarSet = (state: ComponentState): ToolbarActionSet | undefined => toolbarActionSets[string(state, 'actions')];
/** What a toolbar preview adds beside its config: the chosen set's FAB and overflow menu, if it has them. */
export function toolbarContent(state: ComponentState): ToolbarContent {
  const set = toolbarSet(state);
  return set
    ? { ...(set.fab ? { fab: set.fab, ...(set.fabPosition === 'start' ? { fabPosition: set.fabPosition } : {}) } : {}), ...(set.overflow ? { overflow: set.overflow } : {}), ...(set.overflowPosition ? { overflowPosition: set.overflowPosition } : {}) }
    : {};
}
const toolbarActions: Control = {
  ...choose('actions', '操作', ['default', ...Object.keys(toolbarActionSets)], 'default', 'select'),
  labels: { default: 'Default', ...Object.fromEntries(Object.entries(toolbarActionSets).map(([id, set]) => [id, set.name])) },
};
/**
 * The toolbar's scenarios, from m3.material.io (read 5 October 2026). Each pairs one
 * named action set with the placement its situation calls for; options name playground
 * controls only. The video call's end-call FAB is a tertiary container — the FAB has no
 * error colour for the figure's red — and step navigation's Back and Next reach the
 * edges through the spread arrangement, the closest the toolbar offers.
 */
const toolbarScenarios: readonly Scenario[] = [
  {
    id: 'video-call', name: '视频通话', source: 'https://m3.material.io/components/toolbars/guidelines',
    description: 'A video call\'s controls — camera, microphone, raise hand — floating beside an end-call FAB.',
    options: { actions: 'video-call', variant: 'floating', color: 'standard', orientation: 'horizontal', elevated: true },
  },
  {
    id: 'text-formatting', name: '文本格式化', source: 'https://m3.material.io/components/toolbars/guidelines',
    description: '格式化文本选择:用斜体、下划线和颜色选择来显示显示编辑模式的活性颜色。',
    options: { actions: 'text-formatting', variant: 'floating', color: 'vibrant', orientation: 'horizontal', elevated: true },
  },
  {
    id: 'browser', name: '浏览器', source: 'https://m3.material.io/components/toolbars/guidelines',
    description: '浏览器中的页面导航:后,前和后分页,并有填充,宽的新tab动作站出中栏.',
    options: { actions: 'browser', variant: 'floating', color: 'standard', orientation: 'horizontal', elevated: true },
  },
  {
    id: 'document-editing', name: '文件编辑', source: 'https://m3.material.io/components/toolbars/guidelines',
    description: '在大屏幕上编辑文档:撤销、重做和在文本旁边的垂直栏杆上插入工具。',
    options: { actions: 'document-editing', variant: 'floating', color: 'standard', orientation: 'vertical', elevated: true },
  },
  {
    id: 'step-navigation', name: '步态导航', source: 'https://m3.material.io/components/toolbars/guidelines',
    description: '分步走的出行:回回起行行行行行起行行行起起行行行入行行行行入入行行行入出行行行行出行行行入通行行行行相行行行行.',
    options: { actions: 'step-navigation', variant: 'docked', color: 'standard', arrangement: 'spread' },
  },
  {
    id: 'email-actions', name: '电子邮件动作', source: 'https://m3.material.io/components/toolbars/guidelines',
    description: '在一个公开的电子邮件上行事——在标志临时模式的活泼的酒吧里,存档,删除,标记未读,snooze,star.',
    options: { actions: 'email-actions', variant: 'docked', color: 'vibrant', arrangement: 'spread' },
  },
];

export const toolbarComponent = {
  group: '导航', name: '工具栏', factory: 'createToolbar', variable: 'toolbar',
  description: 'Keep the page\'s actions, or a selection\'s tools, in reach. Try the docked and floating toolbars, the vibrant colour and a vertical layout.',
  summary: '被锁定或被浮动,标准或活泼。', styles: ['toolbar', 'icon-button', 'button', 'fab', 'menu', 'progress'],
  previewStyles: ['card', 'list', 'divider'],
  scenarios: toolbarScenarios,
  controls: [
    ...section('外观', [choose('variant', '变体', ['docked', 'floating'], 'floating'), choose('color', '颜色', ['standard', 'vibrant'], 'standard'), toggle('elevated', '升华', true)]),
    ...section('版式', [choose('orientation', '方向', ['horizontal', 'vertical'], 'horizontal'), choose('arrangement', '被锁定的项目', ['spread', 'center'], 'spread')]),
    // The item count and the toggles configure the default sets; a named set fixes the whole list.
    ...section('内容', [toolbarActions, { ...choose('items', '项目计数', ['2', '3', '4', '5'], '4'), enabledWhen: 'actionsDefault', replaced: 'actionsDefault' }, { ...toggle('toggles', '格式切换', true), enabledWhen: 'actionsDefault', replaced: 'actionsDefault' }]),
  ],
  config: (state: ComponentState): ToolbarConfig => {
    const set = toolbarSet(state);
    return {
      variant: pick(state, 'variant', ['docked', 'floating'], 'floating'),
      color: pick(state, 'color', ['standard', 'vibrant'], 'standard'),
      orientation: pick(state, 'orientation', ['horizontal', 'vertical'], 'horizontal'),
      arrangement: pick(state, 'arrangement', ['spread', 'center'], 'spread'),
      ...(state.elevated ? {} : { elevated: false }),
      ariaLabel: set ? set.ariaLabel : state.toggles ? 'Formatting' : '操作',
      items: set ? set.items : toolbarItems(state),
    };
  },
};
