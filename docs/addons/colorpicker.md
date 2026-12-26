---
created: 2026-09-21
updated: 2026-11-21
status: published
---

# 取色器

取色器让人们选择一种颜色:在饱和和和亮度的区域,在一发出六分之差的滑动器上,用六分之值,从手表或滴眼器取出. M3没有取色器组件;这个部件由M3部分(a)来构建. [文本字段](text-field.md),一个 [图标按钮](icon-button.md)和 [M3 color system](https://m3.material.io/styles/color/system/overview).

从 **material-addons**. 取色器只使用工厂; Avatar, Skeleton和Stepper 的网络组件在 3. 2. 0 中也有, Anquin在 3.3. 0 中增加了一个。这些实例使用香草厂,它在任何框架里都有效 。

## 用法

`change` 一旦作出选择,给予六分法值; `input` 一边给它,一边指针拖走。

```example
colorpicker:
  value: "#6750a4"
  swatches: ["#6750a4", "#625b71", "#7d5260", "#b3261e"]
```

```javascript continued
picker.on('change', (color) => saveColor(String(color)));
```

## 示例

### Opacity

`showOpacity` 增加不透明滑动器; `getOpacity()` 读取,从0到1,六分值保持不透明。

```example
colorpicker:
  value: "#006a6a"
  showOpacity: true
  opacity: 0.8
```

### Compact

`size` 为 `s`, `m` 或 `l` (200, 280 or 360px wide), and `density: 'compact'` 清除了空白。

```example
colorpicker:
  value: "#7d5260"
  size: s
  density: compact
  showInput: false
  showPreview: false
```

### Swatches only

```example
colorpicker:
  value: "#b3261e"
  showArea: false
  showHue: false
  showInput: false
  showPreview: false
  swatches: ["#b3261e", "#7d5260", "#625b71", "#6750a4", "#006a6a"]
```

`variant: 'dropdown'` 或 `'dialog'` 从一个取出器打开 `trigger` 元素,并关闭 `Escape`,外部单击,或选择监视器,除非 `closeOnSelect: false`。滴眼器使用浏览器的 EyeDropper ,或样本 `imageSource`; `pickColor()` 启动它。

## API

<!-- API: generated from material-addons' types in a later step. Until then these tables are
hand-written: keep them in line with the code, and add no prose restating them. -->

### 选项

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `value` | `string` | `'#ff0000'` | 颜色,以六进制 |
| `variant` | `'inline' \| 'dropdown' \| 'dialog'` | `'inline'` | 在页面中,或打开自 `trigger` |
| `trigger` | `HTMLElement` | `undefined` | 打开一个下拉或对话框的拾取器 |
| `closeOnSelect` | `boolean` | `true` | 选择一个 swatch 关闭一个下拉或对话框拾取器 |
| `showArea` / `showHue` | `boolean` | `true` | 饱和和和亮度区域, 闪光滑动 |
| `showOpacity` | `boolean` | `false` | 透明度滑动器 |
| `opacity` | `number` | `1` | The opacity, from 0 to 1 |
| `showInput` / `showPreview` / `showSwatches` | `boolean` | `true` | 十六进制字段、预览和表 |
| `inputLabel` | `string` | `'Hex'` | 十六进制字段的标签 |
| `swatches` | `string[] \| ColorSwatch[]` | `[]` | 要选择的颜色; a `ColorSwatch` 为 `{ color, label?, selected? }` |
| `maxSwatches` | `number` | `8` | 有多少表它保持 |
| `swatchSize` | `number` | `32` | 显示像素大小的监视器; 24、32和40是预设 |
| `size` | `'s' \| 'm' \| 'l'` | `'m'` | 200, 280 or 360px wide |
| `density` | `'default' \| 'compact'` | `'default'` | 其各部分之间的差距 |
| `showPipette` | `boolean` | 支持的 | 双眼滴入器,默认情况下与浏览器的“双眼滴出器”或“双眼滴入”一起显示 `imageSource` |
| `imageSource` | `HTMLImageElement \| string \| null` | `undefined` | 一个没有 EyeDropper 的图像样本 |
| `disabled` | `boolean` | `false` | 是否开始禁用 |
| `onChange` / `onInput` | `(color: string) => void` | `undefined` | 以六进制值调用 |
| `onPipetteStart` / `onPipetteEnd` | `() => void` / `(color: string \| null) => void` | `undefined` | 被叫作"滴眼机始末" |
| `class` | `string` | `undefined` | 补充CSS类 |
| `prefix` | `string` | `'mtrl'` | CSS 类名称的前缀 |

### 方法

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `getValue()` / `setValue(color)` | `color: string` | `string` / `ColorPickerComponent` | 颜色,以六进制 |
| `getHSV()` / `setHSV(hsv)` | `hsv: { h, s, v }` | `HSVColor` / `ColorPickerComponent` | HSV中的颜色: 呼喊 0到 360,其他的 0到 100 |
| `getRGB()` / `setRGB(rgb)` | `rgb: { r, g, b }` | `RGBColor` / `ColorPickerComponent` | RGB 中的颜色, 0到 255 |
| `getOpacity()` / `setOpacity(opacity)` | `opacity: number` | `number` / `ColorPickerComponent` | The opacity, from 0 to 1 |
| `getSwatches()` / `setSwatches(swatches)` | `swatches: string[] \| ColorSwatch[]` | `ColorSwatch[]` / `ColorPickerComponent` | 手表 手表 脚表 |
| `addSwatch(color, label?)` / `removeSwatch(color)` / `clearSwatches()` | `color: string, label?: string` | `ColorPickerComponent` | 更改表 |
| `open()` / `close()` / `toggle()` / `isOpen()` | 无 | `ColorPickerComponent` / `boolean` | 滴入或对话框拾取器状态; 内置的状态总是打开 |
| `pickColor()` | 无 | `Promise<string \| null>` | 启动滴眼机; `null` 取消时 |
| `setImageSource(source)` / `isSampling()` | `source: HTMLImageElement \| string \| null` | `ColorPickerComponent` / `boolean` | 样本的图像, 是否是样本 |
| `enable()` / `disable()` / `isDisabled()` | 无 | `ColorPickerComponent` / `boolean` | 残疾状态 |
| `on(event, handler)` / `off(event, handler)` | `event: string, handler: Function` | `ColorPickerComponent` | 添加或删除一个听众 |
| `destroy()` | 无 | `void` | 把它删除 |

转换( :`hexToRgb`, `rgbToHex`, `hexToHsv`, `hsvToHex`, `hsvToRgb`, `rgbToHsv`, `isValidHex`, `normalizeHex`, `getContrastColor`)从 `material-addons` too.

### 事件

| 事件 | 说明 | 数据 |
|-------|-------------|------|
| `change` | 选择了颜色 | 十六进制值 |
| `input` | 指针拖动时颜色会改变 | 十六进制值 |
| `swatchSelect` | 选择了一块表 | 颜色 |
| `swatchesChange` | 手表变了 | `ColorSwatch[]` |
| `open` / `close` | 打开或关闭的下拉或对话框拾取器 | 无 |

## 无障碍

- 闪光和不透明滑动器是 `slider`s,被命名为"Hue"和"Opaceity". `Tab` 重点;
  箭头将箭头一动一动,十动一动 `Shift`,以及 `Home` 和 `End` 要么到哪一边
- 饱和和亮度区域只取指针:六分位是键盘的
  一种颜色。
- 手表是按钮,由它们命名 `label` 作为工具提示; 给每个监视符一个标签。
- `Escape` 关闭一个滴入或对话框拾取器,并取消滴出眼球。

## 样式设置

```css
.mtrl-colorpicker, .mtrl-colorpicker--inline, .mtrl-colorpicker--dropdown, .mtrl-colorpicker--dialog { }
.mtrl-colorpicker--compact, .mtrl-colorpicker--disabled, .mtrl-colorpicker--dragging, .mtrl-colorpicker--open { }
.mtrl-colorpicker__area, .mtrl-colorpicker__area-handle { }
.mtrl-colorpicker__hue, .mtrl-colorpicker__hue-handle { }
.mtrl-colorpicker__swatches, .mtrl-colorpicker__swatch, .mtrl-colorpicker__swatch--selected { }
.mtrl-colorpicker__value, .mtrl-colorpicker__preview { }
```
