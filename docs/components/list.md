---
created: 2026-09-21
updated: 2026-12-04
status: published
---

# 列表

列表是文本和图像的连续垂直索引:每行有头条,有线条,支持文本,并引导和后行内容,如图标、相机或时间。行高一、二或三行,可以选择,一次或多次。参见 [M3 list guidelines](https://m3.material.io/components/lists/overview).

## 用法

每个项目都有 `id` 和a 数据 `headline`。默认情况下,行是选择它的按钮,选择另一行移动选择。

```example
list:
  ariaLabel: Ideas for today
  items:
    - { id: walk, headline: Morning walk }
    - { id: read, headline: Read a chapter }
    - { id: cook, headline: Try a new recipe }
```

### Compact density

交互式列表行可以在48 CSS px 下设定触控目标 。 `--mtrl-density` 数值 `-3` 结束 `-5`。紧凑的一行可以高36 CSS px。 [WCAG 2.5.8 size requirement](https://www.w3.org/TR/WCAG22/#target-size-minimum) 当其可操作区域包含一个完整的 24 × 24 CSS px 平方。提供这些密度作为选择输入,并有一个可访问的控制器返回密度 `0`控制器至少保持48×48 CSS px.

## 示例

### Anatomy

`supportingText` 和 `overline` 做一行高一行一行一行两行三行; `lines` 设所. `leading` 和 `trailing` 已经 `{ type, content }`: an `icon`, `avatar`, `image` 或 `video` 领先,和 `icon` 或 `text` trailing. `{ kind: 'subheader' }` 标题组和 `{ kind: 'divider' }` 分开一个, `inset` 与文本排出一行。 `trackSelection: false` 使行只显示。

```example
list:
  ariaLabel: Places
  trackSelection: false
  items:
    - { kind: subheader, headline: Places to explore }
    - { id: trail, headline: Mountain trail, supportingText: 5 km loop, leading: { type: icon, content: locationIcon }, trailing: { type: text, content: 40 min } }
    - { kind: divider, inset: true }
    - { id: garden, headline: Botanical garden, supportingText: Open until 6 pm, leading: { type: icon, content: locationIcon }, trailing: { type: text, content: 15 min } }
```

### Several selected

`multiSelect` 使行被一起选择,以及 `initialSelection` (或物品的) `selected`)设置开始选定的行。 `disabled` 无法选择行或焦点 。

```example
list:
  ariaLabel: Countries
  multiSelect: true
  initialSelection: [fr, jp]
  items:
    - { id: fr, headline: France }
    - { id: de, headline: Germany, disabled: true }
    - { id: jp, headline: Japan }
```

选择的输出 `select` 使用 `{ item, value, element, action, originalEvent, component, preventDefault, defaultPrevented }` 在选择移动之前; `preventDefault()` 离开原位置。选择选定的行将取消它。web 组件发送 `activate` 使用 `{ value }`,则 `change` 使用 `{ value, values }` 当选择移动时, 一条线索 `control` 或 `custom` 插槽控制应用程序的自身控制;组件实例——任何带有 `element`,例如, `createSwitch({})` 贡献其元素。 无法访问自己名称的控件将行头条作为名称, 并将支持文本作为其描述; 应用程序总是获胜。 使用此选项后, 将标题作为标题 。 `trackSelection`,可核对控制是行的动作:单击行的动作到达它,而行的选定状态遵循控制状态。不可核对的后行控制保持独立,点击它不会选择行。后行控制按其内容大小;填充其容器的控制,如滑动器,不是列表行控制,而是排出行外。 `renderItem(item, index)` 使应用程序行成为路径。列表使每个项目都成为条目;对于长数据或远程数据,请使用 [单数](https://vlist.io).

### Single-select listbox (`withSingleSelectListbox`)

对于用户选择一个选项的列表, 使用 WAI- ARIA 单选 `listbox` 模式(而不是动作行或多选择复选框),将一个 `trackSelection: true, multiSelect: false` 列表为 `withSingleSelectListbox` 从 `material/components/list`:

```typescript
import { createList, withSingleSelectListbox } from 'material/components/list';

const list = withSingleSelectListbox(
  createList({
    ariaLabel: 'Billing cycle',
    trackSelection: true,
    multiSelect: false,
    initialSelection: ['annual'],
    items: [
      { id: 'monthly', headline: 'Monthly', supportingText: '$12 / month' },
      { id: 'annual', headline: 'Annual', supportingText: '$10 / month, billed yearly' },
    ],
  }),
  { indicator: 'leading' }, // 'leading' (default) | 'trailing' — places an inert radio indicator
);
```

- **无障碍( )`role="listbox"` / `role="option"`):** 设定 `role="listbox"` 名单中, `role="option"` 使用 `aria-selected="true" | "false"` 和一列独行的车厢, `tabindex="0"` 停止在选中( 或第一个启用) 选项上 。
- **手动激活 :** `ArrowDown`, `ArrowRight`, `ArrowUp`, `ArrowLeft`, `Home`, `End`,并更新了可打印的字符类型前置焦点 `tabindex="0"` 焦点位于列表框内(在 `focusout`, `tabindex="0"` 与所选选项同步 ; `Space`, `Enter`,或单击指针,激活并选择选项(设置) `aria-selected="true"` 发射 `select`).
- **制约因素:** 拒绝 `multiSelect: true`,包含交互式次要动作的行,以及链接行(`href`。不导入的页面 `withSingleSelectListbox` 工资 `0 B`.

创建了页面列表框 `withSingleSelectListbox` 随列表 [紧凑密度](#compact-density) 设置。在 `-3` 结束 `-5`,其选项目标也可能低于48 CSS px.

对于一个精益求精的独立弹出而不是页面中的列表,选择进入 `material/components/listbox` 条目( 与 `material/styles/listbox`)提供一个同步的单选弹出,遵循APG 选择的只使用组合框模式:平面文本选项,分离活跃和承诺状态,键盘和排入头交互,禁用选项和上层位置。当页面其它位置应用紧凑密度时,其选项目标至少保持48 CSS px高。导入是SSR安全;构造是只使用客户端的。

## API

<!-- API: generated from mtrl's types and <m-list>'s spec in a later step. Until then these
tables are hand-written: keep them in line with the code, and add no prose restating them. -->

### 选项

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `items` | `ListItem[]` | `[]` | 排行、分标题和分标题 |
| `renderItem` | `(item, index) => HTMLElement` | 解剖学 | 渲染一行内容 |
| `trackSelection` | `boolean` | `true` | 行是选择的按钮; `false`,仅显示 |
| `multiSelect` | `boolean` | `false` | 一次选中多行 |
| `initialSelection` | `(string \| number)[]` | `undefined` | 创建时选中的 ID 。 |
| `ariaLabel` | `string` | `undefined` | 列表的可访问名称 |
| `animate` | `boolean` | `false` | 是否为 `scrollToItem()` 和 `scrollToIndex()` 默认平滑滚动 |
| `rowSpacing` | `'uniform' \| 'lines'` | `'uniform'` | 分块列表: 上下各行10dp,或 `lines`,以行行行为单位,如3.16。 |
| `tone` | `'surface' \| 'surface-container'` | `'surface'` | 分页列表:未选行的颜色。 from 3. 17 |
| `class` | `string` | `undefined` | 补充CSS类 |
| `prefix` | `string` | `'mtrl'` | CSS 类名称的前缀 |
| `componentName` | `string` | `'list'` | 类生成中使用的组件名称 |

#### Items

| 外地 | 类型 | 说明 |
|-------|------|-------------|
| `kind` | `'item' \| 'subheader' \| 'divider'` | 默认行 |
| `id` | `string \| number` | 行的编号; 其索引没有一条 |
| `headline` | `string` | 列文;  ⁇ . `text`, `title` 或 `name` 站出来 |
| `overline` / `supportingText` | `string` | 上面的线和下面的线 |
| `lines` | `1 \| 2 \| 3` | 行高;从文字中推断出来,没有它 |
| `leading` | `ListSlot` | `{ type: 'icon' \| 'avatar' \| 'image' \| 'video' \| 'text' \| 'control' \| 'custom', content }`。一个组件实例,任何带有 `element`,例如, `createSwitch({})` ——贡献其要素. |
| `trailing` | `ListSlot` | 相同的, 结尾。没有自己可访问名称的控件会以行头条作为名称, 支持文本作为其描述; 应用程序总是获胜 。 `trackSelection`,可核对控制是行的动作:一点击行的一键到达它,行的选定状态跟随控件 |
| `selected` / `disabled` | `boolean` | 创建时选中; 无法选择 |
| `inset` | `boolean` | 文本的分隔符 |

### 方法

| 方法 | 返回值 | 说明 |
|--------|---------|-------------|
| `getSelectedItems()` / `getSelectedItemIds()` | `ListItem[]` / `string[]` | 选择 |
| `isItemSelected(id)` | `boolean` | 是否选中行 |
| `selectItem(id)` / `deselectItem(id)` | `ListComponent` | 在选中区域中添加一行, 或删除它 |
| `setSelection(ids)` / `clearSelection()` | `ListComponent` | 替换或清除选中区域 |
| `refresh()` | `Promise<ListComponent>` | 从列表所控的阵列中再次渲染项目 |
| `getAllItems()` / `getVisibleItems()` | `ListItem[]` | 东西,都放在两件案子里 |
| `scrollToItem(id, position?, animate?)` | `ListComponent` | 将一行滚动成视图 : `'start'`, `'center'` 或 `'end'` |
| `scrollToIndex(index, position?, animate?)` | `Promise<ListComponent>` | 同样的,按指数 |
| `isLoading()` / `hasNextPage()` | `boolean` | 永远 `false` |
| `on(event, handler)` / `off(event, handler)` | `ListComponent` | 活动 |
| `destroy()` | `void` | 删除列表及其听众 |

### 事件

| 事件 | 有效载荷 | 说明 |
|-------|---------|-------------|
| `select` | `{ item, value, element, action, originalEvent, component, preventDefault, defaultPrevented }` | 在选择移动前选择了一行 |
| `load` | `{ items, loading, hasNext, hasPrev, component }` | 物品在创建时和在创建时都已经交付。 `refresh()` |
| `scroll` | `{ event, element, originalEvent }` | 列表已滚动 |

`element` 总是排行; `action` 是行的主按钮,是带活性化的节点.

## 无障碍

<!-- accessibility -->

## 样式设置

选定的行有: `secondary-container` color and 16dp corners.

```css
.mtrl-list { }
.mtrl-list__content, .mtrl-list__subheader, .mtrl-list__divider, .mtrl-list__divider--inset, .mtrl-list__empty { }
.mtrl-list__item, .mtrl-list__item--two-line, .mtrl-list__item--three-line { }
.mtrl-list__item--selected, .mtrl-list__item--disabled, .mtrl-list__action { }
.mtrl-list__text, .mtrl-list__overline, .mtrl-list__headline, .mtrl-list__supporting { }
.mtrl-list__leading, .mtrl-list__leading--icon, .mtrl-list__leading--avatar, .mtrl-list__leading--image, .mtrl-list__leading--video { }
.mtrl-list__trailing, .mtrl-list__trailing--icon, .mtrl-list__trailing--text { }
```

## 尺寸规格

由作曲家 `ListItem` 和 `ListTokens`:

| 属性 | 值 |
|-----------|-------|
| 行名 | 56dp一行,72dp二行,88dp三行; 16dp 相间各部分 |
| 铺垫 | 8dp上下行(12dp为三行),相邻为16dp |
| 文本 | 头条大字头 `on-surface`; 上行标签小并辅以正文 `on-surface-variant` |
| 领 领 | 图标 24dp; vatar 40dp; 图像 56dp; 视频 100 × 56dp (114 × 64dp分三行) |
| 拖曳文本 | 标签小 |
| 副标题 | 标签大, `on-surface-variant` |
| 分隔线 | 1dp `outline-variant`;从开始设置72dp,从结束设置16dp |
| 焦点 | A 2dp `secondary` 环入行中 |