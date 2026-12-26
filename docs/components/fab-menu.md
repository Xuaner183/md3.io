---
created: 2026-09-30
updated: 2026-11-09
status: draft
---

# 浮动操作菜单

打开一个财务分析表菜单 [FAB](fab.md) 以提供两到六个相关动作:回答、回答和转发所有动作,例如,一个金融情报局会强制选择哪个动作。只使用一个财务局、一个中型金融情报局或一个大型的金融情报局。不要将它与浮动工具栏或导航铁路相配。 [M3 FAB menu guidelines](https://m3.material.io/components/fab-menu/overview).

M3 显示它有两种方式。在紧凑的窗口中, FAB 变成一个关闭按钮, 动作会作为一个列表在它之上。在网络和更大的窗口中, FB 打开 [菜单](menu.md). `presentation: 'auto'`,默认,取下600px的列表和从600px取出菜单; `'list'` 和 `'menu'` 修一出经.

## 用法

`ariaLabel` 列出打开的 FAB 菜单,每个项目都有标签。

```example
fab-menu:
  icon: editIcon
  ariaLabel: Reply options
  presentation: list
  items:
    - { id: reply, text: Reply, icon: backIcon }
    - { id: forward, text: Forward, icon: forwardIcon }
    - { id: share, text: Share, icon: shareIcon }
```

## 示例

### The menu presentation

`presentation: 'menu'` 打开一个 [菜单](menu.md) 自动调试器,在它的后端上方4dp(默认的显示垂直菜单,或通过自动调试器的自定义菜单) `menu` 选项。菜单第一次需要时会加载,然后在宽窗口中或当FAB被首次指向或聚焦时,就先装入,所以一个从未打开的页面就永远不会加载它。

```example
fab-menu:
  icon: addIcon
  ariaLabel: Create
  presentation: menu
  items:
    - { id: doc, text: Document }
    - { id: sheet, text: Spreadsheet }
    - { id: slides, text: Presentation }
```

### Color and size

`color` 为 `primary` (默认) `secondary` 或 `tertiary`: 财务局取出角色的容器, 关闭按钮取出角色, 以及其容器中的物品。 匹配到它所取代的 FAB 。 `size` 为 `default`, `medium` 或 `large`;关闭按钮总是56dp.

```example
fab-menu:
  icon: editIcon
  ariaLabel: Edit options
  presentation: list
  color: tertiary
  size: medium
  items:
    - { id: copy, text: Copy, icon: copyIcon }
    - { id: save, text: Save, icon: saveIcon }
```

### Choosing an action

`select` 报告选中项目 `value`,项目 `id` (工厂的有效载荷也有: `id`),菜单关闭。

```example
fab-menu:
  icon: editIcon
  ariaLabel: Reply options
  presentation: list
  items:
    - { id: reply, text: Reply, icon: backIcon }
    - { id: forward, text: Forward, icon: forwardIcon }
  on select: choose(value)
```

`placement: 'bottom-end'` (或 ) 或 减 减 `'bottom-start'`将FAB 16dp从定位容器的边缘放入大窗内24dp.

## API

<!-- API: hand-written, like the other pages until they are generated. Keep them in line with
the code, and add no prose restating them. -->

### 选项

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `icon` | `string` | — | 联邦情报局的图标 |
| `ariaLabel` | `string` | — | 财会的名字:它描述了菜单 |
| `items` | `FabMenuItem[]` | — | `{ id, text, icon? }`, 2 至 6, 上下 |
| `color` | `'primary' \| 'secondary' \| 'tertiary'` | `'primary'` | 颜色集 |
| `size` | `'default' \| 'medium' \| 'large'` | `'default'` | 联邦情报局的大小 |
| `presentation` | `'auto' \| 'list' \| 'menu'` | `'auto'` | 600px以下列表和600px的菜单,或其中之一 |
| `placement` | `'none' \| 'bottom-end' \| 'bottom-start'` | `'none'` | 放在它定位的容器里 |
| `closeIcon` | `string` | 关闭图标 | 关闭按钮的图标 |
| `menu` | `(opener, items) => FabMenuMenu` | — | 菜单演示的应用程序自有菜单 |
| `class` | `string` | — | 元素的额外类 |

### 方法

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `open(event?)` | `event?: Event` | `FabMenuComponent` | 打开它 |
| `close()` | — | `FabMenuComponent` | 关上它 |
| `toggle(event?)` | `event?: Event` | `FabMenuComponent` | 打开或关闭 |
| `isOpen()` | — | `boolean` | 是否打开 |
| `getPresentation()` | — | `'list' \| 'menu'` | 使用中的演示文稿 |
| `destroy()` | — | `void` | 移除它, 其听众和菜单 |

`fab` 财会局, `list` 列表列表中。

### 事件

| 事件 | 有效载荷 | 说明 |
|-------|---------|-------------|
| `open` | — | 打开了 |
| `close` | — | 关了 |
| `select` | `{ id, value }` | 选择了一个项目;它关闭。 `value` 是那个 `id` 再来一次 |

### 元素

`<m-fab-menu>` 将选项作为属性,以及 `<m-fab-menu-item value icon>` 儿童声明项目:文本是标签,或 `label`. `open` 反映是否打开,并设定打开; `show()`, `hide()` 和 `toggle()` 照做一样。 `select`细节是 `{ value }`.

## 无障碍

<!-- accessibility -->

## 样式设置

| 类 | 是什么来着? |
|-------|------------|
| `.mtrl-fab-menu` | 根,大小为布隆迪武装部队 |
| `.mtrl-fab-menu__fab` | 财务局和关闭按钮 |
| `.mtrl-fab-menu__list` | 名单 |
| `.mtrl-fab-menu__item` | 一个项目 |
| `.mtrl-fab-menu--open` | 打开 |
| `.mtrl-fab-menu--list`, `--menu` | 使用中的演示文稿 |

## 尺寸规格

| 属性 | 值 | 调试 |
|-----------|-------|-------|
| 关闭按钮 | 56dp, full corner | `FabMenuBaselineTokens.CloseButtonContainerHeight`, `CloseButtonContainerShape` |
| 关闭图标 | 20dp | `FabMenuBaselineTokens.CloseButtonIconSize` |
| 项目高度 | 56dp | `FabMenuBaselineTokens.ListItemContainerHeight` |
| 项目编入 | 每端24分页 | `FabMenuBaselineTokens.ListItemLeadingSpace`, `ListItemTrailingSpace` |
| 项目图标 | 24dp从标签取出 8dp | `FabMenuBaselineTokens.ListItemIconSize`, `ListItemIconLabelSpace` |
| 项目标签 | 标题介质 | m3.material.io FAB menu specs |
| 项目之间 | 4dp | `FabMenuBaselineTokens.ListItemBetweenSpace` |
| 列表以关闭按钮 | 8dp | `FabMenuBaselineTokens.CloseButtonBetweenSpace` |
| 菜单到财务和预算局 | 4dp | m3.material.io FAB menu specs (web) |
| 边距 | 16dp,大窗口的24dp | m3.material.io FAB menu specs |
| 跳转 | 6个物项26至114米 | 编曲 `SlowEffects` 弹簧在可见的计数上 |