// The loading indicator's playground content: its registry entry, moved from
// src/shared/components.ts.
import type { LoadingIndicatorConfig } from 'material/components/loading-indicator';
import { type ComponentState, type Scenario, bool, choose, range, section, string, text, toggle } from './types';

/**
 * The loading indicator's scenarios, each rendered in a small real scene
 * built from material components (src/client/scenes/loading-indicator.ts).
 * Figures from https://m3.material.io/components/loading-indicator/guidelines,
 * read 9 October 2026 (content build 2026-09-23_06-10-05, page
 * eb6cf431-55ab-4d41-b3c5-cf4da1bae66f).
 *
 * Indeterminate stays on, the page default. Value stays at 50 because that
 * control is off while the indicator is indeterminate. The page says not to
 * turn a loading indicator into a progress indicator, and no figure prints a
 * percent.
 *
 * Getting ready is the contained indicator on a card, above "Getting your
 * device ready...", with Cancel. Size stays at 48. Loading photos is the bare
 * indicator where the gallery grid will appear: contained stays off and size
 * stays at 48, because those frames show the page default. Loading the page
 * is the morphing icon beside a title in the app bar. The tab does not print
 * a size. Size is 24, the minimum the size figure labels, because 48 is the
 * Photos indicator and not this one.
 */
const loadingIndicatorScenarios: readonly Scenario[] = [
  {
    id: 'getting-ready', name: '准备', source: 'https://m3.material.io/components/loading-indicator/guidelines',
    description: '设备仍在准备中,所以一个包含的指标坐落在一张卡上,并带有Cancel.',
    options: { scene: 'getting-ready', contained: true, ariaLabel: '准备设备' },
  },
  {
    id: 'loading-photos', name: '正在装入相片', source: 'https://m3.material.io/components/loading-indicator/guidelines',
    description: '照片还在路上,因此指示器在显示电网的画廊中等待.',
    options: { scene: 'loading-photos', ariaLabel: '正在装入相片' },
  },
  {
    id: 'loading-the-page', name: '正在装入页面', source: 'https://m3.material.io/components/loading-indicator/guidelines',
    description: '页面正在加载,所以一个小指标在应用栏的标题旁坐了.',
    options: { scene: 'loading-the-page', size: '24', ariaLabel: '正在装入页面' },
  },
];

const sceneControl = {
  ...choose('scene', '场景', ['none', 'getting-ready', 'loading-photos', 'loading-the-page'], 'none', 'select'),
  labels: { none: 'Indicator only', 'getting-ready': 'Getting ready', 'loading-photos': 'Loading photos', 'loading-the-page': 'Loading the page' },
};

export const loadingIndicatorComponent = {
  group: '信息传达', name: '加载指示器', factory: 'createLoadingIndicator', variable: 'indicator',
  description: '给短等一个小表达式。 探索其形状形状是否带有容器 。',
  summary: '一种表达形状,用于短等.', styles: ['loading-indicator'],
  // The named scenarios wrap the indicator in a card, a button, or an app bar.
  previewStyles: ['card', 'button', 'icon-button', 'top-app-bar'],
  scenarios: loadingIndicatorScenarios,
  controls: [
    ...section('外观', [toggle('contained', '包含'), { ...range('size', '尺寸', '48'), min: 24, max: 240, step: 8 }]),
    ...section('内容', [sceneControl, { ...range('value', '值', '50'), enabledWhen: 'determinate' }, text('ariaLabel', '可访问标签', 'Loading your content')]),
    ...section('行为', [toggle('indeterminate', '不确定', true)]),
  ],
  config: (state: ComponentState): LoadingIndicatorConfig => ({ size: Number(state.size), contained: bool(state, 'contained'), value: state.indeterminate ? null : Number(state.value) / 100, ariaLabel: string(state, 'ariaLabel').trim() || 'Loading your content' }),
};
