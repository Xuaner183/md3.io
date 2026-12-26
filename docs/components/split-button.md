---
created: 2026-09-21
updated: 2026-11-30
status: published
---

# 拆分按钮

拆分按钮将一个动作配以打开更多选择的按钮: 保存, 将“ 保存副本 ” 放在chevron 后面; 发送, 将“按下表发送 ” 。当一个动作是明显的默认,而其他是其变式时使用它;对于不相关的选择则使用一个 [菜单](menu.md),用于同等重量的替代品a [按钮组](button-group.md)。参见 [M3 拆分按钮准则](https://m3.material.io/components/split-button/overview).

## 用法

首键是常见的;后键打开菜单 `items`,其切夫龙在菜单打开时会翻转。

```example
split-button:
  text: Watch later
  icon: watchIcon
  trailingLabel: More watch options
  items:
    - { id: queue, text: Add to queue }
    - { id: playlist, text: Save to playlist }
  on click: watchLater()
```

选中的项目输出 `select`工厂的有效载荷有: `item`,网络组件的细节 `value`,项目 `id`.

## 示例

### Variant and size

`variant` 为 `filled`, `tonal`, `outlined` 或 `elevated`,由两个半部分共同分享,以及 `size` 运行从 `xs` 到 `xl` 打开菜单会改变状态层和形状, 绝不改变颜色。

```example
split-button:
  text: Save
  variant: tonal
  size: m
  items:
    - { id: save-as, text: Save as… }
    - { id: save-copy, text: Save a copy }
```

`setText()` 和 `setIcon()` 更改主按钮。没有 `items`,工厂只报告 启动后导按钮, `expand`, `collapse` 和 `change`,而应用程序打开任何它喜欢的。 `layer: 'top'` 在浏览器的上层显示菜单。

## API

<!-- API: generated from mtrl's types and <m-split-button>'s spec in a later step. Until then
these tables are hand-written: keep them in line with the code, and add no prose restating them. -->

### 选项

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `text` | `string` | `undefined` | 标出主按钮的标签 |
| `icon` | `string` | `undefined` | 首键图标,作为 HTML 字符串 |
| `variant` | `'filled' \| 'tonal' \| 'outlined' \| 'elevated'` | `'filled'` | 视觉风格, 由两个半部分共享 |
| `size` | `'xs' \| 's' \| 'm' \| 'l' \| 'xl'` | `'s'` | 两者的大小 |
| `chevronAlignment` | `'optical' \| 'center'` | `'optical'` | 闭合的切夫龙坐落于它的半身; `center` as in 3.16. `chevron-alignment` 网络组件。 |
| `disabled` | `boolean` | `false` | 是否两半都禁用 |
| `trailingLabel` | `string` | `'More options'` | 后缀按钮的可访问名称 |
| `ariaLabel` | `string` | `undefined` | 当主按钮的标签不够时, 其名称可以访问 |
| `groupLabel` | `string` | `undefined` | 双人可访问名称 |
| `items` | `MenuContent[]` | `undefined` | 用于打开后缀按钮的菜单项 |
| `layer` | `'top'` | `undefined` | 将菜单放在后缀按钮旁, 并显示在上层 |
| `onClick` | `(event: SplitButtonEvent) => void` | `undefined` | 键头的功能 |
| `onSelect` | `(event: SplitButtonEvent) => void` | `undefined` | 随所选项目一起调用 |
| `on` | `{ [event]: handler }` | `undefined` | 任何事件的处理者 |
| `class` | `string` | `undefined` | 补充CSS类 |
| `prefix` | `string` | `'mtrl'` | CSS 类名称的前缀 |

### 方法

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `setText(text)` / `getText()` | `text: string` | `SplitButtonComponent` / `string` | 首键的标签 |
| `setIcon(icon)` | `icon: string` | `SplitButtonComponent` | 按钮的图标 |
| `setItems(items)` / `getItems()` | `items: MenuContent[]` | `SplitButtonComponent` / `MenuContent[]` | 替换或读取后缀按钮打开的选项 |
| `expand()` / `collapse()` | 无 | `SplitButtonComponent` | 打开或关闭后缀按钮打开的内容 |
| `isExpanded()` | 无 | `boolean` | 是否打开 |
| `enable()` / `disable()` | 无 | `SplitButtonComponent` | 两者都在一起 |
| `isDisabled()` | 无 | `boolean` | 是否禁用对 |
| `on(event, handler)` / `off(event, handler)` | `event: string, handler: Function` | `SplitButtonComponent` | 添加或删除一个听众 |
| `destroy()` | 无 | `void` | 把它从页面上取出,并发布菜单 |

| 财产 | 类型 | 说明 |
|----------|------|-------------|
| `element` | `HTMLElement` | 持有两半的组 |
| `leadingElement` | `HTMLButtonElement` | 首键 |
| `trailingElement` | `HTMLButtonElement` | 后缀按钮 |

### 事件

| 事件 | 说明 | 数据 |
|-------|-------------|------|
| `click` | 启动主按钮 | `{ splitButton, expanded, originalEvent }` |
| `expand` / `collapse` | 后缀按钮打开或关闭其选择 | `{ splitButton, expanded, originalEvent }` |
| `change` | 两者之一,与新州相接 | `{ splitButton, expanded, originalEvent }` |
| `select` | 选择了菜单项 | `{ splitButton, expanded, originalEvent, item }` |

网络组件的 `select` 携带 `{ value }`; 其编号 `click` 是个主要按钮。

## 无障碍

<!-- accessibility -->

## 样式设置

拆分按钮沿用普通按钮的配色。悬停时，填充和色调按钮的两部分保持平齐，形成一个整体。浮起按钮则保留阴影。

```css
.mtrl-split-button { }
.mtrl-split-button--filled, .mtrl-split-button--xl, .mtrl-split-button--expanded { }
.mtrl-split-button__leading, .mtrl-split-button__trailing, .mtrl-split-button__chevron { }

.toolbar .mtrl-split-button {
  --mtrl-split-button-inner-shape: 8px;          /* where the halves meet */
  --mtrl-split-button-inner-shape-active: 12px;  /* the same, hovered or pressed */
}
```

## 尺寸规格

从M3分拆按钮符,以 Dp为单位.

| 尺寸 | 高度 | 铅接接接 | 跟踪粘贴 | 雪佛龙 | 内角 | 内角, 活动 |
|------|--------|-----------------|------------------|---------|--------------|----------------------|
| `xs` | 32 | 12 / 10 | 13 | 22 | 4 | 8 |
| `s` | 40 | 16 / 12 | 13 | 22 | 4 | 12 |
| `m` | 56 | 24 / 24 | 15 | 26 | 8 | 12 |
| `l` | 96 | 48 / 48 | 29 | 38 | 12 | 20 |
| `xl` | 136 | 64 / 64 | 43 | 50 | 16 | 20 |

半角相隔2dp,外角为一通通药,主按钮至少宽48dp. 休养的内角从"活"字去去去去去相去相去相相去相去去相去而相去相去. `m`, `l` 和 `xl` 4,8和12dp),在一整粒药丸外读作正方; `--mtrl-split-button-inner-shape` 菜单关闭时, 切夫龙坐落在中间1到6dp,因此它看起来在两个形状不同的端之间; 打开,它中心并转出180度。