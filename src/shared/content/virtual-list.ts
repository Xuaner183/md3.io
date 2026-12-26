import { bool, choose, pick, range, section, toggle, type ComponentDefinition } from './types';

/** One demo row: the Material row fields the factory draws, keyed by a stable id. */
export interface VirtualListItem {
  id: string;
  headline: string;
  supportingText?: string;
}

/** The factory's options besides its container, which only the live sites have. */
export interface VirtualListOptions {
  ariaLabel?: string;
  variant?: 'standard' | 'segmented';
  orientation?: 'vertical' | 'horizontal';
  reverse?: boolean;
  items?: VirtualListItem[];
  item?: { height?: number; width?: number; gap?: number; striped?: boolean };
}

const variants = ['standard', 'segmented'] as const;
const orientations = ['vertical', 'horizontal'] as const;
const counts = ['100', '1000', '5000', '10000'] as const;

const firstNames = ['Ada', 'Kai', 'Sam', 'Maya', 'Luca', 'Nora', 'Owen', 'Priya', 'Tomas', 'Ines', 'Marco', 'Lena'];
const lastNames = ['Morrison', 'Alvarez', 'Reed', 'Patel', 'Bianchi', 'Novak', 'Berg', 'Sharma', 'Kovac', 'Costa', 'Rossi', 'Fischer'];

/** The demo directory: a stable, keyed contact per row, as many as the count asks for. */
export const virtualListItems = (count: number) => Array.from({ length: count }, (_, index) => {
  const name = `${firstNames[index % firstNames.length]} ${lastNames[(index * 7) % lastNames.length]}`;
  return { id: `contact-${index + 1}`, headline: name, supportingText: `Contact ${index + 1} of ${count}` };
});

export const virtualListComponent: ComponentDefinition<VirtualListOptions> = {
  group: '扩展组件', name: '虚拟列表', factory: 'createVirtualList', variable: 'list',
  description: '仅从千人名单中取出行取景.',
  summary: '一个只画出屏幕上行的材料列表,无论它有多长.',
  styles: ['list'],
  previewLayout: 'fill',
  controls: [
    ...section('外观', [
      choose('variant', '变体', variants, 'standard'),
      choose('orientation', '方向', orientations, 'vertical'),
      { ...range('height', '项目高度', '72'), min: 40, max: 96, step: 8 },
      { ...range('gap', '差距', '0'), min: 0, max: 16, step: 2 },
      toggle('striped', '被剥去的行', false),
    ]),
    ...section('行为', [
      toggle('reverse', '反转', false),
      choose('count', '项目计数', counts, '1000', 'select'),
    ]),
  ],
  scenarios: [
    { id: 'long-directory', name: '长目录', description: '万个接头;只取取取所取取行.', options: { count: '10000' }, source: 'https://github.com/floor/material-addons/blob/b666093eef1b0e2890cf59e5ce1b3c4b3fb2be53/src/components/virtual-list/README.md' },
    { id: 'segmented-contacts', name: '分块联系人', description: '分出变体:一通相间,行角和选择形状.', options: { variant: 'segmented', count: '1000' }, source: 'https://github.com/floor/material-addons/blob/b666093eef1b0e2890cf59e5ce1b3c4b3fb2be53/src/components/virtual-list/README.md' },
    { id: 'horizontal-strip', name: '水平条形', description: '列表沿内向轴滚动.', options: { orientation: 'horizontal', count: '1000' }, source: 'https://github.com/floor/material-addons/blob/b666093eef1b0e2890cf59e5ce1b3c4b3fb2be53/src/components/virtual-list/README.md' },
    { id: 'striped-rows', name: '被剥去的行', description: '替代行被阴影所覆盖,用于扫描长列表.', options: { striped: true, count: '5000' }, source: 'https://github.com/floor/material-addons/blob/b666093eef1b0e2890cf59e5ce1b3c4b3fb2be53/src/components/virtual-list/README.md' },
  ],
  config: state => {
    const orientation = pick(state, 'orientation', orientations, 'vertical');
    const height = Number(state.height) || 72;
    const count = Number(pick(state, 'count', counts, '1000')) || 1000;
    return {
      ariaLabel: '联系人',
      variant: pick(state, 'variant', variants, 'standard'),
      orientation,
      reverse: bool(state, 'reverse'),
      items: virtualListItems(count),
      item: {
        ...(orientation === 'horizontal' ? { width: 280 } : { height }),
        gap: Number(state.gap) || 0,
        striped: bool(state, 'striped'),
      },
    };
  },
};

/** The Vanilla code: the factory takes its container, so the code makes one and sizes it. */
export function virtualListSnippet(options: VirtualListOptions): string {
  const { items: _items, ...rest } = options;
  const count = options.items?.length ?? 100;
  return `import { createVirtualList } from 'material-addons/virtual-list';
import 'material/styles/base';
import 'material/styles/list';
import 'material-addons/styles';

const container = document.createElement('div');
container.style.height = '320px';
document.body.append(container);

const firstNames = ${JSON.stringify(firstNames)};
const lastNames = ${JSON.stringify(lastNames)};
const items = Array.from({ length: ${count} }, (_, index) => ({
  id: \`contact-\${index + 1}\`,
  headline: \`\${firstNames[index % firstNames.length]} \${lastNames[(index * 7) % lastNames.length]}\`,
  supportingText: \`Contact \${index + 1} of ${count}\`,
}));

const list = createVirtualList({
  container,
  ...${JSON.stringify(rest, null, 2).replace(/\n/g, '\n  ')},
  items,
});

// When the view is removed:
// list.destroy();
`;
}
