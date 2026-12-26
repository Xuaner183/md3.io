---
created: 2026-12-23
updated: 2026-12-23
status: draft
description: How the material library follows a right-to-left page, what mirrors and what must not, and how to keep a region left-to-right.
lead: Set dir once; the components follow it, wherever they are.
---

<!-- M3's rules on this page come from m3.material.io's bidirectionality page, read 2026-12-23 in the copy of the
     2026-12-17 revision: foundations/layout/bidirectionality-rtl. -->

# Right-to-left

阿拉伯语、希伯来语、波斯语和乌尔都语从右到左写出。在这些语言中,一个排版镜:左边的英文版坐落在右边,阅读从右上方开始。不是所有的镜都照着,虽然:图表、媒体控制和钟表都照着它们的方向([M3, bidirectionality and RTL](https://m3.material.io/foundations/layout/bidirectionality-rtl)).

In `material`,你设置 `dir` 和随行的部件。 **since 3.23** needs material 3.23 or later.

## Set the direction

装入 `dir="rtl"` 或用其语言写:

```html
<html lang="ar" dir="rtl">
```

每个组成部分都遵循其方向。 **离这里最近的** 元素,带有 `dir`,浏览器对文本的处理方式。 `dir="ltr"` 区域中右到左页的左到右。库标记它管理的每个根,用类解决右到左 `mtrl-rtl`,并有一个从左到右的根,在右到左的祖先中 `mtrl-ltr`,并保持其当前状态,当 `dir` 变化或元素移动。网络组件将它带入其阴影根,其中祖先的 `dir` 选择者无法看见。

工厂也遵循同样的规则,其要素从何处放置:

```typescript
import createScaffold from 'material/components/scaffold';
import 'material/styles/base';
import 'material/styles/scaffold';

const page = document.createElement('div');
page.dir = 'rtl';
page.lang = 'he';
document.body.append(page);

const list = document.createElement('nav');
const detail = document.createElement('article');
createScaffold({ layout: 'list-detail', panes: { list, detail }, container: page });
```

今所列列正中正中正中并分其左下详.

## What mirrors

部件以逻辑属性排列,起止而不是左右,因此其顺序,起止,角和相套相接的方向:

| M3 asks | In `material` |
|---|---|
| 犬形布局( 列表- 细节、 种子、 支持 窗格) 镜像 | 脚手架反射出每个布局,其区域及其拖柄的箭头. |
| 导航铁路坐落在前缘,右侧是RTL | 铁道坐起起起起起;脚手架起起起起出起起起起入起起起起. `leading` 区域在右边。 |
| App 条映射它们的布局 | 顶端的应用程序栏镜像。它的导航图标是应用程序的;见 [图标](#icons). |
| 工具栏 映射工具的顺序 | 工具栏反映了工具的顺序。 |
| 文本字段图标相换侧面 | 文本字段的引导和后继图标互换. |
| 芯片的后端图标留在最末端 | 芯片的后导图标位于RTL左侧. |
| 线性进度从右侧填充 | 然有之,惟以希来语(下). |
| 斯威普镜像 | 抽屉从起步开口,旋转木马的箭键也跟着方向走. 制表符上的小丝和旋转木马在3.23中检查. |

滑轮镜也:它的轨迹从右边开始,箭头键按所画的轨迹来.

## What doesn't mirror

### Time

M3保持循环时间不变:循环进度指标在每种语言中都顺时针转动,时钟也顺时针。线性进度从右侧填充了大多数RTL语言, **却以希伯来语左相右相向**。组件库既要: `lang="he"` (或 ) 或 减 减 `iw`)在页面或祖先上保持从左侧的线性进度填充.

时钟图标,圆形刷新图标和箭头会顺时针转出永远不倒影.

### Media, charts and code

M3在每种语言中都保持媒体控制(游戏、搜索栏、时间),并在波斯语和乌尔都语中保持左到右图。 `dir="ltr"` 区域:它将左到右保留在一个右到左的页面内,因为每个组件都取出其最近的 `dir`.

```html
<article dir="rtl" lang="ur">
  <h2>…</h2>
  <div class="player" dir="ltr">
    <!-- the controls and the seek bar -->
  </div>
</article>
```

将区域周围的字幕按页面方向排列;只有控制器、 图表或部件进入内部。 区域弹出后会打开一个自己的容器,如菜单, 需要区域内部的或相同的容器 。 `dir`.

**Since 3.23:** 它可以在 RTL 页面中保证和测试: 滑动器最小值和填充左起数, 线性进度填充左起格, 旋转木马从左起数,而取时器则保持其顺序。它不需要选项或类 。 `dir="ltr"`.

## Icons

一个方向图标指向某处:后向,前向,出使,一发取出一发取出. M3在RTL中镜像它们,帮助图标镜像只指乌尔都语和波斯语.

今天,库镜像它自己的花样,在取日期器中。一个图标,比如顶端的应用程序栏后箭头,是像您给它一样绘制的:在您的样式表中镜像它。

```css
[dir="rtl"] .back-icon { transform: scaleX(-1); }
```

**Since 3.23:** 图标可以标出方向,然后在RTL中与其余组件相映射:

- `iconDirectional: true` 旁边 `icon` 在一个组件的配置中, `icon-directional` 属性, 其元素:
  按钮、图标按钮、FAB、扩展的FAB、导航栏和铁路目的地、抽屉、菜单、芯片、标签和文本
  fields.
- 一个组件的其他格子的后缀相同: `leadingIconDirectional`, `trailingIconDirectional`,
  `selectedIconDirectional`, `activeIconDirectional` (`selected-icon-directional` 导航器上。
- `directional: true` 列表项的正前导或后导图标。
- 应用程序栏的后键是图标按钮:给它 `icon-directional`.
- `.mtrl-icon--directional` 在格莱弗的盒子上, 给自己的标记。

每面旗帜是分开的,所以方向箭头可以切换到不镜像的支票上. 库无法分辨SVG的含义:回标,前标和出标;标记帮助只针对乌尔都和波斯;永远不要标记时钟,刷新,顺时针的进步或媒体图标. 取枣者的切夫龙保持了自己的镜像.

## Text

M3 请求右到左的内容既对齐,又对左写,并警告条目、光标、标点、电话号码和 URL。电子邮件地址保留其域名右侧。

组件中的文本对齐并流动到 `dir`。用于什么人类型,设置 `dir="auto"` 输入,所以一行 采取它的第一个强字母的方向, `dir="ltr"` ,其字符即使读取在RTL页中也左到右。其标签仍为从右到左。

**Since 3.23:** 文本字段集 `dir="auto"` 默认输入,以及 `dir="ltr"` 类型 `email`, `url` 和 `tel`. `inputDir` (`input-dir` 超过: `'auto'`, `'ltr'`, `'rtl'`,或 ,或 `'inherit'`,使输入没有它自己的 `dir`,如同3.23之前一样。只有输入会改变:标签、大纲、支持文本、前缀、后缀和图标都留在字段方向,服务器发送相同的属性。

## In your own styles

库的样式表通过自己的方向帮助镜像。您的样式表可以使用逻辑属性,这些属性不需要更多 :

```css
.card-actions {
  padding-inline-start: 16px;
  margin-inline-end: auto;
}
```

对于一个规则逻辑属性不能表达,比如变换, `rtl()` 混音符写出从右到左的表格。它跟随最近的-`dir` 规则作为组件, 阴影根部中也:

```scss
@use 'material/src/styles/abstract/mixins' as m;

.next-arrow {
  transform: none;

  @include m.rtl {
    transform: scaleX(-1);
  }
}
```

`d.start()` 和 `d.end()` 设置内置套件,以及 `d.corners()` 起端或起端的圆角:

```scss
@use 'material/src/styles/abstract/direction' as d;

.ribbon {
  position: absolute;
  @include d.start(12px);
}
```

## Check an app

- 切换页面到 `dir="rtl"` 和右边 `lang`,然后通过每个屏幕。
- 导航坐右侧,相接相接相接,后箭指向右.
- 进步从右侧填补,除了希伯来语。循环进步、钟表和刷新图标不会移动。
- 媒体播放器,图表和代码保持从左到右.
- 在每个文本字段中输入句子,电子邮件地址,URL和电话号码.
- 刷取应用程序刷取的地方:抽屉,床单,木马,分页.

这个站点的设置有一个方向开关,用于查看RTL中的每个组件.

## What 3.23 brings

工作在以下地点进行跟踪: [#2141](https://github.com/floor/material/issues/2141)接下来的路段是材料 [路线图](https://github.com/floor/material/issues/1514).

| 变动 | 是什么来着? |
|---|---|
| 方向图标 | `iconDirectional` 及其亲戚, `icon-directional`, `.mtrl-icon--directional` |
| 左至右地区 | `dir="ltr"` 保证滑动器、进度、旋转木马和取时器在RTL页面中 |
| 文本输入方向 | `dir="auto"` 默认, `dir="ltr"` 电子邮件、 URL 和电话字段,以及 `inputDir` |
| 检查更多组件 | 徽章、工具提示、标签、取时器、滑动器、旋转木马、选择和浮动工具栏的FAB,用RTL计量,在不镜像的地方固定 |