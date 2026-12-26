---
created: 2026-09-21
updated: 2026-09-30
status: published
---

# 徽标

徽章显示一个数或另一个元素的状态: 图标上的未读信件, 导航栏中的新项目 。 A **大块** 徽章最多可容纳四个字符; a **小数** 一条是6dp点,没有数字。 [M3 badges guidelines](https://m3.material.io/components/badges/overview).

## 用法

```example
badge:
  label: 3
```

工厂的 `target` 将元素包起来并把它的徽章放在它的角落,由 `position`。网络组件是徽章本身,放在写作位置。导航项目和标签通过它们本身的徽章。 `badge` option.

## 示例

### A maximum

上方 `max`,数字显示为 `{max}+`。超过四个字符的标签被缩短: `12500` 到 `999+`,文本为它前四个字符。

```example
badge:
  label: 1200
  max: 999
  color: primary
```

### Hidden at zero

空标签或 `0` 隐藏徽章,任何其他标签都再次显示.

```example
badge:
  label: 5
  action markAllRead:
    set label: 0
```

## API

<!-- API: generated from mtrl's types and <m-badge>'s spec in a later step. Until then these
tables are hand-written: keep them in line with the code, and add no prose restating them. -->

### 选项

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `label` | `string \| number` | `''` | 这么大的徽章 |
| `variant` | `'small' \| 'large'` | `'large'` | 点或有标签的徽章 |
| `max` | `number` | `undefined` | 上面,数字显示 `{max}+` |
| `color` | `'error' \| 'primary' \| 'secondary' \| 'tertiary' \| 'success' \| 'warning' \| 'info'` | `'error'` | 它的颜色角色 |
| `target` | `HTMLElement` | `undefined` | 它的附属元素,它包;它需要父体 |
| `position` | `'top-right' \| 'top-left' \| 'bottom-right' \| 'bottom-left'` | `'top-right'` | 目标哪个角落 |
| `visible` | `boolean` | `true` | 是否开始显示 |
| `class` | `string` | `undefined` | 补充CSS类 |
| `prefix` | `string` | `'mtrl'` | CSS 类名称的前缀 |

网络组件需要 `label` (或案文), `variant`, `color` 和 `max` 作为属性,以及 `visible` 当作一物.

### 方法

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `setLabel(label)` / `getLabel()` | `label: string \| number` | `BadgeComponent` / `string` | 标签,如所示; 设置它隐藏空的徽章 或 `0`,并显示其他 |
| `setContent(content)` / `getContent()` | `content: string \| number` | `BadgeComponent` / `string` | 和 `setLabel()` 和 `getLabel()` |
| `setMax(max)` | `max: number` | `BadgeComponent` | 最大值, 适用于标签 |
| `show()` / `hide()` / `toggle(visible?)` | `visible?: boolean` | `BadgeComponent` | 显示或隐藏 |
| `isVisible()` | 无 | `boolean` | 是否显示 |
| `setVariant(variant)` / `setColor(color)` / `setPosition(position)` | `string` | `BadgeComponent` | 变体 颜色 角落 |
| `attachTo(target)` / `detach()` | `target: HTMLElement` | `BadgeComponent` | 包接目标并移动徽章到上; 脱去后, 移动到尾端 `document.body` |
| `addClass(...classes)` / `removeClass(...classes)` | `...classes: string[]` | `BadgeComponent` | 中央支助班 |
| `destroy()` | 无 | `void` | 把它取出,并解开它的目标 |

| 财产 | 类型 | 说明 |
|----------|------|-------------|
| `element` | `HTMLElement` | 警徽 警徽 军徽 |
| `wrapper` | `HTMLElement \| undefined` | 包围目标与徽章的元素 |

警徽没有事件:它有 `on()` 和 `off()`,并释放出什么。

## 无障碍

<!-- accessibility -->

## 样式设置

```css
.mtrl-badge, .mtrl-badge--small, .mtrl-badge--large { }
.mtrl-badge--error, .mtrl-badge--primary, .mtrl-badge--secondary, .mtrl-badge--tertiary { }
.mtrl-badge--success, .mtrl-badge--warning, .mtrl-badge--info { }
.mtrl-badge--positioned { }            /* on a target */
.mtrl-badge--top-right, .mtrl-badge--top-left, .mtrl-badge--bottom-right, .mtrl-badge--bottom-left { }
.mtrl-badge--invisible, .mtrl-badge--overflow { }
.mtrl-badge__wrapper { }               /* the target's wrapper */
```

## 尺寸规格

| 属性 | 值 |
|-----------|-------|
| 小型 | 6dp点,3dp 超越目标角 |
| 大块 | 高16分,至少宽16分,角8分,地上4分,地上8分,超过目标角 |
| 最大, 最大 | 宽度最多34分 |
| 颜色 | 作用及其影响 `on-` 双: `error` 和 `on-error` 默认 |