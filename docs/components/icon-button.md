---
created: 2026-09-21
updated: 2026-11-09
status: published
---

# 图标按钮

图标按钮是整个标签是其图标的按钮:对于一个没有字的动作,人们会识别空间紧凑的动作,如工具栏、应用程序栏或媒体控件。作为一个切换,它会持有二进制状态,如被喜爱或被变音,并交换其图标来显示它。参见 [M3 图标按钮准则](https://m3.material.io/components/icon-buttons/overview).

## 用法

`ariaLabel` 需要:这是按钮的唯一名称。

```example
icon-button:
  icon: menuIcon
  ariaLabel: Open menu
  on click: openMenu()
```

## 示例

### Variant, size, shape and width

`variant` 确定重点,从 `filled`, `tonal` 和 `outlined` 到 `standard`; `size` 运行从 `xs` 到 `xl`, `shape` 为 `round` 或 `square`,以及 `width` 为 `narrow`, `default` 或 `wide`.

```example
icon-button:
  icon: editIcon
  ariaLabel: Edit
  variant: tonal
  size: m
  shape: square
  width: wide
```

### A toggle

与 `toggle`,单击后翻转选定状态并释放出 `change`; `selectedIcon` 选中时显示。 将未选取的图标和选中的图标填入, 状态读取时不包含颜色。 `selectedIcon` 单靠它不会打开切换模式 。

```example
icon-button:
  icon: heartOutlineIcon
  selectedIcon: heartFilledIcon
  toggle: true
  selected: false
  ariaLabel: Add to favorites
  on change: setFavorite(selected)
```

### Changing it

一个动作会一起改变图标和标签.

```example
icon-button:
  icon: playIcon
  ariaLabel: Play
  variant: filled
  on click: playing()
  action playing:
    set icon: pauseIcon
    set ariaLabel: Pause
```

## API

<!-- API: generated from mtrl's types and <m-icon-button>'s spec in a later step. Until then
these tables are hand-written: keep them in line with the code, and add no prose restating them. -->

### 选项

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `icon` | `string` | `undefined` | 图标,作为 HTML 字符串 |
| `ariaLabel` | `string` | 所需数额 | 可访问名称; 描述动作, 而不是图标 |
| `variant` | `'filled' \| 'tonal' \| 'outlined' \| 'standard'` | `'standard'` | 视觉风格, 依下级的强调顺序 |
| `size` | `'xs' \| 's' \| 'm' \| 'l' \| 'xl'` | `'s'` | 集装箱大小 |
| `shape` | `'round' \| 'square'` | `'round'` | 静起角形状 |
| `width` | `'narrow' \| 'default' \| 'wide'` | `'default'` | 相对于大小容器的宽度 |
| `toggle` | `boolean` | `false` | 切换模式:单击选择和取消选择,并释放 `change` |
| `selectedIcon` | `string` | `undefined` | 选中时显示图标, 以切换模式 |
| `selected` | `boolean` | `false` | 是否选中按钮开始; 仅当 `toggle` 真实 |
| `toggleOnClick` | `boolean` | `true` | 点击是否翻转所选状态; `false` 当一个容器,例如按钮组拥有选择权时 |
| `disabled` | `boolean` | `false` | 按钮是否启动已禁用 |
| `type` | `'button' \| 'submit' \| 'reset'` | `'button'` | 下键的类型属性 |
| `value` | `string` | `undefined` | 值属性,用于一种形式 |
| `ripple` | `boolean` | `true` | 是否显示有线条 |
| `rippleConfig` | `{ duration? }` | `undefined` | 多久,以ms,一个释放出波浪 停留之前,它被移除 |
| `class` | `string` | `undefined` | 补充CSS类 |
| `prefix` | `string` | `'mtrl'` | CSS 类名称的前缀 |
| `tooltip` | `boolean` | `true` | 接受但不适用:没有提供工具提示。在按钮旁使用工具提示组件 |

### 方法

#### Content

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `setIcon(icon)` | `icon: string` | `IconButtonComponent` | 替换图标 |
| `getIcon()` | 无 | `string` | 图标的 HTML |
| `setSelectedIcon(icon)` | `icon: string` | `IconButtonComponent` | 替换所选状态图标 |
| `getSelectedIcon()` | 无 | `string` | 所选状态图标的 HTML, 或空字符串 |
| `setAriaLabel(label)` | `label: string` | `IconButtonComponent` | 设置可访问的名称 |
| `setValue(value)` | `value: string` | `IconButtonComponent` | 设置值属性 |
| `getValue()` | 无 | `string` | 值属性 |

#### Appearance

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `setVariant(variant)` / `getVariant()` | `variant: string` | `IconButtonComponent` / `string` | 变体 |
| `setSize(size)` / `getSize()` | `size: string` | `IconButtonComponent` / `string` | 大小( E) |
| `setShape(shape)` / `getShape()` | `shape: string` | `IconButtonComponent` / `string` | 形状 |
| `setWidth(width)` / `getWidth()` | `width: string` | `IconButtonComponent` / `string` | 宽度 |

#### State

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `select()` / `deselect()` | 无 | `IconButtonComponent` | 选择或取消选择, 切换模式,不排放 `change` |
| `toggleSelected()` | 无 | `IconButtonComponent` | 翻转所选状态 |
| `isSelected()` | 无 | `boolean` | 是否选中 |
| `isToggle()` | 无 | `boolean` | 是否打开了切换模式 |
| `enable()` / `disable()` | 无 | `IconButtonComponent` | 残疾状态 |

#### Events, styles and lifecycle

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `on(event, handler)` / `off(event, handler)` | `event: string, handler: Function` | `IconButtonComponent` | 添加或删除一个听众 |
| `addClass(...classes)` / `removeClass(...classes)` | `...classes: string[]` | `IconButtonComponent` | 添加或删除 CSS 类 |
| `destroy()` | 无 | `void` | 把它从页面上取出,释放它的听众 |

| 财产 | 类型 | 说明 |
|----------|------|-------------|
| `element` | `HTMLButtonElement` | 按钮元素 |
| `icon` | `IconAPI` | 图标插位 : `setIcon`, `getIcon`, `getElement` |
| `disabled` | `object` | 残疾特征: `enable`, `disable`, `isDisabled` |
| `lifecycle` | `object` | 生命周期特征: `destroy` |

### 事件

| 事件 | 说明 | 数据 |
|-------|-------------|------|
| `change` | 点击更改了切换按钮所选状态 | `{ selected, value }` |
| `click` | 按钮已激活; 禁用时未开火 | `{ event, element, originalEvent }` |
| `focus` / `blur` | 按钮被拿走或失去焦点 | `{ event, element, originalEvent }` |

网络组件的 `change` 携带 `{ selected, value }`.

## 无障碍

<!-- accessibility -->

## 样式设置

媒体的形态是由 `:active`,所以它没有状态类。自定义属性与按钮共享 : `--mtrl-button-shape` 设置两个形状的休息半径。

```css
.mtrl-icon-button { }
.mtrl-icon-button__icon { }
.mtrl-icon-button--filled, .mtrl-icon-button--tonal, .mtrl-icon-button--outlined,
.mtrl-icon-button--standard { }
.mtrl-icon-button--xs, .mtrl-icon-button--m, .mtrl-icon-button--l, .mtrl-icon-button--xl { }
.mtrl-icon-button--square, .mtrl-icon-button--narrow, .mtrl-icon-button--wide { }
.mtrl-icon-button--toggle, .mtrl-icon-button--selected, .mtrl-icon-button--disabled { }

.toolbar {
  --mtrl-button-shape: 12px;          /* at rest */
  --mtrl-button-shape-pressed: 8px;   /* while pressed */
  --mtrl-button-shape-selected: 12px; /* while selected */
}
```

## 尺寸规格

以dp计. `s` 默认大小,并且 `default` 宽度等于容器;圆按钮的半径是其高地的一半.

| 尺寸 | 集装箱 | 图标 | 平方半径 | 按住半径 | 窄宽度 | 宽度 |
|------|-----------|------|---------------|----------------|--------------|------------|
| `xs` | 32 | 20 | 12 | 8 | 28 | 40 |
| `s` | 40 | 24 | 12 | 8 | 32 | 52 |
| `m` | 56 | 24 | 16 | 12 | 48 | 72 |
| `l` | 96 | 32 | 28 | 16 | 64 | 128 |
| `xl` | 136 | 40 | 28 | 16 | 104 | 184 |