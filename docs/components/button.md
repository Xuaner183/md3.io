---
created: 2026-09-21
updated: 2026-11-19
status: published
---

# 按钮

点击按钮即可执行保存、发送或加入购物车等操作。M3 提供五种按钮，按强调程度从高到低依次为**填充**、**色调**、**浮起**、**描边**和**文本**按钮。主要操作通常使用填充按钮。参阅 [M3 按钮指南](https://m3.material.io/components/buttons/overview)。

## 用法

```example
button:
  text: Save
  on click: save()
```

## 示例

### 强调程度、尺寸与形状

用 `variant` 设置强调程度，`size` 支持从 `xs` 到 `xl` 的尺寸。将 `shape` 设为 `round` 可显示胶囊形按钮，设为 `square` 则使用与尺寸相匹配的圆角矩形。

```example
button:
  text: Discard
  variant: outlined
  size: m
  shape: square
```

### 添加图标

图标可与文字搭配，也可单独使用。仅显示图标时，请用 `ariaLabel` 指明操作名称。

```example
button:
  text: Add to cart
  variant: tonal
  icon: addIcon
```

### 操作期间禁用按钮

点击后更改按钮文字，并将 `disabled` 设为真。

```example
button:
  text: Send
  on click: sending()
  action sending:
    set text: Sending
    set disabled: true
```

工厂函数支持在图标位置显示进度（`progress`、`setProgress()`、`setLoading()`），Web 组件暂不支持。设置 `loading: true` 后，按钮一开始就会显示加载状态，服务端渲染时也一样。`setLoading(true)` 会立即禁用按钮，无需等待进度模块加载完成。通过 `progress` 可访问按需创建的进度实例，并用公开 API 控制指示器。精简样式表 `material/styles/button-filled-small-round` 仅适用于 `variant: 'filled'`、`size: 's'` 且 `shape: 'round'` 的按钮。其他配置或运行时修改样式时，请使用 `material/styles/button`。

## API

<!-- API: generated from mtrl's types and <m-button>'s spec in a later step. Until then these
tables are hand-written: keep them in line with the code, and add no prose restating them. -->

### 选项

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `variant` | `string` | `'filled'` | 按钮样式（填充、描边、文本、浮起、色调） |
| `size` | `string` | `'s'` | 按钮大小( xs, s,m, l, xl) |
| `shape` | `string` | `'round'` | 按钮形状（胶囊形、圆角矩形） |
| `disabled` | `boolean` | `false` | 按钮是否最初被禁用 |
| `text` | `string` | `undefined` | 按钮内显示的文本内容 |
| `icon` | `string` | `undefined` | 按钮图标的 HTML 内容( 典型的 SVG) |
| `iconSize` | `string` | `undefined` | 接受此选项，但不会生效。该值会附加到 CSS 类名中（`mtrl-icon--<value>`)而不是用作长度,样式表没有定义这样的修改符,所以没有效果。从您自己的 CSS 中大小图标,或者缩放 SVG 本身 |
| `class` | `string` | `undefined` | 添加到按钮中的 CSS 类 |
| `value` | `string` | `undefined` | 按键值属性 |
| `type` | `string` | `'button'` | 按键类型属性( 按钮、 提交、 重置) |
| `ripple` | `boolean` | `true` | 是否一个平面显示波纹, 即按下状态层( 0. 10)如在 Compose;没有它, 静态的 0.10 层显示平面 |
| `prefix` | `string` | `'mtrl'` | CSS 类名称的前缀 |
| `rippleConfig` | `{ duration? }` | `undefined` | 何时,以ms计,一个被放出波段的停留时间被移除:波是0.10按住的状态层,由样式表绘制 |
| `ariaLabel` | `string` | `undefined` | ARIA 标签,用于访问(对图标按钮很重要) |
| `progress` | `boolean\|object` | `undefined` | 进度指标配置 |
| `showProgress` | `boolean` | `false` | 是否初始显示进度 |
| `loading` | `boolean` | `false` | 创建按钮繁忙: 装入状态从开始显示, 包括服务器上发送的按钮 |

### 方法

#### 值相关方法

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `getValue()` | 无 | `string` | 获取按钮当前值属性 |
| `setValue(value)` | `value: string` | `ButtonComponent` | 设置按钮的值属性 |

#### 状态方法

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `enable()` | 无 | `ButtonComponent` | 启用按钮, 使其具有交互性 |
| `disable()` | 无 | `ButtonComponent` | 禁用按钮,使其不互动 |
| `setActive(active)` | `active: boolean` | `ButtonComponent` | 设置按钮的活性状态(例如,当一个相关的菜单打开时) |

#### 变体方法

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `setVariant(variant)` | `variant: string` | `ButtonComponent` | 更改按钮的视觉样式变体 |
| `getVariant()` | 无 | `string` | 获取按钮当前变体 |

#### 尺寸方法

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `setSize(size)` | `size: string` | `ButtonComponent` | 设置按钮大小( xs, s,m, l, xl) |
| `getSize()` | 无 | `string` | 获取当前按钮大小 |

#### 形状方法

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `setShape(shape)` | `shape: string` | `ButtonComponent` | 设置按钮的形状( 圆形, 平方形) |
| `getShape()` | 无 | `string` | 获取当前按钮的形状 |

#### 内容方法

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `setText(content)` | `content: string` | `ButtonComponent` | 设置按钮的文本内容 |
| `getText()` | 无 | `string` | 获取当前文本内容 |
| `setIcon(icon)` | `icon: string` | `ButtonComponent` | 设置按钮的图标 HTML 内容( 空字符串去除图标) |
| `getIcon()` | 无 | `string` | 获取按钮当前图标 HTML 内容 |
| `hasIcon()` | 无 | `boolean` | 检查按钮是否有图标 |
| `setAriaLabel(label)` | `label: string` | `ButtonComponent` | 设置按钮的 aria- 标签属性以获取 |

#### 进度方法（需配置进度指示器）

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `showProgress()` | 无 | `Promise<ButtonComponent>` | 显示进度指标 |
| `showProgressSync()` | 无 | `ButtonComponent` | 同步显示进度指示器 |
| `hideProgress()` | 无 | `Promise<ButtonComponent>` | 隐藏进度指示器 |
| `hideProgressSync()` | 无 | `ButtonComponent` | 同步隐藏进度指示器 |
| `setProgress(value)` | `value: number` | `Promise<ButtonComponent>` | 设置进度值 (0- 100) |
| `setProgressSync(value)` | `value: number` | `ButtonComponent` | 同步设置进度值 |
| `setIndeterminate(indeterminate)` | `indeterminate: boolean` | `Promise<ButtonComponent>` | 设置不确定模式 |
| `setIndeterminateSync(indeterminate)` | `indeterminate: boolean` | `ButtonComponent` | 同步设置不确定模式 |
| `setLoading(loading, text?)` | `loading: boolean, text?: string` | `Promise<ButtonComponent>` | 显示进度和 **禁用( D)** 按钮; 恢复上一个文本 `false` 除非给出了新文本 |
| `setLoadingSync(loading, text?)` | `loading: boolean, text?: string` | `ButtonComponent` | 同样的,不等待懒惰的进取 |

#### 事件方法

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `on(event, handler)` | `event: string, handler: Function` | `ButtonComponent` | 添加事件听众 |
| `off(event, handler)` | `event: string, handler: Function` | `ButtonComponent` | 删除事件收听器 |

#### 样式方法

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `addClass(...classes)` | `...classes: string[]` | `ButtonComponent` | 将 CSS 类添加到按钮元素 |

#### 生命周期方法

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `destroy()` | 无 | `void` | 销毁按钮组件并清理资源 |

### 事件

| 事件 | 说明 | 数据 |
|-------|-------------|------|
| `click` | 单击按钮时起火 | `{ event, element, originalEvent }` |
| `focus` | 按钮收到焦点时起火 | `{ event, element, originalEvent }` |
| `blur` | 按钮失去焦点时起火 | `{ event, element, originalEvent }` |

`event` 和 `originalEvent` 同一 DOM 事件; `element` 是按钮元素。在按钮被禁用时,不调用处理器。

## 无障碍

<!-- accessibility -->

## 样式设置

CSS 自定义属性对工厂函数创建的按钮和 Web 组件均生效。以下类名适用于工厂函数创建的按钮，在 Web 组件中则位于影子 DOM 内部。

```css
.mtrl-button { }
.mtrl-button--filled, .mtrl-button--tonal, .mtrl-button--elevated,
.mtrl-button--outlined, .mtrl-button--text { }
.mtrl-button--xs, .mtrl-button--s, .mtrl-button--m, .mtrl-button--l, .mtrl-button--xl { }
.mtrl-button--square { }
.mtrl-button__icon, .mtrl-button__text { }
.mtrl-button--progress, .mtrl-button__progress { }

.checkout {
  --mtrl-button-shape: 8px;  /* the corner radius */
}
```

## 尺寸规格

| 尺寸 | 高度 |
|------|--------|
| `xs` | 32dp |
| `s` (默认) | 40dp |
| `m` | 56dp |
| `l` | 96dp |
| `xl` | 136dp |