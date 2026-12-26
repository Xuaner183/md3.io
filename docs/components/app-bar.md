---
created: 2026-09-21
updated: 2026-12-13
status: published
---

# 应用栏

应用程序栏显示当前屏幕的标题、导航按钮和屏幕最重要的动作。 材料包括 **小数** 和 **centre-aligned** 单行栏
**中号** 和 **大块** 基线栏,以及 **中等弹性** 和 **大灵活** 栏中。灵活的变体支持字幕、以文字为中心以及标题上方的图像。M3 Expressive建议采用新的设计时的灵活变体。 [M3 Expressive update](https://m3.material.io/components/app-bars/overview#0d652c97-f778-4d07-819b-58386137aa32)

## 用法

首键是导航图标;动作在后端进行。图标按钮需要 `ariaLabel` 来命名他们。

```example
app-bar:
  title: Inbox
  leading: { icon: backIcon, ariaLabel: Back }
  actions:
    - { icon: searchIcon, ariaLabel: Search }
    - { icon: moreIcon, ariaLabel: More options }
```

## 示例

### A large flexible bar that compresses

过去 `scrollThreshold` 窗口滚动的像素, 栏取其滚动状态 : `surface-container` 和一个高地。中型、大型或灵活的条形压缩到64dp,将标题移入上行。使用 `compressible: false` 保持高度 保持高度 维持高度

```example
app-bar:
  type: large-flexible
  title: Photos
  subtitle: Summer collection
  titleAlign: center
  scrollThreshold: 8
```

### Following another scroller

`scrollTarget` 沿着元素滚动来代替窗口的: 元素,或者选择器。 Web 组件遵循其编号的元素 `scroll-target` names. `scrollable: false` 尾随无: 这样的条是驱动的 `setScrollState(scrolled)`.

```example
app-bar:
  type: medium
  title: Messages
  scrollable: false
```

酒吧是,我说, `position: absolute` 集装箱顶端,这样集装箱就需要 `position: relative`,然后在流动中不需要空间:下面是开始于它下面。将内容的栏杆高度作为顶垫,或者将栏杆放入 [脚手架](scaffold.md)'s `top`. `setType()` 开关类型,并保留主容器和后置容器中的内容。

## API

<!-- API: generated from mtrl's types and <m-app-bar>'s spec in a later step. Until then these
tables are hand-written: keep them in line with the code, and add no prose restating them. -->

### 选项

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `type` | `'small' \| 'center' \| 'medium' \| 'large' \| 'medium-flexible' \| 'large-flexible'` | `'small'` | 高度和头条位置 |
| `title` | `string` | — | 标题 |
| `subtitle` | `string` | — | 支持关于灵活栏的文本 |
| `titleAlign` | `'start' \| 'center'` | `'start'` | 将标题和字幕对齐于柔性栏上。使用 `headline-align` 。在网页组件上。 |
| `image` | `HTMLElement` | — | 弹性栏上扩展标题之上的非交互图像或标志。使用 `slot="image"` 。在网页组件上。 |
| `scrollable` | `boolean` | `true` | 跟随 `window` 滚动并切换滚动状态 |
| `compressible` | `boolean` | `true` | 让一个中型、大型或灵活的条被压缩到一行 |
| `scrollThreshold` | `number` | `4` | 在滚动状态打开前滚动的像素 |
| `scrollTarget` | `HTMLElement \| string` | 窗口 | 滚动条所遵循的元素,或其选择的元素; `scroll-target` 中。忽略了 `scrollable: false`. From 3.17 |
| `insetLayout` | `'standard' \| 'wide'` | `'standard'` | `wide` 保留3.16的内置和40dp按钮; `inset-layout` 网络组件。 |
| `onScroll` | `(scrolled: boolean) => void` | — | 每次滚动状态翻转时都调用 |
| `tag` | `string` | `'header'` | 用于构建条的元素 |
| `class` | `string` | — | 元素的额外类 |
| `prefix` | `string` | `'mtrl'` | 类名前缀 |
| `componentName` | `string` | `'top-app-bar'` | 类生成中使用的名称 |

### 方法

| 方法 | 返回值 | 说明 |
|--------|---------|-------------|
| `setTitle(title)` / `getTitle()` | `TopAppBar` / `string` | 标题 |
| `setSubtitle(subtitle)` | `TopAppBar` | 更新软条字幕 |
| `setTitleAlign(alignment)` | `TopAppBar` | 调整灵活栏的标题和字幕 |
| `addLeadingElement(element)` | `TopAppBar` | 附加到主容器 |
| `addTrailingElement(element)` | `TopAppBar` | 跟踪容器的附录 |
| `setType(type)` | `TopAppBar` | 开关类型,保留容器及其内装物 |
| `setScrollState(scrolled)` | `TopAppBar` | 打开或关闭滚动状态 |
| `getHeadlineElement()` | `HTMLElement` | 此 `<h1>` 持有标题 |
| `getLeadingContainer()` / `getTrailingContainer()` | `HTMLElement` | 集装箱 |
| `destroy()` | `void` | 删除栏和窗口滚动式听器 |

### 事件

酒吧里没有事件: `onScroll` 报告滚动状态,每变化一次。

## 无障碍

<!-- accessibility -->

## 样式设置

小类型没有修改类,颜色是主题: `surface` 后面 `on-surface`,以及 `surface-container` 曾经被卷走过

```css
.mtrl-top-app-bar { }
.mtrl-top-app-bar--center, .mtrl-top-app-bar--medium, .mtrl-top-app-bar--large { }
.mtrl-top-app-bar--medium-flexible, .mtrl-top-app-bar--large-flexible { }
.mtrl-top-app-bar--compressible, .mtrl-top-app-bar--scrolled { }
.mtrl-top-app-bar__leading, .mtrl-top-app-bar__headline, .mtrl-top-app-bar__trailing { }
.mtrl-top-app-bar__row { }   /* medium and large only */
```

## 尺寸规格

| 属性 | 值 |
|-----------|-------|
| 高度 | 64dp小,中相和压缩. 基线介质为112dp大相间152dp. 中等柔性起于112dp,或136dp有字幕. 大型柔性起于120dp,或152dp有字幕取自. |
| 标题 | 标题大(小、中、相通、压缩)、标题小(中)、标题中(大和中灵活)、显示小(大灵活) |
| 边缘 | 4dp 键之前的48dp 边键 |
| 按钮后空格 | 24dp |
| 动作之间的间隔 | 8dp |
| 滚动 | Elevation level 2 |