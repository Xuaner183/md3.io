---
created: 2026-09-21
updated: 2026-12-21
status: published
---

# 工具提示

工具提示为另一个元素添加了简短的描述, 显示在悬浮和焦点上。它用几个字来描述控制的作用。 普通工具提示没有作用; 富人可以带一个子标题和动作按钮。请参见 [M3 tooltips guidelines](https://m3.material.io/components/tooltips/overview).

## 用法

工具提示描述其 `target`: 指针进入后或进入焦点后, 工具提示显示, 默认在下方。 网络组件的目标就是其元素 。 `for` 属性名称。

```example
tooltip:
  text: Add to favorites
  target: { icon: heartOutlineIcon, ariaLabel: Favorite }
```

## 示例

### Position

`position` 为 `top`, `right`, `bottom` 或 `left`,每个也带有 `-start` 或 `-end` 以与目标边缘对齐。它被保存在窗口宽度之内。

```example
tooltip:
  text: Share
  position: top
  target: { icon: shareIcon, ariaLabel: Share }
```

### Timing and triggers

`showDelay` 和 `hideDelay` 以毫秒计。 `showOnHover: false` 让它集中精神, `showOnFocus: false` 指向指针; `show()` 和 `hide()` 从剧本上开走

```example
tooltip:
  text: Settings
  showDelay: 600
  hideDelay: 0
  showOnHover: false
  target: { icon: settingsIcon, ariaLabel: Settings }
```

`setTarget()` 将工具提示移动到另一个元素,因此一个工具提示可以服务列表. `layer: 'top'` 在浏览器的上层显示它, 高于任何剪接或堆叠; 网页组件总是如此。当工具提示的目标打开菜单时,按目标或按 `Enter` 或 `Space` 一次隐藏工具提示;在目标菜单打开时它会保持隐藏,仅在菜单关闭后在盘旋或焦点上返回.

## API

<!-- API: generated from mtrl's types and <m-tooltip>'s spec in a later step. Until then these
tables are hand-written: keep them in line with the code, and add no prose restating them. -->

### 选项

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `text` | `string` | `undefined` | 标签 |
| `subhead` | `string` | `undefined` | 仅富:文本上方的小标题 |
| `actions` | `TooltipAction[]` | `undefined` | 仅富:文本下方的按钮;每个是 `{ label, href?, onClick? }`,并作为一个链接,当 `href` 设定 |
| `target` | `HTMLElement` | `undefined` | 说明的内容 |
| `position` | `TooltipPosition` | `'bottom'` | 目标被击中的地方 |
| `variant` | `'default' \| 'plain' \| 'rich'` | `'default'` | `default` 和 `plain` M3的平面工具提示, 打开 `inverse-surface`; `rich` M3的丰富的工具提示, 打开 `surface-container` |
| `caret` | `boolean` | `false` | 瞄准目标,工具提示8dp从它。从3.17;3.16一直有它。 |
| `visible` | `boolean` | `false` | 是否立即显示 |
| `showDelay` / `hideDelay` | `number` | `300` / `100` | 多久前它显示或隐藏, 以ms |
| `showOnHover` / `showOnFocus` | `boolean` | `true` | 指针和焦点是否显示 |
| `layer` | `'top'` | `undefined` | 显示在顶层, 目标树上的目标之后 |
| `zIndex` | `number` | `undefined` | 它的z指数,在顶层外 |
| `class` | `string` | `undefined` | 补充CSS类 |
| `prefix` | `string` | `'mtrl'` | CSS 类名称的前缀 |

网络组件需要 `for`, `text` (或其本身的文本), `subhead`, `position`, `variant`, `show-delay`, `hide-delay`, `no-show-on-hover` 和 `no-show-on-focus`,一个 `actions` 财产,以及 a `target` 胜出的财产 `for`.

动作 `onClick` 按钮按下后运行, 点击事件; 工具提示保持打开,除非操作者关闭它。 给动作一个 `href` 并且它作为链接与地址。从3.22起,每个行动都是文本。 [按钮](button.md)包括波纹

```typescript fragment
import { createTooltip } from 'material/components/tooltip';

const tooltip = createTooltip({
  variant: 'rich',
  subhead: 'Upload quality',
  text: 'Photos upload in full quality. Change it any time in Settings.',
  actions: [
    { label: 'Open settings', onClick: () => openSettings() },
    { label: 'Dismiss', onClick: () => tooltip.hide() },
  ],
  target: button,
});
```

### 方法

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `show(immediate?)` / `hide(immediate?)` | `immediate?: boolean` | `TooltipComponent` | 显示或隐藏它,当 `immediate` |
| `isVisible()` | 无 | `boolean` | 是否显示 |
| `getText()` / `setText(text)` | `text: string` | `string` / `TooltipComponent` | 标签 |
| `setSubhead(subhead?)` | `subhead?: string` | `TooltipComponent` | 富人小标题; 空或省去它 |
| `setActions(actions?)` | `actions?: TooltipAction[]` | `TooltipComponent` | 丰富的动作按钮; 空出或省略这些按钮 |
| `getPosition()` / `setPosition(position)` | `position: TooltipPosition` | `string` / `TooltipComponent` | 其所坐处. |
| `setTarget(target)` | `target: HTMLElement` | `TooltipComponent` | 描述另一个元素 |
| `updatePosition()` | 无 | `TooltipComponent` | 把它再次放在目标 |
| `destroy()` | 无 | `void` | 释放目标并移除目标 |

| 财产 | 类型 | 说明 |
|----------|------|-------------|
| `element` | `HTMLElement` | 工具提示 |
| `target` | `HTMLElement \| null` | 说明的内容 |

工具提示没有事件 。

## 无障碍

<!-- accessibility -->

## 样式设置

```css
.mtrl-tooltip, .mtrl-tooltip--visible { }
.mtrl-tooltip--default, .mtrl-tooltip--plain, .mtrl-tooltip--rich { }
.mtrl-tooltip--top, .mtrl-tooltip--bottom { }
.mtrl-tooltip__arrow { }   /* with caret */
```

## 尺寸规格

| 属性 | 值 |
|-----------|-------|
| 集装箱 | `inverse-surface`,不透明,没有高地,有4dp角,最多有200dp宽 |
| 文本 | 体型小, `inverse-on-surface` |
| 铺垫 | 上下4分,侧8分 |
| 富贵 | `surface-container`,12dp角,高2,最宽处为320dp;体中, `on-surface-variant`; 上下12分, 边上16分 |
| 与目标相去甚远 | 4dp;有护身符的8dp |