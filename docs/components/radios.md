---
created: 2026-09-21
updated: 2026-09-30
status: published
---

# 单选按钮

无线电按钮让人们从一个集合中选择一个选项,当每个选项一次可见时。 保留到五个选项或更少的选项, 垂直堆叠, 默认选择一个选项; 更多选项使用一个选项 [选择](select.md)。参见 [M3 无线电按钮准则](https://m3.material.io/components/radio-button/overview).

## 用法

```example
radios:
  name: size
  value: m
  options:
    - { value: s, label: Small }
    - { value: m, label: Medium }
    - { value: l, label: Large }
  on change: setSize(value)
```

## 示例

### In a row, one option disabled

`direction: 'horizontal'` 将选项排出一行。 选项是自己的 `disabled` 剩下的组别都可用

```example
radios:
  name: delivery
  value: standard
  direction: horizontal
  options:
    - { value: standard, label: Standard }
    - { value: express, label: Express, disabled: true }
    - { value: pickup, label: Pick up }
```

### 设置值

动作按其值选择一个选项。未知的值清除选择并释放 `change`,与 `value` `''` 和 `option` `null`.

```example
radios:
  name: size
  value: m
  options:
    - { value: s, label: Small }
    - { value: m, label: Medium }
    - { value: l, label: Large }
  action reset:
    set value: s
```

选择 `labelBefore` 把它的标签放在无线电前, 朝读取方向。

## API

<!-- API: generated from mtrl's types and <m-radios>'s spec in a later step. Until then these
tables are hand-written: keep them in line with the code, and add no prose restating them. -->

### 选项

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `name` | `string` | 所需数额 | 输入的共享名, 这使得它们成为键盘和窗体的一个组;一个空名被生成的名称所取代 |
| `options` | `RadioOptionConfig[]` | `[]` | 选择,顺序 |
| `value` | `string` | `undefined` | 所选值 |
| `direction` | `'vertical' \| 'horizontal'` | `'vertical'` | 如何提出备选方案 |
| `disabled` | `boolean` | `false` | 整个组是否开始禁用 |
| `ripple` | `boolean` | `true` | 每个电台是否有状态层 |
| `class` | `string` | `undefined` | 补充CSS类 |
| `prefix` | `string` | `'mtrl'` | CSS 类名称的前缀 |

#### Option

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `value` | `string` | 所需数额 | 选项的值 |
| `label` | `string` | 所需数额 | 它的标签; 单击它选择选项 |
| `disabled` | `boolean` | `false` | 是否禁用此选项 |
| `labelBefore` | `boolean` | `false` | 将标签置于收音机前, 朝读取方向 |

### 方法

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `getValue()` | 无 | `string \| null` | 所选值,或 `null` 当没有选择时 |
| `setValue(value)` | `value: string \| null` | `RadiosComponent` | 选择一个选项; `null`,或未知值,清除选择并发出 `change` |
| `getSelected()` | 无 | `RadioOptionConfig \| null` | 选中的选项 |
| `addOption(option)` | `option: RadioOptionConfig` | `RadiosComponent` | 添加一个选项 |
| `removeOption(value)` | `value: string` | `RadiosComponent` | 删除一个选项 |
| `enable()` / `disable()` | 无 | `RadiosComponent` | 整个集团 |
| `enableOption(value)` / `disableOption(value)` | `value: string` | `RadiosComponent` | 一个选择 |
| `on(event, handler)` / `off(event, handler)` | `event: 'change', handler: Function` | `RadiosComponent` | 添加或删除一个听众 |
| `destroy()` | 无 | `void` | 删除组合 |

### 事件

| 事件 | 说明 | 数据 |
|-------|-------------|------|
| `change` | 用户选择了选项, 或未知值清除了选中 | `{ value, option, originalEvent }` |

`originalEvent` 是一个用户选择的 DOM 事件, `undefined` 。网络组件的 `change` 携带 `{ value }`.

## 无障碍

<!-- accessibility -->

## 样式设置

```css
.mtrl-radios { }                   /* the group */
.mtrl-radios--vertical, .mtrl-radios--horizontal { }
.mtrl-radios__item { }
.mtrl-radios__input { }            /* the native radio */
.mtrl-radios__label, .mtrl-radios__label--before { }
.mtrl-radios__control { }          /* the 40dp state layer area */
.mtrl-radios__ripple { }           /* the state layer */
.mtrl-radios__circle { }           /* the ring; ::after is the dot */
.mtrl-radios__text { }
```

## 尺寸规格

从m3.material.io 无线电按钮的规格,然后是作曲的 `RadioButtonTokens`.

| 属性 | 值 |
|-----------|-------|
| 图标 | 20dp, a 2dp ring |
| 未选中 | `on-surface-variant` 环( 环)`on-surface` ) 盘旋、集中和新闻) |
| 已选中 | `primary` 戒指和10分点 `primary` 点 |
| 已禁用 | `on-surface` 38% |
| 状态层 | 40dp circle: `on-surface` 当他们未被选取的时候, `primary` ; 媒体会选择它导致的状态的颜色 |
| 项目 | 48dp tall |
| 标签 | 体 中 体 `on-surface`,8dp从控件 |
| 动议 | 快速空间泉上的点泉 |