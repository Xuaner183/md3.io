// The side sheet's playground content: its named content sets and its registry entry.
import type { SideSheetConfig } from 'material/components/side-sheet';
import { type ComponentState, type Control, type Scenario, bool, choose, paragraph, pick, range, section, string, text, toggle } from './types';

/** A small group label above a block of controls, as the guidelines figures set them. */
const subhead = (label: string): string =>
  `<span style="font-size: 12px; font-weight: 500; padding: 12px 0 4px">${label}</span>`;

/** A filter checkbox: the library's checkbox, its label in the attribute the element reads. */
const filter = (label: string, checked = false): string =>
  `<m-checkbox label="${label}"${checked ? ' checked="true"' : ''}></m-checkbox>`;

/** One of figure 1's album rows: a rounded thumbnail spanning both of its lines. */
const album = (name: string, details: string, photo: number): string =>
  `<div style="display: flex; align-items: center; gap: 12px; padding: 8px 0"><img src="https://picsum.photos/id/${photo}/112/112" alt="" style="width: 56px; height: 56px; border-radius: 4px" /><div style="display: flex; flex-direction: column; gap: 2px"><span style="font-size: 16px; font-weight: 500">${name}</span><span style="font-size: 14px">${details}</span></div></div>`;

/** Figure 1's photo facts: the photo's name, then the albums it lives in. */
const photoInfo = `<div style="display: flex; flex-direction: column; padding: 4px 24px 24px">
  <span style="font-size: 20px; font-weight: 500; padding: 8px 0 16px">Festival concert</span>
  <hr style="border: none; border-top: 1px solid; margin: 0" />
  ${subhead('Albums')}
  ${album('Home space', '64 items • November 5', 312)}
  ${album('Favorite sights', '378 items • October 28', 1011)}
</div>`;

/**
 * Figure 2's filters: the label checkboxes. The figure's second group ("Format", its
 * one visible row reading "All") is cut by the sheet's edge there and is left out.
 */
const searchFilters = `<div style="display: flex; flex-direction: column; padding: 4px 24px 24px">
  ${subhead('Labels')}
  ${filter('Events')}
  ${filter('Personal')}
  ${filter('Projects', true)}
  ${filter('Reminders', true)}
  ${filter('Family')}
</div>`;

/** Figure 12's display settings: the density group, Compact chosen. */
const appearanceSettings = `<div style="display: flex; flex-direction: column; padding: 4px 24px 24px">
  ${subhead('Density')}
  <m-radios value="Compact" aria-label="Density"><m-radio label="Default" value="Default"></m-radio><m-radio label="Comfortable" value="Comfortable"></m-radio><m-radio label="Compact" value="Compact"></m-radio></m-radios>
</div>`;

/** A named sheet: the headline its content needs, and the content whole. */
interface SideSheetSet {
  name: string;
  title: string;
  content: string;
}

/**
 * Named sheets from m3.material.io/components/side-sheets/guidelines (read 5
 * October 2026), figures 1, 2 and 12. `default` is not here: today's details
 * sheet stays exactly as it was. The content is markup the sheet serves through
 * `content`. Search filters are `m-checkbox`; density is `m-radios`. The sheet
 * has no list template of its own. See briefs/gaps.md.
 */
const sideSheetSets: Record<string, SideSheetSet> = {
  'photo-info': { name: '相片信息( E)', title: '信息( I)', content: photoInfo },
  'search-filters': { name: '搜索过滤器', title: '过滤器', content: searchFilters },
  'appearance-settings': { name: '外观设置', title: '设置', content: appearanceSettings },
};

const sheetSet = (state: ComponentState): SideSheetSet | undefined => sideSheetSets[string(state, 'sheetSet')];

const sheetSetControl: Control = {
  ...choose('sheetSet', '工作表', ['default', ...Object.keys(sideSheetSets)], 'default', 'select'),
  labels: { default: 'Default', ...Object.fromEntries(Object.entries(sideSheetSets).map(([id, set]) => [id, set.name])) },
};

/**
 * The sheet's scenarios, from the same page. Options name playground controls only;
 * every one opens declared, docked where its figure shows it.
 */
const sideSheetScenarios: readonly Scenario[] = [
  {
    id: 'photo-info', name: '相片信息( E)', source: 'https://m3.material.io/components/side-sheets/guidelines',
    description: '查相:其名"节会","相会"等所住相会.',
    options: { sheetSet: 'photo-info', variant: 'standard', position: 'end', open: true },
  },
  {
    id: 'search-filters', name: '搜索过滤器', source: 'https://m3.material.io/components/side-sheets/guidelines',
    description: '通过标签过滤: 已检查工程和提醒 。',
    options: { sheetSet: 'search-filters', variant: 'modal', position: 'end', open: true },
  },
  {
    id: 'appearance-settings', name: '外观设置', source: 'https://m3.material.io/components/side-sheets/guidelines',
    description: '选择显示密度: 压缩选中的 。',
    options: { sheetSet: 'appearance-settings', variant: 'standard', position: 'end', open: true },
  },
];

export const sideSheetComponent = {
  group: '内容容器', name: '侧边面板', factory: 'createSideSheet', variable: 'sheet',
  description: '继续靠近支持细节。 尝试标准与模式侧面表 。',
  summary: '支持主要内容之外的细节。', styles: ['progress', 'button', 'side-sheet'],
  scenarios: sideSheetScenarios,
  controls: [
    ...section('外观', [choose('variant', '变体', ['standard', 'modal'], 'modal')]),
    ...section('版式', [choose('position', '职位', ['start', 'end'], 'end'), { ...range('width', '宽度', '320'), min: 240, max: 400, step: 20 }]),
    ...section('内容', [sheetSetControl, { ...text('title', '标题', 'Details'), enabledWhen: 'sheetContentDefault', replaced: 'sheetContentDefault' }, { ...text('content', '体质', 'A place for useful context, related information, and supporting actions.'), enabledWhen: 'sheetContentDefault', replaced: 'sheetContentDefault' }]),
    ...section('行为', [toggle('open', '打开'), toggle('closeButton', '关闭按钮', true), toggle('closeOnScrimClick', '退职', true), toggle('closeOnEscape', '与逃逸有关的解雇', true)]),
  ],
  config: (state: ComponentState): SideSheetConfig => {
    const named = sheetSet(state);
    return {
      variant: pick(state, 'variant', ['standard', 'modal'], 'modal'),
      position: pick(state, 'position', ['start', 'end'], 'end'),
      width: Number(state.width),
      title: named?.title ?? string(state, 'title'),
      content: named?.content ?? paragraph(string(state, 'content')),
      open: bool(state, 'open'),
      closeButton: bool(state, 'closeButton'),
      closeOnScrimClick: bool(state, 'closeOnScrimClick'),
      closeOnEscape: bool(state, 'closeOnEscape'),
    };
  },
};
