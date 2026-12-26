// The list's playground content: its named content sets and its registry entry, moved from
// src/shared/components.ts.
import type { ListConfig, ListItem, ListSlot } from 'material/components/list';
import { type ComponentState, type Control, type Scenario, choose, iconByName, landscape, pick, section, string, text, toggle } from './types';

/** A person's photo in the avatar slot's circle, as the guidelines figures show them. */
const avatarPhoto = (photo: number): ListSlot =>
  ({ type: 'avatar', content: `<img src="https://picsum.photos/id/${photo}/80/80" alt="">` });

/** A color's swatch: a filled circle the icon slot serves at its own size. */
const swatch = (color: string): ListSlot =>
  ({ type: 'icon', content: `<svg viewBox="0 0 24 24" width="24" height="24"><circle cx="12" cy="12" r="12" fill="${color}"/></svg>` });

/** A plant's photo in the image slot's square. */
const plantPhoto = (photo: number): ListSlot =>
  ({ type: 'image', content: `<img src="https://picsum.photos/id/${photo}/112/112" alt="">` });

/**
 * Figure 17's inbox: today's three threads, a photo sender and a preview line each.
 * The figure cuts every preview at the right edge; the words past each cut are ours.
 */
const inboxThreads: ListItem[] = [
  { kind: 'subheader', headline: '今天,我们来' },
  { id: 'tickets', headline: '预售音乐会票', supportingText: '刚刚我看到还有几件好买卖', leading: avatarPhoto(1005) },
  { id: 'lunch', headline: '不错的午餐主意', supportingText: '我的同僚刚送来这个菜谱 看上去很简单', leading: avatarPhoto(1027) },
  { id: 'birthday', headline: '母亲的坎普莱埃尼奥斯', supportingText: "With mamá's birthday around the corner, let's plan", leading: avatarPhoto(338) },
];

/**
 * Figure 3's color choice: swatches and names, Periwinkle the one chosen. The
 * figure's third row is cut to its dark swatch, its name unreadable: the two
 * rows whose words it shows are the ones built. The choice is the list's own
 * single selection — the trailing checkbox is a gap, see briefs/gaps.md.
 */
const colorPicker: ListItem[] = [
  { kind: 'subheader', headline: '颜色选择' },
  { id: 'periwinkle', headline: '佩里温克勒', leading: swatch('#8C9EFF'), selected: true },
  { id: 'mauve', headline: '毛发', leading: swatch('#B39DDB') },
];

/**
 * Figure 10's cart: the subheader counts four. The crop ends after the second
 * row, so Cactus and Succulent are the figure's (Succulent's second line is
 * cut; the words on it are ours) and the next two are catalog plants of the
 * same shape: a square photo, a name, "In stock", no price.
 */
const plantCart: ListItem[] = [
  { kind: 'subheader', headline: '4 items in your cart' },
  { id: 'cactus', headline: '仙人掌', supportingText: '库存', leading: plantPhoto(530) },
  { id: 'succulent', headline: '苏克兰特', supportingText: '库存', leading: plantPhoto(958) },
  { id: 'moss', headline: '热带苔藓', supportingText: '库存', leading: plantPhoto(803) },
  { id: 'frangipani', headline: '弗兰吉帕尼', supportingText: '库存', leading: plantPhoto(106) },
];

/** Figure 12's contacts: one line each, a photo apiece, nothing trailing. */
const addressBook: ListItem[] = [
  { id: 'alejandro', headline: '亚历杭德罗·奥尔特加', leading: avatarPhoto(1005) },
  { id: 'sofia', headline: '索菲亚·萨克奇', leading: avatarPhoto(1027) },
  { id: 'ana', headline: '安娜·鲁索', leading: avatarPhoto(338) },
];

/** A named list: its items whole, and the accessible name its screen carries in the figure. */
interface ListSet {
  name: string;
  items: ListItem[];
  ariaLabel: string;
}

/**
 * Named lists from m3.material.io/components/lists/guidelines (read 5 October
 * 2026), figures 17, 3, 10 and 12. `default` is not here: today's ideas list
 * stays exactly as it was. The senders and contacts are the same photos the
 * share sheet's contacts use; the cart's plants are the catalog's own
 * photographs (530 and 958 the figure's, 803 and 106 the two past its crop).
 * See briefs/gaps.md.
 */
const listSets: Record<string, ListSet> = {
  'inbox-threads': { name: '收件箱线索', items: inboxThreads, ariaLabel: '收件箱' },
  'color-picker': { name: '取色器', items: colorPicker, ariaLabel: '颜色选择' },
  'plant-cart': { name: '工厂推车', items: plantCart, ariaLabel: '纸盒' },
  'address-book': { name: '通讯簿', items: addressBook, ariaLabel: '联系人' },
};

const listSet = (state: ComponentState): ListSet | undefined => listSets[string(state, 'listSet')];

const listSetControl: Control = {
  ...choose('listSet', '项目', ['default', ...Object.keys(listSets)], 'default', 'select'),
  labels: { default: 'Default', ...Object.fromEntries(Object.entries(listSets).map(([id, set]) => [id, set.name])) },
};

function listConfig(state: ComponentState): ListConfig<ListItem> {
  // Only a segmented list writes the variant: standard is the factory's own default.
  const variant = pick(state, 'variant', ['standard', 'segmented'], 'standard');
  const named = listSet(state);
  const items: ListItem[] = [];
  if (named) {
    items.push(...named.items);
  } else {
    const labels = ['Morning walk', 'Read a chapter', 'Try a new recipe', 'Call a friend', 'Plan a weekend'].slice(0, Number(state.count));
    if (state.subheader) items.push({ kind: 'subheader', headline: '今天的想法' });
    labels.forEach((headline, index) => {
      if (index && state.dividers !== 'none') items.push({ kind: 'divider', ...(state.dividers === 'inset' ? { inset: true } : {}) });
      let leading: ListSlot | undefined;
      if (state.leading === 'icon') leading = { type: 'icon', content: iconByName(['heart', 'bookmark', 'download'][index % 3]!) };
      if (state.leading === 'avatar') leading = { type: 'avatar', content: headline.split(' ').map(word => word[0]).slice(0, 2).join('').toUpperCase() };
      if (state.leading === 'image' || state.leading === 'video') leading = { type: state.leading, content: `<img src="${landscape(index)}" alt="">` };
      let trailing: ListSlot | undefined;
      if (state.trailing === 'text') trailing = { type: 'text', content: `${(index + 1) * 5} min` };
      if (state.trailing === 'icon') trailing = { type: 'icon', content: iconByName('bookmark') };
      if (state.trailing === 'control') trailing = { type: 'control', content: `<button type="button" data-list-action="${headline}" aria-label="Save ${headline}" style="color:inherit;font:inherit;min-width:48px;min-height:48px;background:transparent;border:0;cursor:pointer">Save</button>` };
      items.push({ id: String(index + 1), headline, lines: Number(state.lines) as 1 | 2 | 3,
        ...(state.lines !== '1' ? { supportingText: string(state, 'supportingText') } : {}),
        ...(state.lines === '3' && state.overline ? { overline: 'Daily inspiration' } : {}),
        ...(leading ? { leading } : {}), ...(trailing ? { trailing } : {}),
        ...(state.disableLast && index === labels.length - 1 ? { disabled: true } : {}),
      });
    });
  }
  return { ...(variant === 'standard' ? {} : { variant }), items, ariaLabel: named?.ariaLabel ?? (string(state, 'ariaLabel').trim() || 'Ideas for today'),
    trackSelection: state.selection !== 'none', multiSelect: state.selection === 'multi',
    // A named list's selection is its items' own; the positional toggles are for the default's.
    initialSelection: named ? [] : ['first', 'second', 'third', 'fourth', 'fifth'].flatMap((key, index) => state[key] && index < Number(state.count) && state.selection !== 'none' ? [String(index + 1)] : []) };
}

/**
 * The list's scenarios, from the same page. Options name playground controls only;
 * each row's items, senders and words come from its set.
 */
const listScenarios: readonly Scenario[] = [
  {
    id: 'inbox-threads', name: '收件箱线索', source: 'https://m3.material.io/components/lists/guidelines',
    description: "Today's mail at a glance: who wrote, and the first line of what they said.",
    options: { listSet: 'inbox-threads', variant: 'segmented', selection: 'none' },
  },
  {
    id: 'color-picker', name: '取色器', source: 'https://m3.material.io/components/lists/guidelines',
    description: '选择一种颜色,用它的表和名,其中之一已经选取。',
    options: { listSet: 'color-picker', selection: 'single' },
  },
  {
    id: 'plant-cart', name: '工厂推车', source: 'https://m3.material.io/components/lists/guidelines',
    description: '工厂都准备退房了, 每一个都还在库存中.',
    options: { listSet: 'plant-cart', selection: 'none' },
  },
  {
    id: 'address-book', name: '通讯簿', source: 'https://m3.material.io/components/lists/guidelines',
    description: '要联系人:面相相相和名相相相相相,相相相一行相相相相.',
    options: { listSet: 'address-book', selection: 'none' },
  },
];

export const listComponent = {
  group: '内容容器', name: '列表', factory: 'createList', variable: 'list',
  description: '探索 Material 列表解剖学。 配置文本行、 介质、 支持动作和选择 。',
  summary: '一二三行 内容档段灵活.', styles: ['list'],
  scenarios: listScenarios,
  controls: [
    ...section('外观', [choose('variant', '变体', ['standard', 'segmented'], 'standard')]),
    ...section('版式', [
      { ...choose('lines', '文本行', ['1', '2', '3'], '2'), enabledWhen: 'listContentDefault', replaced: 'listContentDefault' },
      { ...choose('leading', '领 领', ['none', 'icon', 'avatar', 'image', 'video'], 'icon', 'select'), enabledWhen: 'listContentDefault', replaced: 'listContentDefault' },
      { ...choose('trailing', '拖曳', ['none', 'text', 'icon', 'control'], 'text', 'select'), enabledWhen: 'listContentDefault', replaced: 'listContentDefault' },
      { ...choose('dividers', '分割符', ['none', 'full-width', 'inset'], 'none', 'select'), enabledWhen: 'listContentDefault', replaced: 'listContentDefault' },
      { ...toggle('subheader', '副标题'), enabledWhen: 'listContentDefault', replaced: 'listContentDefault' },
    ]),
    ...section('内容', [
      listSetControl,
      { ...choose('count', '项目计数', ['3', '5'], '3'), enabledWhen: 'listContentDefault', replaced: 'listContentDefault' },
      { ...text('supportingText', '辅助文本', 'Make a little time for yourself'), enabledWhen: 'hasSupporting', replaced: 'listContentDefault' },
      { ...toggle('overline', '超线', false, 'threeLines'), replaced: 'listContentDefault' },
      { ...text('ariaLabel', '可访问标签', 'Ideas for today'), enabledWhen: 'listContentDefault', replaced: 'listContentDefault' },
    ]),
    ...section('行为', [
      choose('selection', '选择', ['none', 'single', 'multi'], 'single'),
      { ...toggle('disableLast', '禁用最后一个项目'), enabledWhen: 'listContentDefault', replaced: 'listContentDefault' },
      { ...toggle('first', '首选', true, 'selectable'), replaced: 'listContentDefault' },
      { ...toggle('second', '第二处选定', false, 'selectable'), replaced: 'listContentDefault' },
      { ...toggle('third', '第三个选中', false, 'selectable'), replaced: 'listContentDefault' },
      { ...toggle('fourth', '第四次选定', false, 'extraSelectable'), replaced: 'listContentDefault' },
      { ...toggle('fifth', '第五次选中', false, 'extraSelectable'), replaced: 'listContentDefault' },
    ]),
  ],
  config: (state: ComponentState): ListConfig<ListItem> => listConfig(state),
};
