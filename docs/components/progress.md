---
created: 2026-09-21
updated: 2026-09-30
status: published
---

# 进度指示器

进度指标显示进程已实现多少程度,例如上传,或者当长度未知时运行。 **线性** 或 **圆形**, **确定** 或
**不确定**,其积极指标是 **平面** 或 **华维**。参见 [M3 进展指标准则](https://m3.material.io/components/progress-indicators/overview).

## 用法

`ariaLabel` 说正在进展中。

```example
progress:
  value: 40
  ariaLabel: Uploading photo
```

## 示例

### Circular, indeterminate

`indeterminate` 显示没有值的活动。循环指示符是40px,当wavy时为48px; `size` sets it, from 24 to 240.

```example
progress:
  variant: circular
  indeterminate: true
  ariaLabel: Loading messages
```

### Wavy and thick

`shape: 'wavy'` 绘制活动指示器为一波,它使起始和结尾相近的平地。 `thickness` 为 `thin` (4px), `thick` 8px)或多位像素.

```example
progress:
  shape: wavy
  thickness: thick
  value: 60
  ariaLabel: Installing update
```

### 设置值

动作设定了值,该值的动画超过500毫秒; `setValue(value, false)` 跳跃。超出范围的值被夹住到 `0` 或 `max`,这就是所绘制、宣布、贴上标签和排放的值。

```example
progress:
  value: 30
  buffer: 60
  ariaLabel: Streaming video
  action advance:
    set value: 75
```

`buffer` 绘制线性值之前的多少, 以及流媒体。 `showLabel` 显示该指标旁的百分比,以及 `labelFormatter` 写得不同

## API

<!-- API: generated from mtrl's types and <m-progress>'s spec in a later step. Until then these
tables are hand-written: keep them in line with the code, and add no prose restating them. -->

### 选项

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `variant` | `'linear' \| 'circular'` | `'linear'` | 指标的形式 |
| `value` | `number` | `0` | The value, from 0 to `max` |
| `max` | `number` | `100` | 完成时的值 |
| `buffer` | `number` | `0` | 线性指标的缓冲值 |
| `indeterminate` | `boolean` | `false` | 无值的活动 |
| `shape` | `'flat' \| 'wavy'` | `'flat'` | 平面或花纹活性指标 |
| `thickness` | `'thin' \| 'thick' \| number` | `'thin'` | 4px, 8px, 或若干像素 |
| `size` | `number` | `40`, `48` 当摇摆时 | 圆形指示器的直径,从24到240 |
| `showStopIndicator` | `boolean` | `true` | 确定线性轨道的末端点 |
| `showLabel` | `boolean` | `false` | 将值显示为标签 |
| `labelFormatter` | `(value, max) => string` | 百分比 | 写入标签 |
| `ariaLabel` | `string` | `'Loading'` | 正在发生什么 |
| `disabled` | `boolean` | `false` | 是否开始禁用 |
| `class` | `string` | `undefined` | 补充CSS类 |
| `prefix` | `string` | `'mtrl'` | CSS 类名称的前缀 |

### 方法

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `getValue()` / `setValue(value, animate?)` | `value: number, animate?: boolean` | `number` / `ProgressComponent` | 价值; `animate` 为 `true` 默认 |
| `getMax()` | 无 | `number` | 最大值 |
| `getBuffer()` / `setBuffer(value)` | `value: number` | `number` / `ProgressComponent` | 缓冲值 |
| `isIndeterminate()` / `setIndeterminate(indeterminate)` | `indeterminate: boolean` | `boolean` / `ProgressComponent` | 是否不确定 |
| `getShape()` / `setShape(shape)` | `shape: 'flat' \| 'wavy'` | `string` / `ProgressComponent` | 形状 |
| `getThickness()` / `setThickness(thickness)` | `thickness: 'thin' \| 'thick' \| number` | `number` / `ProgressComponent` | 厚度, 以像素表示 |
| `getSize()` / `setSize(size)` | `size: number` | `number \| undefined` / `ProgressComponent` | 圆形指示器的直径 |
| `showLabel()` / `hideLabel()` | 无 | `ProgressComponent` | 标签 |
| `setLabelFormatter(formatter)` | `formatter: (value, max) => string` | `ProgressComponent` | 标签是如何写成的 |
| `show()` / `hide()` / `isVisible()` | 无 | `ProgressComponent` / `boolean` | 显示或隐藏; 隐藏,它停止动画 |
| `enable()` / `disable()` / `isDisabled()` | 无 | `ProgressComponent` / `boolean` | 残疾状态,与 `aria-disabled`,设置相同的创建方式 |
| `painted()` | 无 | `Promise<void>` | 确定一旦它被绘制 |
| `on(event, handler)` / `off(event, handler)` | `event: 'change' \| 'complete', handler: Function` | `ProgressComponent` | 添加或删除一个听众 |
| `addClass(...classes)` | `...classes: string[]` | `ProgressComponent` | 添加 CSS 类 |
| `destroy()` | 无 | `void` | 停止动画并删除它 |

### 事件

| 事件 | 说明 | 数据 |
|-------|-------------|------|
| `change` | 数值已设定 | `{ value, max }` |
| `complete` | 达到的值 `max`:动画之后,或者一次没有 | `{ value, max }` |

网络组件不发送事件:其 `value` 和 `indeterminate` 属性是活态,其属性是第一个。

## 无障碍

<!-- accessibility -->

## 样式设置

指标取自于一个画布,以主题的颜色表示: `--mtrl-sys-color-primary`,音轨输入 `--mtrl-sys-color-secondary-container`。当主题改变时,它们会被再次读取。

```css
.mtrl-progress, .mtrl-progress--linear, .mtrl-progress--circular { }
.mtrl-progress--indeterminate, .mtrl-progress--disabled { }
.mtrl-progress__canvas, .mtrl-progress__label { }
```

## 尺寸规格

| 属性 | 值 |
|-----------|-------|
| 音轨 | 4dp thin, 8dp thick; `secondary-container` |
| 积极指标 | `primary`圆顶 |
| 指标与轨道之间的差距 | 4dp |
| 停止指示器 | 4dp, `primary` |
| 圆 型 | 卷起时40分,48分 |
| 挥出 | 线性指标上3dp振幅和40dp波长(20dp不确定);40dp圆上1.6dp和15dp,以大小缩放 |
| 价值变化 | 500ms, linear |
| 标签 | 标签中, `on-surface-variant` |