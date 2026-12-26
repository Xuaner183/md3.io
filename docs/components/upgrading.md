---
created: 2026-11-30
updated: 2026-12-23
status: published
lead: What changes in each release, latest first, and how to keep the former look.
---

<!-- From material's CHANGELOG.md (each release's Changed and Deprecated entries) and MIGRATING.md, read 2026-12-23. -->

# 升级

当应用程序移动到更新时, 将发生什么变化 。 `material` 3.x, 最新发布先, 以及如何让前者查看默认更改之处。每个发布更改日志都有完整列表 。

## To 3.22

- **下拉选择框** 取出文本字段的变体,默认为已填充。 `variant: 'baseline'` 保持这个
  以前的满相。
- **对话框** 和 **侧工作表** 关闭按钮是标准图标按钮,带有其波纹.
- **工具提示**:一个丰富的工具提示的动作是文本按钮,包含链接.

此 [3.22 changelog](https://github.com/floor/material/blob/v3.22.0/CHANGELOG.md) 列出其余的。

## To 3.21

- **折旧:** 默认类前缀 `mtrl-` 和符号前缀 `--mtrl-*` 成为 `m-` 中,在4.0中移动到 `m-`
  前缀现在稍后会保存更改。

## To 3.20

- **标签块** 和 **文本字段** 取 M3 表达式的默认值: 文本字段有 16px 角,没有指示器, 以及
  被概括的标签坐在里面,没有标记。 [3.16 compatibility files](#keep-the-316-look-for-now) 留着
  前视.
- **菜单**: 菜单旁边的开放式子菜单取取出8dp小角,而不是16dp.
  `--mtrl-compat-menu-inactive-radius` 保持原来的角落。
- **类型**:默认字体堆放将Google Sans和Google Sans Text放在首位,机器人紧随其后。没有字体船
  使用 `material`:装入你使用的一款.

## To 3.19

- **下拉选择框**:它的弹出使用"快递"菜单表面. `popupSurface: 'baseline'` 保持 M3 的选定外观 。

## To 3.18

- **主题**:十种自定义色彩主题(秋,褐碧,沙漠,森林,海洋,圣人,春,夏等.
  日出,取出取出,因为它们不是M3的一部分。 `material` 3.17.4 for the
  或用它所生的精子,而创造出近等的颜色, `material/theme`. [MIGRATING.md](https://github.com/floor/material/blob/main/MIGRATING.md#upgrading-to-3180) 拥有
  种子的种子,每个种子。

## From 3.16 to 3.17

当一个应用程序从3.16移动到3.17时, 以及如何保持一个组件、 一节或整个页面的3. 16 外观时, 有何变化。没有删除3. 16 的选项或导出。 兼容文件( )`material/compat/3.16`, `material/compat/3.16-elements`,以及 `material/compat/3.16.css`(船入) `material` from 3.17.0 onward.

### Keep the 3.16 look for now

一个开关恢复了以前大多数的外观:导入两个相容文件并设置在页面上,或者在一个区域上属性. 给一个组件的选项胜过开关.

对于工厂:

```typescript
import 'material/compat/3.16.css';
import 'material/compat/3.16';
```

对于网络组件和React,Vue,Svelte和Solid组件,第二个导入是另一个文件,它出现在元素定义之前,或者在服务器上渲染:

```typescript
import 'material/compat/3.16.css';
import 'material/compat/3.16-elements';
```

然后属性:

```html
<html data-material-compat="3.16">
```

它不会恢复抽屉的分页头,因为分页是单行控件([导航抽屉](#navigation-drawer)在一个元素上, `caret="false"` 和 `compact-close="false"` 选择3.17 查看里面, `ripple` 。当下面每个组件都看起来对了,就把它删除。

### Changed defaults

| 构成部分 | In 3.17 | To keep 3.16: option | 属性 |
|-----------|---------|----------------------|-----------|
| 应用栏 | 边框图标按钮为 48dp,从边缘为 4dp;从边缘为 16dp 的中大标题 | `insetLayout: 'wide'` | `inset-layout="wide"` |
| 可点击的卡片 | 媒体的波纹 | `ripple: false` | `no-ripple` |
| 列表, 分块 | 上下行有10分 | `rowSpacing: 'lines'` | `row-spacing="lines"` |
| 列表, 分块 | 未选中行已打开 `surface` | `tone: 'surface-container'` | `tone="surface-container"` |
| 下拉选择框 | 名单已经登出 `surface-container`, with 4dp corners | `popupSurface: 'expressive'` | `popup-surface="expressive"` |
| 消息提示条 | 关闭按钮是 48dp, 12dp 位于其图标的两侧 | `compactClose: true` | `compact-close` |
| 拆分按钮 | 闭合的切夫龙被光学地抵消,镜像在右到左 | `chevronAlignment: 'center'` | `chevron-alignment="center"` |
| 时间选择器 | 拨号随快相弹簧而去 | `dialSpring: 'default-spatial'` | `dial-spring="default-spatial"` |
| 工具提示 | 4dp从锚上掉下来的护身符 | `caret: true` (a 16× 8dp cardt,从主播起为 8dp) | `caret` |

两个组件通过自定义属性变化:

| 构成部分 | In 3.17 | To keep 3.16 |
|-----------|---------|--------------|
| 选项卡 | 集装箱是 `surface`,标签的标题为小行高 | `--mtrl-tabs-container-color: transparent` 和 `--mtrl-tabs-label-line-height: 1.2` |
| 导航抽屉 | 选中的标签有重量500 | `--mtrl-drawer-selected-label-weight: 700` |

每个工厂的选项:

```typescript
import {
  createAppBar, createCard, createList, createSelect, createSnackbar,
  createSplitButton, createTimePicker, createTooltip,
} from 'material';

const appBar = createAppBar({ title: 'Inbox', insetLayout: 'wide' });
const card = createCard({ clickable: true, ripple: false });
const list = createList({
  variant: 'segmented',
  items: [{ id: 'inbox', headline: 'Inbox' }],
  rowSpacing: 'lines',
  tone: 'surface-container',
});
const select = createSelect({
  label: 'Size',
  options: [{ id: 's', text: 'Small' }],
  popupSurface: 'expressive',
});
const snackbar = createSnackbar({ message: 'Archived', compactClose: true });
const splitButton = createSplitButton({ text: 'Send', chevronAlignment: 'center' });
const timePicker = createTimePicker({ dialSpring: 'default-spatial' });
const tooltip = createTooltip({ text: 'Archive', target: card.element, caret: true });
```

### Navigation drawer

一节头是标签,其切夫龙是自己的按钮,有自己的分页站。没有目的地的头条打开并关闭其部分,点击或点击后,键盘使用切夫龙。一个带 `selectable: true` 或 一种 `href` 是一个目的地,它的切夫龙旁边。

标题下无图标行与顶级行相接: `--mtrl-drawer-section-child-indent: 12px` 缩入它们。

需要整行作为键盘控制的应用程序,如3.16中,仍会停留在3.16上:没有选项可以恢复.

### Deprecated

对话框 `large` 大小被贬值,以4.0计离开。 `medium` 同样的560px盖。

此 `mtrl-` 类和符号前缀从 3.21 贬值,成为 `m-` 。现在可以选择一个页面: [样式表](stylesheets.md#the-m--prefix) 拥有进口品, `setPrefix("m")`.

### New in 3.17

- [页面框架](scaffold.md): `<m-scaffold>` 和 `createScaffold`,一个页面的框。
- [应用栏](app-bar.md): `scrollTarget` 在 `createAppBar()`,作为 `scroll-target` 有关元素。
- [选项卡](tabs.md): `scrollable="false"` 在 `<m-tabs>`,用于固定标签。
- [轮播图](carousel.md): `addSlides(slides, index?)`,若干幻灯片,并有一个版式。
- [标签块](chips.md): `selectable: false` 在一个输入芯片上保持它的动作和去除,而不选择.

### Check your app

1. 安装 `material` (`npm install material`)和构建:上面每个选项的类型名称。
2. 以光和暗的眼光看每个屏幕,每个屏幕都有表格的组件。
3. 如果卡片上的按下,工具提示或列表行对用户看错,设置该选项,或者该选项上的切换
   稍后再回话