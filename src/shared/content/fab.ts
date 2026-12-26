// The FAB's playground content: its scenarios and its registry entry, moved from
// src/shared/components.ts.
import type { FabConfig } from 'material/components/fab';
import { type ComponentState, type Scenario, bool, choose, disabled, fabPosition, icon, iconMarkup, position, section, string, text, toneControl, toggle } from './types';

/**
 * The FAB's scenarios, from m3.material.io (read 9 October 2026, guidelines page JSON).
 * Options name playground controls only. The default picture stays the add icon.
 *
 * Sizes the page still names, in its own list: FAB, Medium FAB (most recommended),
 * Large FAB. "The medium FAB is recommended for most situations". "A large FAB is
 * useful in any window size when the layout calls for a clear and prominent primary
 * action". "Use a medium FAB for mobile layouts, and large FAB for tablets and large
 * screens." "In expanded breakpoints, consider placing the FAB in the upper left
 * corner, like in the navigation rail."
 *
 * https://m3.material.io/components/floating-action-button/specs (read 2026-12-14) lists
 * the baseline small FAB as available and recommends a larger size in Expressive.
 *
 * Colour: the inbox pencil is the primary container (the soft container the email
 * figures use). The expressive update "Added tone color styles: Primary Secondary
 * Tertiary". The primary tone is the one that stays distinct when a pale container
 * would sit on a similar surface: "The container must have sufficient color contrast
 * with the surface it's placed on." Secondary and tertiary are named styles with no
 * separate job on the page, so they stay on the Color control.
 */
const fabScenarios: readonly Scenario[] = [
  {
    id: 'small-baseline', name: '小( 基线)', source: 'https://m3.material.io/components/floating-action-button/specs',
    description: '一种40分贝基线小FAB. 材料3建议在Expressive中尺寸更大.',
    options: { icon: 'add', ariaLabel: '添加', size: 'small', variant: 'primary-container', position: 'bottom-right' },
  },
  {
    id: 'compose', name: '编曲', source: 'https://m3.material.io/components/floating-action-button/guidelines',
    description: '启动信件的中铅笔, 大部分窗口的大小, 位于收件箱的下方右侧 。',
    options: { icon: 'edit', ariaLabel: '编曲', size: 'medium', variant: 'primary-container', position: 'bottom-right' },
  },
  {
    id: 'create', name: '创建', source: 'https://m3.material.io/components/floating-action-button/guidelines',
    description: '宽屏幕左上方的大加按钮,为大窗口大小,其中主动作是人们所看到的最先的一面.',
    options: { icon: 'add', ariaLabel: '创建', size: 'large', variant: 'primary-container', position: 'top-left' },
  },
  {
    id: 'add', name: '添加', source: 'https://m3.material.io/components/floating-action-button/guidelines',
    description: '在右下方的主音中加一个按钮,所以容器会与其后方的表面相区别.',
    options: { icon: 'add', ariaLabel: '添加', size: 'default', variant: 'primary', position: 'bottom-right' },
  },
];
export const fabComponent = {
  // https://m3.material.io/components names this "Floating action buttons (FABs)" (read 2026-11-30). FABs is the short form.
  group: '操作', name: '浮动操作按钮', factory: 'createFab', variable: 'fab',
  description: '给您的首要动作一个突出的位置。 探索颜色、 大小和浮动位置 。',
  summary: '浮出水面的动作,目的明确.',
  styles: ['fab'],
  // The named scenarios float the live button over a card.
  previewStyles: ['card', 'list'],
  scenarios: fabScenarios,
  controls: [
    ...section('外观', [toneControl, {
      ...choose('size', '尺寸', ['default', 'medium', 'large', 'small'], 'default', 'select'),
      labels: { small: 'Small (baseline)' },
    },
      position, toggle('lowered', '低地高地')]),
    ...section('内容', [icon(['add', 'edit', 'heart', 'download', 'send'], 'add'), text('ariaLabel', '可访问标签', 'Create new item')]),
    ...section('行为', [disabled]),
  ],
  config: (state: ComponentState): FabConfig => ({ variant: string(state, 'variant'), size: string(state, 'size'), icon: iconMarkup(state),
    ariaLabel: string(state, 'ariaLabel').trim() || 'Create new item', disabled: bool(state, 'disabled'), ...fabPosition(state) }),
};
