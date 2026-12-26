---
created: 2026-09-21
updated: 2026-12-21
status: published
---

# 下拉选择框

选择让人们从列表中选择一个选项,在打开菜单的文本字段: 国家、 角色、 排序顺序。当选项不需要同时可见时使用;对于少数选项, 使用 [无线电按钮](radios.md)。参见 [M3 menus guidelines](https://m3.material.io/components/menus/overview),其中M3描述了已曝光的下放菜单。

## 用法

每个选项都有 `id`,这是选择的值,和 a `text`.

```example
select:
  label: Fruit
  name: fruit
  options:
    - { id: apple, text: Apple }
    - { id: banana, text: Banana }
    - { id: cherry, text: Cherry }
  on change: choose(value)
```

`variant` 为 `filled` (默认) `outlined` 或 `baseline`,以及 `density: 'compact'` 降低球场,就像 [文本字段](text-field.md)。从3.22起,填充和概述的字段具有文字字段的表达式外观; `baseline` 保留较早填充的字段。其列表取出基线表面,并有4dp角; `popupSurface: 'expressive'` 。选择一个填充容器的宽度,然后在文本字段中加入 [连接组](text-field.md#connected-fields).

## 示例

### A chosen option, a disabled one

`value` 选择一个选项 `id`。一个已禁用选项留在列表中,无法被选择。

```example
select:
  label: Plan
  variant: outlined
  value: pro
  supportingText: Billed monthly
  options:
    - { id: free, text: Free }
    - { id: pro, text: Professional }
    - { id: enterprise, text: Enterprise, disabled: true }
```

### Required, in error

`setError(true, message)` 显示替换支持文本的一条消息,以及 `clearError()` 恢复。此处的动作选择一个选项并清除错误。

```example
select:
  label: Role
  value: ''
  required: true
  error: true
  supportingText: Choose a role
  options:
    - { id: admin, text: Administrator }
    - { id: editor, text: Editor }
    - { id: viewer, text: Viewer }
  action chooseEditor:
    set value: editor
    set error: false
```

菜单挂入选择的元素。 在一个滚动或剪接的容器中,如导航抽屉或工作表, 设置 `menu: { container: document.body, maxHeight: '320px' }`,或 ,或 `layer: 'top'` 显示在浏览器的上层。 `setOptions()` 替换选项,用于稍后加载的列表。

## API

<!-- API: generated from mtrl's types and <m-select>'s spec in a later step. Until then these
tables are hand-written: keep them in line with the code, and add no prose restating them. -->

### 选项

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `options` | `SelectOption[]` | `[]` | 二. 备选方案 |
| `value` | `string` | `undefined` | 此 `id` 选择选项 |
| `variant` | `'filled' \| 'outlined' \| 'baseline'` | `'filled'` | 文本字段的样式 |
| `density` | `'default' \| 'compact'` | `'default'` | 场高 |
| `label` | `string` | `undefined` | 浮动标签 |
| `name` | `string` | `undefined` | 输入的 `name`表格中,用于表格 |
| `required` | `boolean` | `false` | 是否需要选择 |
| `disabled` | `boolean` | `false` | 是否禁用选中内容 |
| `supportingText` | `string` | `undefined` | 字段下的帮助文本 |
| `error` | `boolean` | `false` | 错误状态 |
| `placement` | `string` | `'bottom-start'` | 菜单放在字段上 |
| `menu` | `{ container?, maxHeight?, autoFlip?, variant?, color? }` | `undefined` | 菜单挂起的地方,其最大高度,是否翻出于球场之上,以及其变体(`'vertical'` 默认,或 `'baseline'`)和颜色 |
| `layer` | `'top'` | `undefined` | 将菜单放在字段旁边,并在上层显示; `menu.container` 则不使用 |
| `selectedIndicator` | `'check' \| 'none'` | `'check'` | 选定选项的首选检查 。 `selected-indicator` 网络组件 |
| `menuDensity` | `0` 到 `-3` | `0` | 菜单的密度,除了字段的; 紧凑字段使它 `-3`. `menu-density` 网络组件 |
| `popupSurface` | `'baseline' \| 'expressive'` | 如下 `variant` | 列表的表面:菜单的表意一,或 `baseline`, `surface-container` with 4dp corners. Omitted, it is `baseline` 用于 `baseline` 变体和 `expressive` 给其他人 `popup-surface` 网络组件 |
| `on` | `{ change?, open?, close? }` | `undefined` | 创建时注册的事件处理者 |
| `class` | `string` | `undefined` | 补充CSS类 |
| `prefix` | `string` | `'mtrl'` | CSS 类名称的前缀 |

#### An option

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `id` | `string` | 所需数额 | 选项的值 |
| `text` | `string` | 所需数额 | 案文 |
| `disabled` | `boolean` | `false` | 是否可以选择 |
| `icon` | `string` | `undefined` | HTML,通常是SVG,文本前 |
| `hasSubmenu` / `submenu` | `boolean` / `SelectOption[]` | `undefined` | 被嵌入的选项; 带这些选项的选项是菜单按钮而不是组合框 |
| `data` | `unknown` | `undefined` | 由您自己数据, 随选项携带 |

### 方法

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `getValue()` / `setValue(value)` | `value: string \| null \| undefined` | `string \| null` / `SelectComponent` | 选中的选项 `id` |
| `clear()` | 无 | `SelectComponent` | 清除选中范围 |
| `getText()` | 无 | `string` | 选中选项的文本 |
| `getSelectedOption()` | 无 | `SelectOption \| null` | 选中的选项 |
| `getOptions()` / `setOptions(options)` | `options: SelectOption[]` | `SelectOption[]` / `SelectComponent` | 二. 备选方案 |
| `open(interactionType?)` / `close()` | `interactionType?: 'mouse' \| 'keyboard'` | `SelectComponent` | 打开或关闭菜单;禁用选择不打开 |
| `isOpen()` | 无 | `boolean` | 菜单是否打开 |
| `setDensity(density)` / `getDensity()` | `density: 'default' \| 'compact'` | `SelectComponent` / `string` | 场高 |
| `enable()` / `disable()` | 无 | `SelectComponent` | 残疾状态 |
| `setError(error, message?)` / `clearError()` | `error: boolean, message?: string` | `SelectComponent` | 错误状态 |
| `on(event, handler)` / `off(event, handler)` | `event: string, handler: Function` | `SelectComponent` | 添加或删除一个听众 |
| `destroy()` | 无 | `void` | 销毁所选内容并释放其菜单 |

| 财产 | 类型 | 说明 |
|----------|------|-------------|
| `element` | `HTMLElement` | 根,是文本字段的 |
| `textField` | `TextFieldComponent` | 文本字段 |

### 事件

| 事件 | 说明 | 数据 |
|-------|-------------|------|
| `change` | 选择更改 | `{ select, value, text, option, originalEvent? }`. `value` 为 `string \| null` |
| `open` / `close` | 菜单打开或关闭,但不管它是 | `{ select, originalEvent? }` |

网络组件的 `change` 携带 `{ value }`.

## 无障碍

<!-- accessibility -->

## 样式设置

所选的是一个文本字段:其根上夹有两组类,菜单是其子.

```css
.mtrl-select, .mtrl-select--open { }
.mtrl-select.mtrl-text-field--filled, .mtrl-select.mtrl-text-field--outlined, .mtrl-select.mtrl-text-field--baseline { }
.mtrl-select .mtrl-text-field__input, .mtrl-select .mtrl-text-field__label { }
.mtrl-select .mtrl-text-field__trailing-icon { }
.mtrl-select > .mtrl-menu { }
```
