---
created: 2026-09-21
updated: 2026-09-30
status: published
---

# 侧边面板

边表夹有支持页面的内容, 并停靠在页面的侧面: 筛选到结果列表的旁边, 选择项目的细节 。 A **模式** 工作表覆盖页上有一条线,直到关闭; a **标准** 工作表没有,页面仍可使用。请参见 [M3侧面表准则](https://m3.material.io/components/side-sheets/overview).

## 用法

`close` 火却闭口:它紧紧的扣子, `Escape` 或 `close()`.

```example
side-sheet:
  variant: modal
  title: Filters
  content: Narrow the results by price and distance.
  on close: refreshResults()
  action showFilters:
    open
```

## 示例

### Standard, at the start

标准工作表坐着 `surface` 也没有刺痛。 `position` 逻辑 : `start` 是指从左到右页的左边缘,从右到左页的右边缘。

```example
side-sheet:
  variant: standard
  position: start
  title: Details
  content: Created on 3 September by Ada.
```

### Wider, without a close button

`width` 以像素显示, 最多400个。如果没有关闭按钮, 工作表需要另一种关闭方式:这里显示 和 。 `Escape`.

```example
side-sheet:
  variant: modal
  width: 360
  closeButton: false
  title: Sections
  content: Overview, specs, accessibility.
```

`toggle()` 打开一个已关闭的工作表并关闭一个已打开的工作表。

## API

<!-- API: generated from mtrl's types and <m-side-sheet>'s spec in a later step. Until then
these tables are hand-written: keep them in line with the code, and add no prose restating them. -->

### 选项

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `variant` | `'standard' \| 'modal'` | `'modal'` | 是否覆盖页面; 网页组件为标准,不包含 `modal` |
| `position` | `'start' \| 'end'` | `'end'` | 它的边缘, 向着读取方向 |
| `title` | `string` | `undefined` | 工作表名称的标题 |
| `content` | `string \| HTMLElement` | `undefined` | 主体,作为 HTML 或元素 |
| `width` | `number` | `256` | 其宽度以像素为单位 |
| `maxWidth` | `number` | `400` | 以像素显示的体积越大 |
| `closeButton` | `boolean` | `true` | 信头中的关闭按钮 |
| `closeOnScrimClick` | `boolean` | `true` | 点击 scrim 是否关闭模式表 |
| `closeOnEscape` | `boolean` | `true` | 是否为 `Escape` 关闭它; 标准工作表只从里面关闭 |
| `open` | `boolean` | `false` | 是否打开 |
| `layer` | `'top'` | `undefined` | 在上层显示一个模式工作表, 以本地形式 `<dialog>` 使用 `showModal()`;网页组件的模式表总是 |
| `container` | `HTMLElement` | `document.body` | 装在车上的地方 |
| `on` | `{ open?, close? }` | `undefined` | 创建时注册的事件处理者 |
| `class` | `string` | `undefined` | 补充CSS类 |

### 方法

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `open()` / `close()` / `toggle()` | 无 | `SideSheetComponent` | 打开或关闭 |
| `isOpen()` | 无 | `boolean` | 是否打开 |
| `setTitle(title)` / `setContent(content)` | `title: string`, `content: string \| HTMLElement` | `SideSheetComponent` | 头条,身体 |
| `on(event, handler)` / `off(event, handler)` | `event: 'open' \| 'close', handler: Function` | `SideSheetComponent` | 添加或删除一个听众 |
| `destroy()` | 无 | `void` | 把它删除 |

### 事件

| 事件 | 说明 | 数据 |
|-------|-------------|------|
| `open` / `close` | 打开或关闭 | 无 |

网络组件也会发送,没有细节 。

## 无障碍

<!-- accessibility -->

## 样式设置

```css
.mtrl-side-sheet, .mtrl-side-sheet--open { }   /* the fixed layer, holding the scrim and the sheet */
.mtrl-side-sheet--modal, .mtrl-side-sheet--standard { }
.mtrl-side-sheet--start, .mtrl-side-sheet--end { }
.mtrl-side-sheet__scrim { }                    /* a modal sheet's, outside the top layer */
.mtrl-side-sheet__container { }                /* the sheet */
.mtrl-side-sheet__header, .mtrl-side-sheet__title, .mtrl-side-sheet__close { }
.mtrl-side-sheet__content { }
```

## 尺寸规格

| 属性 | 值 |
|-----------|-------|
| 集装箱 | 标准 `surface`,无高;模式 `surface-container-low`, elevation 1 |
| 角点 | 模式:页面正对面为16dp;标准:无 |
| 宽度 | 默认为256dp,最多为400dp |
| 页眉 | 高72dp,上下16dp,相接有24dp,相隔12dp; 标题大, `on-surface` |
| 关闭按钮 | 40dp, `on-surface-variant` 图标 |
| 内容 | 体 中 体 `on-surface-variant`, 24dp 边 |
| 闪光 | `scrim` at 32% |