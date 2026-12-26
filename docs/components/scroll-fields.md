---
created: 2026-12-13
updated: 2026-12-18
status: draft
---

# 滚动字段

滚动字段允许人们通过拖放、用轮子滚动、用键盘导航或切换到直接文本输入从有限或循环列表中选择一个值。尝试活的 [交互演示](/components/scroll-fields/playground/) 或 时间 [六地工厂演示](/preview/scroll-field/)。参见 [M3 滚动字段概览](https://m3.material.io/components/scroll-fields/overview).

## 用法

`change` 当一个值结算时点火:拖动后,一个轮步,一个箭头键或打入的文本。

```example
scroll-field:
  label: Minutes
  values: [0, 15, 30, 45]
  value: 15
  loop: true
  on change: setMinutes(value)
```

## 示例

### Value and unit

并排对接两个场,选择测量及其单位.

```example
scroll-field:
  ariaLabel: Temperature
  values: [68, 69, 70, 71, 72, 73, 74]
  value: 72
  size: small
```

```example
scroll-field:
  ariaLabel: Unit
  values: ["°F", "°C"]
  value: °F
  size: small
```

### Strings

```example
scroll-field:
  label: Size
  values: [XS, S, M, L, XL]
  value: M
  size: medium
  loop: true
```

### Long list with steps

使用阶梯来代替相接的5位数,因此滚动保持了快.

```example
scroll-field:
  label: Calories
  values: [50, 100, 150, 200, 250, 300, 350, 400, 450, 500, 550, 600]
  value: 450
  size: large
```

### Text input

单击活动值,或按 `Space` 或 `Enter`,打开文本输入 `textInput` 打开。对等独立字段,并附带一个键盘用户切换按钮。

```example
scroll-field:
  label: Quantity
  values: [10, 20, 30, 40, 50]
  value: 40
  textInput: true
  inputMode: numeric
  on change: setQuantity(value)
```

## Server rendering

`<m-scroll-field>` 支持声明式Shadow DOM服务器通过 `material/ssr`.

```ts
import { renderElement } from 'material/ssr';

const html = renderElement('m-scroll-field', {
  label: 'Minute',
  values: JSON.stringify(Array.from({ length: 60 }, (_, i) => i)),
  value: '15',
  size: 'small',
  loop: true,
});
```

## API

### Options (`ScrollFieldConfig`)

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `values` | `readonly (ScrollFieldValue \| ScrollFieldOption)[]` | — | 已排序的可选值列表(数字、字符串或 `{ value, label?, disabled? }`) |
| `value` | `number \| string` | 首选项 | 初始选中值 |
| `loop` | `boolean` | `false` | 从上一个项目连续到第一个 |
| `size` | `'small' \| 'medium' \| 'large' \| 'auto'` | `'auto'` | 集装箱宽度预设( E)`small` 100 dp, `medium` 120 dp, `large` 186 dp, or `auto`) |
| `sizing` | `'hug' \| 'fill' \| 'fixed'` | `'hug'` | 套接内在宽度、填充容器或固定宽度 |
| `mode` | `'scroll' \| 'input'` | `'scroll'` | 初始交互模式 |
| `textInput` | `boolean` | `true` | 允许单击活动值或按下空格/ 输入以切换到文本输入 |
| `inputMode` | `'numeric' \| 'decimal' \| 'text'` | 推断 | 文本输入模式中的虚拟键盘提示 |
| `label` | `string` | `undefined` | 字段上方可见标签 |
| `ariaLabel` | `string` | `label ?? 'Scroll field'` | 旋转按钮和输入的可访问名称 |
| `disabled` | `boolean` | `false` | 禁用滚动、点击、键盘导航和文本输入 |
| `error` | `boolean \| string` | `false` | 字段下方出错并显示可选消息 |
| `format` | `(value) => string` | `String(value)` | 显示行和文本输入的要事 |
| `text` / `valueText` | `(value) => string` | `format(value)` | 预言的内容 `aria-valuetext` |
| `isAllowed` / `allowed` | `(value) => boolean` | `() => true` | 预设无效的特定值 |
| `onInput` | `(e: ScrollFieldEvent) => void` | `undefined` | 滚动或打字时活动行变化时被活化 |
| `onChange` | `(e: ScrollFieldEvent) => void` | `undefined` | 滚动和解或文本输入时被解除 |
| `onSelect` | `(value, final: boolean) => void` | `undefined` | 两人被活火烧死(`final: false`) 并结算(`final: true`) 变化 |
| `onTyped` | `() => void` | `undefined` | 输入完整值时已开火 |

### Web component attributes

| 属性 | 类型 | 默认值 | 说明 |
|-----------|------|---------|-------------|
| `label` | `string` | — | 字段上方可见标签 |
| `aria-label` | `string` | — | 可访问名称 |
| `values` | JSON 阵列或逗号分隔字符串 | `[]` | 可选择的数值 |
| `value` | `string` | — | 当前选定值 |
| `loop` | `boolean` | `false` | 连续地在结尾收尾 |
| `size` | `'small' \| 'medium' \| 'large' \| 'auto'` | `'auto'` | 宽度预设 |
| `sizing` | `'hug' \| 'fill' \| 'fixed'` | `'hug'` | 宽度大小模式 |
| `mode` | `'scroll' \| 'input'` | `'scroll'` | 互动模式 |
| `disabled` | `boolean` | `false` | 禁用字段 |
| `error` | `string` | — | 错误状态及支持消息 |

要禁用直接文本输入,请使用 `textInput: false` 选项 `createScrollField`.

### 事件

工厂根元素和 `<m-scroll-field>` 发送出出泡泡 `CustomEvent<ScrollFieldEvent>` 活动(`detail: { value, index, mode, final }`):

| 事件 | 说明 |
|-------|-------------|
| `input` | 滚动或打字时被活体输入( Q)`final: false`) |
| `change` | 立即得到答复或提供文本`final: true`) |
| `mode` | 互相交错时被识别 `'scroll'` 和 `'input'` |

### Methods (`ScrollFieldComponent`)

| 方法 | 说明 |
|--------|-------------|
| `getValue()` / `setValue(value, { animate?, force? })` / `update(value)` | 读取或更新所选值 |
| `getIndex()` / `setIndex(index, { animate?, force? })` | 读取或更新选中的基于 0 的索引 |
| `getValues()` / `setValues(values)` | 读取或替换项目列表 |
| `getMode()` / `setMode(mode)` / `toggleMode()` | 读取或切换到 `'scroll'` 和 `'input'` |
| `isDisabled()` / `setDisabled(disabled)` | 读取或切换已禁用状态 |
| `setError(error)` | 设置或清除错误状态和消息 |
| `isMoving()` / `stop(finish?)` | 检查或停止活动滚动动画 |
| `syncBounds()` / `focus()` / `destroy()` | 重新测量几何、焦点容器或拆卸听众 |
| `on(event, handler)` / `off(event, handler)` | 订阅或取消订阅组件事件 |

### CSS custom properties

| 调试 | 默认值 | 说明 |
|-------|---------|-------------|
| `--mtrl-scroll-field-height` | `200px` | 集装箱高度 |
| `--mtrl-scroll-field-min-width` | `100px` (`small`), `120px` (`medium`), `186px` (`large`) | 最小容器宽度 |
| `--mtrl-scroll-field-width` | `120px` | 固定容器宽度( 以`sizing="fixed"`) |
| `--mtrl-scroll-field-padding-inline` | `16px` (`24px` 备忘 `large`) | 水平容器贴板 |
| `--mtrl-scroll-field-item-height` | `52px` | 行内容高 |
| `--mtrl-scroll-field-items-gap` | `16px` | 行之间的垂直间距 |
| `--mtrl-scroll-field-active-font-size` / `-line-height` | `57px` / `64px` | 居中活跃值打字 |
| `--mtrl-scroll-field-inactive-font-size` / `-line-height` | `45px` / `52px` | 非活动值打字 |

## 无障碍

测量值 [M3 滚动字段的无障碍指导](https://m3.material.io/components/scroll-fields/accessibility), read 2026-12-14.

<!-- accessibility -->
