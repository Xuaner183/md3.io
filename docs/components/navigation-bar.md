---
created: 2026-10-07
updated: 2026-11-30
status: published
---

# 导航栏

导航栏沿窗口底部一行保存目的地。每个目的地都是按钮,或者在有链接时,它就是链接。 `href`.

## 用法

每个目的地都有 `id`, a `label` 和一个 `icon`. `active` 标记当前一个。徽章是计数、短文,或 `true` 对于一个没有文字的点。 `badgeLabel` 将徽章命名;无的点将公布为“新通知”,如 [M3 徽章无障碍指导](https://m3.material.io/components/badges/accessibility).

```example
navigation-bar:
  ariaLabel: Mail navigation
  items:
    - { id: inbox, label: Inbox, icon: inboxIcon, badge: 8, active: true }
    - { id: favorites, label: Favorites, icon: heartOutlineIcon, badge: true }
    - { id: sent, label: Sent, icon: outboxIcon }
```

## 示例

### Icon beside the label

`itemLayout` 为 `vertical` (标签上方的图标), `horizontal` (旁边的图标),或者 `auto`. `auto` 纵横相接,而横横横相接,则条本身至少有600px宽.

`activeIcon` 图标,选择目标时显示。 `selected-icon`.

```example
navigation-bar:
  itemLayout: horizontal
  items:
    - { id: home, label: Home, icon: heartOutlineIcon, activeIcon: heartFilledIcon, active: true }
    - { id: search, label: Search, icon: searchIcon }
```

### Hide on scroll

`hideOnScroll` 将页面向下滚动10像素后从视图中滑出,并滚动后返回。 `true` 随窗口; 对象 `{ target }` 沿着该元素的滚动来取而代之。聚焦在栏内再次显示它。 `hide()` 和 `show()` 做同样的没有卷轴。

```example
navigation-bar:
  hideOnScroll: true
  items:
    - { id: home, label: Home, icon: homeIcon, active: true }
    - { id: search, label: Search, icon: searchIcon }
```

选择的输出 `select` 使用 `{ id, value, index, originalEvent }`. `value` 是目的地的ID, 和网页组件的同一字段 `change` 事件随身携带。箭头键在行各目的地之间移动; Home and End 移动到端。

## API

<!-- API: generated from mtrl's types and <m-navigation-bar>'s spec in a later step. Until then these
tables are hand-written: keep them in line with the code, and add no prose restating them. -->

### 选项

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `items` | `NavigationBarItemConfig[]` | `[]` | 目标;每个目标都需要一个独特的目标 `id`, a `label` 和一个 `icon` |
| `itemLayout` | `'auto' \| 'vertical' \| 'horizontal'` | `'auto'` | 标签上方的图标,旁边,或上面,直到栏杆宽600px |
| `hideOnScroll` | `boolean \| { target?: HTMLElement \| Window }` | 关 | 将滚动上下藏,将滚动上出; `true` 随行窗口 |
| `ariaLabel` | `string` | `'Primary navigation'` | 地标的无障碍名称 |
| `ripple` | `boolean` | `true` | `false` 元素的 。 `no-ripple` 属性 |
| `onSelect` | `(event: NavigationBarSelectEvent) => void` | | `select` 创建时注册的收听器 |

### Items

| 选项 | 类型 | 说明 |
|--------|------|-------------|
| `id` | `string` | 酒吧目的地的独特性 |
| `label` | `string` | 图标下或旁边的文字 |
| `icon` | `string` | 需要: SVG 标记。 元素将其当作 `icon`,没有物品则不绘制目的地;工厂投掷 |
| `activeIcon` | `string` | 显示此目标时的 SVG 标记。 元素将其当作 `selected-icon` |
| `href` | `string` | 将目的地作为链接并保持浏览器的导航 |
| `badge` | `string \| number \| boolean` | 计数,短文,或 `true` 用于点 |
| `badgeLabel` | `string` | 警徽的可访问名称 |
| `active` | `boolean` | 是否选中此目标 |
| `disabled` | `boolean` | 目的地是否为惰性 |

### 方法

| 方法 | 返回值 | 说明 |
|--------|---------|-------------|
| `getActive()` | `string \| null` | 选定目的地的编号 |
| `setActive(id)` | `this` | 选择一个不排放的目的地 `select`; `null` 已经清空了 |
| `getItems()` | `NavigationBarItemConfig[]` | 目的地 |
| `setItems(items)` | `this` | 替换目的地 |
| `setBadge(id, badge, label?)` | `this` | 设置或清除一个目的地的徽章 |
| `hide()` | `this` | 将栏从视图中滑出 |
| `show()` | `this` | 将栏子滑回 |
| `isHidden()` | `boolean` | 是否为 `hide()` 或者卷轴把它藏起来了 |
| `on(event, handler)` | `this` | 聆听 `select` 或 `visibility` |
| `off(event, handler)` | `this` | 删除该收听器 |
| `destroy()` | `void` | 删除栏和其听众 |

### 元素

`<m-navigation-bar>` 带 `value` (选定目的地的编号) `item-layout`, `hide-on-scroll`, `no-ripple` 和 `aria-label`. `value` 也是活物,它派遣 `change` 使用 `{ value }` 和 `visibility` 使用 `{ hidden }`. `hide()` 和 `show()` 这些都是方法。

`<m-navigation-bar-item>` 带 `value`, `icon`, `selected-icon`, `href`, `badge`, `badge-label` 和 `disabled`。它的文本是标签。空的 `badge` 属性是点。

## 无障碍

<!-- accessibility -->
