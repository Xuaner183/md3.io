---
created: 2026-09-21
updated: 2026-09-30
status: published
---

# 底部面板

底页中包含锁定在屏幕下方的次要内容:共享选项,过滤器,地图上一个位置的细节. A **模式** 工作表覆盖页上有一条线,直到关闭; a **标准** 工作表会让页放在旁边。 [M3 底页准则](https://m3.material.io/components/bottom-sheets/overview).

## 用法

开张工作表部分被扩展,显示内容可达屏幕的一半;拖取手柄可以将其扩展至全高,并下行关闭.

```example
bottom-sheet:
  variant: modal
  title: Share
  content: Anyone with the link can view it.
  action share:
    open
```

## 示例

### Standard

标准工作表没有缩写,所以后面的页面仍然需要点击.

```example
bottom-sheet:
  variant: standard
  title: Nearby places
  content: Three cafés within a five-minute walk.
```

### Peek height

`peekHeight` 设置以像素为单位的部分扩展高; `expand()` 和 `collapse()` 移动到两个高地之间。

```example
bottom-sheet:
  variant: modal
  title: Filters
  peekHeight: 160
  content: Price, distance and opening hours.
```

### Only its content closes it

为了完成这个步骤, 刺痛, `Escape` 拖动柄可以不被关闭。

```example
bottom-sheet:
  variant: modal
  title: Before you continue
  content: Review the updated terms.
  dragHandle: false
  closeOnScrimClick: false
  closeOnEscape: false
```

## API

<!-- API: generated from mtrl's types and <m-bottom-sheet>'s spec in a later step. Until then
these tables are hand-written: keep them in line with the code, and add no prose restating them. -->

### 选项

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `variant` | `'standard' \| 'modal'` | `'modal'` | 是否覆盖页面; 网页组件为标准,不包含 `modal` |
| `title` | `string` | `undefined` | 工作表名称的标题 |
| `content` | `string \| HTMLElement` | `undefined` | 主体,作为 HTML 或元素 |
| `dragHandle` | `boolean` | `true` | 把手,一个按钮,拖着它 |
| `peekHeight` | `number` | `undefined` | 以像素表示的部分扩展高;没有它, 内容可达屏幕的一半 |
| `maxWidth` | `number` | `640` | 以像素和过去为中心 生长得越多 |
| `initialState` | `'hidden' \| 'partial' \| 'expanded'` | `'hidden'` | 开多远? |
| `closeOnScrimClick` | `boolean` | `true` | 点击 scrim 是否关闭模式表 |
| `closeOnEscape` | `boolean` | `true` | 是否为 `Escape` 关闭它; 标准工作表只从里面关闭 |
| `layer` | `'top'` | `undefined` | 在上层显示一个模式工作表, 以本地形式 `<dialog>` 使用 `showModal()`;网页组件的模式表总是 |
| `container` | `HTMLElement` | `document.body` | 装在车上的地方 |
| `on` | `{ open?, close?, stateChange?, dragStart?, dragEnd? }` | `undefined` | 创建时注册的事件处理者 |
| `class` | `string` | `undefined` | 补充CSS类 |

### 方法

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `open()` / `close()` | 无 | `BottomSheetComponent` | 打开部分扩展,或者关闭 |
| `expand()` / `collapse()` | 无 | `BottomSheetComponent` | 移动到它的全高或部分高地,如果关闭,打开它 |
| `isOpen()` | 无 | `boolean` | 是否在任一高度打开 |
| `getState()` | 无 | `'hidden' \| 'partial' \| 'expanded'` | 开多远 |
| `setTitle(title)` / `setContent(content)` | `title: string`, `content: string \| HTMLElement` | `BottomSheetComponent` | 头条,身体 |
| `on(event, handler)` / `off(event, handler)` | `event: string, handler: Function` | `BottomSheetComponent` | 添加或删除一个听众 |
| `destroy()` | 无 | `void` | 把它删除 |

### 事件

| 事件 | 说明 | 数据 |
|-------|-------------|------|
| `open` / `close` | 打开或关闭 | 无 |
| `stateChange` | 移动到隐藏、部分和扩展之间 | `{ state, previous }` |
| `dragStart` / `dragEnd` | 拖动手柄开始,或者结束并解决 | 无 / `{ state, previous }` |

网络组件发送 `open`, `close`, `expand` 和 `collapse`,没有细节; `expanded` 属性反映全高。

## 无障碍

<!-- accessibility -->

## 样式设置

```css
.mtrl-bottom-sheet { }                     /* the fixed layer, holding the scrim and the sheet */
.mtrl-bottom-sheet--modal, .mtrl-bottom-sheet--standard { }
.mtrl-bottom-sheet--hidden, .mtrl-bottom-sheet--partial, .mtrl-bottom-sheet--expanded { }
.mtrl-bottom-sheet__scrim { }              /* a modal sheet's, outside the top layer */
.mtrl-bottom-sheet__container { }          /* the sheet */
.mtrl-bottom-sheet__handle, .mtrl-bottom-sheet__header, .mtrl-bottom-sheet__title { }
.mtrl-bottom-sheet__content { }
```

## 尺寸规格

| 属性 | 值 |
|-----------|-------|
| 集装箱 | `surface-container-low`28dp上角,高一级 |
| 最大宽度 | 640dp |
| 拖动手柄 | 一个48dp按钮, 画出一个 32x4dp 栏 `on-surface-variant`; 焦点环 `secondary` |
| 标题 | 标题小, `on-surface` |
| 内容 | 体 中 体 `on-surface-variant`, 24dp 边 |
| 闪光 | `scrim` at 32% |
| 设置拖曳 | 56分/秒,或一闪一闪 |