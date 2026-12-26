---
created: 2026-09-30
updated: 2026-11-09
status: draft
---

# 工具栏

工具栏为当前页面或当前选择区保存动作:图标按钮、几个按钮、一个文本字段。 M3 Expressive有两个。 **已停靠** 工具栏横跨窗口下方并持有全局动作;它取代了下方的应用程序栏。
**浮动** 工具栏是位于内容之上的一首丸并带有背景动作,例如格式化,可以与一个 [FAB](fab.md)。不要同时显示工具栏和导航栏。见 [M3 toolbar guidelines](https://m3.material.io/components/toolbars/overview).

## 用法

连接工具栏将项目横跨宽度。图标按钮需要 `ariaLabel` 名称,工具栏需要 `ariaLabel` 当一个页面有多个时,它本身。

```example
toolbar:
  ariaLabel: Message actions
  items:
    - { icon: inboxIcon, ariaLabel: Move to inbox }
    - { icon: labelIcon, ariaLabel: Label }
    - { icon: shareIcon, ariaLabel: Share }
    - { icon: moreIcon, ariaLabel: More }
```

## 示例

### Floating, with toggles

浮动工具栏是默认升起的一首平话。切换图标按钮时会保持所按的状态, 用于标记相片等选择 。

```example
toolbar:
  variant: floating
  ariaLabel: Mark photo
  items:
    - { icon: heartOutlineIcon, ariaLabel: Favorite, toggle: true, selected: true }
    - { icon: starIcon, ariaLabel: Star, toggle: true }
    - { icon: labelIcon, ariaLabel: Label, toggle: true }
```

### Vibrant

`color: 'vibrant'` 将工具栏放入主容器,以便更突出重点或编辑等临时模式。

```example
toolbar:
  variant: floating
  color: vibrant
  ariaLabel: Editing
  items:
    - { icon: closeIcon, ariaLabel: Cancel }
    - { icon: copyIcon, ariaLabel: Copy }
    - { icon: checkIcon, ariaLabel: Done, variant: filled }
```

### Vertical

一个浮动工具栏可以垂直于较大的窗口,置于窗口的起端或起端,对面是通航道。然后上下移动到其项目之间。

```example
toolbar:
  variant: floating
  orientation: vertical
  ariaLabel: Tools
  items:
    - { icon: editIcon, ariaLabel: Draw }
    - { icon: photoIcon, ariaLabel: Image }
    - { icon: shareIcon, ariaLabel: Share }
```

### Placement, a FAB and hiding on scroll

`placement` 将工具栏放置在容器中,需要 `position: relative`: 水平浮动工具栏 16dp 上方的下边, 垂直从侧面取出 24dp。 FAB 的通过为 `fab` 坐在工具栏旁边,8DP离开。 `scrollBehavior: 'exit'`,工具栏在向下滚动的40px后离开屏幕,在向上滚动的40pX后返回,或位于顶端; `scrollTarget` 指定滚动的元素,默认情况下的窗口。 `scrollBehavior: 'collapse'` 时间: **已停靠** 工具栏,向下滚动 40px 将栏从 64dp 缩放到 48dp , 视像隐藏图标+标签按钮的文本标签,同时将每个项目保留在屏幕上,可聚焦,并命名;向上滚动回40px(或返回顶部)再次扩展。 **浮动** 工具栏不受影响 `'collapse'` (关于 `variant: 'floating'`, `scrollBehavior: 'collapse'` 决定: `'none'`).

```javascript
import { createToolbar, createFab } from 'material';

const toolbar = createToolbar({
  variant: 'floating',
  placement: 'bottom',
  scrollBehavior: 'exit',
  ariaLabel: 'Mark photo',
  items: [
    { icon: heartOutlineIcon, ariaLabel: 'Favorite', toggle: true },
    { icon: starIcon, ariaLabel: 'Star', toggle: true },
  ],
  fab: createFab({ icon: editIcon, ariaLabel: 'Edit', variant: 'primary-container' }),
});
document.body.append(toolbar.element);
```

给一个充满活力的工具栏配对 `tertiary-container` 联邦移民局,标准局 `primary-container`.

### An overflow menu

`overflow` 添加后缀“ 更多” 按钮并将其交给构建其打开的菜单的函数。 工具栏从不装入自己的菜单,因此未使用时成本不高。 函数返回的是什么用工具栏被销毁 。

```javascript
import { createToolbar, createMenu } from 'material';

const toolbar = createToolbar({
  ariaLabel: 'Actions',
  items: [{ icon: inboxIcon, ariaLabel: 'Move to inbox' }],
  overflow: (opener) => createMenu({
    opener,
    items: [{ id: 'move', text: 'Move to' }, { id: 'mute', text: 'Mute' }],
  }),
});
document.body.append(toolbar.element);
```

菜单是用来输入的 `slot="overflow"`,以及 `<m-toolbar>` 锁定到按钮上 :

```html
<m-toolbar aria-label="Actions">
  <m-icon-button aria-label="Move to inbox"></m-icon-button>
  <m-menu slot="overflow">
    <m-menu-item value="move">Move to</m-menu-item>
    <m-menu-item value="mute">Mute</m-menu-item>
  </m-menu>
</m-toolbar>
```

### Migrating from the bottom app bar

`createBottomAppBar` 和 `<m-bottom-app-bar>` 已折旧于 `3.x` 支持一个停靠工具栏(`variant: 'docked'`, `placement: 'bottom'`).

**工厂食谱:**
```javascript
import { createToolbar, createFab } from 'material';

const bar = createToolbar({
  variant: 'docked',
  placement: 'bottom',
  scrollBehavior: 'exit',
  scrollThreshold: 10,
  ariaLabel: 'Bottom app bar',
  items: [
    { icon: searchIcon, ariaLabel: 'Search' },
    { icon: inboxIcon, ariaLabel: 'Archive' },
  ],
  fab: createFab({ icon: addIcon, ariaLabel: 'Create' }),
  fabPosition: 'end',
});
```

**网络组件配方 :**
```html
<m-toolbar
  variant="docked"
  placement="bottom"
  scroll-behavior="exit"
  scroll-threshold="10"
  aria-label="Bottom app bar"
>
  <m-icon-button aria-label="Search"></m-icon-button>
  <m-icon-button aria-label="Archive"></m-icon-button>
  <m-fab slot="fab" aria-label="Create"></m-fab>
</m-toolbar>
```

**与 `bottom-app-bar` (13 rows):**

| 特性 | 底层应用程序栏( E)`3.x`) | 挂起工具栏 | 状态 |
| --- | --- | --- | --- |
| 嵌入式财务分析室 | `hasFab`, `fabPosition`: `'center'` 或 `'end'`, `addFab()` | `fab` 配置, `fabPosition`: `'start'` 或 `'end'`, `slot="fab"` | 结束并开始匹配。 **以财务和预算局为中心`'center'`)尚未在已停靠的工具栏上提供。** |
| 操作 | `addAction(button)` 行动容器的附属物; `getActionsContainer()` | `items` 创造时, `add(item)` 运行时, `getItems()`, `remove(item)`; `toolbar.bar` 是工具栏角色的元素 | 匹配 : `addAction` 变成 `add`, `getActionsContainer` 变成 `bar` / `getItems`. |
| 创建后添加一个财务AB | `addFab(fab)` 替换财务分析表并添加 `--with-fab` | `fab` 仅用于创建; `ToolbarComponent` 没有 `addFab` | **`addFab()` 创建后,尚未在已停靠的工具栏上提供。** |
| 隐藏在滚动上 | `autoHide`; 隐藏在 a 上 `10px` 滚动三角洲;无 `inert`; 内置 `300ms` 过渡 | `scrollBehavior: 'exit'`; `scrollThreshold` (默认) `40`,这样设置 `scrollThreshold: 10` );隐藏工具栏也 `inert` | 等同于 `scrollBehavior: 'exit', scrollThreshold: 10`。差异:默认阈值为 `40`,而隐藏工具栏则会留下焦点顺序。 |
| 升迁 | Level 2, always | 接通工具栏上的0级; `elevated` 仅适用于浮动 | 无法选择。 使用 `box-shadow` 在 `::part(toolbar)` 如果页面需要的话。 |
| 自定义 `transitionDuration` | 内入 `transform <n>ms ease-in-out` | 运动符号( Q)`spring-fast-spatial`;无持续时间选项 | **已停靠的工具栏上尚没有自定义的过渡时间 。** |
| 自定义 `tag` | `tag: 'footer'` 和类似 | 工厂制造出 `div`; 元素为 `<m-toolbar>` | **已停靠的工具栏上尚未提供自定义标签 。** |
| 密度 | 无密度选项 | 无密度选项 | 均等:两个组件都无法显示一个,所以没有映射. |
| 安保部门改革和升级前保留 | 通过共享元素渲染器进行SSSR;升级前是 `position: absolute; bottom: 0; left: 0; right: 0` 储备金 `80px` (`72px` 财务分析包出现后升级) | 通过共享元素渲染器进行SSSR;升级前是流动和储备 `64px` (`min-height`) | 服务器上渲染和升级都到位。 预定的不同 : `80px` 下方绝对数对下方 `64px` 将容器定位,并将高度设置在旧保留区重要的CSS中。 |
| 元素属性 | `fab-position`, `auto-hide`, `transition-duration`, `aria-label` | `variant`, `placement`, `scroll-behavior`, `scroll-threshold`, `fab-position`, `color`, `arrangement`, `flat`, `orientation`, `overflow-label`, `aria-label` | `fab-position` 和 `aria-label` 保留他们的名字。 `auto-hide` 变成 `scroll-behavior="exit"` (加) 计 `scroll-threshold="10"` ; 匹配; ; ; 匹配。 `transition-duration` 没有任何对应的。 |
| 阴影部件 | `bottom-app-bar`, `actions`, `fab-container` | `toolbar`, `bar`, `fab`, `overflow` | 已重命名,无别名 : `bottom-app-bar` -> `toolbar`, `actions` -> `bar`, `fab-container` -> `fab`; `overflow` 属于新类型。 |
| 根角色和制表符顺序 | `role="toolbar"` ; 动作保持正常 `Tab` 顺序 | `role="toolbar"` 内在 `bar`;一个制表符 `ArrowLeft`/`ArrowRight`/`Home`/`End` (巡回制表) | 可访问的角色相同。 工具栏将焦点移动为单个制表站,对于任何通过每个动作制表的人来说,这是键盘行为变化 。 |
| 可见回调 | `onVisibilityChange(visible)` | `show` 和 `hide` 活动通过 `toolbar.on('show', handler)` / `.on('hide', handler)`,以及 `isVisible()` | 匹配:回调成为事件听众. |

## API

<!-- API: hand-written, like the other pages until they are generated. Keep them in line with
the code, and add no prose restating them. -->

### 选项

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `variant` | `'docked' \| 'floating'` | `'docked'` | 底部宽度完全,或者在内容上方的药丸 |
| `color` | `'standard' \| 'vibrant'` | `'standard'` | 表面容器,或主容器 |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | 浮动工具栏的布局; 停靠总是水平 |
| `placement` | `'none' \| 'bottom' \| 'top' \| 'start' \| 'end'` | `'none'` | 其位置集装箱所在;停靠仅取 `'bottom'` |
| `arrangement` | `'spread' \| 'center'` | `'spread'` | 向外扩展或以32dp为中心 |
| `elevated` | `boolean` | `true` 用于浮动 | 第1级阴影; 已停靠的工具栏没有 |
| `items` | `ToolbarItem[]` | `[]` | 图标按钮配置,按钮配置 `text`,或元素和组件 |
| `fab` | `HTMLElement \| { element }` | — | 工具栏旁边的FAB, 其分卡站外 |
| `fabPosition` | `'start' \| 'end'` | `'end'` | 财务局的工具栏的末端 |
| `overflow` | `(opener: HTMLElement) => unknown` | — | 构建菜单“ 更多” 按钮打开 |
| `overflowIcon` | `string` | 更垂直 | 溢出按钮的图标 |
| `overflowLabel` | `string` | `'More options'` | 溢出按钮的名称 |
| `scrollBehavior` | `'none' \| 'exit' \| 'collapse'` | `'none'` | `'exit'` 向前滚动时离开屏幕; `'collapse'` (仅锁定;浮动不受影响,决心 `'none'`)将栏缩到48dp并视像隐藏图标+标签按钮的标签 |
| `scrollTarget` | `HTMLElement \| Window` | `window` | 卷轴,为 `'exit'` 或 `'collapse'` |
| `scrollThreshold` | `number` | `40` | 触发的滚动像素 `'exit'` 或 `'collapse'` |
| `ariaLabel` | `string` | `'Toolbar'` | 工具栏的可访问名称 |
| `class` | `string` | — | 元素的额外类 |

### 方法

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `add(item)` | `item: ToolbarItem` | `HTMLElement` | 在溢出按钮前添加项目 |
| `remove(item)` | `item: HTMLElement \| { element }` | `ToolbarComponent` | 删除项目; 创建的工具栏被销毁 |
| `getItems()` | — | `HTMLElement[]` | 项元素,不附带外溢按钮 |
| `show()` | — | `ToolbarComponent` | 把它带回屏幕上 |
| `hide()` | — | `ToolbarComponent` | 将其从屏幕上移出, 并脱离焦点顺序 |
| `isVisible()` | — | `boolean` | 是否在屏幕上 |
| `setColor(color)` | `color: 'standard' \| 'vibrant'` | `ToolbarComponent` | 更改颜色 |
| `getColor()` | — | `'standard' \| 'vibrant'` | 当前颜色 |
| `destroy()` | — | `void` | 移除它、它的听众和它创造的项目 |

`bar` 是带有 `toolbar` 角色,以及 `overflowButton` 溢出按钮,或 `null`.

### 事件

| 事件 | 有效载荷 | 说明 |
|-------|---------|-------------|
| `show` | — | 屏幕上又出现了`scrollBehavior: 'exit'` 或 `show()`) |
| `hide` | — | 它离开了屏幕(在屏幕上)`scrollBehavior: 'exit'` 或 `hide()`) |
| `collapse` | — | 向前滚动的已停靠工具栏收缩( T)`scrollBehavior: 'collapse'`) |
| `expand` | — | 已停靠的工具栏在倒转滚动上恢复了高度( Q) :`scrollBehavior: 'collapse'`) |

### 元素

`<m-toolbar>` 将选项作为属性( Q)`fab-position`, `scroll-behavior`, `scroll-threshold`, `overflow-label`, 与 `flat` 备忘 `elevated: false`其子女是物品; `slot="fab"` 带一个财务局 `slot="overflow"` a 是一个 `<m-menu>`. `show()` 和 `hide()` 发送 `show` 和 `hide`; 与 `scroll-behavior="collapse"`,一个对接 `<m-toolbar>` 发送 `collapse` 和 `expand`.

## 无障碍

<!-- accessibility -->

## 样式设置

| 类 | 是什么来着? |
|-------|------------|
| `.mtrl-toolbar` | 根:布局和布局 |
| `.mtrl-toolbar__bar` | 带有 `toolbar` 角色 |
| `.mtrl-toolbar__fab` | 布隆迪武装部队的集装箱 |
| `.mtrl-toolbar--docked`, `--floating` | 变体 |
| `.mtrl-toolbar--vibrant` | 充满活力的色彩 |
| `.mtrl-toolbar--hidden` | 关闭屏幕 |
| `.mtrl-toolbar--collapsed` | 折叠的对接栏( 48dp) `min-height`,图标+标签按钮标签可视隐藏) |

`--mtrl-toolbar-shape` 覆盖容器的角: M3 允许在网络和大屏幕上设置一个圆形的对接工具栏.

## 尺寸规格

| 属性 | 值 | 调试 |
|-----------|-------|-------|
| 高度 | 64dp (48dp在停靠时倒塌;56dp地上加了56dp FAB或文本字段) | `DockedToolbarTokens.ContainerHeight`, `FloatingToolbarTokens.ContainerHeight`m3. 材料.io工具栏准则(48dp最小目标区) |
| 贴上粘贴 | 每端16分点 | `DockedToolbarTokens.ContainerLeadingSpace`, `ContainerTrailingSpace` |
| 中间有锁定的间隔 | 32dp | `DockedToolbarTokens.ContainerMaxSpacing` |
| 夹住的角落 | 无 | `DockedToolbarTokens.ContainerShape` (Cornernone) (韩语). |
| 浮起起起落点 | 8dp | `FloatingToolbarTokens.ContainerLeadingSpace`, `ContainerTrailingSpace` |
| 浮动间距 | 4dp | `FloatingToolbarTokens.ContainerBetweenSpace` |
| 浮动角 | 满 | `FloatingToolbarTokens.ContainerShape` (柯纳福尔) |
| 浮起高地 | level 1 | `FloatingToolbarDefaults.ContainerExpandedElevationWithFab` |
| 浮动比值 | 16dp, 24dp vertical | `FloatingToolbarTokens.ContainerExternalPadding`; m3.material.io guidelines (vertical) |
| 财务和预算基金的差距 | 8dp | `FloatingToolbarDefaults.ToolbarToFabGap` |
| 标准集装箱 | 表面容器 | `DockedToolbarTokens.ContainerColor`, `FloatingToolbarTokens.StandardContainerColor` |
| 振动容器 | 初级容器 | `FloatingToolbarTokens.VibrantContainerColor` |
| 振动项目 | 在主容器上;在地表容器上选定 | `FloatingToolbarTokens.VibrantButton*` |
| 滚动阈值 | 40dp | `FloatingToolbarDefaults.ScrollDistanceThreshold` |