---
created: 2026-12-23
updated: 2026-12-23
status: draft
description: M3's five breakpoints in the material library, in Sass, in plain CSS and in script, and what the scaffold, its navigation and its margins do at each.
lead: Five widths, one source, measured where the content is.
---

<!-- M3's rules on this page come from m3.material.io's breakpoints pages, read 2026-12-23 in the copy of the
     2026-12-17 revision: foundations/layout/breakpoints/{overview,compact,medium,expanded,large-extra-large}. -->

# 断点

断点是窗口宽度, 排版会改变。 材料 3有5个,它们适用于网络,如 Android () 。[M3, breakpoints](https://m3.material.io/foundations/layout/breakpoints/overview)). M3要求您为断点而不是设备设计,因为应用程序运行时空间会变化:窗口被调整大小,可折叠的展开,平板旋转.

`material`样式表从一个 Sass 地图读取这些宽度, 并且 [脚手架](scaffold.md) 取出它的分点,它测量 **其自己的框**。对话框中的脚手架、卡片或另一脚手架的一平板取取它给定的空格的断点。

3.23版本完成断点。标记的内容 **since 3.23** needs material 3.23 or later.

## The five breakpoints

| 断点 | 宽度 | Panes (M3) | Navigation (M3) | 边距 | 空间器 | 固定窗格 |
|---|---|---|---|---|---|---|
| `compact` | under 600px | 1 | 导航栏或扩建后的模式铁路 | 16px | — | — |
| `medium` | 600–839px | 1, or 2 for low-density content | 一条有一面窗子的铁栏杆有两面的酒吧 | 24px | 24px | — |
| `expanded` | 840–1199px | 1 or 2 (recommended) | 被倒塌或扩建的铁路 | 24px | 24px | 360px |
| `large` | 1200–1599px | 1 or 2 (recommended) | 被倒塌或扩建的铁路 | 24px | 24px | 412px |
| `extra-large` | 1600px 及以上( 上) | 1 to 3 | 铁路, 扩建后的铁路, 最适合它 | 24px | 24px | 412px |

M3 给出了 dp 的宽度;在网络上是 CSS像素。 边距、 间距和固定的窗格来自 M3 的 [紧凑](https://m3.material.io/foundations/layout/breakpoints/compact), [中号](https://m3.material.io/foundations/layout/breakpoints/medium), [扩大](https://m3.material.io/foundations/layout/breakpoints/expanded) 和 [大型和超大型](https://m3.material.io/foundations/layout/breakpoints/large-extra-large) 页面。每个断点的起发时间为: 600px 即 `medium`.

M3也有高分分点,只在Android上,并说布局很少需要. `material` 没有任何。

## In your styles

### The widths in Sass

宽度是 `$breakpoints` 库变量的映射, 包含五个 M3 名称。 旧名称 `xs`, `sm`, `md`, `lg` 和 `xl` 以相同值的别名保留。 `breakpoint()` 读到一个, 并且失败了 建立在一个名字没有:

```scss
@use 'material/src/styles/abstract/variables' as v;

.toolbar {
  // 840px
  min-width: v.breakpoint('expanded');
}
```

地图上写着 `!default`,因此一个建筑可以设置其他宽度。给所有五个,或所有五个遗留的:另一个套接;一个缺失或空的宽度会使建筑失败。

### Query the pane, not the window

此 `breakpoint()` 混音问一个容器的问题。默认它问脚手架的平板,规则坐入其中,所以一个宽窗的400px平板的牌表就成了紧凑的:

```scss
@use 'material/src/styles/abstract/mixins' as m;

.cards {
  display: grid;
  grid-template-columns: 1fr;

  @include m.breakpoint('medium') {
    grid-template-columns: repeat(2, 1fr);
  }
}
```

`$of` 名称

| `$of` | 措施 | 投递 |
|---|---|---|
| `pane` (默认) | 脚手架的花板在规则周围 | `@container mtrl-scaffold-pane (width >= …)` |
| `frame` | 整个脚手架 | `@container mtrl-scaffold-frame (…)` |
| `panes` | 脚手架的平板区域 | `@container mtrl-scaffold-panes (…)` |
| 名称 | 自己装的容器 `container-name` | `@container <name> (…)` |
| `viewport` | 窗户 | `@media (width >= …)` |

由于没有上方的脚手架,一个面板查询与任何内容都不符,而基础规则,即紧凑规则,适用。容器表格只使用五个M3名称;遗留名称与之配合。 `viewport`.

旧的混音器 `breakpoint-up`, `breakpoint-down` 和 `breakpoint-between` 仅查询窗口。上方表示在上方,下方表示在下方:

```scss
@use 'material/src/styles/abstract/mixins' as m;

.banner {
  @include m.breakpoint-down('medium') { display: none; }
  @include m.breakpoint-between('medium', 'large') { padding-inline: 24px; }
}
```

### In plain CSS

脚手架的容器被命名为 `mtrl-scaffold-frame`, `mtrl-scaffold-panes` 和 `mtrl-scaffold-pane`,所以一个样式表,没有萨斯直接问他们:

```css
.cards { display: grid; grid-template-columns: 1fr; }

@container mtrl-scaffold-pane (width >= 600px) {
  .cards { grid-template-columns: repeat(2, 1fr); }
}
```

脚手架也摆放 `--mtrl-scaffold-size` 以它为断点, 以一个只需要知道的规则。

**Since 3.23:** `material/styles/breakpoints` 套装 `--mtrl-breakpoint-compact`, `-medium`, `-expanded`, `-large` 和 `-extra-large` 。它们不能在查询状态下进行,但脚本和其他规则可以读取它们。

### Hide or show by breakpoint

可见度公用设施紧随窗口,并有遗留的名字: `.mtrl-hide-sm-up`, `.mtrl-hide-md-down`, `.mtrl-show-lg-up`, `.mtrl-show-xl-down`,等等。 , 等, 等,请检查date=中的日期值 (帮助) , yes. `sm` 为 `medium`, `md` `expanded`, `lg` `large` 和 `xl` `extra-large`.

```html
<nav class="mtrl-hide-md-up">Shown below 840px</nav>
```

**Since 3.23:** 和M3名字的班级一样, `.mtrl-hide-expanded-up` 和 `.mtrl-show-medium-down`和窗帘形式, `.mtrl-pane-hide-expanded-up`,它跟随脚手架的平面。 `medium-down`留下遗留的课

## In script

样式表选择了一个按断点变化的布局。在服务器和第一个客户端渲染时,每个宽度都显示相同的标记,让 CSS 选择显示的内容。一个参数是断点上的分行一次在服务器的猜测中并一次在真实宽度下进行涂鸦,一个水合框架会看到两个不同的树.

页面上映后,脚本可以读取断点到 *这样做* 某种:装入更重的视图,开始视频,发送分析事件.

### On a scaffold

`getSize()` 返回脚手架的断点,并且 `sizechange` 告诉下一个。元素有 `size` 属性和属性。

<!-- check-docs untriggered 'sizechange': it fires only when the scaffold crosses a breakpoint -->
```typescript
import createScaffold from 'material/components/scaffold';
import 'material/styles/base';
import 'material/styles/scaffold';

const list = document.createElement('nav');
const detail = document.createElement('article');
const scaffold = createScaffold({ layout: 'list-detail', panes: { list, detail }, container: document.body });

detail.dataset.size = scaffold.getSize();
scaffold.on('sizechange', ({ size }) => {
  detail.dataset.size = size;
});
```

### Anywhere else

**Since 3.23:** `observeSize()` 从 `material/core/breakpoints` 将窗口或任何元素的断点读取为容器后: `get()` 返回名称(或) `null` 在第一个尺度之前, `on('change', …)` 告诉下一个,和 `destroy()` 停止它,它在服务器上什么也没有做。

## The scaffold at each breakpoint

此 [脚手架](scaffold.md#by-width) 这些规则本身从宽度上适用:

| 断点 | 显示的相片 | 边距 |
|---|---|---|
| `compact` | 选中的窗格; 边区域被隐藏 | 16px |
| `medium` | 选中的窗格; 2 英寸 `split-pane` | 24px |
| `expanded` | 二;固定的是一个360px | 24px |
| `large` | 二;固定为412px | 24px |
| `extra-large` | 二,还有 [额外窗格](scaffold.md#by-width) 当它被要求和适合 | 24px |

`split-pane` 将它的空间器保留在窗口中间,即使有一条铁路,正如M3所要求,它的拖动柄可以带一个窗帘到全宽. `twoPaneMinWidth` 和 `fixedPaneWidth` 将两相间宽度和固定相间宽度移动到一个布局,以及 `defineLayout()` 设定当您自己的布局显示出两到三个窗格时,用断点名称或像素表示。

## Navigation

M3的断点导航是紧凑的条;在中线,是一条有一面板的铁路和一条有两面的条;从被扩展的条道起,是倒塌或被扩展的. `navigation="auto"` 脚手架通过这些规则交换了有档的导航条和铁路,并扩展了铁路,使之从下列位置延伸: `large`。工厂也这样做了 `createAdaptiveNavigation()`,其名称为: `expandAt` 为 `'large'`, `'extra-large'` 或 `'never'`. [区域](scaffold.md#regions) 两者都有

## Dialogs and selection

M3还用断点互换两种组件:一个对话框是全屏或基本,紧凑而基本来自介质,而补充选择则是紧凑的底板和介质的菜单.

**Since 3.23:** `createAdaptiveDialog()` 从 `material/components/dialog/adaptive`,在紧凑和以上基本内容进行全屏,以及 `createAdaptiveSelection()` 从 `material/components/menu/adaptive`,在紧凑处有一个无线电列表,并在上面有一个菜单。在挂载后,每个窗口都跟随窗口,在窗口打开时,窗口交叉600px时,则保持相同的选择。

## Margins, spacer and pane widths

上表中的数值是 Sass 地图,所以一个构建可以改变它们:

| 变量 | 握着 |
|---|---|
| `$layout-margins` | 断点相向边边: 16px at `compact`, 24px from `medium` |
| `$pane-spacer` | 窗格之间的间距: 24px |
| `$pane-fixed-widths` | 固定的平面, 以断点表示: 360px at `expanded`, 412px at `large` 和 `extra-large` |

At `extra-large`,M3使第三个平板板成为标准的侧面表,最多可宽400px. 脚手架的 [额外窗格](scaffold.md#by-width) 使用该位置,没有侧面表的400px限制。

## Line length

M3要求每个断点的行为40到60个字符,方法是调整边距和类型.

**Since 3.23:** 该 `measure()` 混合和混合 `.mtrl-measure` 类封盖 块的宽度为 60 个字符,或您给出的宽度 。

## Reachability

在被平板挡住并被铺开可折叠的平板上,M3指出屏幕上方的上方很难到达(M3).[中号](https://m3.material.io/foundations/layout/breakpoints/medium)。 保持人们使用的大部分动作, 也不要太靠近下边缘。这是您在布局中的选择:没有选项设置它 。

## What 3.23 brings

工作在以下地点进行跟踪: [#2139](https://github.com/floor/material/issues/2139)接下来的路段是材料 [路线图](https://github.com/floor/material/issues/1514).

| 变动 | 是什么来着? |
|---|---|
| The 600px fix | 对话框、顶端应用栏和扩展的FAB在一扇窗口中采用了紧凑的形状, 完全宽600px。从3. 23 起, 它们是在其中的。 |
| 一个宽度源 | 脚手架和 `defineLayout()` 读取样式表的宽度,因此一个会更改的构件 `$breakpoints` 到处改变它们。 |
| `observeSize()` | 窗口或元素的断点, 挂起后。 |
| M3 名能见度类 | `.mtrl-hide-expanded-up` 和他们的花纹 |
| 随相窗的部件 | 牌,小吃栏和搜索都适应他们所在的相窗,而不是窗口. |
| 适应性对话框和选择 | `createAdaptiveDialog()` 和 `createAdaptiveSelection()`. |
| `measure()` | 线长相帽. |