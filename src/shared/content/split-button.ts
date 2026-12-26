// The split button's playground content: its scenarios and its registry entry, moved
// from src/shared/components.ts.
import type { MenuContent } from 'material/components/menu';
import type { SplitButtonConfig } from 'material/components/split-button';
import { icons as buttonIcons, sizes } from '../button';
import { symbols } from '../icons';
import { type ComponentState, type Scenario, bool, choose, disabled, icon, iconMarkup, pick, section, size, string, text } from './types';

const saveItems: MenuContent[] = [{ id: 'save-as', text: '另存为...' }, { id: 'save-copy', text: '保存副本' }, { id: 'download', text: '下载' }];
const shareItems: MenuContent[] = [{ id: 'link', text: '复制链接' }, { id: 'email', text: '以电子邮件发送' }, { id: 'export', text: '导出文件' }];

/** Named menus from the saved figures. The save and share sets stay the ones the page already had. */
const menuSets: Record<string, MenuContent[]> = {
  save: saveItems,
  share: shareItems,
  'playback-speed': [
    { id: '0.5x', text: '0.5x' },
    { id: '1x', text: '1x' },
    { id: '1.5x', text: '1.5x' },
    { id: '2x', text: '2x' },
  ],
  slideshow: [
    { id: 'presenter', text: '打开演示文稿视图' },
    { id: 'beginning', text: '从头开始' },
    { id: 'slideshow', text: '开始幻灯片放映', icon: symbols.playCircle },
  ],
  // The enamel-mug figure leaves this menu closed. The items are the colors the
  // product line prints beside the button: "Comes in navy, black, white, forest, cherry."
  enamel: [
    { id: 'navy', text: '海军' },
    { id: 'black', text: '黑色' },
    { id: 'white', text: '白色' },
    { id: 'forest', text: '森林' },
    { id: 'cherry', text: '樱桃' },
  ],
};

/**
 * The split button's scenarios, from m3.material.io (read 8 October 2026,
 * page JSON 1341051a-3131-40d4-abbf-69e37b307651). Playback speed and slideshow are
 * the figures whose menus are drawn open. The enamel-mug figure is the large hero
 * purchase ("Using large split buttons on small screens can add extra emphasis for
 * hero moments"); its menu is closed in the figure. The speed figure is the smaller
 * secondary control beside a large play button ("The most prominent controls can be
 * larger while secondary controls in a split button can be smaller") and stays the
 * default small, with no leading icon. Elevated and outlined are listed as color
 * styles, and no sentence names a job for either, so they are not scenarios.
 * Options name playground controls only. The element cannot declare an open menu,
 * so the stage leaves every menu closed.
 */
const splitButtonScenarios: readonly Scenario[] = [
  {
    id: 'playback-speed', name: '回放速度', source: 'https://m3.material.io/components/split-button/guidelines',
    description: '有人观看一段视频将播放设定为1.5x,或者打开菜单以慢快快的速度播放.',
    options: { variant: 'tonal', text: '1.5x', icon: 'none', menu: 'playback-speed', trailingLabel: 'Playback speeds' },
  },
  {
    id: 'slideshow', name: '幻灯片放映', source: 'https://m3.material.io/components/split-button/guidelines',
    description: '显示者开始幻灯片放映,或打开菜单供演示人观看和从何处开始。',
    options: { variant: 'filled', text: '幻灯片放映', icon: 'playCircle', menu: 'slideshow', trailingLabel: 'Slideshow options' },
  },
  {
    id: 'enamel-mugs', name: '以名相标', source: 'https://m3.material.io/components/split-button/guidelines',
    description: 'Someone buying an enamel mug on a small screen uses the large button for the $7.49 purchase, and the menu offers the colors the product line names.',
    options: { variant: 'filled', size: 'l', text: '$7.49', icon: 'add', menu: 'enamel', trailingLabel: 'Choose a color' },
  },
];
export const splitButtonComponent = {
  group: '操作', name: '拆分按钮', factory: 'createSplitButton', variable: 'splitButton',
  description: '初级动作及其替代品 打开后导菜单来尝试它们 。',
  summary: '一项主要行动,临近更多选择。',
  styles: ['menu', 'progress', 'button', 'split-button'],
  scenarios: splitButtonScenarios,
  controls: [
    ...section('外观', [choose('variant', '变体', ['filled', 'tonal', 'outlined', 'elevated'], 'filled', 'select'), size]),
    ...section('内容', [icon([...Object.keys(buttonIcons), 'playCircle', 'add'], 'none'), text('text', '文本', 'Save'), text('trailingLabel', '菜单标签', 'More save options'),
      { ...choose('menu', '菜单选项', ['save', 'share', 'playback-speed', 'slideshow', 'enamel'], 'save', 'select'), labels: { save: 'Save', share: 'Share', 'playback-speed': 'Playback speed', slideshow: 'Slideshow', enamel: 'Mug colors' } }]),
    ...section('行为', [disabled]),
  ],
  config: (state: ComponentState): SplitButtonConfig => ({
    variant: pick(state, 'variant', ['filled', 'tonal', 'outlined', 'elevated'], 'filled'), size: pick(state, 'size', sizes, 's'),
    text: string(state, 'text'), ...(iconMarkup(state) ? { icon: iconMarkup(state) } : {}),
    ...(!string(state, 'text').trim() ? { ariaLabel: '主要行动' } : {}),
    trailingLabel: string(state, 'trailingLabel').trim() || 'More options', disabled: bool(state, 'disabled'),
    items: menuSets[string(state, 'menu')] ?? saveItems,
  }),
};
