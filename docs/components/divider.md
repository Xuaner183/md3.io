---
created: 2026-09-21
updated: 2026-09-30
status: published
---

# 分隔线

分隔符是将列表和容器中的内容分组的细线:在列表的章节之间,或者在卡片的正文及其动作之间。如果间隔单列不显示分组,请使用该分线。请参见 [M3 divider guidelines](https://m3.material.io/components/divider/overview).

## 用法

```example
divider:
```

## 示例

### Inset

`inset` 启动行 16px 输入,并 `middle-inset` 由16px两端相接. `insetStart` 和 `insetEnd` 更改内置的设置,这里要用列表的文本排出一个 40dp 的外观 。

```example
divider:
  variant: inset
  insetStart: 72
```

### Vertical

垂直分出器会用它的弹性或网格行来伸展,这需要自己的高度.

```example
divider:
  orientation: vertical
  variant: middle-inset
  insetStart: 8
  insetEnd: 8
```

### Thickness and color

动作会改变行:它的厚度为像素, 以及任何 CSS 颜色 。 `setColor('')` 回到主题的颜色。

```example
divider:
  thickness: 1
  action emphasize:
    set thickness: 2
    set color: var(--mtrl-sys-color-primary)
```

## API

<!-- API: generated from mtrl's types and <m-divider>'s spec in a later step. Until then these
tables are hand-written: keep them in line with the code, and add no prose restating them. -->

### 选项

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | 线路方向 |
| `variant` | `'full-width' \| 'inset' \| 'middle-inset'` | `'full-width'` | 最终是设定的 |
| `insetStart` | `number` | `16` | 起始位以像素为单位,对于被设置的变体: 水平时( 右到左页) 开始内线, 垂直时上方 |
| `insetEnd` | `number` | `0` 备忘 `inset`, `16` 备忘 `middle-inset` | 端位以像素为单位,对于被套入的变体: 水平时为内线结束, 垂直时为底端 |
| `thickness` | `number` | `1` | 线条的厚度,像素 |
| `color` | `string` | `undefined` | 任意 CSS 颜色; 主题 `outline-variant` 没有 |
| `class` | `string \| string[]` | `undefined` | 补充CSS类 |
| `prefix` | `string` | `'mtrl'` | CSS 类名称的前缀 |

### 方法

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `getOrientation()` / `setOrientation(orientation)` | `orientation: 'horizontal' \| 'vertical'` | `string` / `DividerComponent` | 方向 |
| `getVariant()` / `setVariant(variant)` | `variant: 'full-width' \| 'inset' \| 'middle-inset'` | `string` / `DividerComponent` | 变体 |
| `setInset(insetStart?, insetEnd?)` | `insetStart?: number, insetEnd?: number` | `DividerComponent` | 套件; 保留了省略的套件。 变体是套件时适用套件 |
| `setThickness(thickness)` | `thickness: number` | `DividerComponent` | 以像素为单位的厚度 |
| `setColor(color)` | `color: string` | `DividerComponent` | 中央安全系统颜色; `''` 回到主题 |
| `destroy()` | 无 | `void` | 删除分隔符 |

网络组件的属性是 `orientation`, `variant`, `inset-start`, `inset-end`, `thickness` 和 `color`.

## 无障碍

<!-- accessibility -->

## 样式设置

厚度、长度和内置是分隔符所写的内含样式;颜色是它的 `background-color`.

```css
.mtrl-divider { }
.mtrl-divider--horizontal, .mtrl-divider--vertical { }
.mtrl-divider--full-width, .mtrl-divider--inset, .mtrl-divider--middle-inset { }
```

## 尺寸规格

| 属性 | 值 |
|-----------|-------|
| 高处 | 1dp |
| 颜色 | `outline-variant` |
| 设置 | 16dp |