---
created: 2026-12-23
updated: 2026-12-23
status: draft
description: M3's grid, rulers, spacing scale and density in the material library, inside a scaffold and out of one.
lead: Columns, rulers and space, on M3's 8px scale.
---

<!-- M3's rules on this page come from m3.material.io, read 2026-12-23 in the copy of the 2026-12-17 revision:
     foundations/layout/grids-spacing/{overview,grids,spacing,density} and styles/spacing/{overview,tokens,applying-spacing}. -->

# 网格和间隔

材料3在网格上铺设了屏幕,随电网变化而改变。 [断点](breakpoints.md),将其内容以统治者为线条,并按8px比例([M3,网格和间隔](https://m3.material.io/foundations/layout/grids-spacing/overview)). In `material` 该 [脚手架](scaffold.md) 带有网格和给定的空间的标尺,样式表则带有间隔和密度。

3.23版本完成网格和间隔。 **since 3.23** needs material 3.23 or later.

## The grid

M3的电网有4个电柱在紧凑上,8个电柱在中和被扩大上,12个电柱在大和外([M3, grids](https://m3.material.io/foundations/layout/grids-spacing/grids)。栏数、宽度和间隔随断点而变化。

| 断点 | 列数 | 边距 | 空间器 |
|---|---|---|---|
| `compact` | 4 | 16px | — |
| `medium` | 8 | 24px | 24px |
| `expanded` | 8 | 24px | 24px |
| `large` | 12 | 24px | 24px |
| `extra-large` | 12 | 24px | 24px |

### In a scaffold

脚手架按自己的宽度设置了框架和每个窗格的柱:

| 财产 | 握着 |
|---|---|
| `--mtrl-scaffold-columns` | The frame's columns: 4, 8 or 12 |
| `--mtrl-scaffold-pane-columns` | 窗帘的柱子,每根窗帘 |
| `--mtrl-scaffold-content-gutter` | 窗帘内有地沟, 默认是空格 |

窗格的内容用来作网格:

```css
.gallery {
  display: grid;
  grid-template-columns: repeat(var(--mtrl-scaffold-pane-columns, 4), minmax(0, 1fr));
  gap: var(--mtrl-scaffold-content-gutter, 24px);
}
```

脚本 `getRulers()` 工厂里,或者 `rulers` 元素上,有相同的数字: `columns` 用于架子, `panes[name].columns` 和 `width` 每一扇窗帘都一样

### Outside a scaffold

`.mtrl-layout--grid` 是一个自动适应网格: 足够多的200px列, 相隔16px. `.mtrl-layout--grid-cols-4` 和其余的数,最多12个,固定数字。

```html
<div class="mtrl-layout--grid">
  <article>One</article>
  <article>Two</article>
  <article>Three</article>
</div>
```

**Since 3.23:** `material/styles/layout-grid` 及其 `.mtrl-layout-grid` 类别:4, 8或12个列,并带有M3的边距和24px的间隙,在窗口旁,在你自己的容器旁,或用脚手架的窗板。 `.mtrl-col-span-1` 到 `-12` 和 `-full` 横跨柱子, 并且从未超过有。 `.mtrl-layout--grid` 保持自动装配。

## Bars, rails, then panes

M3将边缘放在第一位:栏杆和栏杆,然后将窗帘放入左侧。脚手架上每个有区域: `top` 和 `bottom` 酒吧, 和我们一起玩的。 `leading` 和 `trailing` 以栏杆盟誓, `top-rail` 和 `bottom-rail` 条条在条条和条条条之间 其余的条条条由条条承担 [区域](scaffold.md#regions) 给他们看看

## Rulers

标尺是 M3 的对齐行: 内容开始的地方, 标题行起的地方, 系统栏结束的地方。 脚手架以 CSS自定义属性的形式发布, 并将其作为数字在 `getRulers()`:

| M3 ruler | 在脚手架上 |
|---|---|
| 边距 | `--mtrl-scaffold-margin-start` 和 `--mtrl-scaffold-margin-end`; `marginStart`, `marginEnd` |
| 酒吧或安全区 | `--mtrl-scaffold-safe-top`, `-bottom`, `-left`, `-right`, `-start` 和 `-end`; `--mtrl-scaffold-bar-top` 和 `-bar-bottom` |
| 标题 | `--mtrl-scaffold-title-ruler`:铁路边线加前导边线 |
| 铁路 | `--mtrl-scaffold-rail-edge` |
| Content 1 to 4 | **Since 3.23:** `--mtrl-scaffold-content-1` 到 `-4` |

窗格上的标题从内容开始:

```css
.page-title {
  padding-inline-start: var(--mtrl-scaffold-title-ruler, 16px);
}
```

M3 给出了内容统治者的数字。在 3. 23 中, 它们是库的自有:从一个平板线内容的顶端起起起起起四行, 相隔一步, 与列相接而起( 4 列为8px, 8 列为 24px , 12) , 并随行相接而起变化 。

## Margins

M3 lets the margin ruler move: a narrower margin for content-forward screens, a wider one for calm ones. The scaffold's `margins` option has M3's `'standard'` (16px at cract, 24px 宽) 和两步 组件库自己的, `'compact'` (8px and 16px) and `'wide'` (24px and 32px). [边际、安全地区和统治者](scaffold.md#by-width) 给他们看看

M3也让一些内容完全宽,像相片网格一样,而其余部分则保持了它的边际.

**Since 3.23:** `.mtrl-scaffold--bleed` 单板或饲料脚手架上, `.mtrl-bleed-layout` 和在窗帘和 `.mtrl-bleed` 安全区域、铁路和酒吧都留在原地

## The spacing scale

M3把一切放在一个规模上 其基础, `space100`,是8dp;每个符号都是以它的份额命名的,所以 `space50` is 4dp and `space200` 16dp ([M3, spacing tokens](https://m3.material.io/styles/spacing/tokens)M3发布Jetpack Compose的符号,并将网络列为不可访问,因此下面的网络名是库名.

| M3 token | 值 | `$spacing-scale` 今天,我们... | **Since 3.23** |
|---|---|---|---|
| `space0` | 0 | `'0'` | `--mtrl-space-0` |
| `space25` | 2px | — | `--mtrl-space-25` |
| `space50` | 4px | `'1'` | `--mtrl-space-50` |
| `space75` | 6px | — | `--mtrl-space-75` |
| `space100` | 8px | `'2'` | `--mtrl-space-100` |
| `space125` | 10px | — | `--mtrl-space-125` |
| `space150` | 12px | `'3'` | `--mtrl-space-150` |
| `space175` | 14px | — | `--mtrl-space-175` |
| `space200` | 16px | `'4'` | `--mtrl-space-200` |
| `space250` | 20px | `'5'` | `--mtrl-space-250` |
| `space300` | 24px | `'6'` | `--mtrl-space-300` |
| `space400` | 32px | `'8'` | `--mtrl-space-400` |
| `space450` | 36px | — | `--mtrl-space-450` |
| `space500` | 40px | `'10'` | `--mtrl-space-500` |
| `space600` | 48px | `'12'` | `--mtrl-space-600` |
| `space700` | 56px | `'14'` | `--mtrl-space-700` |
| `space800` | 64px | `'16'` | `--mtrl-space-800` |
| `space900` | 72px | — | `--mtrl-space-900` |

今天的节日 `$spacing-scale` 计数在 4px 步,并且还有 `'20'`, `'24'` 和 `'32'` (80, 96 and 128px), which M3 doesn't. `spacing()` 读取:

```scss
@use 'material/src/styles/abstract/variables' as v;

.panel {
  // 16px
  padding: v.spacing('4');
}
```

**Since 3.23:** `material/styles/space` 设置十八 `--mtrl-space-*` 属性,和 `space()` 在萨斯读取相同的比例: `v.space(125)` is 10px. `$spacing-scale` 和 `spacing()` 留作被贬去的名称。对于M3没有步骤,请遵循它的规矩:一个符号是它的编号×8px / 100,所以 `space225` is 18px.

## Padding, gap and margin

M3 有三个相距: 在一个元素内部粘接, 元素间有间隙, 和一个外相差。每个相距坐落在一个位置: 垂直或水平、 上下、 引导或后行。 引导和后行以右到左语言进行互换 。 M3 请求在边相差之前粘接和相差( ) 。[M3, spacing](https://m3.material.io/styles/spacing/overview)).

间隔公用设施适用今天的尺度: `.mtrl-p-4` 平面每边有16px, `.mtrl-gap-4` 设置 16px 间隙。它们的侧面是物理的(`.mtrl-pl-4`, `.mtrl-mr-4`:它们停留在左或右上下一页.

```html
<div class="mtrl-p-4 mtrl-gap-4">The content</div>
```

**Since 3.23:** `material/styles/spacing` 和M3规模的公用事业,逻辑侧: `.mtrl-padding-leading-100`, `.mtrl-margin-block-200`, `.mtrl-gap-150`, `.mtrl-row-gap-100` 其余的。引导是线的起步,所以它遵循了页面的方向。物理课继续工作。在萨斯, `m.spacing(padding-inline-start, 125)` 以像素回落来写符号。

## Text that scales

M3 文本增长到200%时保持间隔([M3, applying spacing](https://m3.material.io/styles/spacing/applying-spacing)),库间距以像素为单位,因此不跟随文本大小.

## Density

密度使组件更加紧凑:0是默认值,然后是−1,−2和−3,每一步通常取去4px的组件高度或垂直的粘接,文本大小不变([M3, density](https://m3.material.io/foundations/layout/grids-spacing/density)). M3's rules:

- 一个人选择密度;它从来不是默认。
- 目标在每个密度至少会保持48×48 CSS像素,即使所画的较小.
- 重点任务,如从菜单中选择,以及快餐栏和对话框等提醒,保持了它们的密度.
- 密度不会随着断点或取向而自行改变.

In `material`, `--mtrl-density` 设定它,在任何元素上: 内部的组件跟着它。

```css
.data-view {
  --mtrl-density: -2;
}
```

按钮、图标按钮、按钮组合、分块按钮、分块按钮,列表、文本字段、抽屉和工具栏跟着它。对话框、小吃栏、菜单和底页都按 M3 的要求将其放回表面的 0 。 切入点后, 没有任何变化。在您自己的样式表中, `f.density()` 随行, 下限值为永不移 :

```scss
@use 'material/src/styles/abstract/functions' as f;

.row {
  // 56px, 4px less a step, never under 40px
  min-height: f.density(56px, 40px);
}
```

**Since 3.23:** 菜单和选择的菜单遵循相同的比例, `density` 菜单上 `menuDensity` 选中的( )`density` 菜单上, `menuDensity` 。所绘制的字段将保持紧凑;每行所取的字段将跟随指针。如果鼠标或其他精细指针,一行会保持其紧凑的投出(36至38px at -3),并且至少将目标保持为24×24px。在触摸屏幕上,或者在指针未知时,每行会坐到自己的48px插槽中,所以它会保持48×48的目标。 `targetSize` 菜单上,还有 `menu.targetSize` 选择应用程序时,请选择: `'auto'` (默认的,以指示者盟誓), `'compact'` 或 `'touch'`. In CSS, `--mtrl-menu-target-min` 执行相同的: `24px` 或 `48px`。该词 `dense` 选项保留,因为它今天的表情。

## Spacing as design

M3's [间隔页](https://m3.material.io/foundations/layout/grids-spacing/spacing) 描述空间如何带有意义。简言之:

- **分组**:相关元素共用容器(显式)或与其周围的空间相近(隐性)。
- **韵律**:相关元素之间的相同空间使其易于扫描.
- **相似性**:相近元素共享它们的间隔和大小,并引导缩略图或图标向上排列.
- **近似度**:一个按钮坐着,它的行为接近.
- **连续性**: 相关元素一行或一列读取为一控件.
- **联络点和负空间**:关键内容保持其位置横跨屏幕,周围空间宽放.

## What 3.23 brings

工作在以下地点进行跟踪: [#2140](https://github.com/floor/material/issues/2140)接下来的路段是材料 [路线图](https://github.com/floor/material/issues/1514).

| 变动 | 是什么来着? |
|---|---|
| 间距符 | `--mtrl-space-0` 到 `--mtrl-space-900` 和 `v.space()`, on M3's scale |
| 逻辑间距设施 | 与领先和后方的分级的分级,在M3的分级 |
| 版式网格 | `.mtrl-layout-grid`,4,8或12列,并有M3的边距,并有列跨 |
| 内容规则 | `--mtrl-scaffold-content-1` 到 `-4` |
| 全宽内容 | `.mtrl-scaffold--bleed`, `.mtrl-bleed-layout` 和 `.mtrl-bleed` |
| 菜单和选择密度 | -3到0的尺度:在精细指针下紧紧地,48px目标接触. |