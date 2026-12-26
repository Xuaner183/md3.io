---
created: 2026-09-21
updated: 2026-09-30
status: published
---

# 开关

开关打开或关闭一个设置, 立即生效: Wi- Fi, 通知, 暗主题。当选择用窗体保存后, 使用一个 [复选框](checkbox.md)。每个开关都使用一个短标签,上面写着它控制的东西。请参见 [M3 switch guidelines](https://m3.material.io/components/switch/overview).

## 用法

```example
switch:
  label: Wi-Fi
  checked: true
  on change: setWifi(checked)
```

## 示例

### Icons

M3有三个配置: 打开( 默认) 时检查控点,没有图标( Name`icon: 'none'`),以及两个州的图标,其中 `unselectedIcon` 将关闭的控件扩展为 24dp。网络组件需要 `icon`,没有 `unselectedIcon` yet.

```example
switch:
  label: Dark theme
  icon: none
```

### Supporting text

支持文本坐落在标签下并描述开关. `setSupportingText(text, true)` 显示为错误, `error` 设置有或无文本的错误状态。

```example
switch:
  label: Back up photos
  supportingText: Uses about 2 GB
  action offline:
    set supportingText: Connect to back up
```

`labelPosition: 'end'` 将标签放在开关后。

## API

<!-- API: generated from mtrl's types and <m-switch>'s spec in a later step. Until then these
tables are hand-written: keep them in line with the code, and add no prose restating them. -->

### 选项

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `label` | `string \| Node` | `undefined` | 标签, 给开关取名 |
| `labelPosition` | `'start' \| 'end'` | `'start'` | 标签的哪一边是 阅读方向 |
| `checked` | `boolean` | `false` | 开关是否启动 |
| `disabled` | `boolean` | `false` | 开关是否开始被禁用 |
| `icon` | `string` | 支票 | 选中的控点中的图标,作为 SVG 标记; `'none'` 没有图标 |
| `unselectedIcon` | `string` | `undefined` | 未选中的控点中的图标,然后会增长到 24dp |
| `supportingText` | `string` | `undefined` | 标签下文字,与开关链接 `aria-describedby` |
| `error` | `boolean` | `false` | 错误状态: 错误大纲和 `aria-invalid`,有或无支持文本 |
| `name` | `string` | `undefined` | 输入的名称,用于表格 |
| `value` | `string` | `'on'` | 打开时提交的值 |
| `required` | `boolean` | `false` | 表格是否需要打开 |
| `ariaLabel` | `string` | `undefined` | 在没有可见标签时可访问名称 |
| `controlLabelOnly` | `boolean` | `false` | 点数 `ariaLabel` 单是输入,不是包装 |
| `class` | `string` | `undefined` | 补充CSS类 |
| `prefix` | `string` | `'mtrl'` | CSS 类名称的前缀 |

### 方法

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `check()` / `uncheck()` / `toggle()` | 无 | `SwitchComponent` | 改变状态,并释放 `change` 当状态发生变化时 |
| `isChecked()` | 无 | `boolean` | 开关是否打开 |
| `getValue()` | 无 | `boolean` | 州内 |
| `setValue(value)` | `value: boolean \| string` | `SwitchComponent` | 打开或关闭; 字符串 `'true'` 和 `'1'` 打开它 |
| `getValueAttribute()` / `setValueAttribute(value)` | `value: string` | `string` / `SwitchComponent` | 输入的 `value` 属性 |
| `getLabel()` / `setLabel(text)` | `text: string` | `string` / `SwitchComponent` | 标签 |
| `setSupportingText(text, isError?)` | `text: string, isError?: boolean` | `SwitchComponent` | 支持文本, 错误为它 |
| `removeSupportingText()` | 无 | `SwitchComponent` | 删除支持文本 |
| `enable()` / `disable()` | 无 | `SwitchComponent` | 残疾状态 |
| `on(event, handler)` / `off(event, handler)` | `event: string, handler: Function` | `SwitchComponent` | 添加或删除一个听众 |
| `destroy()` | 无 | `void` | 删除开关 |

### 事件

| 事件 | 说明 | 数据 |
|-------|-------------|------|
| `change` | 州变了 | `{ checked, value, valueAttribute, nativeEvent? }` |
| `focus` / `blur` | 开关获得或失去焦点 | `FocusEvent` |

`value` 布尔,与 `getValue()`. `valueAttribute` 是输入的 `value` 属性,随表格提交。 `nativeEvent` 用户切换时是那里, 而不是方法。 web 组件是 `change` 携带 `{ checked, value, valueAttribute }`.

## 无障碍

<!-- accessibility -->

## 样式设置

```css
.mtrl-switch { }                  /* the root */
.mtrl-switch--checked, .mtrl-switch--disabled, .mtrl-switch--error { }
.mtrl-switch--label-end, .mtrl-switch--icons { }
.mtrl-switch__container, .mtrl-switch__content, .mtrl-switch__label, .mtrl-switch__helper { }
.mtrl-switch__input { }           /* the native input, over the whole switch */
.mtrl-switch__track, .mtrl-switch__thumb { }
.mtrl-switch__thumb-icon, .mtrl-switch__thumb-icon--unselected { }
```

## 尺寸规格

由m3.material.io切换光谱,再由作曲取出 `SwitchTokens`.

| 属性 | 值 |
|-----------|-------|
| 音轨 | 52 × 32dp, fully rounded, a 2dp outline |
| 处理 | 关闭16dp, 打开或带有图标的24dp, 28dp按住 |
| 图标 | 16dp; `on-primary-container` 当在, `surface-container-highest` 关闭时 |
| 关闭 | `surface-container-highest` 轨道, `outline` 大纲和处理 |
| On | `primary` 轨道, `on-primary` 手柄 |
| 互动 | 手柄转了 `on-surface-variant` (关闭)或 `primary-container` (上)悬浮,聚焦和按压,超过40dp状态层 |
| 已禁用 | 音轨 `on-surface` 12%, handle `on-surface` 38%; when on, a `surface` 手柄 |
| 标签 | `on-surface` |
| 动议 | 手柄在快空间弹簧上移动并调整大小 |