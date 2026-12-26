---
created: 2026-09-21
updated: 2026-12-14
status: published
---

# 滑动条

滑动器让人们沿着一个音轨选择一个值,或者一个数值范围:一个音量,亮度,一个价格范围. M3有: **标准**, **居中** (从中点算起,每方值为零)和 **范围** (两个手柄) [M3 sliders guidelines](https://m3.material.io/components/sliders/overview).

## 用法

`input` 值移动时点火, `change` 一旦互动结束。

```example
slider:
  label: Volume
  value: 40
  on change: setSystemVolume(value)
```

## 示例

### Discrete steps

与 `step`手柄会按到台阶上; `ticks` 标记赛道上的每个。

```example
slider:
  label: Brightness
  min: 0
  max: 10
  step: 1
  ticks: true
  value: 6
```

### Baseline volume

选择 `variant="baseline"` 。大小控制适用于表达式滑动器。

<div class="catalog-visual catalog-visual--slider property-stage">
  <div class="property-slider">
    <m-slider variant="baseline" aria-label="Volume" min="0" max="100" value="40" step="10" ticks show-value></m-slider>
  </div>
</div>

```example
slider:
  variant: baseline
  label: Volume
  min: 0
  max: 100
  value: 40
  step: 10
  ticks: true
  showValue: true
```

### A range

`range` 添加第二个手柄,其价值为 `secondValue`把手永远不能交叉

```example
slider:
  label: Price
  range: true
  min: 0
  max: 1000
  step: 10
  value: 100
  secondValue: 500
  on change: setPriceRange(value, secondValue)
```

### 设置值

动作设定值; 超出范围,它被夹入 `min` 或 `max`.

```example
slider:
  label: Volume
  value: 40
  action mute:
    set value: 0
```

`centered: true` 填补轨道的中点。 `orientation: 'vertical'` 把它从CSS高度上拉起 `insetIcon` 在标准滑动器的轨迹中以大小放入图标 `M`, `L` 或 `XL`.

## API

<!-- API: generated from mtrl's types and <m-slider>'s spec in a later step. Until then these
tables are hand-written: keep them in line with the code, and add no prose restating them. -->

### 选项

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `min` | `number` | `0` | 滑动器最小值 |
| `max` | `number` | `100` | 滑动的最大值 |
| `value` | `number` | `0` | 滑动器的初始值 |
| `secondValue` | `number` | `undefined` | 射程滑动器的二次值 |
| `step` | `number` | `1` | 离散滑动器的步长 |
| `disabled` | `boolean` | `false` | 滑动器是否最初被禁用 |
| `color` | `'primary' \| 'secondary' \| 'tertiary' \| 'error'` | `'primary'` | 滑动器的颜色变体 |
| `size` | `'XS' \| 'S' \| 'M' \| 'L' \| 'XL' \| number` | `'XS'` | 大小变体(XS=16px,S=24px,M=40px,L=56px,XL=96px,或自定义像素) . |
| `ticks` | `boolean` | `false` | 是否显示勾选标记 |
| `tickLabels` | `string[] \| Record<number, string>` | `undefined` | 勾选对象的自定义标签 |
| `valueFormatter` | `function` | `(value) => value.toString()` | 格式化标签中显示的值 |
| `showValue` | `boolean` | `true` | 是否在拖曳时显示当前值 |
| `snapToSteps` | `boolean` | `true` | 拖曳时是否按下步骤 |
| `range` | `boolean` | `false` | 滑动器是否是范围滑动器(两个手柄) |
| `centered` | `boolean` | `false` | 滑动器是否居中(从中心移动的音轨) |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | 垂直滑动器从它的 CSS 高度取出长度 |
| `topToBottom` | `boolean` | `false` | 垂直滑动器在顶部而不是底部最小值 |
| `insetIcon` | `string` | `undefined` | 音轨内部图标的 SVG 标记: M、 L 和XL 的标准滑动器 |
| `insetIconAtMin` | `string` | `undefined` | 最小值显示的套接字图标,如音量的哑声 |
| `label` | `string` | `undefined` | 滑动器标签文字 |
| `controlLabelOnly` | `boolean` | `false` | 点数 `ariaLabel` 单靠手柄,不靠包装 |
| `labelPosition` | `'start' \| 'end'` | `'start'` | 标签的位置 |
| `icon` | `string` | `undefined` | 以滑动器显示的图标 |
| `iconPosition` | `'start' \| 'end'` | `'start'` | 图标的位置 |
| `class` | `string` | `undefined` | 补充CSS类 |
| `prefix` | `string` | `'mtrl'` | CSS 类名称的前缀 |

### 方法

#### 值相关方法

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `getValue()` | 无 | `number` | 获得当前滑动器值 |
| `setValue(value, triggerEvent?)` | `value: number, triggerEvent?: boolean` | `SliderComponent` | 设置滑动器值 |
| `getSecondValue()` | 无 | `number \| null` | 获取二次滑动器值( 仅范围滑动器) |
| `setSecondValue(value, triggerEvent?)` | `value: number, triggerEvent?: boolean` | `SliderComponent` | 设置二次滑动器值 |

#### Range Methods

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `getMin()` | 无 | `number` | 获得最小滑动值 |
| `setMin(min)` | `min: number` | `SliderComponent` | 设置最小滑动值 |
| `getMax()` | 无 | `number` | 获得最大滑动值 |
| `setMax(max)` | `max: number` | `SliderComponent` | 设置最大滑动值 |
| `getStep()` | 无 | `number` | 获取滑动步长 |
| `setStep(step)` | `step: number` | `SliderComponent` | 设置滑动步长 |

#### 状态方法

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `enable()` | 无 | `SliderComponent` | 启用滑动器 |
| `disable()` | 无 | `SliderComponent` | 禁用滑动器 |
| `isDisabled()` | 无 | `boolean` | 检查滑动器是否被禁用 |

#### Appearance Methods

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `setColor(color)` | `color: 'primary' \| 'secondary' \| 'tertiary' \| 'error'` | `SliderComponent` | 设置滑动器颜色 |
| `getColor()` | 无 | `string` | 获得当前滑动器颜色 |
| `setSize(size)` | `size: 'XS' \| 'S' \| 'M' \| 'L' \| 'XL' \| number` | `SliderComponent` | 设置滑动器大小 |
| `getSize()` | 无 | `SliderSize` | 获得设定的大小: 大小名称, 或轨道高度,像素 |
| `showTicks(show)` | `show: boolean` | `SliderComponent` | 显示或隐藏勾选标记 |
| `showCurrentValue(show)` | `show: boolean` | `SliderComponent` | 在交互过程中显示或隐藏值泡 |

#### Label and Icon Methods

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `setLabel(text)` | `text: string` | `SliderComponent` | 设置标签文本 |
| `getLabel()` | 无 | `string` | 获取标签文本 |
| `setInsetIcon(icon, atMin?)` | `icon: string, atMin?: string` | `SliderComponent` | 设置设置图标, 并选择最小的图标; `''` 把它取出来 |
| `setIcon(iconHtml)` | `iconHtml: string` | `SliderComponent` | 设置图标 HTML |
| `getIcon()` | 无 | `string` | 获取图标 HTML |

#### 事件方法

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `on(event, handler)` | `event: string, handler: Function` | `SliderComponent` | 添加事件听众 |
| `off(event, handler)` | `event: string, handler: Function` | `SliderComponent` | 删除事件收听器 |

#### 生命周期方法

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `destroy()` | 无 | `void` | 销毁滑动组件并清理资源 |

### 事件

| 事件 | 说明 | 数据 |
|-------|-------------|------|
| `change` | 当滑动器值变化和交互完成时起火 | `{ value: number, secondValue: number \| null }` |
| `input` | 拖曳时随值变化而起火 | `{ value: number, secondValue: number \| null }` |
| `focus` | 当滑动手柄收到焦点时起火 | `{ value: number, secondValue: number \| null }` |
| `blur` | 当滑动手柄失去焦点时起火 | `{ value: number, secondValue: number \| null }` |
| `start` | 交互开始时起火( 向下移动, 触摸开始) | `{ value: number, secondValue: number \| null }` |
| `end` | 交互结束时起火( 上下调, 触摸结束) | `{ value: number, secondValue: number \| null }` |

每个滑动事件都带有相同的对象: `{ slider, value, secondValue, originalEvent, preventDefault, defaultPrevented }`。网络组件的 `input` 和 `change` 携带 `{ value }`,以及 `secondValue` 在一个范围。

## 无障碍

<!-- accessibility -->

## 样式设置

自定义属性设置了一滑轮的颜色,在厂房和网络组件中都是;类是厂房的,在网络组件的阴影根内.

```css
.volume {
  --mtrl-slider-color: #006a6a;            /* active track, handle, stops */
  --mtrl-slider-container-color: #cce8e7;  /* inactive track, ticks on the active track */
  --mtrl-slider-on-color: #ffffff;         /* ticks on the active track only */
}

.mtrl-slider { }
.mtrl-slider__label, .mtrl-slider__icon, .mtrl-slider__container, .mtrl-slider__track { }
.mtrl-slider__segment, .mtrl-slider__segment--active, .mtrl-slider__ticks, .mtrl-slider__dot { }
.mtrl-slider__handle, .mtrl-slider__handle--focused, .mtrl-slider__value, .mtrl-slider__inset-icon { }
.mtrl-slider--range, .mtrl-slider--vertical, .mtrl-slider--disabled { }
.mtrl-slider--dragging, .mtrl-slider--settling { }
```

## 尺寸规格

| 尺寸 | 音轨 | 处理 | 外角( 外角 ) |
|------|-------|--------|---------------|
| `XS` (默认) | 16dp | 44dp | 8dp |
| `S` | 24dp | 44dp | 8dp |
| `M` | 40dp | 52dp | 12dp |
| `L` | 56dp | 68dp | 16dp |
| `XL` | 96dp | 108dp | 28dp |

手柄宽为4dp,按下或聚焦时为2dp,有6dp的缺口通向音轨;内角为2dp. 值指示器为48×44dp,超出手柄的为12dp. 数值变化不跟随指针在M3表达默认空间相位弹簧上落地.