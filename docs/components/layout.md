---
created: 2026-12-22
updated: 2026-12-22
status: draft
description: Build a whole app with the material library. The scaffold frames each screen, and its layouts place the panes by the space it is given.
lead: One frame for a whole app: the scaffold and its layouts.
---

# 版式

与 `material`,整个应用程序有一个框架: [脚手架](scaffold.md)。它把窗帘、上下栏杆和栏杆放在两侧。它用自己的盒子而不是窗户的宽度来铺出。所以一个脚手架可以是整个应用程序的页面,另一个可以坐在卡片、对话框的内容或电话大小的预览中。

## Layouts

一个脚手架的布局名称是它的花相,并说每个都去的地方:

- `list-detail`,默认:列表及其细节.
- `supporting-pane`:主窗帘和支撑相接相接相接.
- `feed`:每宽一平一平,取名"Feed".
- `single-pane`:每个宽度都有一个平板.

此 [脚手架的布局](scaffold.md#layouts) 显示每个。

## By width

脚手架测量自己的宽度。从宽度中它选择一个大小等级, 并带有边框和相片数。一个电话大小的脚手架显示一个相片,一个宽的相片显示两个相片。 [按宽度](scaffold.md#by-width) 给宽度。

## Breakpoints, grids and spacing

改变布局的宽度为 M3 的 5 [断点](breakpoints.md),样式表、平面 CSS 和脚本中都一样。脚手架的列、其统治者、间隔尺度和密度均在 [网格和间距](grids-spacing.md)。在阿拉伯语、希伯来语、波斯语和乌尔都语中,布局如何反映 [right-to-left](rtl.md).

## On the server

服务器上画出一个脚手架,与其他组件一样。它的窗帘在第一个漆上,在脚本运行之前([服务器渲染](server-rendering.md)).