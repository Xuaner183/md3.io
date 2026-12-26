---
created: 2026-09-21
updated: 2026-11-19
status: published
---

# 日期选择器

取枣者可以让人们选择日期,或者说日期的范围. M3有四种形式:a
**已停靠** 日历, a **模式** 对话框, a **模式日期输入** 用于打字,和 a **full-screen** 选择器,用于压缩屏幕和通常的射程形式。 [M3取枣指南](https://m3.material.io/components/date-pickers/overview).

## 用法

取取器是一个带有日历按钮的文本字段,它打开日历。在对话框中,选择是草稿,直到 **OK** (或 ) 或 减 减 **保存**); **取消**, **关闭**, `Escape` 和它被刺痛抛弃。 `change` 发生日期; 日期 `minDate` 或之后 `maxDate` 无法选择 。

```example
datepicker:
  label: Departure
  variant: modal
  value: 2026-10-02
  minDate: 2026-10-01
  on change: search(date)
```

## 示例

### A range, full screen

与 `selectionMode: 'range'`,第一个是开始,第二个是结束,
**保存** 单日期表示的值为一天的范围。

```example
datepicker:
  label: Stay
  variant: fullscreen
  selectionMode: range
  value: [2026-10-02, 2026-10-05]
```

### Typing a date

`modal-input` 在键盘条目上打开, 以 `dateFormat`。该字段拒绝一个不存在的日期(02/30)或超出限制范围的日期,以及 **OK** 保留到条目有效为止。铅笔和日历按钮在打字和日历之间切换。

```example
datepicker:
  label: Birthday
  variant: modal-input
  dateFormat: DD/MM/YYYY
```

`locale` (`<m-datepicker locale>`默认值 `'en-US'`设置 BCP 47 地块标记,用于月份和周日名称,即周一, `Home`/`End` 行导航, 默认字段格式 `dateFormat` 省略(可编辑字段使用Gregorian日期,拉丁数字通过输入解析显示值)。

### Read-only

仅读字段保持其可读可聚焦值,作为本地字段 `readonly` 输入确实如此,其日历也关闭了。

```example
datepicker:
  label: Check-in
  value: 2026-10-02
  readOnly: true
  supportingText: Set by your booking
```

与 `required`, `checkValidity()` 回答是否缺少日期,以及 `reportValidity()` 也标记字段无效; 网络组件将其报告为 `valueMissing`工厂的 `specialDates` 标记日期,或使其无法选择,每个日期都有一个可选的工具提示。

月以水平方式刷取,通过触摸,跟踪板或鼠标轮子,箭头也以同样的方式滑动。 `minDate` 到 `maxDate` 1900至2100没有限制). 满屏,月份是一幅在滚动时会增长的垂直列表.

### Deferred calendar

`createDeferredDatePicker` 从 `material/components/datepicker/deferred` 是一个选择输入, 其输入方式相同 `DatePickerConfig` 和 `DatePickerComponent` 合同:

```typescript
import { createDeferredDatePicker } from 'material/components/datepicker/deferred';
import 'material/styles/datepicker';

const deferredPicker = createDeferredDatePicker({ label: 'Departure', variant: 'modal' });
document.body.append(deferredPicker.element);
```

字段和触发器立即被构建。通过代码拆分启用,日历块负载在第一个打开时,或更早的打开时 `pointerenter` 或 `focus` 启动器上 `isOpen()` 并且开放/关闭状态和事件保持同步。直到日历到达, `aria-expanded` 留下来 `false` ,模式对话框的名称取自 `label` 结束 `aria-label`;焦点仅在准备完毕时才输入日历。 `close()` 当块块落地时, 装入时会关闭它。 失败的日历导入会关闭一个等待器并释放 `loaderror` 与错误相伴; 后期打开可能会再次尝试,尽管浏览器可能会缓存被拒绝的模块 URL,因此恢复可以要求重新加载一页.

## API

<!-- API: generated from mtrl's types and <m-datepicker>'s spec in a later step. Until then these
tables are hand-written: keep them in line with the code, and add no prose restating them. -->

### 选项

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `variant` | `'docked' \| 'modal' \| 'modal-input' \| 'fullscreen'` | `'docked'` | 窗体: 字段下方的内入, 对话框, 日期条目打开的对话框, 或整个屏幕 |
| `selectionMode` | `'single' \| 'range'` | `'single'` | 一个约会,一个开始和一个结束 |
| `value` | `Date \| string \| [start, end] \| { start, end }` | `undefined` | 初始值;在范围模式下, 和一天的单独日期 `[d, d]` |
| `label` | `string` | `'Select date'` | 字段标签和对话框的标题 |
| `minDate` / `maxDate` | `Date \| string` | `undefined` | 第一个和最后一个可选择的日期 |
| `locale` | `string` | `'en-US'` | BCP 47 地方标记 驾驶月和工作日名称,一周的第一天,以及默认 `dateFormat` 省略时(`<m-datepicker locale>`) |
| `dateFormat` | `string` | `'MM/DD/YYYY'` (或从 `locale`) | 字段如何显示和读取日期( :`YYYY`, `MM`, `M`, `DD`, `D`, `MMM`, `MMMM`) |
| `placeholder` | `string` | 格式 | 字段的占位符 |
| `initialView` | `'day' \| 'month' \| 'year'` | `'day'` | 日历打开的视图(不在全屏) |
| `closeOnSelect` | `boolean` | `false` | 提交并关闭一个选择,不确定 |
| `specialDates` | `{ date, highlight?, disabled?, tooltip? }[]` | `[]` | 要标记的日期, 或无法选择的日期 |
| `disabled` | `boolean` | `false` | 字段是否开始禁用 |
| `readOnly` | `boolean` | `false` | 值显示且不能更改:没有打字, 日历不打开, 日历按钮被禁用 |
| `required` | `boolean` | `false` | 需要日期:在表格输入时设定,并读取 `checkValidity()` |
| `supportingText` | `string` | 格式 | 字段下的支持文本;没有它,日期格式 |
| `name` | `string` | `undefined` | 字段名称,用于表格 |
| `animate` | `boolean` | `true` | 对话框是否在其中消退 |
| `class` | `string` | `undefined` | 补充CSS类 |
| `prefix` | `string` | `'mtrl'` | CSS 类名称的前缀 |

### 方法

| 方法 | 返回值 | 说明 |
|--------|---------|-------------|
| `open()` / `close()` | `DatePickerComponent` | 显示或隐藏日历 |
| `isOpen()` | `boolean` | 日历是否打开 |
| `getValue()` / `setValue(value)` | `Date \| null` (`[Date, Date] \| null` / 以范围模式显示) `DatePickerComponent` | 承诺的价值; `setValue` 拿着什么 `value` 已经 |
| `getFormattedValue()` | `string` | 字段显示的值 |
| `clear()` | `DatePickerComponent` | 清除值 |
| `setMinDate(date)` / `setMaxDate(date)` | `DatePickerComponent` | 限制 |
| `enable()` / `disable()` | `DatePickerComponent` | 已禁用状态 |
| `setReadOnly(readOnly)` / `isReadOnly()` | `DatePickerComponent` / `boolean` | 只读状态 |
| `setRequired(required)` | `DatePickerComponent` | 是否需要日期 |
| `checkValidity()` / `reportValidity()` | `boolean` | 缺少规定日期时虚假; `reportValidity()` 也显示字段错误 |
| `setSupportingText(text)` | `DatePickerComponent` | 支持案文; `null` 或 `''` 再次显示格式 |
| `calendar.goToDate(date)` / `nextMonth()` / `prevMonth()` / `nextYear()` / `prevYear()` | `void` | 不选择而移动日历 |
| `calendar.showDayView()` / `showMonthView()` / `showYearView()` / `getCurrentView()` | `void` / `string` | 观点 |
| `on(event, handler)` / `off(event, handler)` | `DatePickerComponent` | 活动 |
| `destroy()` | `void` | 删除取出器 |

### 事件

| 事件 | 有效载荷 | 说明 |
|-------|---------|-------------|
| `change` | `{ value, rangeEndDate, formattedValue, iso }` | 承诺值已改变: `value` 作为 `getValue()` 返回它,( 返回) `rangeEndDate` 范围结束( Q)`null` 否则, `iso` ISO 文本的值 |
| `open` / `close` | `{ value }` | 日历打开或关闭 |
| `loaderror` | `{ error }` | 延迟的日历块无法装入; 稍后打开可能再次尝试 |

每一个 `change` 形状相同,无论是日历、字段还是 `setValue()` 执行;当选择两个日期时, 一个对接范围会发出一次。 web 组件的 `change` 携带 `{ value, date }`: `value` 以ISO 日期为准, `YYYY-MM-DD`,范围为 `YYYY-MM-DD/YYYY-MM-DD`空为 `''`,以及 `date` 该 `Date` 工厂的 `value` 是一个 `Date` 及其 `iso` 文本,而网页组件的 `value` 文本及其内容 `date` 该 `Date`.

## 无障碍

<!-- accessibility -->

## 样式设置

```css
.mtrl-datepicker { }                     /* the field and its calendar */
.mtrl-datepicker__calendar { }           /* the dialog */
.mtrl-datepicker--docked, .mtrl-datepicker--modal, .mtrl-datepicker--fullscreen, .mtrl-datepicker--range { }
.mtrl-datepicker__modal-header, .mtrl-datepicker__title, .mtrl-datepicker__headline { }
.mtrl-datepicker__track { }              /* the swiping months */
.mtrl-datepicker__list, .mtrl-datepicker__subhead { }  /* full screen */
.mtrl-datepicker__days, .mtrl-datepicker__weekday, .mtrl-datepicker__cell, .mtrl-datepicker__day { }
.mtrl-datepicker__day--today, .mtrl-datepicker__day--selected, .mtrl-datepicker__cell--range { }
.mtrl-datepicker__years, .mtrl-datepicker__year, .mtrl-datepicker__months, .mtrl-datepicker__month { }
.mtrl-datepicker__footer, .mtrl-datepicker__cancel, .mtrl-datepicker__confirm, .mtrl-datepicker__close, .mtrl-datepicker__save { }
```

## 尺寸规格

从M3取枣花谱及其代币:

| 属性 | 值 |
|-----------|-------|
| 外地 | 将容器装入可达360dp; 缩放可装入的280dp,如文本字段( 构成) `TextFieldDefaults.MinWidth`) |
| 调制解调器 | 360dp wide, `surface-container-high`, 28dp corners, elevation 3, a 0.32 scrim |
| 页眉 | 120dp(128dp for a range);标题标签大,头条大(Title Large for a rane) |
| 全屏 | 取景口,没有角或高地,一个128dp头,有相近(x)和Save,小标题 |
| 工作日/天数 | 48dp单元格, 体型大; 40dp 圆选择 |
| 已选中 | `primary` 使用 `on-primary` 文本;今天有一个 1dp `primary` 大纲 |
| 范围 | A 40dp `secondary-container` 带,连续跨越相邻的可见月日,包括终点;月外文本保持哑音 |
| 年份 | 3 columns, 72 × 36dp items |
| 动议 | 月份幻灯片; 对话框在 |