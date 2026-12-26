// The app bar's playground content: the action buttons both app bars share, the
// named bars, what a preview adds beside their configs, and its registry entry.
import type { IconButtonConfig } from 'material/components/icon-button';
import type { FabConfig } from 'material/components/fab';
import type { AppBarConfig } from 'material/components/top-app-bar';
import { symbols } from '../icons';
import { type ComponentState, type Control, type Scenario, bool, choose, iconByName, pick, section, string, text, toggle } from './types';

/** A filled button a named bar puts in the trailing slot. */
export interface AppBarButton {
  text: string;
  icon: string;
  variant: 'filled';
}

interface BarContext {
  name: string;
  actions: readonly IconButtonConfig[];
  trailingButton?: AppBarButton;
}

/**
 * Named bars from m3.material.io/components/app-bars/guidelines (read 6 October
 * 2026). `default` is not here: today's library bar stays exactly as it was.
 */
const barContexts: Record<string, BarContext> = {
  'trail-guide': {
    name: '轨道指南',
    actions: [{ icon: symbols.bookmark, ariaLabel: '书签', variant: 'tonal' }],
  },
  'article-review': {
    name: '条款审查',
    actions: [{ icon: symbols.share, ariaLabel: '份额', variant: 'tonal' }],
  },
  'media-attachment': {
    name: '媒体附件',
    actions: [],
    trailingButton: { text: '发送', icon: symbols.send, variant: 'filled' },
  },
  'article-reader': {
    name: '文章阅读器',
    actions: [{ icon: symbols.share, ariaLabel: '份额', variant: 'standard' }],
  },
};

const barContext = (state: ComponentState): BarContext | undefined => barContexts[string(state, 'context')];
const barTypes = ['small', 'center', 'medium', 'large', 'medium-flexible', 'large-flexible'] as const;
export const isFlexibleAppBar = (type: ComponentState[string] | undefined) => type === 'medium-flexible' || type === 'large-flexible';
export const appBarImage = (state: ComponentState) => isFlexibleAppBar(state.type) && state.showImage === true
  ? { src: '/favicon.svg', alt: '', width: 24, height: 24 }
  : undefined;

export const appBarActions = (state: ComponentState): IconButtonConfig[] => ['heart', 'bookmark', 'send'].slice(0, Number(state.actions)).map(icon => ({ icon: iconByName(icon), ariaLabel: { heart: 'Favorite', bookmark: 'Bookmark', send: 'Share' }[icon] ?? icon, variant: 'standard' }));

/** What an app bar preview adds beside its config: the icon buttons, a trailing button, the FAB, and the state it is put in. */
export function appBarContent(state: ComponentState): { leading?: IconButtonConfig; actions: IconButtonConfig[]; trailingButton?: AppBarButton; fab?: FabConfig; scrolled?: boolean; visible?: boolean } {
  const named = barContext(state);
  if (!named) return { ...(state.leading ? { leading: { icon: iconByName('menu'), ariaLabel: '开放导航' } } : {}), actions: appBarActions(state), scrolled: state.scrolled === true };
  return {
    ...(state.leading ? { leading: { icon: symbols.arrowBack, ariaLabel: '后退 转' } } : {}),
    actions: [...named.actions],
    ...(named.trailingButton ? { trailingButton: named.trailingButton } : {}),
    scrolled: state.scrolled === true,
  };
}

const contextControl: Control = {
  ...choose('context', '内容', ['default', 'trail-guide', 'article-review', 'media-attachment', 'article-reader'], 'default', 'select'),
  labels: { default: 'Default', ...Object.fromEntries(Object.entries(barContexts).map(([id, set]) => [id, set.name])) },
};

/**
 * The app bar's scenarios, from m3.material.io (read 6 October 2026). Options
 * name playground controls only. Each bar is the figure's bar: a back button, the
 * title, and the action the figure shows.
 */
const appBarScenarios: readonly Scenario[] = [
  {
    id: 'trail-guide', name: '轨道指南', source: 'https://m3.material.io/components/app-bars/guidelines',
    description: '一条大酒吧,用来做追踪指南,并配有书签.',
    options: { context: 'trail-guide', type: 'large', title: 'Top 10 hiking trails', leading: true, scrolled: false, actions: '1' },
  },
  {
    id: 'article-review', name: '条款审查', source: 'https://m3.material.io/components/app-bars/guidelines',
    description: '寿司点评的中条,有分取行动.',
    options: { context: 'article-review', type: 'medium', title: '洛杉矶和橙县最好的寿司地', leading: true, scrolled: false, actions: '1' },
  },
  {
    id: 'media-attachment', name: '媒体附件', source: 'https://m3.material.io/components/app-bars/guidelines',
    description: '一个小栏子在图像上,带有发送按钮.',
    options: { context: 'media-attachment', type: 'small', title: '图像', leading: true, scrolled: false, actions: '0' },
  },
  {
    id: 'article-reader', name: '文章阅读器', source: 'https://m3.material.io/components/app-bars/guidelines',
    description: '一条小条,为一篇文章所取,有卷卷,有分行.',
    options: { context: 'article-reader', type: 'small', title: 'Material 3', leading: true, scrolled: true, actions: '1' },
  },
];

export const appBarComponent = {
  group: '导航', name: '应用栏', factory: 'createAppBar', variable: 'topBar',
  description: '显示其标题和动作。 探索条大小和滚动外观 。',
  summary: '标题、导航和背景动作。', styles: ['top-app-bar', 'icon-button'],
  // The Send button and scenario scene surfaces: the preview only.
  previewStyles: ['button', 'card', 'list', 'divider'],
  scenarios: appBarScenarios,
  controls: [
    ...section('外观', [
      { ...choose('type', '类型', barTypes, 'small', 'select'), labels: { center: 'Centre-aligned', 'medium-flexible': 'Medium flexible', 'large-flexible': 'Large flexible' } },
      toggle('scrolled', '滚动状态'), toggle('compressible', '可压缩', true),
    ]),
    ...section('内容', [
      contextControl, text('title', '标题', 'My library'),
      { ...text('subtitle', '字幕', ''), replaced: 'appBarFlexible' },
      { ...toggle('centerTitle', '中标题'), replaced: 'appBarFlexible' },
      { ...toggle('showImage', '显示图像'), replaced: 'appBarFlexible' },
      toggle('leading', '导航按钮', true), { ...choose('actions', '动作计数', ['0', '1', '2'], '1'), enabledWhen: 'contextDefault' },
    ]),
  ],
  config: (state: ComponentState): AppBarConfig => ({
    type: pick(state, 'type', barTypes, 'small'),
    title: string(state, 'title'),
    ...(isFlexibleAppBar(state.type) && state.subtitle ? { subtitle: string(state, 'subtitle') } : {}),
    ...(isFlexibleAppBar(state.type) && state.centerTitle === true ? { titleAlign: 'center' } : {}),
    compressible: bool(state, 'compressible'),
    scrollable: false,
  }),
};
