// The tooltip's playground content: its registry entry, moved from
// src/shared/components.ts.
import type { TooltipConfig } from 'material/components/tooltip';
import { symbols } from '../icons';
import { type ComponentState, type Scenario, bool, choose, range, section, string, text, toggle } from './types';

/** The control a tooltip describes. The default is today's heart icon button. */
export interface TooltipTarget {
  /** Set when the target is a FAB. Omitted, it is an icon button. */
  component?: 'fab';
  icon: string;
  ariaLabel: string;
  variant?: string;
}

/**
 * Which control the tooltip describes. `heart` is the icon button the page has
 * always shown. `upload` is the library's FAB with the add icon. `present` is
 * the icon button with the present-to-all symbol.
 */
export function tooltipTarget(state: ComponentState): TooltipTarget {
  if (state.target === 'upload') return { component: 'fab', icon: symbols.add, ariaLabel: '上传' };
  if (state.target === 'present') return { icon: symbols.presentToAll, ariaLabel: '现相', variant: 'standard' };
  return { icon: symbols.heart, ariaLabel: '最喜欢', variant: 'tonal' };
}

/**
 * The tooltip's scenarios, from m3.material.io (read 7 October 2026). Both are
 * plain and sit above the control when it is hovered or focused. They leave
 * `visible` off: the element cannot declare open, so the stage does not open
 * them. A rich tooltip is not one of them: the element has a single `text`.
 * Not yet exposed by the element: open.
 * Not yet exposed by the element: subhead.
 * Not yet exposed by the element: supportingText.
 * Not yet exposed by the element: action.
 * The figures' words that have nowhere to go: "Add others", "Share this collection
 * with friends and family. People you add to this album will also be able to add
 * and delete media.", "Learn more"; and "New settings available", "Now you can
 * adjust the uploaded image quality, and upgrade your available storage space.",
 * "Learn more".
 */
const tooltipScenarios: readonly Scenario[] = [
  {
    id: 'upload', name: '上传', source: 'https://m3.material.io/components/tooltips/guidelines',
    description: '添加按钮的名称,当某人徘徊或聚焦时,在平面工具提示中显示.',
    options: { target: 'upload', text: '上传', variant: 'plain', position: 'top' },
  },
  {
    id: 'present-now', name: '现相', source: 'https://m3.material.io/components/tooltips/guidelines',
    description: '当前按钮的名称,在某人徘徊或聚焦时以平板工具提示显示.',
    options: { target: 'present', text: '现相', variant: 'plain', position: 'top' },
  },
];

const targetControl = {
  ...choose('target', '目标', ['heart', 'upload', 'present'], 'heart', 'select'),
  labels: { heart: 'Favorite', upload: 'Upload', present: 'Present now' },
};

export const tooltipComponent = {
  group: '信息传达', name: '工具提示', factory: 'createTooltip', variable: 'tooltip',
  description: '添加一些上下文。 重置或聚焦动作, 探索工具提示样式、 位置和时间 。',
  summary: '悬浮或焦点的额外上下文 。', styles: ['icon-button', 'tooltip'],
  // The upload scenario's target is a FAB. The preview shell's styles are the
  // component's list, not the scenario's, so the sheet is here rather than in
  // `styles` (those are what the default tabs import).
  previewStyles: ['fab'],
  scenarios: tooltipScenarios,
  controls: [
    ...section('外观', [choose('variant', '变体', ['default', 'plain', 'rich'], 'default'), choose('position', '职位', ['top', 'right', 'bottom', 'left', 'top-start', 'top-end', 'right-start', 'right-end', 'bottom-start', 'bottom-end', 'left-start', 'left-end'], 'bottom', 'select')]),
    ...section('内容', [targetControl, text('text', '文本', 'Save to favorites')]),
    ...section('行为', [toggle('visible', '可见'), toggle('showOnHover', '显示在悬浮中', true), toggle('showOnFocus', '显示焦点', true), { ...range('showDelay', '显示延迟( ms)', '300'), max: 1500, step: 100 }, { ...range('hideDelay', '隐藏延迟( ms)', '100'), max: 1500, step: 100 }]),
  ],
  config: (state: ComponentState): TooltipConfig => ({ text: string(state, 'text'), variant: string(state, 'variant'), position: string(state, 'position'), visible: bool(state, 'visible'), showDelay: Number(state.showDelay), hideDelay: Number(state.hideDelay), showOnFocus: bool(state, 'showOnFocus'), showOnHover: bool(state, 'showOnHover') }),
};
