---
created: 2026-09-21
updated: 2026-11-09
status: published
---

# 按钮组

按钮组是一组,或一列,属于一起的按钮:格式化工具栏,一组视图,取出单位. **标准** 组合将按钮分开,各自控制; **已连接** 组合将它们组合成一个,是 M3 表达式用来取代分块按钮的。请参见 [M3 按钮组准则](https://m3.material.io/components/button-groups/overview).

## 用法

`selection: 'single'` 或 `'multi'` 将按钮转换为切换按钮; `required` 保留最后一个选中的不被取消 。

```example
button-group:
  kind: connected
  selection: single
  required: true
  variant: tonal
  ariaLabel: Period
  buttons:
    - { text: Day, value: day, selected: true }
    - { text: Week, value: week }
    - { text: Month, value: month }
```

`change` 工厂的有效载荷已经 `values`,按按钮顺序选择的数值;网页组件的细节有 `value`,在单个组中设置字符串,在多组中设置数组。

## 示例

### Multiple selection

组没有自己的颜色 : `variant` 按钮。在一个标准组中,按下按钮的宽度由 `expandedRatio` 宽度,取自其邻居。

```example
button-group:
  kind: standard
  selection: multi
  variant: outlined
  ariaLabel: Formatting
  buttons:
    - { text: Bold, value: bold, selected: true }
    - { text: Italic, value: italic }
    - { text: Underline, value: underline }
```

### Labels on the selected button

与 `labels: 'selected'`,带有图标的按钮,文本仅显示图标,直到选中。带有图标且没有文字的按钮是图标按钮,需要自己的按钮 `ariaLabel`.

```example
button-group:
  kind: connected
  selection: single
  required: true
  labels: selected
  variant: tonal
  ariaLabel: Mode
  buttons:
    - { icon: searchIcon, text: Explore, value: explore, selected: true }
    - { icon: locationIcon, text: Nearby, value: nearby }
    - { icon: settingsIcon, text: Settings, value: settings }
```

### Size, shape and layout

`size` 运行从 `xs` 到 `xl` 设置每个按钮的高度; `shape` 圆或正方形外端. `orientation`, `density` 和 `equalWidth` 将队伍放出。

```example
button-group:
  kind: connected
  size: m
  shape: square
  equalWidth: true
  ariaLabel: Zoom
  buttons:
    - { text: Fit, value: fit }
    - { text: 100%, value: actual }
    - { text: 200%, value: double }
```

## API

<!-- API: generated from mtrl's types and <m-button-group>'s spec in a later step. Until then
these tables are hand-written: keep them in line with the code, and add no prose restating them. -->

### 选项

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `buttons` | `ButtonGroupItemConfig[]` | `[]` | 按钮,顺序 |
| `kind` | `'standard' \| 'connected'` | `'standard'` | 间距按钮,或者一个已连接的控件 |
| `selection` | `'none' \| 'single' \| 'multi'` | `'none'` | 普通动作, 或切换按钮 |
| `required` | `boolean` | `false` | 选择后, 最后一个选中的按钮不能取消选中 |
| `shape` | `'round' \| 'square'` | `'round'` | 外端的角样式 |
| `size` | `'xs' \| 's' \| 'm' \| 'l' \| 'xl'` | `'s'` | 每个按钮共享 |
| `labels` | `'always' \| 'selected'` | `'always'` | `'selected'` 在选中之前只按下图标 |
| `expandedRatio` | `number` | `0.15` | 标准组:宽度的比重为按下按钮增益; `0` 关闭运动 |
| `variant` | `'filled' \| 'tonal' \| 'outlined' \| 'elevated' \| 'text'` | `'outlined'` | 应用到每个按钮 |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | 行或列 |
| `density` | `'default' \| 'comfortable' \| 'compact'` | `'default'` | 将高度降低为每步4dp(`comfortable` 是步骤 `-1` 和 `compact` 是步骤 `-2` 自动调试 `--mtrl-density` 平面平面,平面为32dp并有48dp命中目标;外圆半径保持平面平面高的一半). |
| `disabled` | `boolean` | `false` | 禁用整个组 |
| `equalWidth` | `boolean` | `false` | 给每个按钮相同的宽度 |
| `ripple` | `boolean` | `true` | 是否显示有线条 |
| `rippleConfig` | `{ duration? }` | `undefined` | 多久,以ms,一个释放出波浪 停留之前,它被移除 |
| `ariaLabel` | `string` | `'Button group'` | 组的可访问名称 |
| `class` | `string` | `undefined` | 集装箱上的额外课程 |
| `prefix` | `string` | `'mtrl'` | CSS 类名称的前缀 |
| `on` | `{ click?, focus?, blur?, change? }` | `undefined` | 在创建时登记的听众,比任何听众先,在创建后增加 |

#### Each button

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `text` | `string` | `undefined` | 标签; 带有图标且没有文本的按钮是图标按钮 |
| `icon` | `string` | `undefined` | 作为 HTML 字符串的图标 |
| `selectedIcon` | `string` | `undefined` | 选中时, 图标在仅图标按钮上显示 |
| `value` | `string` | `undefined` | 识别选择方法中的按钮,并 `change` |
| `id` | `string` | `undefined` | 其它标识符; 返回索引 |
| `selected` | `boolean` | `false` | 最初选择的一组 |
| `disabled` | `boolean` | `false` | 只禁用此按钮 |
| `ariaLabel` | `string` | `undefined` | 只使用图标按钮的名称;没有检查它是否在那里 |
| `class` | `string` | `undefined` | 此按钮的额外类 |

### 方法

#### Selection

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `getSelected()` | 无 | `string[]` | 选定按钮的值,按按钮顺序排列 |
| `isSelected(value)` | `value: string` | `boolean` | 是否选中此按钮 |
| `select(value)` | `value: string` | `ButtonGroupComponent` | 选择它, 取消对其它的组合 |
| `deselect(value)` | `value: string` | `ButtonGroupComponent` | 取消选择,除非 `required` 将不留任何选择 |
| `toggle(value)` | `value: string` | `ButtonGroupComponent` | 翻转它 |
| `getSelection()` | 无 | `ButtonGroupSelection` | 选择模式 |
| `getKind()` | 无 | `ButtonGroupKind` | `'standard'` 或 `'connected'` |

`select()`, `deselect()` 和 `toggle()` 发射 `change` 当他们改变什么,没有 `originalEvent`.

#### Buttons and appearance

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `getButton(index)` | `index: number` | `ButtonComponent \| undefined` | 那个位置的按钮 |
| `getButtonById(id)` | `id: string` | `ButtonComponent \| undefined` | 匹配到按钮的 `id` 或该组 `value` |
| `getVariant()` / `setVariant(variant)` | `variant: ButtonGroupVariant` | `ButtonGroupVariant` / `ButtonGroupComponent` | 重排每个按钮 |
| `getOrientation()` / `setOrientation(orientation)` | `orientation: ButtonGroupOrientation` | `ButtonGroupOrientation` / `ButtonGroupComponent` | 行或列 |
| `getDensity()` / `setDensity(density)` | `density: ButtonGroupDensity` | `ButtonGroupDensity` / `ButtonGroupComponent` | 重算高度和间隔 |

#### State and lifecycle

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `enable()` / `disable()` | 无 | `ButtonGroupComponent` | 每个按钮; `enable()` 离开个人残疾者 |
| `enableButton(index)` / `disableButton(index)` | `index: number` | `ButtonGroupComponent` | 按位置排列一个按钮 |
| `on(event, handler)` / `off(event, handler)` | `event: string, handler: Function` | `ButtonGroupComponent` | 添加或删除一个听众 |
| `destroy()` | 无 | `void` | 销毁每个按钮并释放容器 |

| 财产 | 类型 | 说明 |
|----------|------|-------------|
| `element` | `HTMLElement` | 此 `role="group"` 容器 |
| `buttons` | `ButtonComponent[]` | 按钮组件, 顺序 |

### 事件

| 事件 | 说明 | 数据 |
|-------|-------------|------|
| `click` | 启用的按钮已激活 | `{ buttonGroup, button, index, originalEvent }` |
| `focus` / `blur` | 按钮被取出或失去焦点 | `{ buttonGroup, button, index, originalEvent }` |
| `change` | 选择更改 | `{ buttonGroup, values, selected, button?, originalEvent? }` |

`click` 火力过前 `change`,所以一个选择组的媒体 都发出两者。 `selected` 按钮组件。 `change` 携带 `{ value }`,以及每份新闻稿 `action` 使用 `{ value, index }`.

## 无障碍

<!-- accessibility -->

## 样式设置

构成部分 `--mtrl-button-group-height`, `--mtrl-button-group-icon`, `--mtrl-button-group-gap`, `--mtrl-button-group-inner-corner` 和 `--mtrl-button-group-pressed-corner` **内入** 在 `.mtrl-button-group`。它还设定 `--mtrl-density` 内置线条 `density: 'comfortable'` 或 `'compact'`。从样式表中覆盖这些 `!important`,或设置在元素本身上。

样式表从中获取 `--mtrl-button-group-height-scale` 从密度高度,以32分平方英尺为底, `--mtrl-button-group-radius` 作为 `calc(var(--mtrl-button-group-height-scale) / 2)` 在 `.mtrl-button-group`。这些不是内置的;样式表规则可以覆盖半径,而无需 `!important`.

```css
.mtrl-button-group { }
.mtrl-button-group--standard, .mtrl-button-group--connected { }
.mtrl-button-group--tonal { }
.mtrl-button-group--size-s { }
.mtrl-button-group--square, .mtrl-button-group--vertical, .mtrl-button-group--equal-width { }
.mtrl-button-group--selectable, .mtrl-button-group--labels-selected, .mtrl-button-group--disabled { }
.mtrl-button-group__button { }
.mtrl-button-group__button--first, .mtrl-button-group__button--middle,
.mtrl-button-group__button--last, .mtrl-button-group__button--single { }
.mtrl-button-group__button--selected { }

.toolbar .mtrl-button-group {
  --mtrl-button-group-height: 40px !important;
  --mtrl-button-group-icon: 20px !important;
  --mtrl-button-group-gap: 12px !important;
  --mtrl-button-group-inner-corner: 8px !important;
  --mtrl-button-group-pressed-corner: 4px !important;
  --mtrl-button-group-radius: 20px;
}
```

## 尺寸规格

从M3按钮组的规格, `ButtonGroupSmallTokens` 和 `ConnectedButtonGroupSmallTokens` (`BUTTON_GROUP_SIZE_TOKENS` 在 `material`).

| 尺寸 | 高度 | 图标 | 标准差距 | 连接到内角 |
|------|--------|------|--------------|------------------------|
| `xs` | 32dp | 20dp | 18dp | 4dp |
| `s` (默认) | 40dp | 20dp | 12dp | 8dp |
| `m` | 56dp | 24dp | 8dp | 8dp |
| `l` | 96dp | 32dp | 8dp | 16dp |
| `xl` | 136dp | 40dp | 8dp | 20dp |

连接组在每块大小上都有2dp的缺口,按下时有4dp内角(`ConnectedButtonGroupSmallTokens.PressedInnerCornerCornerSize`),和48dp最小按钮宽度,以 `xs` 和 `s`容器半径是半高 压力的扩张 `ButtonGroupDefaults.ExpandedRatio`,只用水平标准组,邻居从不放弃比其正侧面的垫子更多的.