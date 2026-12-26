---
created: 2026-09-21
updated: 2026-11-30
status: published
---

# 消息提示条

小吃栏告诉人们应用程序在屏幕下方做过的事情:一个信息存档,一个照片保存。它不带焦点或要求任何东西,最多有一个动作,比如Undo。对于一个决定,使用一个 [对话框](dialog.md)。参见 [M3 snackbar guidelines](https://m3.material.io/components/snackbar/overview).

## 用法

`show()` 放在页面上每个小吃栏的队列中:一次一个节目,其他人等待轮到他们。没有动作,它会超过4秒。

```example
snackbar:
  message: Photo saved
  action tell:
    open
```

## 示例

### Undo

动作小吃店会一直呆到被采取行动或被解散为止,所以有时间到达它。动作会关闭它。

```example
snackbar:
  message: Message archived
  action: Undo
  on action: undoArchive()
  action archive:
    open
```

### A close button, and how long it stays

`dismissible` 添加一个关闭按钮 。 `duration` 为 `short` (4s), `long` (10s), `indefinite`,或毫秒,或数秒。

```example
snackbar:
  message: Update available
  dismissible: true
  duration: long
  action tell:
    open
```

### Replacing the one on screen

当只有最新消息才重要的时候 `queueBehavior: 'replace'` 关闭屏幕上的快餐栏,并放下等待者。

```example
snackbar:
  message: Upload complete
  queueBehavior: replace
  action tell:
    open
```

`position` 放在这 `start`, `center` 或 `end` 的下边。 `layer: 'top'` 在浏览器的上层显示它;当模式对话框打开时,它会移动到对话框内部,因此它仍然可以读取和使用。 网络组件总是在上层 。 `clearSnackbars()` 关闭屏幕上的那个,然后放下队列,当他们正在讨论的事情消失时。

## API

<!-- API: generated from mtrl's types and <m-snackbar>'s spec in a later step. Until then these
tables are hand-written: keep them in line with the code, and add no prose restating them. -->

### 选项

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `message` | `string` | 所需数额 | 文本,最多两行 |
| `action` | `string` | `undefined` | 动作的标签 |
| `dismissible` | `boolean` | `false` | 关闭按钮 |
| `closeLabel` | `string` | `'Dismiss'` | 关闭按钮的可访问名称 |
| `compactClose` | `boolean` | `false` | 以40dp关闭按钮代替48dp; `compact-close` 网络组件。 |
| `focusShortcut` | `string \| false` | `'F8'` | 一个非特征 `KeyboardEvent.key` 名称(如 `'F6'`, `'F8'` 或 `'F9'`,没有保留修改符),在屏幕上将焦点移动到动作按钮; `false`, `'off'`, `''` 或单字符串使其无法操作(`<m-snackbar focus-shortcut>`) |
| `duration` | `'short' \| 'long' \| 'indefinite' \| number` | `'indefinite'` 和动作,否则 `'short'` | 停留时间:4秒、10秒、关闭前或毫秒(`0` 无限期) |
| `position` | `'center' \| 'start' \| 'end'` | `'center'` | 沿着底部的边缘 |
| `queueBehavior` | `'queue' \| 'replace'` | `'queue'` | 是否等待轮到它,还是替换队列 |
| `layer` | `'top'` | `undefined` | 在顶层显示,在最顶级模式对话框内,而其中一个是打开的 |
| `onAction` / `onOpen` / `onClose` / `onFocus` | `(event: SnackbarEvent) => void` | `undefined` | 处理器 `action`, `open`, `close` 和 `focus` |
| `on` | `{ open?, close?, action?, dismiss?, focus? }` | `undefined` | 创建时注册的事件处理者 |
| `class` | `string` | `undefined` | 补充CSS类 |
| `prefix` | `string` | `'mtrl'` | CSS 类名称的前缀 |

### 方法

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `show()` / `hide()` | 无 | `SnackbarComponent` | 排队显示,或用理由关闭 `api` |
| `isOpen()` | 无 | `boolean` | 是否在屏幕上 |
| `getMessage()` / `setMessage(message)` | `message: string` | `string` / `SnackbarComponent` | 案文 |
| `getAction()` / `setAction(text)` | `text: string` | `string` / `SnackbarComponent` | 动作的标签 |
| `getDuration()` / `setDuration(duration)` | `duration: SnackbarDuration` | `number` / `SnackbarComponent` | 持续多久, 以毫秒计; 屏幕上的变化再次开始计数 |
| `getPosition()` / `setPosition(position)` | `position: 'center' \| 'start' \| 'end'` | `string` / `SnackbarComponent` | 其所坐处. |
| `on(event, handler)` / `off(event, handler)` | `event: string, handler: Function` | `SnackbarComponent` | 添加或删除一个听众 |
| `destroy()` | 无 | `void` | 把它删除 |

| 财产 | 类型 | 说明 |
|----------|------|-------------|
| `element` | `HTMLElement` | 点心 |
| `state` | `'visible' \| 'queued' \| 'hidden'` | `queued` 介于 `show()` 并打开屏幕, `visible` 当它出现在屏幕上 |
| `actionButton` / `closeButton` | `HTMLElement \| undefined` | 按钮 |

`clearSnackbars()`,从 `material`关闭屏幕上的小吃栏 并放下等待者。

### 事件

| 事件 | 说明 | 数据 |
|-------|-------------|------|
| `open` | 屏幕上放着 | `{ snackbar, originalEvent }` |
| `action` | 动作被使用 | `{ snackbar, originalEvent }` |
| `focus` | 快捷键将焦点移动到动作按钮 | `{ snackbar, originalEvent }` |
| `close` / `dismiss` | 关了 | `{ snackbar, reason, originalEvent }` |

`reason` 为 `timeout`, `action`, `close-button`, `escape`, `api` 或 `queue` (替换或清除)。网络组件需要 `focus-shortcut` (`focus-shortcut="F6"`, `focus-shortcut="false"`)和发送 `open`, `action`, `focus` 和 `close`; 其编号 `close` 携带 `{ reason }`。该清单 `open` 属性在屏幕上是真实的,而不是在等待其转弯时。

## 无障碍

<!-- accessibility -->

## 样式设置

它的颜色是反向角色,因此它读作相反主题的表面.

```css
.mtrl-snackbar, .mtrl-snackbar--visible { }
.mtrl-snackbar--center, .mtrl-snackbar--start, .mtrl-snackbar--end { }
.mtrl-snackbar--with-action, .mtrl-snackbar--dismissible { }
.mtrl-snackbar--action-below { }   /* an action wider than 128dp, on its own line */
.mtrl-snackbar__text, .mtrl-snackbar__action, .mtrl-snackbar__close { }
```

## 尺寸规格

| 属性 | 值 |
|-----------|-------|
| 集装箱 | `inverse-surface`, 4dp corners, elevation 3 |
| 高度 | 双行48dp, 68dp |
| 文本 | 体 中 体 `inverse-on-surface`,最多两行 |
| 行动 | `inverse-primary`; 宽于128dp 的文本下方 |
| 铺垫 | 开始时为 16dp, 文本和动作之间为 8dp |
| 动议 | 快速效应春季的外观 快速空间一的相差0.8 |