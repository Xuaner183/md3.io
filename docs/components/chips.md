---
created: 2026-09-21
updated: 2026-11-30
status: published
---

# 标签块

芯片是紧凑的元素,代表一个离散的东西。 M3有四种类型: **协助** 智能或自动动作的芯片, **过滤器** 芯片到缩小内容, **投入** 用于用户输入的芯片,例如接收者,以及 **建议** 用于生成建议(如回复) 的芯片。见 [M3 chips guidelines](https://m3.material.io/components/chips/overview).

`createChips` 构建一个集,它拥有其芯片的选择、去除和键盘导航; `createAssistChip`, `createFilterChip`, `createInputChip` 和 `createSuggestionChip` 自己造一个芯片

## 用法

集是多选择的,除非 `multiSelect` 为 `false`。该清单 `chips` 组合,集构建;没有 `type`在一个集中的芯片是过滤芯片。

```example
chips:
  label: Categories
  chips:
    - { type: filter, label: JavaScript, value: js }
    - { type: filter, label: TypeScript, value: ts }
    - { type: filter, label: CSS, value: css }
```

`change` 将选择作为一个对象, `{ value, selected, changed }`. `value` 是集合的当前值:多选择集中的数组,字符串或 `null` 。在单选的一中。网页组件的细节有: `value`.

## 示例

### Single selection

`selectionRequired` 保留选中的最后一块芯片, 以任意一种模式进行 。

```example
chips:
  label: Size
  multiSelect: false
  selectionRequired: true
  chips:
    - { type: filter, label: S, value: s }
    - { type: filter, label: M, value: m, selected: true }
    - { type: filter, label: L, value: l }
```

### Input chips

每个输入芯片都有个去除按钮, `Backspace` 或 `Delete` 焦点时删除。在一个集合中,集合会删除并发出 `remove` 使用 `{ value, chip, chipValue }`; 单靠自己,它会留下一页. `avatar` 将一个 24dp 圆形图像替换为主图标。

```example
chips:
  label: To
  chips:
    - { type: input, label: Ada Lovelace, value: ada@example.com }
    - { type: input, label: Alan Turing, value: alan@example.com }
```

### Assist chips

`elevated` 使助推、过滤和建议芯片取代大纲的高调样式。

```example
chips:
  label: Actions
  chips:
    - { type: assist, label: Add to calendar, value: calendar, leadingIcon: calendarIcon, elevated: true }
    - { type: assist, label: Directions, value: directions, leadingIcon: locationIcon, elevated: true }
```

过滤芯片 `trailingMenu` 给它一个打开菜单的后缀按钮; `onTrailingClick` 处理它。 `draggable` 显示 M3 拖曳状态 `dragstart` 到 `dragend`; `material` 切换到芯片。

## API

<!-- API: generated from mtrl's types and <m-chips>'s spec in a later step. Until then these
tables are hand-written: keep them in line with the code, and add no prose restating them. -->

### 选项

#### A chip

传到四家工厂, 在一个集 `chips` 或 `addChip()`,与 `type`.

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `type` | `'assist' \| 'filter' \| 'input' \| 'suggestion'` | `'filter'` | 在一个集 `chips` 或 `addChip()`工厂都安排好了 |
| `label` | `string` | `''` | 芯片的标签 |
| `value` | `string` | 从标签中衍生出来 | 将芯片识别为其集和形式 |
| `leadingIcon` | `string` | `undefined` | 将主图标作为 SVG 标记( S)`icon` 是一个别名) |
| `trailingIcon` | `string` | `undefined` | 拖曳图标作为 SVG 标记; 而不是在建议芯片上。在输入芯片上,它替换被删除的图标 |
| `avatar` | `string` | `undefined` | 输入芯片:一个24dp圆相形(标记),取而代之的是主图标 |
| `elevated` | `boolean` | `false` | 协助、过滤和建议芯片:高调样式 |
| `selected` | `boolean` | `false` | 过滤和输入芯片: 是否选中此芯片 |
| `selectable` | `boolean` | `true` | 输入芯片 : `false` 保留芯片的动作和去除,而不选择。 |
| `disabled` | `boolean` | `false` | 芯片是否启动已禁用 |
| `removeLabel` | `string` | `'Remove {label}'` | 输入芯片:删除按钮的可访问名称 |
| `onRemove` | `(chip) => void` | `undefined` | 输入芯片: 芯片被移除时调用 |
| `onTrailingClick` | `(chip) => void` | `undefined` | 过滤芯片: 给后导图标自己的按钮 |
| `trailingMenu` | `boolean` | `false` | 过滤芯片: 后缀按钮打开菜单( Q)`aria-haspopup`,一发倒下箭头) |
| `trailingLabel` | `string` | `'{label} options'` 或 `'Remove {label}'` | 过滤芯片: 后缀按钮的可访问名称 |
| `onClick` | `ChipEvents['click']` | `undefined` | 当芯片启动时,在切换前调用 : `isSelected()` 点击前的状态 |
| `onChange` | `(payload: { selected, chip, value }) => void` | `undefined` | 过滤和输入芯片:单击更改选定状态时调用 |
| `onSelect` | `(chip) => void` | `undefined` | 过滤和输入芯片: 使用芯片在后方调用 `onChange` |
| `ripple` | `boolean` | `true` | 是否显示有线条 |
| `class` | `string` | `undefined` | 补充CSS类 |
| `prefix` | `string` | `'mtrl'` | CSS 类名称的前缀 |

#### A set

传到 `createChips`.

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `chips` | `ChipConfig[]` | `[]` | 用于构建和管理的芯片 |
| `multiSelect` | `boolean` | `true` | 是否可同时选择多个芯片 |
| `selectionRequired` | `boolean` | `false` | 是否保留了最后选中的芯片 |
| `label` | `string` | `undefined` | 给集命名的可见标签 |
| `labelPosition` | `'start' \| 'end'` | `'start'` | 标签坐哪一边 |
| `scrollable` | `boolean` | `false` | 套集是否横向滚动而不是包 |
| `vertical` | `boolean` | `false` | 芯片是否垂直堆叠 |
| `onChange` | `(event: { value, selected, changed }) => void` | `undefined` | 更改后随选择的调用 |
| `on` | `{ change?, add?, remove? }` | `undefined` | 创建时注册的事件处理者 |
| `class` | `string` | `undefined` | 补充CSS类 |
| `prefix` | `string` | `'mtrl'` | CSS 类名称的前缀 |

### 方法

#### A chip

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `setLabel(text)` / `getLabel()` | `text: string` | `ChipComponent` / `string` | 标签( E)`setText` / `getText` 属于别名) |
| `setLeadingIcon(icon)` / `getIcon()` | `icon: string` | `ChipComponent` / `string` | 领先图标( E)`setIcon` 是一个别名) |
| `setTrailingIcon(icon)` | `icon: string` | `ChipComponent` | 后端图标, 或输入芯片去除图标 |
| `setSelected(selected)` / `toggleSelected()` / `isSelected()` | `selected: boolean` | `ChipComponent` / `boolean` | 选择过滤和输入芯片 |
| `setValue(value)` / `getValue()` | `value: string` | `ChipComponent` / `string \| null` | 芯片的价值 |
| `enable()` / `disable()` / `isDisabled()` | 无 | `ChipComponent` / `boolean` | 残疾状态 |
| `getType()` | 无 | `ChipType` | 芯片的类型 |
| `focus()` | 无 | `ChipComponent` | 聚焦芯片的动作 |
| `addClass(...classes)` | `...classes: string[]` | `ChipComponent` | 将类添加到芯片中 |
| `on(event, handler)` / `off(event, handler)` | `event: string, handler: Function` | `ChipComponent` | 添加或删除一个听众 |
| `destroy()` | 无 | `void` | 删除听众和元素 |

`chip.action` 是芯片的原生按钮。输入芯片的去除按钮和过滤芯片的后缀按钮(`chip.trailingAction`永远不要在里面

#### A set

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `addChip(config)` / `removeChip(chipOrIndex)` | `config: ChipConfig` / `chipOrIndex: ChipComponent \| number` | `ChipsComponent` | 添加或删除一个芯片 |
| `getChips()` / `getSelectedChips()` | 无 | `ChipComponent[]` | 芯片,或者选中的 |
| `getSelectedValues()` | 无 | `(string \| null)[]` | 选择的数值, 以两种模式进行 |
| `getValue()` / `setValue(values)` | `values: string \| string[] \| null` | `string \| string[] \| null` / `ChipsComponent` | 多个选择时的数组,字符串或 `null` 单选时 |
| `selectByValue(values, triggerEvent?)` / `clearSelection()` | `values: string \| string[], triggerEvent?: boolean` | `ChipsComponent` | 程序选择 |
| `setScrollable(on)` / `setVertical(on)` | `on: boolean` | `ChipsComponent` | 版式 |
| `setLabel(text)` / `getLabel()` | `text: string` | `ChipsComponent` / `string` | 设定的标签 |
| `setLabelPosition(position)` / `getLabelPosition()` | `position: 'start' \| 'end'` | `ChipsComponent` / `string` | 标签坐哪一边 |
| `scrollToChip(chipOrIndex)` | `chipOrIndex: ChipComponent \| number` | `ChipsComponent` | 将可滚动集滚动到芯片 |
| `enableKeyboardNavigation()` | 无 | `ChipsComponent` | 启用芯片之间的箭头导航 |
| `on(event, handler)` / `off(event, handler)` | `event: string, handler: Function` | `ChipsComponent` | 添加或删除一个听众 |
| `destroy()` | 无 | `void` | 删除集 |

### 事件

| 事件 | 说明 | 数据 |
|-------|-------------|------|
| 芯片 `click` | 芯片已经激活 | `{ event, element, originalEvent }` |
| 芯片 `change` | 点击更改了选中状态 | `{ selected, chip, value }` |
| 芯片 `remove` / `trailing` | 删除, 或启动其后缀按钮 | 芯片 |
| 芯片 `focus` / `blur` / `keydown` | 芯片的动作或失去焦点,或键被击倒 | `{ event, element, originalEvent }` |
| 设定 `change` | 选择更改 | `{ value, selected, changed }`; `changed` 为 `null` 方案变动 |
| 设定 `add` | 添加了芯片 | `{ value, chip }` |
| 设定 `remove` | 芯片即将取出 | `{ value, chip, chipValue }` |

网络组件的 `change` 携带 `{ value }`,以及 `remove` 切除的芯片的 `{ value }`.

## 无障碍

<!-- accessibility -->

## 样式设置

颜色来自主题角色; `--mtrl-chip-label-color`, `--mtrl-chip-leading-color`, `--mtrl-chip-trailing-color` 和 `--mtrl-chip-checkmark-color` 设置芯片的部件。

```css
.mtrl-chip { }
.mtrl-chip--assist, .mtrl-chip--filter, .mtrl-chip--input, .mtrl-chip--suggestion { }
.mtrl-chip--elevated, .mtrl-chip--selected, .mtrl-chip--disabled, .mtrl-chip--dragged { }
.mtrl-chip--leading, .mtrl-chip--trailing, .mtrl-chip--avatar { }  /* the parts shown */
.mtrl-chip__action { }          /* the native button */
.mtrl-chip__leading-icon, .mtrl-chip__checkmark, .mtrl-chip__label, .mtrl-chip__trailing-icon { }
.mtrl-chip__remove, .mtrl-chip__trailing-action { }

.mtrl-chips { }
.mtrl-chips--scrollable, .mtrl-chips--vertical, .mtrl-chips--with-label, .mtrl-chips--label-end { }
.mtrl-chips__container, .mtrl-chips__label { }
```

## 尺寸规格

从m3. Matteral.io芯片谱和Confose的芯片代号.

| 属性 | 值 |
|-----------|-------|
| 高度 | 32dp |
| 转角 | 8dp |
| 大纲 | 1dp `outline-variant`,在芯片内;在选中或提升时无 |
| 铺垫 | 16dp没有图标, 8dp 旁边的图标, 4dp 旁边相机 |
| 图标 | 18dp从标签取出 8dp |
| 有远见 | 24dp, round |
| 标签 | 标签大 |
| 已选中 | `secondary-container` |
| 升华 | `surface-container-low` at elevation 1 |
| 触摸目标 | 48dp |
| 动议 | 检查标记和主图标在快空间弹簧上扩展并淡出 |