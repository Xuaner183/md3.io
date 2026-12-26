---
created: 2026-09-21
updated: 2026-09-30
status: published
---

# 复选框

复选框允许人们从列表中选择一个或多个项目,或者打开或关闭一个项目,其形式是后期保存的。它被选中、未选择或不确定(其子女部分被选中的父方),并且其中任何一种错误。对于同时生效的设置,请使用一个 [切换](switch.md)。参见 [M3 checkbox guidelines](https://m3.material.io/components/checkbox/overview).

## 用法

```example
checkbox:
  label: I accept the terms
  name: terms
  on change: acceptTerms(checked)
```

## 示例

### Indeterminate

选择一些孩子时, 父复选框是不确定的。 检查它会选择每个孩子, 而不检查它会清除他们; 保持它不限制, 同时又不确定,所以点击检查所有。 其子是程序要保持的步入 : `check()`, `uncheck()` 和 `setValue()` 清除不确定状态,并发射 `change` 当状态发生变化,没有 `nativeEvent` 用户点击时携带。

```example
checkbox:
  label: Additions
  indeterminate: true
```

### Required, in error

`error` 绘制出错的颜色和设定 `aria-invalid`;当需要的复选框未选中时设置它。

```example
checkbox:
  label: Share usage data
  required: true
  error: true
  action clearError:
    set error: false
```

## API

<!-- API: generated from mtrl's types and <m-checkbox>'s spec in a later step. Until then these
tables are hand-written: keep them in line with the code, and add no prose restating them. -->

### 选项

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `label` | `string` | `undefined` | 标签, 将复选框命名; 点击它也可以切换 |
| `labelPosition` | `'start' \| 'end'` | `'end'` | 标签的哪个边坐着, 朝读取方向 |
| `checked` | `boolean` | `false` | 是否开始选中 |
| `indeterminate` | `boolean` | `false` | 是否开始于不确定 |
| `error` | `boolean` | `false` | 错误状态:错误大纲、容器和状态层,以及 `aria-invalid` |
| `disabled` | `boolean` | `false` | 是否开始禁用 |
| `name` | `string` | `undefined` | 输入的名称,用于表格 |
| `value` | `string` | `'on'` | 选中时提交的值 |
| `required` | `boolean` | `false` | 是否需要选择窗体 |
| `ariaLabel` | `string` | `undefined` | 在没有可见标签时可访问名称 |
| `controlLabelOnly` | `boolean` | `false` | 点数 `ariaLabel` 单是输入,不是包装 |
| `class` | `string` | `undefined` | 补充CSS类 |
| `prefix` | `string` | `'mtrl'` | CSS 类名称的前缀 |

### 方法

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `check()` / `uncheck()` / `toggle()` | 无 | `CheckboxComponent` | 改变状态, 清除不确定, 并释放 `change` 当状态发生变化时 |
| `isChecked()` | 无 | `boolean` | 是否选中 |
| `setIndeterminate(state)` | `state: boolean` | `CheckboxComponent` | 设置或清除不确定状态 |
| `setError(error)` | `error: boolean` | `CheckboxComponent` | 设置或清除错误状态 |
| `getValue()` | 无 | `boolean` | 所选状态 |
| `setValue(value)` | `value: boolean \| string` | `CheckboxComponent` | 选择或清除; 字符串 `'true'` 和 `'1'` 选择 |
| `getValueAttribute()` / `setValueAttribute(value)` | `value: string` | `string` / `CheckboxComponent` | 输入的 `value` 属性 |
| `getLabel()` / `setLabel(text)` | `text: string` | `string` / `CheckboxComponent` | 标签 |
| `enable()` / `disable()` | 无 | `CheckboxComponent` | 残疾状态 |
| `on(event, handler)` / `off(event, handler)` | `event: 'change', handler: Function` | `CheckboxComponent` | 添加或删除一个听众 |
| `destroy()` | 无 | `void` | 删除复选框 |

### 事件

| 事件 | 说明 | 数据 |
|-------|-------------|------|
| `change` | 州变了 | `{ checked, value, valueAttribute, nativeEvent? }` |

`value` 布尔,与 `getValue()`. `valueAttribute` 是输入的 `value` 属性,随表格提交。 `nativeEvent` 用户切换时是那里, 而不是方法。 web 组件是 `change` 携带 `{ checked, value, valueAttribute }`.

## 无障碍

<!-- accessibility -->

## 样式设置

```css
.mtrl-checkbox { }                 /* the root */
.mtrl-checkbox--indeterminate, .mtrl-checkbox--error, .mtrl-checkbox--disabled { }
.mtrl-checkbox--label-start, .mtrl-checkbox--label-end { }
.mtrl-checkbox__input { }          /* the native input, over the whole checkbox */
.mtrl-checkbox__icon { }           /* the box; ::before is the state layer, ::after the dash */
.mtrl-checkbox__label { }
```

## 尺寸规格

从m3.material.io复选框的规格,然后是Confose的 `CheckboxTokens`.

| 属性 | 值 |
|-----------|-------|
| 框中显示 | 18dp, 2dp corner, 2dp outline |
| 未选中 | 没有填满 `on-surface-variant` 大纲(`on-surface` ) 盘旋、集中和新闻) |
| 选定和不确定 | `primary` 集装箱, `on-primary` 检查或破折号 |
| 错误 | `error` 轮廓和容器, `on-error` 检查 |
| 已禁用 | `on-surface` 38%的轮廓或容器, `surface` 检查和破折叠 |
| 状态层 | 40dp circle: `on-surface` 当他们未被选取的时候, `primary` ; 媒体会选择它导致的状态的颜色 |
| 触摸目标 | 48dp |
| 标签 | 体型大, `on-surface`,从框中取出 12 dp |
| 动议 | 检查时会利用默认的空间弹簧,然后立即离开 |