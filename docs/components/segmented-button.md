---
created: 2026-12-03
updated: 2026-12-03
status: published
---

# 分段按钮

分块按钮将两个至五个选项并排设置:一个选项被选中,如无线电按钮所选,或任意数字,如复选框所选。用它来选择选项、切换视图或排序。请参见 [M3 分块按钮准则](https://m3.material.io/components/segmented-buttons/overview).

材料 3.17 拆解: M3 表示式推荐连接 [按钮组](button-group.md) 改为:它作为选择进入的条目保留,在 `material` 指数和 `material/elements` registry.

## 用法

工厂来自 `material/components/segmented-button`,其样式表来自 `material/styles/segmented-button`。网络组件是 `material/components/segmented-button/element`,与 `material/elements/css/segmented-button` 和 `material/elements/css/ripple`每个框架都有自己的条目, `material/react/segmented-button` 和类似。

```example
segmented-button:
  ariaLabel: Calendar view
  segments:
    - { text: Day, value: day }
    - { text: Week, value: week, selected: true }
    - { text: Month, value: month }
```

网络组件的 `change` 携带 `value`: 单选按钮中的一个字符串,多选键中的一个数组。工厂的载体 `value` 以数组方式,以 `selected` 部分和会议 `oldValue`.

## 示例

### Multi-select

`mode: 'multi'` 让人们选择任意数量的片段, 不包括任何部分。

```example
segmented-button:
  mode: multi
  ariaLabel: Price range
  segments:
    - { text: $, value: '1' }
    - { text: $$, value: '2', selected: true }
    - { text: $$$, value: '3', selected: true }
    - { text: $$$$, value: '4' }
```

### Density

`density` 为 `default`, `comfortable` 或 `compact`:40,36或32px高,只有高位会改变.

```example
segmented-button:
  density: compact
  ariaLabel: Calendar view
  segments:
    - { text: Day, value: day, selected: true }
    - { text: Week, value: week }
    - { text: Month, value: month }
```

## API

<!-- API: hand-written from material 3.17's types (dist/components/segmented-button/index.d.ts
and element.d.ts): keep them in line with the code, and add no prose restating them. -->

### 选项

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `segments` | `SegmentConfig[]` | `[]` | 部分,2至5个 |
| `mode` | `'single' \| 'multi'` | `'single'` | 选择一个段, 或任意编号 |
| `density` | `'default' \| 'comfortable' \| 'compact'` | `'default'` | 40, 36 or 32px tall |
| `disabled` | `boolean` | `false` | 禁用每个片段 |
| `ariaLabel` | `string` | — | 组合的可访问名称 |
| `ripple` | `boolean` | `true` | 媒体的波澜 |
| `class` | `string` | — | 组件元素的额外类 |
| `prefix` | `string` | `'mtrl'` | CSS 类名称的前缀 |
| `on` | `{ change }` | — | A `change` 创建时注册的收听器 |

一段时间用 `text`, `icon`, `value`, `selected`, `disabled`, `ariaLabel`, `checkmarkIcon` 和 `class`。在网络组件中,每个组件都是 `<m-segment>` 儿童为 `label` (或案文), `icon`, `value`, `selected`, `disabled` 和 `checkmark-icon`;主机需要 `mode`, `density`, `disabled`, `aria-label` 和 `value`,在多选择时以逗号分隔。

### 方法

| 成员 | 返回值 | 说明 |
|--------|---------|-------------|
| `element` | `HTMLElement` | 构成部分的要点 |
| `segments` | `Segment[]` | 各个部分,每个部分 `element`, `value`, `isSelected()`, `setSelected()`, `isDisabled()` 和 `setDisabled()` |
| `getSelected()` / `getValue()` | `Segment[]` / `string[]` | 选定部分,或其价值 |
| `select(value)` / `deselect(value)` | `SegmentedButtonComponent` | 选择或取消选择线段 |
| `enable()` / `disable()` / `isDisabled()` | `SegmentedButtonComponent` / `boolean` | 整个按钮已禁用状态 |
| `enableSegment(value)` / `disableSegment(value)` | `SegmentedButtonComponent` | 一段状态已失效 |
| `setDensity(density)` / `getDensity()` | `SegmentedButtonComponent` / `string` | 密度 |
| `on(event, handler)` / `off(event, handler)` | `SegmentedButtonComponent` | 活动 |
| `destroy()` | `void` | 删除组件 |

### 事件

| 事件 | 有效载荷 | 说明 |
|-------|---------|-------------|
| `change` | `{ selected, value, oldValue }` | 选择变更了。在网络组件中, `{ value }` |

## 无障碍

<!-- accessibility -->

## 样式设置

```css
.mtrl-segmented-button { }                   /* --mtrl-segmented-button-height, -outline-width, -icon-size */
.mtrl-segmented-button--density-comfortable, .mtrl-segmented-button--density-compact { }
.mtrl-segmented-button__segment, .mtrl-segmented-button__segment--selected { }
.mtrl-segmented-button__content, .mtrl-segmented-button__checkmark, .mtrl-segmented-button__text { }
```
