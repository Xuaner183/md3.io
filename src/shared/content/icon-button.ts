// The icon button's playground content: its scenarios and its registry entry, moved
// from src/shared/components.ts.
import type { IconButtonConfig } from 'material/components/icon-button';
import { symbols } from '../icons';
import { type ComponentState, type Scenario, bool, choose, disabled, icon, iconMarkup, section, shape, size, square, string, text, toggle } from './types';

/**
 * The icon button's scenarios, from m3.material.io (read 8 October 2026,
 * page JSON 71391cd0-92f8-4a8e-a625-828f5413a221). Options name playground controls
 * only. Each row is the button the figure draws; the screen around it is not.
 *
 * Sizes are the figures' own scale, re-read the same day. The restaurant hearts,
 * the reservation calendar and the album chevrons are the default small size.
 * The raised hand sits among a call's main controls, the same height as the call
 * button, so it is medium. The timer's stop is the screen's one large action, so
 * it is extra large. The guidelines name that use:
 * "Use different button colors and sizes to provide visual hierarchy and emphasize
 * primary actions"
 *
 * Favorite is the page's toggle, shown unselected as the restaurant figure draws it.
 * "Toggle icon buttons allow a single choice to be selected or deselected, such as
 * adding or removing something from favorites." Selecting it fills the heart:
 * "When making a selection, such as bookmarking or saving a video, the icon
 * transitions from outlined (unselected) to filled (selected)"
 */
const iconButtonScenarios: readonly Scenario[] = [
  {
    id: 'favorite', name: '最喜欢', source: 'https://m3.material.io/components/icon-buttons/guidelines',
    description: '给餐厅打上最爱的标记的心: 概述直到有人选择为止,',
    options: { variant: 'standard', icon: 'heart', toggle: true, selected: false, ariaLabel: '最喜欢' },
  },
  {
    id: 'reservation-date', name: '保留日期', source: 'https://m3.material.io/components/icon-buttons/guidelines',
    description: '用于选择预定日期的直线日历按钮。',
    options: { variant: 'tonal', icon: 'calendarToday', toggle: false, selected: false, ariaLabel: '选择日期' },
  },
  {
    id: 'browse-albums', name: '浏览相册', source: 'https://m3.material.io/components/icon-buttons/guidelines',
    description: '一张概述的切夫龙为继续到下一张相册.',
    options: { variant: 'outlined', icon: 'chevronRight', toggle: false, selected: false, ariaLabel: '更多相册' },
  },
  {
    id: 'raise-hand', name: '举起手来', source: 'https://m3.material.io/components/icon-buttons/guidelines',
    description: 'A tonal raised hand for asking to speak, sized with the call\'s main controls.',
    options: { variant: 'tonal', size: 'm', icon: 'frontHand', toggle: false, selected: false, ariaLabel: '举起手来' },
  },
  {
    id: 'stop-timer', name: '停下来', source: 'https://m3.material.io/components/icon-buttons/guidelines',
    description: '结束计时器的满站, 屏幕上最大的动作。',
    options: { variant: 'filled', size: 'xl', icon: 'stop', toggle: false, selected: false, ariaLabel: '停下来' },
  },
];
export const iconButtonComponent = {
  group: '操作', name: '图标按钮', factory: 'createIconButton', variable: 'iconButton',
  description: '紧凑的,表现的动作。尝试它的形状,宽度,和切换状态。',
  summary: '契约行动,每个州都有形状.',
  styles: ['icon-button'],
  // The named scenarios place the live button on a card.
  previewStyles: ['card'],
  scenarios: iconButtonScenarios,
  controls: [
    ...section('外观', [choose('variant', '变体', ['standard', 'filled', 'tonal', 'outlined'], 'standard', 'select'), size, square,
      choose('width', '宽度', ['narrow', 'default', 'wide'], 'default')]),
    ...section('内容', [icon(['heart', 'bookmark', 'download', 'send', 'add', 'edit', 'calendarToday', 'chevronRight', 'frontHand', 'stop'], 'heart'), text('ariaLabel', '可访问标签', 'Add to favorites')]),
    ...section('行为', [toggle('toggle', '切换按钮'), toggle('selected', '已选中', false, 'toggle'), disabled]),
  ],
  config: (state: ComponentState): IconButtonConfig => {
    const toggling = bool(state, 'toggle');
    const heart = string(state, 'icon') === 'heart';
    return {
      variant: string(state, 'variant'), size: string(state, 'size'), shape: shape(state), width: string(state, 'width'),
      icon: iconMarkup(state), ariaLabel: string(state, 'ariaLabel').trim() || 'Add to favorites',
      // The filled heart is the selected glyph the guidelines require. Other icons
      // in the chooser have no filled pair on this page, so they stay as drawn.
      ...(toggling && heart ? { selectedIcon: symbols.heartFill } : {}),
      toggle: toggling, selected: toggling && bool(state, 'selected'), disabled: bool(state, 'disabled'),
    };
  },
};
