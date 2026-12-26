// The scaffold's registry entry. material's scaffold is an opt-in entry, material/components/scaffold, outside the
// `material` index. M3 names it in Foundations, Layout (https://m3.material.io/foundations/layout/scaffold/overview,
// read 2026-12-06): "A fundamental UI design structure that provides a standard platform for assembling key
// components". Its Overview is drawn on the server (src/server/component-properties.ts); it has no playground yet.
import type { ScaffoldConfig } from 'material/components/scaffold';
import { type ComponentState, choose, pick, section } from './types';

const layouts = ['list-detail', 'supporting-pane', 'feed', 'single-pane'] as const;

export const scaffoldComponent = {
  group: 'Layout', name: '页面框架', factory: 'createScaffold', variable: 'scaffold',
  description: '屏幕的框:栏杆、栏杆和窗帘,按其宽度排列。',
  summary: '栏杆,栏杆和平板,按宽度排列.',
  styles: ['scaffold'],
  scenarios: [],
  controls: [...section('版式', [choose('layout', '版式', layouts, 'list-detail', 'select')])],
  config: (state: ComponentState): ScaffoldConfig => ({ layout: pick(state, 'layout', layouts, 'list-detail') }),
};
