---
created: 2026-09-21
updated: 2026-11-30
status: published
---

# 对话框

对话框要求作出决定,或者在继续做其他事之前, 需要完成一个简短的任务: 丢弃草稿、确认删除、 选择铃声。 模式是: 无法在关闭前找到其后面的页面。对于不需要答案的信息,请使用一个 [小吃栏](snackbar.md)。参见 [M3 dialogs guidelines](https://m3.material.io/components/dialogs/overview).

## 用法

按钮是它的动作,每个都关闭. `layer: 'top'` 在浏览器的上层显示它, 以本地的 `<dialog>` 高于一切;网页组件总是如此。

```example
dialog:
  title: Discard draft?
  content: Your draft will be deleted.
  layer: top
  buttons:
    - { text: Cancel, variant: text, closeDialog: true }
    - { text: Discard, variant: text, closeDialog: true }
  action ask:
    open
```

## 示例

### Full screen

全屏对话框在紧凑窗口中执行任务。它头部有一个关闭按钮,是 `dialog` 而不是一个 `alertdialog`.

```example
dialog:
  title: New event
  content: Add a title, a time and guests.
  size: fullscreen
  layer: top
  buttons:
    - { text: Save, variant: text, closeDialog: true }
```

### Only its actions close it

工作会失去, scrim and `Escape` 能够避免关闭;然后,它的行动必须包括一条出路。

```example
dialog:
  title: Leave the survey?
  content: Your answers so far will be lost.
  closeOnOverlayClick: false
  closeOnEscape: false
  layer: top
  buttons:
    - { text: Stay, variant: text, closeDialog: true }
    - { text: Leave, variant: text, closeDialog: true }
```

### Subtitle and dividers

`divider` 画出一条线 上面和下面的内容,对于一个滚动的正文。

```example
dialog:
  title: Terms of service
  subtitle: Updated September 2026
  content: These terms apply to your use of the service.
  divider: true
  layer: top
  buttons:
    - { text: Accept, variant: text, closeDialog: true }
```

按钮 `onClick(event, dialog)` 运行它的行动,然后返回 `false` 保持对话框的打开; 网页组件的动作是您自己的按钮 。 `confirm({ message })` 问到对话中的问题,并解决答案。

## API

<!-- API: generated from mtrl's types and <m-dialog>'s spec in a later step. Until then these
tables are hand-written: keep them in line with the code, and add no prose restating them. -->

### 选项

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `title` | `string` | `undefined` | 给对话框取名的头条 |
| `subtitle` | `string` | `undefined` | 头条下方的一行 |
| `content` | `string` | `undefined` | 身体,作为 HTML |
| `buttons` | `DialogButton[]` | `[]` | 行动,顺序 |
| `size` | `'small' \| 'medium' \| 'large' \| 'fullwidth' \| 'fullscreen'` | `'medium'` | 宽度; `fullscreen` 入取地观道. `large` 由3.17 折耗出,以 4.0为单位: `medium` 560dp 顶盖相同 |
| `animation` | `'scale' \| 'slide-up' \| 'slide-down' \| 'fade'` | `'scale'` | 如何进出 |
| `footerAlignment` | `'right' \| 'left' \| 'center' \| 'space-between'` | `'right'` | 行动所在之处 |
| `divider` | `boolean` | `false` | 内容上下行 |
| `closeButton` | `boolean` | `true` 时间 `fullscreen`,则 `false` | 信头中的关闭按钮 |
| `open` | `boolean` | `false` | 是否打开 |
| `closeOnOverlayClick` | `boolean` | `true` | 点击线条是否关闭 |
| `closeOnEscape` | `boolean` | `true` | 是否为 `Escape` 关上它 |
| `layer` | `'top'` | `undefined` | 显示在顶层, 以本地 `<dialog>` 使用 `showModal()`。没有它,它就在其自己的覆盖 `container` |
| `container` | `HTMLElement` | `document.body` | 装在车上的地方 |
| `modal` | `boolean` | `true` | `false` 离开 `aria-modal`,其后面的页面会不断滚动;在顶层之外,它也仍然可以被达到 |
| `autofocus` | `boolean` | `true` | 打开时会集中注意力 |
| `trapFocus` | `boolean` | `true` | 保留 `Tab` 里面,里面,我看见了 |
| `role` | `'alertdialog' \| 'dialog'` | 由 `size` | 角色,,,, `dialog` 时间 `fullscreen` 和 `alertdialog` 其它情况 |
| `ariaLabel` | `string` | `undefined` | 无标题的名称 |
| `animationDuration` | `number` | `500` 打开, `150` 关闭 | 何时 `afteropen` 和 `afterclose` 随行,以毫秒计 |
| `zIndex` | `number` | `undefined` | 顶层外的上方的z指数 |
| `on` | `{ [event]: handler }` | `undefined` | 创建时注册的事件处理者 |
| `class` | `string` | `undefined` | 补充CSS类 |

#### A button

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `text` | `string` | 所需数额 | 标签 |
| `variant` | `string` | `'text'` | 按钮的变体 |
| `onClick` | `(event, dialog) => void \| boolean` | `undefined` | 其行动; `false` 保持对话框打开 |
| `closeDialog` | `boolean` | `true` | 是否关闭对话框 |
| `autofocus` | `boolean` | `false` | 对话框打开时聚焦 |
| `attributes` | `Record<string, unknown>` | `undefined` | 更多,我们... [按钮的选项](button.md) |
| `size` | `string` | `undefined` | 按钮大小 |

### 方法

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `open()` / `close()` / `toggle(open?)` | `open?: boolean` | `DialogComponent` | 打开或关闭 |
| `isOpen()` | 无 | `boolean` | 是否打开 |
| `setTitle(title)` / `getTitle()` | `title: string` | `DialogComponent` / `string` | 标题 |
| `setSubtitle(subtitle)` / `getSubtitle()` | `subtitle: string` | `DialogComponent` / `string` | 字幕 |
| `setContent(content)` / `getContent()` | `content: string` | `DialogComponent` / `string` | 身体,作为 HTML |
| `addButton(button)` / `removeButton(indexOrText)` | `button: DialogButton`, `indexOrText: number \| string` | `DialogComponent` | 添加或删除动作 |
| `getButtons()` | 无 | `DialogButton[]` | 行动 |
| `setSize(size)` / `setFooterAlignment(alignment)` | `size: DialogSize`, `alignment: DialogFooterAlignment` | `DialogComponent` | 动作所在的宽度 |
| `toggleDivider(show)` / `hasDivider()` | `show: boolean` | `DialogComponent` / `boolean` | 内容的行 |
| `getHeaderElement()` / `getContentElement()` / `getFooterElement()` | 无 | `HTMLElement \| null` | 其所属地区 |
| `confirm(options)` | `{ message, title?, confirmText?, cancelText?, confirmVariant?, cancelVariant?, size? }` | `Promise<boolean>` | 将内容和行动替换为问题, 打开, 并解析按下按钮 : `true` 以最后的确认者发誓, `false` 关闭任何其他方式(`Escape`, 尖锐, `close()`),它解决了 `false`。信息为文本 |
| `on(event, handler)` / `off(event, handler)` | `event: string, handler: Function` | `DialogComponent` | 添加或删除一个听众 |
| `destroy()` | 无 | `void` | 把它删除 |

| 财产 | 类型 | 说明 |
|----------|------|-------------|
| `element` | `HTMLElement` | 对话框 |
| `overlay` | `HTMLElement` | 上面层外的地盘 |

### 事件

| 事件 | 说明 | 数据 |
|-------|-------------|------|
| `beforeopen` / `beforeclose` | 即将打开或关闭; `preventDefault()` 别闹了 | `{ dialog, preventDefault, defaultPrevented }` |
| `open` / `close` | 内出水 `open()` 和 `close()`,当对话框打开或关闭时。动画完成是 `afteropen` / `afterclose` | `{ dialog }` |
| `afteropen` / `afterclose` | 动画结束了 | `{ dialog }` |

网络组件的 `open` 财产和物业,将永存,并依附它。它派遣 `open` 和 `close`,没有细节,和 `cancel` 何时 `Escape` 要求关闭,哪些 `preventDefault()` refuses.

## 无障碍

<!-- accessibility -->

## 样式设置

```css
.mtrl-dialog, .mtrl-dialog--visible { }
.mtrl-dialog--small, .mtrl-dialog--large, .mtrl-dialog--fullwidth, .mtrl-dialog--fullscreen { }
.mtrl-dialog--slide-up, .mtrl-dialog--slide-down, .mtrl-dialog--fade { }
.mtrl-dialog__overlay { }                 /* the scrim, outside the top layer */
.mtrl-dialog__header, .mtrl-dialog__header-title, .mtrl-dialog__header-subtitle { }
.mtrl-dialog__header-close, .mtrl-dialog__content, .mtrl-dialog__footer { }
.mtrl-dialog__footer--left, .mtrl-dialog__footer--center, .mtrl-dialog__footer--space-between { }
.mtrl-dialog__header-divider, .mtrl-dialog__footer-divider { }
```

## 尺寸规格

| 属性 | 值 |
|-----------|-------|
| 集装箱 | `surface-container-high`, 28dp corners, elevation 3 |
| 宽度 | 280dp to 560dp; `small` 最多360分( 最多) |
| 闪光 | `scrim` at 32% |
| 标题 | 标题小, `on-surface` |
| 辅助文本 | 体 中 体 `on-surface-variant` |
| 铺垫 | 24dp; 16dp 标题和内容之间 |
| 操作 | 8dp apart |
| 全屏 | No corners; 56dp header, Title Large |