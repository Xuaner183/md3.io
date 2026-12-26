---
created: 2026-09-21
updated: 2026-09-30
status: published
---

# 扩展浮动操作按钮

扩展的 FAB 是一个有标签的浮动动作按钮:对于屏幕上仅一个图标会是一个猜测的初级动作,如“ 构成” 或“ 添加到推车 ” 。如果图标是明确的,请使用一个 [FAB](fab.md)。参见 [M3 extended FAB guidelines](https://m3.material.io/components/extended-fab/overview).

## 用法

标签名称为按钮; `ariaLabel` 以上下文模糊不清的方式取代。

```example
extended-fab:
  icon: editIcon
  text: Compose
  on click: createItem()
```

## 示例

### Color, size and width

`variant` 拿着 [FAB](fab.md)颜色风格。 `size` 为 `small` (56dp, the default), `medium` 或 `large`,每个都带有自己的图标、间隔和标签类型。 `width: 'fluid'` 把它伸到容器上,如底板; `fixed` 大小为内容。

```example
extended-fab:
  icon: addIcon
  text: Add to cart
  variant: secondary-container
  size: medium
  width: fluid
```

### Baseline Extended FAB

选择 `size: 'baseline'` for the 56 dp baseline Extended FAB with Label Large. [材料3建议采用小型扩展型FAB,以表示](https://m3.material.io/components/extended-fab/specs).

<div class="catalog-visual catalog-visual--extended-fab property-stage">
  <m-extended-fab size="baseline" variant="primary-container" aria-label="Create" icon="&lt;svg xmlns=&quot;http://www.w3.org/2000/svg&quot; width=&quot;24&quot; height=&quot;24&quot; viewBox=&quot;0 -960 960 960&quot; fill=&quot;currentColor&quot; aria-hidden=&quot;true&quot;&gt;&lt;path d=&quot;M440-440H240q-17 0-28.5-11.5T200-480q0-17 11.5-28.5T240-520h200v-200q0-17 11.5-28.5T480-760q17 0 28.5 11.5T520-720v200h200q17 0 28.5 11.5T760-480q0 17-11.5 28.5T720-440H520v200q0 17-11.5 28.5T480-200q-17 0-28.5-11.5T440-240v-200Z&quot;/&gt;&lt;/svg&gt;">Create</m-extended-fab>
</div>

```example
extended-fab:
  size: baseline
  variant: primary-container
  icon: addIcon
  text: Create
```

### The icon after the label

`iconPosition: 'end'` 将图标放在标签后,按屏幕上的读取顺序排列。

```example
extended-fab:
  icon: shareIcon
  text: Share
  iconPosition: end
```

### Collapsing on scroll

扩大的财团可以缩小到其大小的财团,隐藏其标签,并再次扩张。 `collapseOnScroll`,当窗口滚动超过 10px 时会崩溃,并在上行和上行扩展。在您自己的滚动框中,请拨打 `collapse()` 和 `expand()`.

```example
extended-fab:
  icon: editIcon
  text: Compose
  position: bottom-right
  collapseOnScroll: true
```

`position` 把它修到一个角从两个边缘16dp。 `lower()` 和 `raise()`.

## API

<!-- API: generated from mtrl's types and <m-extended-fab>'s spec in a later step. Until then
these tables are hand-written: keep them in line with the code, and add no prose restating them. -->

### 选项

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `text` | `string` | `undefined` | 标签 |
| `icon` | `string` | `undefined` | 图标为 HTML 字符串, 通常为 SVG |
| `variant` | `'primary-container' \| 'secondary-container' \| 'tertiary-container' \| 'primary' \| 'secondary' \| 'tertiary'` | `'primary-container'` | 颜色样式 |
| `size` | `'small' \| 'medium' \| 'large' \| 'baseline'` | `'small'` | 高度、图标、间隔和标签类型样式 |
| `width` | `'fixed' \| 'fluid'` | `'fixed'` | 根据其内容或集装箱大小 |
| `position` | `'top-right' \| 'top-left' \| 'bottom-right' \| 'bottom-left'` | `undefined` | 把它修到一个角落的取景口 |
| `collapseOnScroll` | `boolean` | `false` | 向下滚动折叠,向上滚动和向上滚动 |
| `iconPosition` | `'start' \| 'end'` | `'start'` | 在标签之前或之后放置图标 |
| `ariaLabel` | `string` | `undefined` | 可访问名称, 代替标签 |
| `disabled` | `boolean` | `false` | 创建它禁用 |
| `iconSize` | `string` | `undefined` | 添加一个 `mtrl-icon--<value>` 类到图标,用于您自己的 CSS;样式表没有相应的规则 |
| `animate` | `boolean` | `false` | 将其加入页面时缩放 |
| `ripple` | `boolean` | `true` | 是否显示有线条 |
| `rippleConfig` | `{ duration? }` | `undefined` | 多久,以ms,一个释放出波浪 停留之前,它被移除 |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | 按钮 `type` 属性 |
| `value` | `string` | `undefined` | 按钮 `value` 属性,用于窗体 |
| `class` | `string` | `undefined` | 元素的额外类 |
| `prefix` | `string` | `'mtrl'` | CSS 类名称的前缀 |

### 方法

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `setText(text)` / `getText()` | `text: string` | `ExtendedFabComponent` / `string` | 标签 |
| `setIcon(icon)` / `getIcon()` | `icon: string` | `ExtendedFabComponent` / `string` | 图标 HTML |
| `collapse()` / `expand()` | 无 | `ExtendedFabComponent` | 隐藏或显示标签,并发送 a `collapse` 或 `expand` DOM 元素事件 |
| `setPosition(position)` | `position: string` | `ExtendedFabComponent` | 移动到另一个角落 |
| `getPosition()` | 无 | `string \| null` | 现取一角,或 `null` 当未定位时 |
| `lower()` / `raise()` | 无 | `ExtendedFabComponent` | 降低的或正常的海拔水平 |
| `enable()` / `disable()` | 无 | `ExtendedFabComponent` | 残疾状态 |
| `setValue(value)` / `getValue()` | `value: string` | `ExtendedFabComponent` / `string` | 此 `value` 属性 |
| `addClass(...classes)` | `...classes: string[]` | `ExtendedFabComponent` | 添加类到元素中 |
| `getClass(name)` | `name: string` | `string` | 前缀一个名称 |
| `on(event, handler)` / `off(event, handler)` | `event: string, handler: Function` | `ExtendedFabComponent` | 添加或删除一个听众 |
| `destroy()` | 无 | `void` | 删除元素、其收听器和任何卷轴处理器 |

| 财产 | 类型 | 说明 |
|----------|------|-------------|
| `element` | `HTMLButtonElement` | 按钮 |
| `icon` | `{ setIcon, getIcon, getElement }` | 图标管理器 |
| `text` | `{ setText, getText, getElement }` | 文本管理器 |
| `disabled` | `{ enable, disable, isDisabled }` | 残疾国家管理人员 |
| `lifecycle` | `{ destroy }` | 生命周期经理 |

### 事件

| 事件 | 说明 | 数据 |
|-------|-------------|------|
| `click` | 按下; 禁用时未开火 | `{ event, element, originalEvent }` |
| `focus` / `blur` | 被吸引或失去焦点 | `{ event, element, originalEvent }` |
| `collapse` / `expand` | A DOM `CustomEvent` 在 `element`,不通过 `on()`: 标签被隐藏或显示 | 无 |

## 无障碍

<!-- accessibility -->

## 样式设置

颜色是主题的角色,如FAB;状态层取标签颜色.

```css
.mtrl-extended-fab { }
.mtrl-extended-fab--primary-container, .mtrl-extended-fab--secondary-container,
.mtrl-extended-fab--tertiary-container, .mtrl-extended-fab--primary,
.mtrl-extended-fab--secondary, .mtrl-extended-fab--tertiary { }
.mtrl-extended-fab--small, .mtrl-extended-fab--medium, .mtrl-extended-fab--large { }
.mtrl-extended-fab--fixed, .mtrl-extended-fab--fluid, .mtrl-extended-fab--icon-end { }
.mtrl-extended-fab--collapsed, .mtrl-extended-fab--collapsible { }
.mtrl-extended-fab--lowered, .mtrl-extended-fab--disabled, .mtrl-extended-fab--animate-enter { }
.mtrl-extended-fab--bottom-right { }
.mtrl-extended-fab__icon, .mtrl-extended-fab__text { }
```

## 尺寸规格

从上一列所命名的"Confose M3"符号文件;标签类型样式出自Android,"Confus"作为TODO留下.

| 属性 | 值 | 来源 |
|-----------|-------|--------|
| 高,小/中/大 | 56 / 80 / 96dp | `ExtendedFabSmallTokens`, `ExtendedFabMediumTokens`, `ExtendedFabLargeTokens` |
| 最小宽度 | 高度( O) | `_extended-fab.scss` |
| 领先和后退空间 | 16 / 26 / 28dp | 相同的同义文件 |
| 要标签的图标 | 8 / 16 / 20dp | 相同的同文文件; Android说 8 / 12 / 16 |
| 转角 | 16 / 20 / 28dp (`large`, `large-increased`, `extra-large`) | 符号文件;来自 Android 的介质 `efab_tokens.xml` |
| 图标 | 24 / 28 / 32dp | 符号文件; Android 说 36dp 的搜索 |
| 标签打字 | `title-medium` / `title-large` / `headline-small` | 机器人 `efab_tokens.xml` |
| 标签最大宽度 | 280dp | `max-width` 文本元素的 |
| 折叠大小 | 相同大小的斐济银行, 56 / 80 / 96 dp | `_extended-fab.scss` |
| 升起,休息/徘徊/聚焦/按下 | levels 3 / 4 / 3 / 3 | `ExtendedFabPrimaryTokens` |
| 降下,休息/徘徊/聚焦/按下 | levels 1 / 2 / 1 / 1 | `ExtendedFabPrimaryTokens` |
| 从角落中掉下来 | 16dp | 位置规则在 `_extended-fab.scss` |
| 折叠并扩展 | 0.3s and 0.25s | 文本元素的转换 |
| 入口 | 0.3s, emphasized decelerate | 该 `extended-fab-enter` 键框 |