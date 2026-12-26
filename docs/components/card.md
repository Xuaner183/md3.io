---
created: 2026-09-21
updated: 2026-11-30
status: published
---

# 卡片

一张卡片将一个主题的内容和动作组合在一个表面:标题,媒体,支持文本和按钮。当每个项目需要自己的标题,媒体和控件时使用卡片,并应当读取为单独的对象。 M3有三: **浮起**, **填充** 和
**描边**。参见 [M3 card guidelines](https://m3.material.io/components/cards/overview).

## 用法

卡片将其各部分按M3顺序排列:媒体,头,内容,再做动作.

```example
card:
  header: { title: The Kiss, subtitle: 'Gustav Klimt, 1908' }
  content: { text: 'A couple embracing, wrapped in gold leaf and ornament.' }
  buttons:
    - { text: Details, variant: text }
```

## 示例

### Media

`media` 将一幅图像放入顶端, 剪到卡片的形状。它的 `alt` 当图像带有意义时,需要使用,以及 `''` 工厂里 `aspectRatio` (`'16:9'`, `'4:3'`, `'1:1'`种植其作物,以及 `contain: true` 完全适合这个

```example
card:
  variant: filled
  media: { src: /assets/playground/landscape-1.svg, alt: A mountain landscape }
  header: { title: Highlands, subtitle: Three days on foot }
```

### Clickable

`clickable` 使整张卡成为按钮:它在制表顺序中, `Enter` 和 `Space` 单击它,然后按下显示波纹。默认情况下,不要在可点击的卡片中设置其他控件。 `promoteChildActions: true` (`promote-child-actions` 在 `<m-card>`()让包含儿童动作的可点击卡成为 `article` 。卡片会离开标签顺序;其子控件仍然可以到达键盘,激活一个子不会激活卡片,开发警告会关闭。选项默认为 `false`.

```example
card:
  variant: outlined
  clickable: true
  header: { title: Unsaved changes }
  content: { text: Your edits have not been published yet. }
```

```typescript
import { createCard } from 'material';

const childActionCard = createCard({
  clickable: true, promoteChildActions: true, buttons: [{ text: 'Read more' }],
});
document.body.append(childActionCard.element);
```

一张卡片没有自己的宽度:它填充了它的列,网格单元格或弹性音轨,正如M3 的规格描述的那样。 `--small`, `--medium` 和 `--large` 工厂的内涵帮助者 `createCardHeader()`, `createCardContent()`, `createCardMedia()` 和 `createCardActions()`,为 `setHeader()`, `addContent()`, `addMedia()` 和 `setActions()`。网络部分将其各节放在槽中: `media`, `avatar`, `headline`, `subhead`, `header-action`,内容,和 `actions`.

### Composing Loading and Expandable Cards

`createCard` 是一个纯版式和表面容器——它不装入自旋器或手风琴状态的内置装入。 `createProgress` 和 `createIconButton`:

#### Loading Card (`createCard` + `createProgress`)

放置一个不确定的 `createProgress` 内置 a `createCardContent` 区域,并用 `aria-busy="true"` 直至内容解决:

```typescript
import {
  createCard,
  createCardContent,
  createCardHeader,
  createProgress,
} from 'material';

const loadingCard = createCard({ variant: 'outlined' });
loadingCard.element.setAttribute('aria-busy', 'true');
loadingCard.setHeader(createCardHeader({ title: 'Market summary' }));

const body = createCardContent();
const spinner = createProgress({
  variant: 'circular',
  indeterminate: true,
  ariaLabel: 'Loading market summary',
});
body.append(spinner.element);
loadingCard.addContent(body);

// When data arrives, tear down the progress indicator and clear aria-busy:
function onDataReady(summaryText: string) {
  spinner.destroy();
  body.textContent = summaryText;
  loadingCard.element.removeAttribute('aria-busy');
}
```

#### Expandable Card (`createCard` + `createIconButton`)

传递标准 `createIconButton` (无) `toggle: true`,然后 [WAI-ARIA APG 披露模式](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/) 经常使用的名称 `aria-expanded` 表示崩溃/扩大状态, `aria-pressed` 以下列方式设置: `action` 的 `createCardHeader`,和线 `aria-expanded`, `aria-controls`, `setIcon()`,和相撞的一节 `hidden` 财产中的财产 `click` 监听器 :

```typescript
import {
  createCard,
  createCardContent,
  createCardHeader,
  createIconButton,
} from 'material';

const expandMore =
  '<svg viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z"/></svg>';
const expandLess =
  '<svg viewBox="0 0 24 24" width="24" height="24"><path fill="currentColor" d="M7.41 15.41 12 10.83l4.59 4.58L18 14l-6-6-6 6z"/></svg>';

const details = createCardContent({
  text: 'Full itinerary, check-in instructions, and local transit passes.',
});
details.id = 'trip-card-details';
details.hidden = true;

const expandButton = createIconButton({
  icon: expandMore,
  ariaLabel: 'Trip details',
});
expandButton.element.setAttribute('aria-expanded', 'false');
expandButton.element.setAttribute('aria-controls', details.id);

expandButton.on('click', () => {
  const expanded = details.hidden;
  details.hidden = !expanded;
  expandButton.element.setAttribute('aria-expanded', String(expanded));
  expandButton.setIcon(expanded ? expandLess : expandMore);
});

const expandableCard = createCard({
  variant: 'elevated',
  content: { text: '3 nights in Lisbon · Flight + Hotel' },
});
expandableCard.setHeader(
  createCardHeader({
    title: 'Trip summary',
    subtitle: 'May 15–17',
    action: expandButton.element,
  }),
);
expandableCard.addContent(details);
```

## API

<!-- API: generated from mtrl's types and <m-card>'s spec in a later step. Until then these
tables are hand-written: keep them in line with the code, and add no prose restating them. -->

### 选项

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `variant` | `'elevated' \| 'filled' \| 'outlined'` | `'elevated'` | 纸牌变型 |
| `clickable` | `boolean` | `false` | 按钮: 接合, `Enter` 和 `Space`,并 `click` 事件 |
| `ripple` | `boolean` | `true` | 可点击卡片波纹上的是否按下; `false`,或 ,或 `no-ripple` 。从 3. 17 开始。 |
| `promoteChildActions` | `boolean` | `false` | 点击可点击的有儿童动作的卡片就成为一个物品容器(`promote-child-actions` 在 `<m-card>`) |
| `interactive` | `boolean` | `false` | 仅限新闻发布:没有角色,没有制表站,没有按键处理 |
| `fullWidth` | `boolean` | `false` | `width: 100%` |
| `draggable` | `boolean` | `false` | HTML 拖曳, 拖曳时高空 `dragstart` / `dragend` |
| `header` | `CardHeaderConfig` | `undefined` | `{ title, subtitle, avatar, action, class }` |
| `content` | `CardContentConfig` | `undefined` | `{ text, html, children, padding, class }`; `html` 赢过 `text`, `padding` 默认状态 |
| `media` | `CardMediaConfig` | `undefined` | `{ src, alt, element, aspectRatio, contain, position, class }`; `position` 为 `'top'` 或 `'bottom'` |
| `actions` | `CardActionsConfig` | `undefined` | `{ actions, align, fullBleed, vertical, class }`; `align` 为 `'start'`, `'center'`, `'end'` 或 `'space-between'` |
| `buttons` | `ButtonConfig[]` | `undefined` | 按钮的动作行, 创建后添加一个微任务 |
| `aria` | `CardAriaAttributes` | `undefined` | `{ role, label, labelledby, describedby }`,每个字写成 `aria-` 属性; `role` 默认为 `article`,或 ,或 `button` 当可单击时 |
| `class` | `string` | `undefined` | 补充CSS类 |
| `prefix` | `string` | `'mtrl'` | CSS 类名称的前缀 |

`headerConfig`, `contentConfig`, `mediaConfig` 和 `actionsConfig` 长的形态 `header`, `content`, `media` 和 `actions`.

### 方法

| 方法 | 返回值 | 说明 |
|--------|---------|-------------|
| `setHeader(element)` | `CardComponent` | 替换标题; 媒体后面, 有一些,否则首先 |
| `addContent(element)` | `CardComponent` | 附加内容部分; 不含 `mtrl-card-content` 类被忽略 |
| `addMedia(element, position?)` | `CardComponent` | 在上( 默认) 或下方插入媒体 |
| `setActions(element)` | `CardComponent` | 替换动作行, 最后一个 |
| `makeDraggable(onDragStart?)` | `CardComponent` | 使牌可以拖动,保持 `aria-grabbed` 步进中 |
| `focus()` | `CardComponent` | 将牌聚焦 |
| `destroy()` | `void` | 删除卡片及其收听器 |

| 帮助 | 返回值 | 说明 |
|--------|---------|-------------|
| `createCardHeader(config)` | `HTMLElement` | 信头来自 `CardHeaderConfig` |
| `createCardContent(config)` | `HTMLElement` | 内容一节来自 `CardContentConfig` |
| `createCardMedia(config)` | `HTMLElement` | 媒体来自 `CardMediaConfig` |
| `createCardActions(config)` | `HTMLElement` | 动作行从 `CardActionsConfig` |

### 事件

| 事件 | 有效载荷 | 说明 |
|-------|---------|-------------|
| `click` | DOM 活动 | 点击了可点击的卡片,或启用了 `Enter` 或 `Space` |
| `dragstart` / `dragend` | `{ event }` | 可拖动的卡拖曳开始或结束 |

网络组件的激活是原生的 `click`.

## 无障碍

<!-- accessibility -->

## 样式设置

高地沿变体而起,而卡被徘徊或被拖走.

```css
.mtrl-card { }
.mtrl-card--elevated, .mtrl-card--filled, .mtrl-card--outlined { }
.mtrl-card--interactive, .mtrl-card--focused, .mtrl-card--dragging, .mtrl-card--full-width { }
.mtrl-card--small, .mtrl-card--medium, .mtrl-card--large { }
.mtrl-card__header, .mtrl-card__header-text, .mtrl-card__header-title, .mtrl-card__header-subtitle { }
.mtrl-card__header-avatar, .mtrl-card__header-action { }
.mtrl-card__media, .mtrl-card__content, .mtrl-card__actions { }
```

## 尺寸规格

| 属性 | 值 | 调试 |
|-----------|-------|-------|
| 集装箱角 | 12dp | `ContainerShape` (CornerMedium),所有三种变体 |
| 高架集装箱 | `surface-container-low` | `ElevatedCardTokens.ContainerColor` |
| 已装填的容器 | `surface-container-highest` | `FilledCardTokens.ContainerColor` |
| 外观容器 | `surface` | `OutlinedCardTokens.ContainerColor` |
| 大纲 | 1dp `outline-variant`; `on-surface` 重点 | `OutlinedCardTokens.OutlineColor` / `OutlineWidth` / `FocusOutlineColor` |
| 高地高地 | Level 1, level 2 hovered | `ContainerElevation` / `HoverContainerElevation` |
| 填充并概述的海拔 | Level 0, level 1 hovered | `HoverContainerElevation` |
| 拖曳高地 | Level 4 elevated, level 3 otherwise | `DraggedContainerElevation` |