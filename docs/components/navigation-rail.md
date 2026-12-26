---
created: 2026-09-21
updated: 2026-11-30
status: published
---

# 侧边导航栏

一条通航铁路在中窗或扩大窗的一柱内设有三至七个顶级目的地。 **崩溃**,在图标下加标签的96dp一栏,以及 **扩大**,用220至360dp面板并附有标签,取代导航抽屉。 [M3导航铁路准则](https://m3.material.io/components/navigation-rail/overview).

## 用法

每个目的地都有 `id`, a `label` 和一个 `icon`; `active` 标记当前一个。徽章是计数或短文本,并且 `badgeLabel` 说出它的价值。

```example
navigation-rail:
  ariaLabel: Mail
  items:
    - { id: inbox, label: Inbox, icon: inboxIcon, activeIcon: heartFilledIcon, badge: 24, badgeLabel: 24 unread, active: true }
    - { id: outbox, label: Outbox, icon: outboxIcon }
    - { id: favorites, label: Favorites, icon: starIcon }
```

## 示例

### Expanded

上方的菜单按钮会拉开并倒塌铁路; `expanded` 设定它开始的状态,以及 `expandedWidth` 宽度。 `href` 是一个链接,并保持浏览器的导航。

```example
navigation-rail:
  expanded: true
  expandedWidth: 320
  items:
    - { id: inbox, label: Inbox, icon: inboxIcon, active: true }
    - { id: outbox, label: Outbox, icon: outboxIcon, href: /outbox }
```

### Modal

与 `layout: 'modal'`,倒塌的铁路被隐藏起来,而扩建的铁路在一页上打开,用一种当地模式对话框; `Escape` 和灰烬倒塌。 `hideWhenCollapsed` 倒塌时隐藏出标准铁路.

```example
navigation-rail:
  layout: modal
  items:
    - { id: inbox, label: Inbox, icon: inboxIcon, active: true }
    - { id: outbox, label: Outbox, icon: outboxIcon }
```

选择的输出 `select` 使用 `{ id, index, originalEvent }`; `originalEvent.preventDefault()` 保持链接到应用程序路由器的导航。 Web 组件发送 `change` 使用 `{ value }`目的地的身份证 `header` 将应用程序的一个元素,如FAB,放在菜单按钮下;网络组件在其中取用 `header` slot.

## API

<!-- API: generated from mtrl's types and <m-navigation-rail>'s spec in a later step. Until then these
tables are hand-written: keep them in line with the code, and add no prose restating them. -->

### 选项

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `items` | `NavigationRailItemConfig[]` | `[]` | 目标;每个目标都需要一个独特的目标 `id`, a `label` 和一个 `icon` |
| `expanded` | `boolean` | `false` | 是否开始扩展 |
| `layout` | `'standard' \| 'modal'` | `'standard'` | 标准铁路取出布局宽度; 模式铁路在本地对话框中扩展到页面 |
| `hideWhenCollapsed` | `boolean` | `false` | 倒塌时隐藏标准铁路(模式铁路总是如此) |
| `expandedWidth` | `number` | `280` | 以像素为单位的宽度被扩大, 被夹到220至360 |
| `showToggle` | `boolean` | `true` | 显示扩展并倒塌铁轨的菜单按钮 |
| `expandIcon` | `string` | Material Symbols `menu` | 崩溃时菜单按钮图标 |
| `collapseIcon` | `string` | Material Symbols `menu_open` | 扩展时菜单按钮图标 |
| `expandLabel` | `string` | `'Expand navigation'` | 崩溃时菜单按钮的可访问名称 |
| `collapseLabel` | `string` | `'Collapse navigation'` | 扩展时菜单按钮的可访问名称 |
| `header` | `HTMLElement` | `undefined` | 菜单按钮下的应用程序自有元素,如 FAB |
| `ripple` | `boolean` | `true` | 按下波纹, 剪切到活动指示器 |
| `ariaLabel` | `string` | `'Primary navigation'` | 铁路的无障碍名称 |
| `class` | `string` | `undefined` | 补充CSS类 |
| `onSelect` | `(event) => void` | `undefined` | 被叫来 `{ id, index, originalEvent }` 当选择了目的地时 |
| `onExpand` / `onCollapse` | `({ expanded }) => void` | `undefined` | 当铁路拓宽时,`expanded: true`)或倒塌(`expanded: false`) |

#### Items

| 外地 | 类型 | 说明 |
|-------|------|-------------|
| `id` | `string` | 独有的标识符 |
| `label` | `string` | 标签文本 |
| `icon` | `string` | 需要: 图标标记。 元素没有绘制一个项目的目的地; 厂家丢 |
| `activeIcon` | `string` | 活动时图标标记,对于一个已填充的变体 |
| `href` | `string` | 将目的地作为链接 |
| `badge` | `string \| number \| boolean` | 带有文字的大徽章,或 `true` 点 |
| `badgeLabel` | `string` | 警徽的可读描述 |
| `active` | `boolean` | 初始活动 |
| `disabled` | `boolean` | 无法选择, 且出自标签顺序 |

### 方法

| 方法 | 返回值 | 说明 |
|--------|---------|-------------|
| `expand()` / `collapse()` / `toggle()` | `NavigationRailComponent` | 扩展状态 |
| `isExpanded()` | `boolean` | 是否扩大 |
| `setActive(id)` / `getActive()` | `NavigationRailComponent` / `string \| null` | 活动目的地; `setActive()` 发出什么 |
| `setItems(items)` / `getItems()` | `NavigationRailComponent` / `NavigationRailItemConfig[]` | 替换或读取目的地 |
| `setBadge(id, badge, label?)` | `NavigationRailComponent` | 更新徽章 |
| `on(event, handler)` / `off(event, handler)` | `NavigationRailComponent` | 活动 |
| `destroy()` | `void` | 删除听众和元素 |

### 事件

| 事件 | 有效载荷 | 说明 |
|-------|---------|-------------|
| `select` | `{ id, value, index, originalEvent }` | 键盘上点击或激活了目的地 |
| `expand` / `collapse` | `{ expanded }` | 铁路扩建或倒塌 |

## 无障碍

<!-- accessibility -->

## 样式设置

选择目的地时会长到 `secondary-container` 显示空间弹簧的中点。扩展宽度、项目和同一弹簧上的指针,并在一个淡出后中点的图标上标出标签。

```css
.mtrl-navigation-rail { }                                   /* the rail */
.mtrl-navigation-rail--expanded, .mtrl-navigation-rail--modal { }
.mtrl-navigation-rail__toggle { }                           /* the menu button */
.mtrl-navigation-rail__item, .mtrl-navigation-rail__item--active { }
.mtrl-navigation-rail__indicator { }                        /* the active indicator */
.mtrl-navigation-rail__badge { }                            /* --dot for the dot */
```

## 尺寸规格

发自M3快铁道标志(Android) `navigationrail`, version 34.0.0):

| 属性 | 折叠 | 已扩展 |
|-----------|-----------|----------|
| 宽度 | 96dp | 220-360dp, 280dp 默认 |
| 目标 | 高64dp, 图标下的标签 | 高56dp,图标旁边的标签 |
| 积极指标 | A 56 × 32dp pill | 高56分,东西宽度减40分 |
| 图标 | 24dp | 24dp |
| 菜单按钮 | 目的地以上48个dp,40个dp | 48dp |