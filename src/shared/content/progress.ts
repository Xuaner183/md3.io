// The progress indicator's playground content: its registry entry, moved from
// src/shared/components.ts.
import type { ProgressConfig } from 'material/components/progress';
import { type ComponentState, type Scenario, bool, choose, disabled, pick, range, section, string, text, toggle } from './types';

/**
 * The progress indicator's scenarios, each rendered in a small real scene
 * built from material components (src/client/scenes/progress.ts).
 * Figures from https://m3.material.io/components/progress-indicators/guidelines,
 * read 9 October 2026 (content build 2026-09-23_06-10-05, page
 * 9a92bb46-ccc8-4752-a144-b770d47fe1dd).
 *
 * Loading episodes is the indeterminate bar labeled "Loading my episodes".
 * Variant stays linear and shape stays flat. Value is unset because that
 * control is off while the bar is indeterminate, and no frame prints a
 * percent. Buffer stays at 70: the indeterminate bar does not draw it.
 *
 * Loading the article leaves Value at 45, the page default, because the fill
 * moves through the videos and no frame prints a percent. Buffer is 0 because
 * the default 70 draws a buffer band those figures do not have. The stop
 * indicator stays on: the figures end the bar with a dot.
 *
 * Copying files is the only printed amount. 76.8 GB of 128 GB is 60, so Value
 * is 60. Buffer is 0 for the same reason, and the stop indicator stays on.
 *
 * More photos is the wavy circle. Circular size stays at 48. Download is the
 * flat circle that replaces the Download label: shape stays flat, and size
 * stays at 48, because the figure does not print a size. Removing the track
 * and matching the indicator color to the button label are gaps.
 */
const progressScenarios: readonly Scenario[] = [
  {
    id: 'loading-episodes', name: '正在装入插件', source: 'https://m3.material.io/components/progress-indicators/guidelines',
    description: '我的故事还在装入,还没有显示数量,所以栏沿它的轨道滑出列表之上.',
    options: { scene: 'loading-episodes', indeterminate: true, ariaLabel: '装入我的相片' },
  },
  {
    id: 'loading-article', name: '装入文章', source: 'https://m3.material.io/components/progress-indicators/guidelines',
    description: '新闻文章正在开通,标题下的酒吧显示它已经走了多远.',
    options: { scene: 'loading-article', ariaLabel: '正在装入新闻文章', buffer: '0' },
  },
  {
    id: 'copying-files', name: '复制文件', source: 'https://m3.material.io/components/progress-indicators/guidelines',
    description: '档案被复制,为一二八GB的76.8GB,因此栏已经过半,一站即行结束.',
    options: { scene: 'copying-files', value: '60', buffer: '0', ariaLabel: '复制文件' },
  },
  {
    id: 'more-photos', name: '更多照片( E)', source: 'https://m3.material.io/components/progress-indicators/guidelines',
    description: '更多相片即将上路, 一张专辑下面的花花圈等待着它们会出现。',
    options: { scene: 'more-photos', variant: 'circular', shape: 'wavy', indeterminate: true, ariaLabel: '正在装入相片' },
  },
  {
    id: 'download', name: '下载', source: 'https://m3.material.io/components/progress-indicators/guidelines',
    description: '下载一集是短暂的等,所以一个平平圆就站入了"下载"动作.',
    options: { scene: 'download', variant: 'circular', indeterminate: true, ariaLabel: '下载插曲' },
  },
];

const sceneControl = {
  ...choose('scene', '场景', ['none', 'loading-episodes', 'loading-article', 'copying-files', 'more-photos', 'download'], 'none', 'select'),
  labels: {
    none: 'Indicator only',
    'loading-episodes': 'Loading episodes',
    'loading-article': 'Loading the article',
    'copying-files': 'Copying files',
    'more-photos': 'More photos',
    download: 'Download',
  },
};

export const progressComponent = {
  group: '信息传达', name: '进度指示器', factory: 'createProgress', variable: 'progress',
  description: '显示任务的进展。 比较线性指标和圆性指标, 并带有平面或花纹形状 。',
  summary: '线性与循环性进步,平平或花花.', styles: ['progress'],
  // The named scenarios wrap the indicator in material cards, lists, buttons and dividers.
  previewStyles: ['card', 'list', 'button', 'icon-button', 'divider'],
  scenarios: progressScenarios,
  controls: [
    ...section('外观', [choose('variant', '变体', ['linear', 'circular'], 'linear'), choose('shape', '形状', ['flat', 'wavy'], 'flat'), choose('thickness', '高处', ['thin', 'thick'], 'thin'), { ...range('size', '圆形大小', '48'), min: 24, max: 240, step: 8, enabledWhen: 'circular' }, toggle('showStopIndicator', '停止指示器', true, 'linear')]),
    ...section('内容', [sceneControl, { ...range('value', '值', '45'), enabledWhen: 'determinate' }, { ...range('buffer', '缓冲', '70'), enabledWhen: 'linearDeterminate' }, toggle('showLabel', '显示百分比', false, 'determinate'), text('ariaLabel', '可访问标签', 'Uploading files')]),
    ...section('行为', [toggle('indeterminate', '不确定'), disabled]),
  ],
  config: (state: ComponentState): ProgressConfig => ({ variant: pick(state, 'variant', ['linear', 'circular'], 'linear'), shape: pick(state, 'shape', ['flat', 'wavy'], 'flat'), thickness: pick(state, 'thickness', ['thin', 'thick'], 'thin'), ...(state.variant === 'circular' ? { size: Number(state.size) } : {}), value: Number(state.value), max: 100, buffer: state.variant === 'linear' ? Number(state.buffer) : 0, showStopIndicator: bool(state, 'showStopIndicator'), showLabel: !state.indeterminate && bool(state, 'showLabel'), indeterminate: bool(state, 'indeterminate'), disabled: bool(state, 'disabled'), ariaLabel: string(state, 'ariaLabel').trim() || 'Uploading files' }),
};
