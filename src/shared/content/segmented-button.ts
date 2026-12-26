// The segmented button's playground content: its scenarios and its registry entry.
// material marks it deprecated in 3.17 (the connected button group replaces it); it is an
// opt-in entry, material/components/segmented-button, outside the `material` index.
import type { SegmentConfig, SegmentedButtonConfig } from 'material/components/segmented-button';
import { symbols } from '../icons';
import { type ComponentState, type Scenario, bool, choose, disabled, pick, section, toggle } from './types';

type Segment = { text: string; value: string; icon?: string };

/** Named sets of segments, from the examples on m3.material.io/components/segmented-buttons/guidelines (read 2026-12-03). */
const segmentSets: Record<string, { label: string; segments: Segment[]; selected: string[] }> = {
  views: { label: '日历视图', selected: ['week'], segments: [{ text: '天数', value: 'day' }, { text: '周数', value: 'week' }, { text: '月份', value: 'month' }] },
  places: { label: '地点', selected: ['restaurants'], segments: [{ text: '餐厅', value: 'restaurants' }, { text: '条', value: 'bars' }] },
  sizes: { label: '饮料大小', selected: ['medium'], segments: [{ text: '小型', value: 'small' }, { text: '中号', value: 'medium' }, { text: '大块', value: 'large' }] },
  price: { label: '价格范围', selected: ['2', '3'], segments: [{ text: '$', value: '1' }, { text: '$$', value: '2' }, { text: '$$$', value: '3' }, { text: '$$$$', value: '4' }] },
  media: {
    label: '组件库', selected: ['music'],
    segments: [{ text: '音乐', value: 'music', icon: 'musicNote' }, { text: '相册', value: 'albums', icon: 'album' }, { text: '播客', value: 'podcasts', icon: 'podcasts' }],
  },
};
const setNames = ['views', 'places', 'sizes', 'price', 'media'] as const;

/**
 * The segmented button's scenarios, from m3.material.io/components/segmented-buttons/guidelines
 * (read 2026-12-03): "A segmented button can help switch between viewing restaurant and bar
 * options", "A single select segmented button for choosing beverage size" and "A multi-select
 * segmented button for filtering restaurant search options". The size and price labels are ours:
 * the page shows three sizes and four price options without naming them.
 */
const source = 'https://m3.material.io/components/segmented-buttons/guidelines';
const segmentedButtonScenarios: readonly Scenario[] = [
  { id: 'places', name: '餐厅或酒吧', source, description: '有人在找地方吃东西把结果从餐馆和酒吧之间切开', options: { segments: 'places', selection: 'single' } },
  { id: 'beverage-size', name: '饮料大小', source, description: '有人点了酒 选择了三码的酒', options: { segments: 'sizes', selection: 'single' } },
  { id: 'price-filter', name: '价格过滤器', source, description: '有人在餐馆里搜索任何价格范围', options: { segments: 'price', selection: 'multi' } },
];

export const segmentedButtonComponent = {
  group: '操作', name: '分段按钮', factory: 'createSegmentedButton', variable: 'segmentedButton',
  description: '二至五种并列选择:选择一,或数.',
  summary: '2到5个选项,一个或几个选择.',
  styles: ['segmented-button'],
  // The named scenarios place the live control on a card.
  previewStyles: ['card', 'list'],
  scenarios: segmentedButtonScenarios,
  controls: [
    ...section('外观', [choose('selection', '选择', ['single', 'multi'], 'single'), choose('density', '密度', ['default', 'comfortable', 'compact'], 'default')]),
    ...section('内容', [{ ...choose('segments', '分会', setNames, 'views', 'select'), labels: { views: 'Day, week, month', places: 'Restaurants, bars', sizes: 'Beverage sizes', price: 'Price ranges', media: 'Music, albums, podcasts' } }, toggle('icons', '图标( 音乐集)')]),
    ...section('行为', [disabled]),
  ],
  config: (state: ComponentState): SegmentedButtonConfig => {
    const set = segmentSets[pick(state, 'segments', setNames, 'views')]!;
    const mode = pick(state, 'selection', ['single', 'multi'], 'single');
    const chosen = mode === 'multi' ? set.selected : set.selected.slice(0, 1);
    const segments: SegmentConfig[] = set.segments.map(segment => ({
      text: segment.text, value: segment.value,
      ...(bool(state, 'icons') && segment.icon ? { icon: symbols[segment.icon as keyof typeof symbols] } : {}),
      ...(chosen.includes(segment.value) ? { selected: true } : {}),
    }));
    const density = pick(state, 'density', ['default', 'comfortable', 'compact'], 'default');
    return {
      ...(mode === 'multi' ? { mode } : {}), ...(density === 'default' ? {} : { density }),
      ariaLabel: set.label, segments, ...(bool(state, 'disabled') ? { disabled: true } : {}),
    };
  },
};
