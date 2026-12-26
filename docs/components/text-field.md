---
created: 2026-09-21
updated: 2026-12-21
status: published
---

# 文本字段

文本字段允许人们输入自由格式文本:一个名称、一个电子邮件地址、一个密码、一个段落。当无法从列表中选择答案时使用一个。它包入一个本地的 `<input>`,或 一种 `<textarea>`,在已填充或被勾画的容器中,并带有向外漂浮的标签,以及可选图标、附件和辅助文本。 [M3 文本字段准则](https://m3.material.io/components/text-fields/overview).

## 用法

`input` 随值变化而起火, `change` 等它被执行的时候

```example
text-field:
  label: Name
  name: name
  on change: save(value)
```

`variant` 为 `filled` (默认) `outlined`,或 ,或 `baseline`,填充的字段,下面有行和上角4dp。 `density: 'compact'` 将球场从56分降低到40分. `type: 'multiline'` 制作一个 `<textarea>`。如果没有页面的宽度,则文本字段将宽280dp;任何宽度,或伸展的布局,则胜出。

多行场从单行高起,随其内容而增长. `maxRows` 将生长限制在多行,以及 `rows` 从开始在多行处修正字段; `rows` 双双设定时胜出。在盖或固定高度后,文字会滚动到字段内,并被移动的标签下方。

## 示例

### Supporting text and errors

支持文本坐落在字段下并描述它。一个动作设置了错误状态:字段及其支持文本取出错误颜色,输入得到 `aria-invalid`. `setError(true, message)` 显示替换支持文本的一条消息,以及 `setError(false)` 复还之.

```example
text-field:
  label: Email
  type: email
  variant: outlined
  supportingText: We never share it
  action invalid:
    set supportingText: Enter a valid email address
    set error: true
```

### A character counter

与 `maxLength`,支持文本行以计数器结束, `0/160`,然后输入和 `setValue()`输入后设定或去除的限制(`<m-text-field maxlength>` 执行此操作) 添加或删除它。它描述输入,所以屏幕阅读器会用字段听到它,而不是在每一个键盘上,它会使用错误颜色,而字段错误时它会使用错误的颜色。

```example
text-field:
  label: Bio
  maxLength: 160
  supportingText: A line about you
```

### Affixes and icons

`prefixText` 和 `suffixText` 货币和单位等价值相邻; `leadingIcon` 和 `trailingIcon` 使用 SVG 标记。当没有它的地方建出球场时, 它们的设置器会创建槽 。

```example
text-field:
  label: Amount
  type: number
  prefixText: $
  suffixText: USD
  leadingIcon: labelIcon
```

### Connected fields

从3.22,一组加入文本字段和 [选择](select.md) 将两个字段相接后, 其角为 4dp; 结尾保留变体自己的角: 填充和被勾画出字段为 16dp, 顶端为 4dP, 下方为 平方 `baseline` 。田地堆放,或与 `orientation: 'horizontal'`。一个错误的字段是相隔的,角是自相间的,直到错误被清除为止。

```typescript fragment
import { createTextField, createTextFieldGroup } from 'material/components/text-field';

const address = createTextFieldGroup({
  ariaLabel: 'Address',
  fields: [
    createTextField({ label: 'Street', autocomplete: 'address-line1' }),
    createTextField({ label: 'City', autocomplete: 'address-level2' }),
    createTextField({ label: 'Postcode', autocomplete: 'postal-code' }),
  ],
});
document.body.append(address.element);
```

作为网络组件,这些域是该组的儿童.

```html
<m-text-field-group aria-label="Address">
  <m-text-field label="Street" autocomplete="address-line1"></m-text-field>
  <m-text-field label="City" autocomplete="address-level2"></m-text-field>
  <m-text-field label="Postcode" autocomplete="postal-code"></m-text-field>
</m-text-field-group>
```

组是 `role="group"` 以你所赐的名字命名它。它没有它自己的价值:读取每个字段,倾听每个字段。

### Text field suggestions

将本地建议列表传递给已填入或已概述的类别字段 `text`, `search`, `email`, `url` 或 `tel`。字符串既提供标签又提供值。对象可以设置不同的值,也可以禁用一个选项。

```typescript fragment
import { createTextField } from 'material/components/text-field';

const field = createTextField({
  label: 'City',
  autocomplete: 'address-level2',
  suggestions: ['Paris', { text: 'London', value: 'London, UK' }],
});
```

对于一个 `<m-text-field>`,设置元素的 `suggestions` 属性。替换数组以更新选项,或设置为 `undefined` 以删除菜单。

```typescript fragment
import { defineTextField } from 'material/elements';

defineTextField();
const city = document.querySelector('m-text-field')!;
city.suggestions = ['Paris', 'London'];
```

字段仍然接受免费文本, 并使用本地文本 `autocomplete` 保持它通常的意义 工厂的可选性 `filter(row, query)` 替换默认的大小写不敏感子字符串匹配。菜单显示前50个匹配并宣布总计。键入更多以缩小结果。

上下移动过去已禁用选项的突出显示。 输入接受突出显示的推荐, 或在没有选项时保持其正常的形式行为。 Excess and Tab 将菜单删除并保存已键入的文本。 选择建议点火 `input` 当文本更改并在模糊时执行更改。建议控制器首先在使用时加载。

## API

<!-- API: generated from mtrl's types and <m-text-field>'s spec in a later step. Until then these
tables are hand-written: keep them in line with the code, and add no prose restating them. -->

### 选项

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `type` | `'text' \| 'password' \| 'email' \| 'number' \| 'tel' \| 'url' \| 'search' \| 'multiline'` | `'text'` | 输入类型; `multiline` 制作一个 `<textarea>` |
| `variant` | `'filled' \| 'outlined' \| 'baseline'` | `'filled'` | 容器样式 |
| `density` | `'default' \| 'compact'` | `'default'` | 场高:56dp,或紧凑时为40dp(步) `-4` 自动调试 `--mtrl-density` 缩放; 类型和 24dp 图标保持不变) |
| `label` | `string` | `undefined` | 浮动标签 |
| `controlLabelOnly` | `boolean` | `false` | 点数 `ariaLabel` 单是输入,不是包装 |
| `name` | `string` | `undefined` | 输入的 `name`表格中,用于表格 |
| `value` | `string` | `''` | 初始价值 |
| `placeholder` | `string` | `' '` | 占位符文本; 省略时为空格, CSS可以告诉空域 |
| `required` | `boolean` | `false` | 输入的 `required` |
| `disabled` | `boolean` | `false` | 使字段非交互 |
| `readonly` | `boolean` | `false` | 输入的 `readonly` |
| `maxLength` | `number` | `undefined` | 输入的 `maxlength`字符计数器 |
| `rows` | `number` | `undefined` | 仅多行:固定可见行数;文字卷轴于其外(`rows` 在 `<m-text-field>`) |
| `maxRows` | `number` | `undefined` | 多行: 字段在向内滚动之前所生长的线条最多; 忽略时 `rows` 设定( E)`max-rows` 在 `<m-text-field>`) |
| `pattern` | `string` | `undefined` | 输入的验证 `pattern` |
| `suggestions` | `(string \| { text, value?, disabled? })[]` | `undefined` | 单行字段建议本地列表 |
| `filter` | `(row, query) => boolean` | `undefined` | 替换建议中的大小写不敏感子字符串匹配 |
| `autocomplete` | `string` | `undefined` | 输入的 `autocomplete` 符号 |
| `inputMode` | `'none' \| 'text' \| 'decimal' \| 'numeric' \| 'tel' \| 'search' \| 'email' \| 'url'` | `undefined` | 输入的 `inputmode` 虚拟键盘提示( E)`<m-text-field inputmode>`) |
| `enterKeyHint` | `'enter' \| 'done' \| 'go' \| 'next' \| 'previous' \| 'search' \| 'send'` | `undefined` | 输入的 `enterkeyhint` 密钥标签( E)`<m-text-field enterkeyhint>`) |
| `leadingIcon` | `string` | `undefined` | HTML,通常是SVG,在输入前 |
| `trailingIcon` | `string` | `undefined` | 输入后 HTML |
| `trailingIconLabel` | `string` | `undefined` | 使后导图标成为带有此可访问名称的按钮, 释放 `trailing` 当激活时;没有图标, 图标是装饰的 |
| `prefixText` | `string` | `undefined` | 数值前的静态文本 |
| `suffixText` | `string` | `undefined` | 数值后静态文本 |
| `supportingText` | `string` | `undefined` | 字段下的帮助文本 |
| `error` | `boolean` | `false` | 错误状态 |
| `class` | `string` | `undefined` | 根部额外 CSS 类 |
| `prefix` | `string` | `'mtrl'` | CSS 类名称的前缀 |

#### A group of fields

或 `createTextFieldGroup` takes. `<m-text-field-group>` 带 `orientation`, `aria-label` 和 `aria-labelledby`.

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `fields` | `(TextFieldComponent \| SelectComponent \| HTMLElement)[]` | `[]` | 田园,依次 |
| `orientation` | `'vertical' \| 'horizontal'` | `'vertical'` | 堆叠, 或并排 |
| `ariaLabel` | `string` | `undefined` | 组合的可访问名称 |
| `ariaLabelledBy` | `string` | `undefined` | 此 `id` 名称的元素 |
| `class` | `string` | `undefined` | 组内的额外 CSS 课 |
| `prefix` | `string` | `'mtrl'` | CSS 类名称的前缀 |

回来啦 `{ element, orientation, fields, destroy }`. `destroy()` 删除组的元素; 自行销毁字段。

### Properties

| 财产 | 类型 | 说明 |
|----------|------|-------------|
| `element` | `HTMLElement` | 根:字段,然后是支持文本行 |
| `field` | `HTMLElement` | 根下方的容器:标签、输入、大纲、图标和给补字。 锁定它而不是根部,因此支持的文本行从不将其推倒 |
| `input` | `HTMLInputElement \| HTMLTextAreaElement` | 本地控制 |
| `leadingIcon` / `trailingIcon` | `HTMLElement \| null` | 图标元素,当它们存在时 |
| `supportingTextElement` | `HTMLElement \| null` | 屏幕上的支持文本,当有文本时 |
| `prefixTextElement` / `suffixTextElement` | `HTMLElement \| null` | 存在时的附加元素 |

### 方法

#### Value and attributes

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `getValue()` / `setValue(value)` | `value: string` | `string` / `TextFieldComponent` | 输入值; 设置它刷新空态 |
| `setAttribute(name, value)` / `getAttribute(name)` / `removeAttribute(name)` | `name: string, value: string` | `TextFieldComponent` / `string \| null` | 输入的属性 |

#### Appearance

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `setVariant(variant)` / `getVariant()` | `variant: 'filled' \| 'outlined' \| 'baseline'` | `TextFieldComponent` / `'filled' \| 'outlined' \| 'baseline'` | 容器样式 |
| `setDensity(density)` / `getDensity()` | `density: 'default' \| 'compact'` | `TextFieldComponent` / `string` | 场高 |
| `setLabel(text)` / `getLabel()` | `text: string` | `TextFieldComponent` / `string` | 浮动标签 |

#### Icons and affixes

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `setLeadingIcon(html)` / `removeLeadingIcon()` | `html: string` | `TextFieldComponent` | 领先图标 |
| `setTrailingIcon(html, label?)` / `removeTrailingIcon()` | `html: string, label?: string` | `TextFieldComponent` | 后导图标; `label` 把它变成一个可以使用的名称的按钮 |
| `setPrefixText(text)` / `removePrefixText()` | `text: string` | `TextFieldComponent` | 前缀文本 |
| `setSuffixText(text)` / `removeSuffixText()` | `text: string` | `TextFieldComponent` | 后缀文本 |
| `updatePositions()` | 无 | `TextFieldComponent` | 重算标签和输入粘贴, 修改周围区域后, 上面的设置会完成 。 |

#### Supporting text and errors

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `setSupportingText(text, isError?)` / `removeSupportingText()` | `text: string, isError?: boolean` | `TextFieldComponent` | 帮助文本, 选择错误样式 |
| `setError(error, message?)` | `error: boolean, message?: string` | `TextFieldComponent` | 错误状态, 替换帮助文本的可选信件 |
| `isError()` | 无 | `boolean` | 字段是否出错 |

#### State, events and lifecycle

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `enable()` / `disable()` | 无 | `TextFieldComponent` | 残疾状态 |
| `on(event, handler)` / `off(event, handler)` | `event: string, handler: Function` | `TextFieldComponent` | 添加或删除一个听众 |
| `destroy()` | 无 | `void` | 拆掉组件并释放听众 |

### 事件

| 事件 | 说明 | 数据 |
|-------|-------------|------|
| `input` | 值随着用户类型或浏览器自动填充而改变 | `{ value, isEmpty, isAutofilled }` |
| `change` | 已承诺值 | `{ value, isEmpty, isAutofilled }` |
| `focus` / `blur` | 输入或失去焦点 | `{ isEmpty }` |

自动填充无键中键:检测到并发射为 `input` 使用 `isAutofilled: true`。网络组件的 `input` 和 `change` 携带 `{ value }`.

## 无障碍

<!-- accessibility -->

## 样式设置

根有两个子:字段,再取支持的文本行,它只存在于它持有帮助器或收发器时.

```text
.mtrl-text-field                root (element)
├─ .mtrl-text-field__field      the container (field): label, input, outline, icons, affixes
└─ .mtrl-text-field__supporting the row under it, in the flow
   ├─ .mtrl-text-field__helper  start
   └─ .mtrl-text-field__counter end
```

排行在流:一个将后续的推倒所包裹的帮助者,一个没有一排的球场高56dp.由于mtrl 0.10,标签,输入和插槽都在内部. `__field`,而不是根部的直接子嗣: CSS 写为 `.mtrl-text-field > .mtrl-text-field__input` 现在穿过田地, `.mtrl-text-field__field > …`。该词 `baseline` 变体的焦点线是 `.mtrl-text-field__field::before`.

```css
.mtrl-text-field { }
.mtrl-text-field--filled, .mtrl-text-field--outlined, .mtrl-text-field--baseline { }
.mtrl-text-field--density-compact, .mtrl-text-field--multiline { }
.mtrl-text-field--focused, .mtrl-text-field--empty, .mtrl-text-field--error, .mtrl-text-field--disabled { }
.mtrl-text-field__field, .mtrl-text-field__input, .mtrl-text-field__label { }
.mtrl-text-field__leading-icon, .mtrl-text-field__trailing-icon { }
.mtrl-text-field__prefix, .mtrl-text-field__suffix { }
.mtrl-text-field__supporting, .mtrl-text-field__helper, .mtrl-text-field__helper--error { }
.mtrl-text-field__counter { }
.mtrl-text-field__outline, .mtrl-text-field__outline--notched { }
.mtrl-text-field-group, .mtrl-text-field-group--vertical, .mtrl-text-field-group--horizontal { }
```

标签没有 `--floating` 类:随着根的起而起 `--focused` 和 `--empty` 选项。 `__outline`,其名称为: `__outline-notch` 绘制整个环, 并包含标签。 3. 16 兼容样式表显示其他两个段, `__outline-leading` 和 `__outline-trailing`,并打开标签周围的正文,以 `__outline--notched`。图标的设置在样式表。一个字段的宽度被测量为 `--mtrl-text-field-prefix-width` 和 `--mtrl-text-field-suffix-width`,这就是为什么 `updatePositions()` exists.

密度( 密度)`--mtrl-density` 或 `density: 'compact'`,缩放的第四步)会改变容器的高度,绝不改变其类型或图标。 `compact` 选项因此保留了"体大"和"24dp"图标。想要旧的更小的紧凑文本的页面可以在 CSS 中应用:

```css
.mtrl-text-field--density-compact .mtrl-text-field__input,
.mtrl-text-field--density-compact .mtrl-text-field__label,
.mtrl-text-field--density-compact .mtrl-text-field__prefix,
.mtrl-text-field--density-compact .mtrl-text-field__suffix {
  font-family: var(--mtrl-sys-typescale-body-medium-font);
  font-size: var(--mtrl-sys-typescale-body-medium-font-size);
  line-height: var(--mtrl-sys-typescale-body-medium-line-height);
  letter-spacing: var(--mtrl-sys-typescale-body-medium-letter-spacing);
  font-weight: var(--mtrl-sys-typescale-body-medium-font-weight);
}
```

## 尺寸规格

从 `_text-field.scss` ,在材料中,没有为它们命名M3令牌,并在一个浏览器中用3.21.1来测量;连接的字段,用3.22.0来测量.

| 属性 | 值 | 来源 |
|-----------|-------|--------|
| 实地高度 | 56dp | `.mtrl-text-field__input { height }` |
| 外野高地,紧凑 | 40dp | `--density-compact` (`--mtrl-density: -4`) |
| 集装箱角 | 16dp | `f.get-shape('large')` |
| 连接的字段 | 4DP角,两个相会,两个DP相隔 | 该 `-group` 规则 |
| 集装箱角 `baseline` | 4dp, top only | 该 `--baseline` 显示 |
| 输入粘贴 | 上面24dp, 上面16dp, 后面8dp, 前面的边界包括: | 该 `--filled` 和 `--outlined` 输入规则 |
| 输入粘接器, `baseline` | 24dp以上,每侧12dp,下7dp及其一dp行 | 该 `--baseline` 显示 |
| 图标 | 24dp | 图标规则 |
| 输入粘贴在图标旁边 | 52dp | 该 `--with-leading-icon` 和 `--with-trailing-icon` 输入规则 |
| 输入粘贴在附件旁 | 16dp,外加接字宽和2dp(宽度为32dp直到被测量) | `--with-prefix` 和 `--with-suffix`, `beside-affix` |
| 积极指标, `baseline` 仅限 | 1分P 休整 2分P 重心 | 输入的 `border-bottom` 和 `.mtrl-text-field__field::before` |
| 输入类型 | 体型大 | `m.typography('body-large')` |
| 辅助文本类型 | 标签小; 身体小于 `baseline` | `m.typography('label-small')` |
| 支持文本行 | 上面2dp, 相接方为16dp; 相接方为4dp和12dp `baseline` | `.mtrl-text-field__supporting { padding }` |
| 多行高处 | 开始于56dp(40dp)并随内容而增长 | 该 `--multiline` 输入规则 |
| 宽度,未大小 | 280dp | 编曲 `TextFieldDefaults.MinWidth` |