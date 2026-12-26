---
created: 2026-09-21
updated: 2026-11-21
status: published
---

# 表单

窗体从布局中构建出一组字段,并保存其数据:它读取并设置,知道何时更改,验证并提交. M3没有窗体组件;它的字段是 `material`喜欢,比如 [文本字段](text-field.md),M3的指南 适用于他们。

从 **material-addons**。表单是工厂专用;Avatar, Skeleton和Stepper 的网络组件也包含在 3. 2. 0 中,Anion 增加了一个。表单的布局名称是 : `material`工厂,所以这些例子使用平原JavaScript:香草厂,在任何框架都起作用.

## 用法

版式是一组 `[factory, name, options]`。一个命名的字段 `info.<key>` (或 ) 或 减 减 `data.<key>`)是数据 `<key>`; 按钮名称 `submit` 和 `cancel` 提交并重置窗体,并启用,同时其数据与起始数据不同。

```javascript
import { createForm } from 'material-addons';
import { createTextField, createSwitch, createButton } from 'material';

const form = createForm({
  layout: [
    [createTextField, 'info.name', { label: 'Name' }],
    [createTextField, 'info.email', { label: 'Email', type: 'email' }],
    [createSwitch, 'info.newsletter', { label: 'Newsletter' }],
    [createButton, 'cancel', { text: 'Cancel', variant: 'text' }],
    [createButton, 'submit', { text: 'Save', variant: 'filled' }],
  ],
  data: { name: 'Ada', email: 'ada@example.com', newsletter: true },
  onSubmit: (data) => myApi.saveUser(data),
  container: document.body,
});
```

排版项目也可以是元素, `['section', { class: 'details' }, ...children]`,以组合田园。

## 示例

### Validation

每个规则都验证一个字段的值,所有数据都放在手头:它返回 `true`,或一条消息。 `validate()` 显示字段上的信息,以及 `submit()` 先证入.

```javascript
import { createForm } from 'material-addons';
import { createTextField } from 'material';

const form = createForm({
  layout: [
    [createTextField, 'info.password', { label: 'Password', type: 'password' }],
    [createTextField, 'info.confirm', { label: 'Confirm password', type: 'password' }],
  ],
  validation: [
    { field: 'password', validate: (value) => String(value ?? '').length >= 8 || 'At least 8 characters' },
    { field: 'confirm', validate: (value, data) => value === data.password || 'The passwords differ' },
  ],
  container: document.body,
});

const { valid, errors } = form.validate();
```

### Submitting

与 `action`, `submit()` 以 JSON 格式发送数据 `fetch`,则 `method` (`POST` 默认; `onSubmit` 替换请求。在提交请求时,控件已禁用。

```javascript
import { createForm } from 'material-addons';
import { createTextField, createButton } from 'material';

const form = createForm({
  action: '/api/profile',
  method: 'PUT',
  layout: [
    [createTextField, 'info.city', { label: 'City' }],
    [createButton, 'submit', { text: 'Save', variant: 'filled' }],
  ],
  container: document.body,
});

form.on('submit:success', () => router.go('/profile'));
```

### Loading data

`setData(data, true)` 将数据设定为新的起点,因此窗体没有被修改。 `setData(data)` 修改它作为编辑。

```javascript
import { createForm } from 'material-addons';
import { createTextField } from 'material';

const form = createForm({
  layout: [[createTextField, 'info.name', { label: 'Name' }]],
  container: document.body,
});

form.setData({ name: 'Grace' }, true);
```

`protectChanges` 守护未保存的更改 : `beforeUnload` 询问页面左出前,以及 `onDataOverwrite` 块单击窗体外并释放 `data:conflict`,其名称为: `cancel()` 保留更改,并 `proceed()` 丢弃他们

## API

<!-- API: generated from material-addons' types in a later step. Until then these tables are
hand-written: keep them in line with the code, and add no prose restating them. -->

### 选项

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `layout` | `LayoutSchema` | `undefined` | 字段、按钮和元素 |
| `skeleton` | `boolean` | `false` | 显示布局占位符直至 `reveal()` 以字段替换它们 |
| `data` | `FormData` | `undefined` | 数据从 |
| `container` | `HTMLElement` | `undefined` | 装在车上的地方 |
| `action` | `string` | `undefined` | 哪里 哪里 哪里 `submit()` 发送数据 |
| `method` | `'GET' \| 'POST' \| 'PUT' \| 'PATCH' \| 'DELETE'` | `'POST'` | 如何传递 |
| `onSubmit` | `(data, form) => Promise<unknown>` | `undefined` | 以请求取代请求 |
| `onCancel` | `(form) => void` | `undefined` | 运行在 `cancel` 替换 `reset()` |
| `controls` | `string[] \| null` | `['submit', 'cancel']` | 扣子会把它接上 `null` 无线 |
| `useChanges` | `boolean` | `true` | 仅在数据更改时启用控件 |
| `validation` | `FormValidationRule[]` | `[]` | `{ field, validate(value, data), message? }`: `validate` 返回时 `true` 或消息 |
| `showFieldErrorMessages` | `boolean` | `true` | 显示信件所在字段, 或仅显示错误状态 |
| `protectChanges` | `boolean \| { beforeUnload?, onDataOverwrite? }` | `false` | 警卫未保存的更改; `true` 两者都是 |
| `sysinfo` | `string[]` | `[]` | 数据中遗漏的字段 |
| `autocomplete` | `'on' \| 'off'` | `'off'` | 表格的 `autocomplete` |
| `on` | `FormEventHandlers` | `undefined` | 创建时注册的事件处理者 |
| `class` | `string` | `undefined` | 补充CSS类 |
| `prefix` | `string` | `'mtrl'` | CSS 类名称的前缀 |

### 方法

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `getData()` / `setData(data, silent?)` | `data: FormData, silent?: boolean` | `FormData` / `FormComponent` | 数据; `silent` 把它设定为起点 |
| `getFieldValue(name)` / `setFieldValue(name, value, silent?)` | `name: string, value: FieldValue` | `FieldValue` / `FormComponent` | 一个字段的价值 |
| `getField(name)` / `getFieldNames()` | `name: string` | `FormField \| undefined` / `string[]` | 田园 |
| `isModified()` / `getDataState()` | 无 | `boolean` / `'pristine' \| 'dirty'` | 数据是否与其起点不同 |
| `snapshot()` | 无 | `void` | 使当前数据成为起点 |
| `reveal()` | 无 | `void` | 用字段替换骨架占位符, 清除窗体繁忙的状态 |
| `reset(force?)` / `clear(force?)` | `force?: boolean` | `boolean` | 回到起点,或者空地; `false` 当更改保护停止时 |
| `validate()` / `validateField(name)` | `name: string` | `{ valid, errors }` / `string \| undefined` | 校验并显示信件 |
| `getFieldError(name)` / `setFieldError(name, message)` / `clearFieldError(name)` / `clearErrors()` | `name: string, message: string` | `string \| undefined` / `FormComponent` | 错误 |
| `submit(options?)` | `{ method?, headers?, validate?, handler? }` | `Promise<unknown>` | 校验,除非 `validate: false`,并提交 |
| `enable()` / `disable()` | 无 | `FormComponent` | 每个字段 |
| `enableControls()` / `disableControls()` | 无 | `FormComponent` | 此 `submit` 和 `cancel` 按钮 |
| `on(event, handler)` / `off(event, handler)` / `emit(event, data?)` | `event: string` | `FormComponent` / `void` | 听众,以及你们自己的事件 |
| `destroy()` | 无 | `void` | 把它删除 |

| 财产 | 类型 | 说明 |
|----------|------|-------------|
| `element` | `HTMLElement` | 根头 |
| `form` | `HTMLFormElement` | 此 `<form>` 里面,里面,我看见了 |
| `ui` | `Record<string, unknown>` | 版式中每个命名组件 |
| `fields` | `Map<string, FormField>` | 数据字段 |
| `state` | `FormState` | `{ modified, submitting, disabled, initialData, currentData, errors }` |

`DATA_STATE` 和 `FORM_EVENTS` 正在输入 `material-addons/components/form/constants`.

### 事件

| 事件 | 说明 | 数据 |
|-------|-------------|------|
| `change` / `field:change` | 字段已更改 | `{ name, value }` |
| `state:change` | 数据是否被修改 | `{ modified, state }` |
| `data:set` / `data:get` | `setData()` 或 `getData()` 被叫着 | 数据 |
| `submit` | 它正在提交 | 数据 |
| `submit:success` / `submit:error` | 提交或失败 | 回复/ 错误 |
| `validation:error` | 验证失败 | `{ [field]: message }` |
| `reset` | 重设了 | 无 |
| `data:conflict` | 受保护的更改即将丢失 | `{ currentData, newData, cancelled, cancel(), proceed() }` |

## 无障碍

- 本地人 本地人 当地人 `<form>`;每个字段保留了自己的语义,标签和键盘.
- 校验消息是字段的辅助文本,其错误是表示其
  `aria-invalid`.
- `Enter` 字段中不提交表格:提交是 `submit` 按钮,或
  `submit()`.

## 样式设置

```css
.mtrl-form { }
.mtrl-form--modified, .mtrl-form--submitting { }
```
