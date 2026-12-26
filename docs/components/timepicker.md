---
created: 2026-09-21
updated: 2026-12-03
status: published
---

# 时间选择器

时间选择器要求一天的时间,在滚动字段,在时钟拨号上,或者通过打入它来:一个会话,一个警报,一个传送窗口。它在一个模式对话框中打开,或者坐在页面中。 `inline`。它使任何领域都无法自取其用;应用程序从自己的按钮或字段打开,并显示它喜欢的时间。见 [M3取时器准则](https://m3.material.io/components/time-pickers/overview).

## 用法

值是24小时 `HH:MM`,无论拨号显示什么。当取号器打开时,拨号、字段和AM/PM编辑一个草稿: **OK** 承诺,并且 **取消**, `Escape` 或者被刺痛者抛弃了

```example
timepicker:
  title: Select time
  value: '14:30'
  action pick: open
```

## 示例

### Scroll and inline

`type: 'scroll'` 显示滚动字段,该字段将按到一个数值,即M3 表达式拾取器。 `inline: true` 将取出器放入页面而不是对话框:没有取消和确定,每个选项都会承诺,使用 `input` 那样吧 `change`。内接器没有拨号: `'dial'` 显示滚动字段,以及其切换开关与键盘条目。

```example
timepicker:
  type: scroll
  inline: true
  value: '07:00'
```

### Seconds

`showSeconds` 给拨号、字段和值加几秒 `HH:MM:SS`.

```example
timepicker:
  title: Start
  value: '15:30:45'
  showSeconds: true
  action pick: open
```

### Limits and steps

`minTime` 和 `maxTime` 将时间捆绑起来; `minuteStep` 和 `secondStep` 将它放入一个网格。在拨号上,无法到达的就被禁用,当每天一半时间都不允许时,AM或PM也是如此。超过限制的取号移动到内部最近的时间,在被打中时,会给他们打出一个打字的时间; `setValue()` 才不是呢 说不定是

```example
timepicker:
  title: Meeting time
  value: '10:00'
  minTime: '09:00'
  maxTime: '17:30'
  minuteStep: 15
  action pick: open
```

`format: '24h'` 显示一个带有两个环的拨号, 00–11 外接和 12–23 内接, 且没有AM/PM; 其数值为24小时。 `type: 'input'` 键盘条目; 切换器中的切换器返回到拨号或滚动字段。 `orientation: 'horizontal'` 时间旁边拨号,工厂把这些当作 `TIME_FORMAT`, `TIME_PICKER_TYPE` 和 `TIME_PICKER_ORIENTATION` 词组来自 `material/components/timepicker`; 网络组件取弦。 `name`,该时间与采取者的元素所在的表格一起提交。

## API

<!-- API: generated from mtrl's types and <m-timepicker>'s spec in a later step. Until then these
tables are hand-written: keep them in line with the code, and add no prose restating them. -->

### 选项

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `value` | `string` | 当前时间 | Initial time, 24-hour `HH:MM` 或 `HH:MM:SS` |
| `type` | `TIME_PICKER_TYPE` (`'dial' \| 'input' \| 'scroll'`) | `'dial'` | 时钟拨号、键盘输入或滚动字段。人们切换到键盘输入,然后用切换器返回 |
| `inline` | `boolean` | `false` | 在页面中, 而不是对话框中:不取消和确定,每个选项都会承诺。 内置 `'dial'` 显示滚动字段。 `inline` 网络组件。 |
| `format` | `TIME_FORMAT` (`'12h' \| '24h'`) | `'12h'` | 时间如何显示。 数值是24小时的, 无论是哪种方式 |
| `orientation` | `TIME_PICKER_ORIENTATION` (`'vertical' \| 'horizontal'`) | `'vertical'` | 对话框的布局; 水平将拨号放在时间旁边 |
| `title` | `string` | — | 对话框的行走方向及其可访问的名称 |
| `showSeconds` | `boolean` | `false` | 将秒数加到时间和值 |
| `minTime` / `maxTime` | `string` | — | 24小时最早期和最新的可选时间 `HH:MM` 或 `HH:MM:SS` |
| `minuteStep` / `secondStep` | `number` | `1` | 分钟和第二步 |
| `dialSpring` | `'fast-spatial' \| 'default-spatial'` | `'fast-spatial'` | 弹簧会动起拨号; `default-spatial` as in 3.16. `dial-spring` 网络组件。 |
| `name` | `string` | — | 以拾取器元素所在的窗体提交值 |
| `open` | `boolean` | `false` | 对话框创建后是否立即打开 |
| `disabled` | `boolean` | `false` | 禁用拾取器不打开 |
| `cancelText` / `confirmText` | `string` | `'Cancel'` / `'OK'` | 动作按钮 |
| `clockIcon` / `keyboardIcon` / `scrollIcon` | `string` | built-in | 模式切换的 SVG |
| `container` | `string \| HTMLElement` | 组件的元素 | 对话框被附加的地方。 默认情况下,它会留在 `picker.element`; `open()` 如果你从来没有这样做,就把这个元素放入页面 |
| `class` | `string` | — | 组件元素的额外类 |
| `prefix` | `string` | `'mtrl'` | CSS 类名称的前缀 |
| `onChange` | `({ value }) => void` | — | 呼叫旁边 `change` |
| `onInput` | `({ value, draftValue }) => void` | — | 呼叫旁边 `input` |
| `onConfirm` | `({ value }) => void` | — | 呼叫旁边 `confirm` |
| `onCancel` / `onOpen` / `onClose` | `() => void` | — | 被叫来,除了事件之外 |

### 方法

| 成员 | 返回值 | 说明 |
|--------|---------|-------------|
| `element` | `HTMLElement` | 组件的元素;当 `name` 设定 |
| `dialogElement` | `HTMLElement` | 本地人 `<dialog>`,或者内接取器的表面。 `modalElement` 同一元素 |
| `isOpen()` | `boolean` | 对话框是否打开; 总是 `true` 内入 |
| `open()` / `close()` / `toggle()` | `TimePickerComponent` | 显示或隐藏对话框 |
| `getValue()` | `string` | 24小时的奉献时间 `HH:MM` (或 ) 或 减 减 `HH:MM:SS`) |
| `setValue(time)` | `TimePickerComponent` | 设定从24小时字符串中的时间; 无效的字符串会被记录和忽略。不保存到 `minTime` 和 `maxTime` |
| `getTimeObject()` | `TimeValue` | 承诺时间为: `{ hours, minutes, seconds, period }`, `hours` 0–23 |
| `enable()` / `disable()` / `isDisabled()` | `TimePickerComponent` / `boolean` | 残疾状态; `disable()` 取消打开的拾取器 |
| `setType(type)` / `getType()` | `TimePickerComponent` / `TIME_PICKER_TYPE` | 拨号、键盘条目或滚动字段 |
| `setFormat(format)` / `getFormat()` | `TimePickerComponent` / `TIME_FORMAT` | 12- or 24-hour display |
| `setOrientation(o)` / `getOrientation()` | `TimePickerComponent` / `TIME_PICKER_ORIENTATION` | 版式 |
| `setTitle(title)` / `getTitle()` | `TimePickerComponent` / `string` | 标题 |
| `on(event, handler)` / `off(event, handler)` | `TimePickerComponent` | 活动 |
| `destroy()` | `void` | 关闭拾取器并移除 |

### 事件

| 事件 | 有效载荷 | 说明 |
|-------|---------|-------------|
| `input` | `{ value, draftValue }` | 抽取器打开时草稿更改:拨取(一拖放出后),一键打出场外的AM/PM. `value` 确是执着的; `draftValue` 显示的 |
| `change` | `{ value }` | 承诺时间改变: 使用不同的草稿确定,或者 `setValue` 不同时间 |
| `confirm` | `{ value }` | OK被按了,在之后 `change`,而拾取器仍然开放 |
| `cancel` | 无 | 取消, 取消( C) `Escape` 或点击 scrim 丢弃草稿,而拾取器仍然打开 |
| `open` / `close` | 无 | 对话框打开或关闭 |

更改显示格式时也不会发出 `input` 也无 `change`,以及 `setValue()` 选择器已经发出什么信息。网络组件是 `input` 和 `change` 携带相同的 `{ value }`;其价值为 `''` 直到时间设定或确认, 并且第一个确定发送 `change` 甚至在拨号时

## 无障碍

<!-- accessibility -->

## 样式设置

拨号从主题的颜色中抽出。在拨号时,先拨号设置和 `setValue()`手,手,手柄和手柄下的数字 一起弹簧 `--mtrl-time-picker-angle` 和 `--mtrl-time-picker-radius` 中途选择从目前提供的目标中重新瞄准 `--mtrl-time-picker-angle`。在小时、分钟或第二字段打入时速,立即更新拨号。 `transition: none`。点击时,指向4px内部的运动会保持弹簧;较大的运动会进入 `.mtrl-time-picker__dial-face--dragging`. 自动提前数小时到分钟等待拨号的计算 `transitionDuration`.

切换时间、分钟或第二次面孔 `.mtrl-time-picker__dial-face--swap`. The outgoing `.mtrl-time-picker__dial-numbers` 被复制为惰性 `.mtrl-time-picker__dial-numbers--leaving` 相相相相 `spring-fast-spatial` 并逐渐消逝 `spring-fast-effects`: 推进到分数或分数 `1 → 1.2` 和来数 `0.8 → 1`,使用 `--mtrl-time-picker-digits-out` 和 `--mtrl-time-picker-digits-in`返回小时数( 倒数`[aria-label="Hour"]`) 倒转方向: 出 `1 → 0.8`输入 `1.2 → 1`.

下 `prefers-reduced-motion: reduce`,对话框显示动画,手取弹簧和数字环互换被禁用,没有 `--leaving` 克隆被创建.

```css
.mtrl-time-picker { }                              /* the component's element */
.mtrl-time-picker__dialog { }                      /* the native dialog */
.mtrl-time-picker--inline, .mtrl-time-picker__inline { } /* an inline picker and its surface */
.mtrl-time-picker__dialog--dial, .mtrl-time-picker__dialog--input, .mtrl-time-picker__dialog--scroll { }
.mtrl-time-picker__dialog--vertical, .mtrl-time-picker__dialog--horizontal { }
.mtrl-time-picker__dialog--12h, .mtrl-time-picker__dialog--24h { }
.mtrl-time-picker__title, .mtrl-time-picker__content { }
.mtrl-time-picker__input-container, .mtrl-time-picker__selectors { }
.mtrl-time-picker__hours, .mtrl-time-picker__minutes, .mtrl-time-picker__seconds { }
.mtrl-time-picker__separator, .mtrl-time-picker__input-label { }
.mtrl-time-picker__period, .mtrl-time-picker__period-am, .mtrl-time-picker__period-pm, .mtrl-time-picker__period--selected { }
.mtrl-time-picker__dial, .mtrl-time-picker__dial-face, .mtrl-time-picker__dial-number { }
.mtrl-time-picker__dial-face--dragging, .mtrl-time-picker__dial-face--swap { }
.mtrl-time-picker__dial-numbers, .mtrl-time-picker__dial-numbers--selected,
.mtrl-time-picker__dial-numbers--leaving { }
.mtrl-time-picker__dial-track, .mtrl-time-picker__dial-centre, .mtrl-time-picker__dial-handle { }
.mtrl-time-picker__actions, .mtrl-time-picker__toggle-type, .mtrl-time-picker__cancel, .mtrl-time-picker__confirm { }

.mtrl-time-picker__dial-face {
  --mtrl-time-picker-angle: 90deg;       /* hand angle; selections update this */
  --mtrl-time-picker-radius: 101px;      /* hand radius; 69px on the inner ring */
  --mtrl-time-picker-digits-in: 0.8;     /* incoming scale, ending at 1 */
  --mtrl-time-picker-digits-out: 1.2;    /* outgoing scale, starting at 1 */
}
.mtrl-time-picker__dial-face--swap[aria-label="Hour"] {
  --mtrl-time-picker-digits-in: 1.2;
  --mtrl-time-picker-digits-out: 0.8;
}
```

## 尺寸规格

从M3时间取取器的规格和它们的代号:

| 属性 | 值 |
|-----------|-------|
| 对话框 | `surface-container-high`, 28dp corners, elevation 3, a 0.32 scrim |
| 标题 | 标签中, `on-surface-variant` |
| 拨号 | 256dp, `surface-container-highest`数字 体型大, `on-surface` (Body Media在24小时内环上) |
| 拨号环 | 中心号码101dp; 24小时内环69dp |
| 手 手 手 | A 2dp `primary` 音轨, 8dp 中心点, 48dp `primary` 控件; 其下的数字 `on-primary` |
| 小时和分钟盒(拨号) | 96×80dp(24小时垂直布局中宽114dp),显示大,8dp角; 3. `surface-container-highest` 和 `on-surface`选中 `primary-container` 和 `on-primary-container` |
| 分隔符 | 24dp wide, Display Large, `on-surface` |
| 字段( 键盘条目) | 96 × 72dp, Display Medium; focused, `primary-container` inside a 2dp `primary` 大纲;标签为小体, `on-surface-variant` |
| AM/PM | 52×80dp相隔时间(键盘条目52×72,横向布局216×38),12dp去;一一dp `outline` 带有分隔符; 已选中 `tertiary-container` 和 `on-tertiary-container`未选择的透明和 `on-surface-variant` |
| 已禁用 | 电话号码和AM/PM为38% |
| 焦点 | A 3dp `secondary` 环 |
| 动议 | 手弹簧沿最短的弧在拨号接头,初始设置和 `setValue()`,从已渲染的角度重新瞄准; 字段立即编辑更新。 面部改变缩放并向方向淡出数字环。 对话框会逐渐淡出; 减少运动会禁用所有三个 |