---
created: 2026-09-21
updated: 2026-09-30
status: published
---

# 加载指示器

装入指示器显示, 装入或刷新的内容需要200至5秒的短等时间。 其形状在转动时会通过七个物质形状来变形。对于更长的等待或值得注意的工作, 使用一个 [进展指标](progress.md)。参见 [M3装载指标准则](https://m3.material.io/components/loading-indicator/overview).

## 用法

动画从头开始。 `ariaLabel` 说什么是装货。

```example
loading-indicator:
  ariaLabel: Loading articles
```

## 示例

### Contained

超过像图像或地图这样的内容, `contained` 把它放在一个 `primary-container` 圆相相相相相.

```example
loading-indicator:
  contained: true
  ariaLabel: Loading map
```

### Size

48px默认,从24到240;形状保持了比例.

```example
loading-indicator:
  size: 96
  ariaLabel: Loading album
```

### Determinate

A `value` 从0到1使它具有决定性:形状形态从圆形到软裂,随着数值的增加而转动。它遵循你设定的值,而不在它们之间作动画; `null` 让它又循环了。

```example
loading-indicator:
  value: 0.2
  ariaLabel: Uploading photo
  action advance:
    set value: 0.6
```

`stop()` 冻结当前框架, `start()` 再来一次

## API

<!-- API: generated from mtrl's types and <m-loading-indicator>'s spec in a later step. Until
then these tables are hand-written: keep them in line with the code, and add no prose restating
them. -->

### 选项

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `size` | `number` | `48` | 其宽度和高度,以像素为单位,从24到240 |
| `contained` | `boolean` | `false` | On a `primary-container` 圆 |
| `value` | `number \| null` | `null` | From 0 to 1, determinate; `null` 循环 |
| `ariaLabel` | `string` | `'Loading'` | 装入什么 |
| `class` | `string` | `undefined` | 补充CSS类 |
| `prefix` | `string` | `'mtrl'` | CSS 类名称的前缀 |

### 方法

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `getValue()` / `setValue(value)` | `value: number \| null` | `number \| null` / `LoadingIndicatorComponent` | The value, from 0 to 1, or `null` |
| `getSize()` / `setSize(size)` | `size: number` | `number` / `LoadingIndicatorComponent` | 大小, 以像素计,从 24到 240 |
| `setLabel(label)` | `label: string` | `LoadingIndicatorComponent` | 无障碍名称 |
| `start()` / `stop()` | 无 | `LoadingIndicatorComponent` | 运行或冻结动画 |
| `isRunning()` | 无 | `boolean` | 是否运行 |
| `destroy()` | 无 | `void` | 停止并删除 |

| 财产 | 类型 | 说明 |
|----------|------|-------------|
| `element` | `HTMLElement` | 根,一个 `progressbar` |
| `canvas` | `HTMLCanvasElement` | 画布上画的 |

装入指示器没有事件。 Web 组件的属性是 `size`, `contained`, `value` 和 `aria-label`,以及 `start()` 和 `stop()` 其方法就是这个。

## 无障碍

<!-- accessibility -->

## 样式设置

形状在元素的 `color`,因此CSS可以重新显示工厂的指向,例如在一个已填充的按钮内:

```css
.mtrl-loading-indicator, .mtrl-loading-indicator--contained, .mtrl-loading-indicator--determinate { }
.mtrl-loading-indicator__canvas { }

.mtrl-button--filled .mtrl-loading-indicator {
  color: var(--mtrl-sys-color-on-primary);
}
```

## 尺寸规格

| 属性 | 值 |
|-----------|-------|
| 集装箱 | 48dp |
| 积极指标 | 38dp, `primary` |
| 包含 | A `primary-container` 圆, 指示器 `on-primary-container` |
| 尺寸 | 24dp to 240dp, in proportion |
| 动议 | 每650米就有一个外形的变形体,在一发春上(被放大0.6分,僵硬度200分),有四分之一转;每4666米就有一个全转. |