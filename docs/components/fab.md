---
created: 2026-09-21
updated: 2026-11-09
status: published
---

# 浮动操作按钮

浮动动作按钮( FAB) 带有屏幕所显示的动作: 作曲、 添加、 启动。它浮出在内容之上, 持有图标且没有标签, 最多有一个视图。当动作需要单词时,请使用 [扩展的财会局](extended-fab.md)。参见 [M3 FAB guidelines](https://m3.material.io/components/floating-action-button/overview).

## 用法

`ariaLabel` 需要:一个财务分析包没有可见文本。

```example
fab:
  icon: addIcon
  ariaLabel: Create new item
  on click: createItem()
```

## 示例

### Color and size

`variant` 是容器样式之一 `primary-container` (默认) `secondary-container` 和 `tertiary-container`,或调子样式 `primary`, `secondary` 和 `tertiary`; 每一个取其颜色和相配 `on-` 主题的颜色 。 `size` 为 `default`, `medium` 或 `large` ,图标随容器而生长。 `surface` 被贬低。

```example
fab:
  icon: editIcon
  ariaLabel: Edit
  variant: tertiary
  size: large
```

### Small baseline FAB

选择 `size: 'small'` for the 40 dp baseline FAB. [材料3建议在表示式中增加尺寸](https://m3.material.io/components/floating-action-button/specs).

<div class="catalog-visual catalog-visual--fab property-stage">
  <m-fab size="small" variant="primary-container" aria-label="Add" icon="&lt;svg xmlns=&quot;http://www.w3.org/2000/svg&quot; width=&quot;24&quot; height=&quot;24&quot; viewBox=&quot;0 -960 960 960&quot; fill=&quot;currentColor&quot; aria-hidden=&quot;true&quot;&gt;&lt;path d=&quot;M440-440H240q-17 0-28.5-11.5T200-480q0-17 11.5-28.5T240-520h200v-200q0-17 11.5-28.5T480-760q17 0 28.5 11.5T520-720v200h200q17 0 28.5 11.5T760-480q0 17-11.5 28.5T720-440H520v200q0 17-11.5 28.5T480-200q-17 0-28.5-11.5T440-240v-200Z&quot;/&gt;&lt;/svg&gt;"></m-fab>
</div>

```example
fab:
  size: small
  variant: primary-container
  icon: addIcon
  ariaLabel: Add
```

### In a corner

`position` 将 FAB 修正到两个边角的取景口一角, 即 16dp 。 将它留作未设置的位置, 将 FAB自置于牌、 工作表或一张 [已停靠的工具栏](toolbar.md).

```example
fab:
  icon: addIcon
  ariaLabel: Create new item
  position: bottom-right
```

财务分析仪位于高地3级,在悬浮时可升至4级; `lower()` 将其移动到更低的一级和二级,以及 `raise()` 恢复他们。 `animate: true` 当它被添加到页面时, 缩放其中。

## API

<!-- API: generated from mtrl's types and <m-fab>'s spec in a later step. Until then these
tables are hand-written: keep them in line with the code, and add no prose restating them. -->

### 选项

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `icon` | `string` | `undefined` | 图标为 HTML 字符串, 通常为 SVG |
| `ariaLabel` | `string` | 所需数额 | 可访问名称 |
| `variant` | `'primary-container' \| 'secondary-container' \| 'tertiary-container' \| 'primary' \| 'secondary' \| 'tertiary'` | `'primary-container'` | 颜色样式 |
| `size` | `'default' \| 'medium' \| 'large' \| 'small'` | `'default'` | 容器、图标和相角 |
| `position` | `'top-right' \| 'top-left' \| 'bottom-right' \| 'bottom-left'` | `undefined` | 将FAB固定在取景口一角 |
| `disabled` | `boolean` | `false` | 创建它禁用 |
| `iconSize` | `string` | `undefined` | 添加一个 `mtrl-icon--<value>` 类到图标,用于您自己的 CSS;样式表没有相应的规则 |
| `animate` | `boolean` | `false` | 将表格加入页面时缩放 |
| `ripple` | `boolean` | `true` | 是否显示有线条 |
| `rippleConfig` | `{ duration? }` | `undefined` | 多久,以ms,一个释放出波浪 停留之前,它被移除 |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | 按钮 `type` 属性 |
| `value` | `string` | `undefined` | 按钮 `value` 属性,用于窗体 |
| `class` | `string` | `undefined` | 元素的额外类 |
| `prefix` | `string` | `'mtrl'` | CSS 类名称的前缀 |

### 方法

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `setIcon(icon)` / `getIcon()` | `icon: string` | `FabComponent` / `string` | 图标 HTML |
| `setPosition(position)` | `position: string` | `FabComponent` | 移动到另一个角落 |
| `getPosition()` | 无 | `string \| null` | 现取一角,或 `null` 当未定位时 |
| `lower()` / `raise()` | 无 | `FabComponent` | 降低的或正常的海拔水平 |
| `enable()` / `disable()` | 无 | `FabComponent` | 残疾状态 |
| `setValue(value)` / `getValue()` | `value: string` | `FabComponent` / `string` | 此 `value` 属性 |
| `addClass(...classes)` | `...classes: string[]` | `FabComponent` | 添加类到元素中 |
| `getClass(name)` | `name: string` | `string` | 前缀名称 : `'fab'` 给 `'mtrl-fab'` |
| `on(event, handler)` / `off(event, handler)` | `event: string, handler: Function` | `FabComponent` | 添加或删除一个听众 |
| `destroy()` | 无 | `void` | 删除元素及其听众 |

| 财产 | 类型 | 说明 |
|----------|------|-------------|
| `element` | `HTMLButtonElement` | 按钮 |
| `icon` | `{ setIcon, getIcon, getElement }` | 图标管理器 |
| `disabled` | `{ enable, disable, isDisabled }` | 残疾国家管理人员 |
| `lifecycle` | `{ destroy }` | 生命周期经理 |

### 事件

| 事件 | 说明 | 数据 |
|-------|-------------|------|
| `click` | 按下; 禁用时未开火 | `{ event, element, originalEvent }` |
| `focus` / `blur` | 被吸引或失去焦点 | `{ event, element, originalEvent }` |

`event` 和 `originalEvent` 同一 DOM 事件; `element` 按钮。

## 无障碍

<!-- accessibility -->

## 样式设置

颜色是主题角色: 每种风格都是它命名的角色, 在其上 `on-` 角色,状态层取图标颜色。

```css
.mtrl-fab { }
.mtrl-fab--primary-container, .mtrl-fab--secondary-container, .mtrl-fab--tertiary-container { }
.mtrl-fab--primary, .mtrl-fab--secondary, .mtrl-fab--tertiary { }
.mtrl-fab--default, .mtrl-fab--medium, .mtrl-fab--large { }
.mtrl-fab--lowered, .mtrl-fab--disabled, .mtrl-fab--animate-enter { }
.mtrl-fab--top-left, .mtrl-fab--top-right, .mtrl-fab--bottom-left, .mtrl-fab--bottom-right { }
.mtrl-fab__icon { }
```

## 尺寸规格

从上一列命名的 Confose M3 令牌文件取出.

| 属性 | 值 | 来源 |
|-----------|-------|--------|
| 集装箱,默认 | 56dp | `FabBaselineTokens` |
| 中型集装箱 | 80dp | `FabMediumTokens` |
| 大型集装箱 | 96dp | `FabLargeTokens` |
| 小集装箱(基线) | 40dp | `FabSmallTokens` |
| 角, 默认值 | 16dp (`large`) | `FabBaselineTokens` |
| 角, 中号 | 20dp (`large-increased`) | 机器人 `fab_tokens.xml` |
| 大角车 | 28dp (`extra-large`) | `FabLargeTokens` |
| 角落,小点 | 12dp (`medium`) | `FabSmallTokens` |
| 图标, 默认和小 | 24dp | `FabBaselineTokens`, `FabSmallTokens` |
| 图标, 介质 | 28dp | `FabMediumTokens` |
| 图标,大 | 32dp | `FabLargeTokens`; Android says 36dp |
| 升起,休息/徘徊/聚焦/按下 | levels 3 / 4 / 3 / 3 | `FabPrimaryContainerTokens` |
| 降下,休息/徘徊/聚焦/按下 | levels 1 / 2 / 1 / 1 | `ExtendedFabPrimaryTokens` |
| 已禁用 | `on-surface` at 12% container and 38% icon, level 0 | 库策略; FAB 符号定义没有禁用状态 |
| 从角落中掉下来 | 16dp | 位置规则在 `_fab.scss` |
| 入口 | 0.3s, emphasized decelerate | 该 `fab-enter` 键框在 `_fab.scss` |