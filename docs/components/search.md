---
created: 2026-09-21
updated: 2026-09-30
status: published
---

# 搜索

搜索让人们输入关键词或短语, 并找到他们要找的东西。它从一个开始 **搜索栏**; 聚焦打开 **搜索视图**,在酒吧下附有建议或结果, **已停靠** 显示在更大的屏幕上,或 **全屏显示** 紧凑的。 [M3 search guidelines](https://m3.material.io/components/search/overview).

## 用法

聚焦栏杆开放风景. `input` 点火,因为查询会发生变化,包括当清晰的按钮或逃逸空出时; Enter reference, 以及一个选中的建议填充了栏并关闭视图。

```example
search:
  placeholder: Search messages
  suggestions: [Invoices, Travel, Team lunch]
  on input: runSearch(value)
```

## 示例

### Style and view mode

`variant` 为 **包含**, M3 表达式的风格和默认,或 **已除以**,基线。 `viewMode: 'fullscreen'` 打开整个屏幕上的视图; 紧凑的窗口打开一个已停靠的全屏幕。

```example
search:
  placeholder: Search places
  variant: divided
  viewMode: fullscreen
```

### Grouped suggestions

一条建议是字符串或 `{ text, value, icon, group }`。修改 `group` 将两个建议之间划出一个分隔符。

```example
search:
  placeholder: Search places
  suggestions:
    - { text: Lisbon, group: Recent }
    - { text: Tokyo, group: Recent }
    - { text: Paris, group: Suggested }
```

### Setting the query

动作设置查询;这里,它会空出它 。

```example
search:
  placeholder: Search messages
  value: Invoices
  action reset:
    set value: ''
```

工厂也收 `trailingItems`,最多两个后缀图标按钮或一个并有一个相机,每个 `{ id, type, content, ariaLabel, onClick }`; 网页组件需要一个图标和一个相机,如 `trailing-icon` 和 `avatar`,和派遣 `action` 点击时,项目编号为 id。

## API

<!-- API: generated from mtrl's types and <m-search>'s spec in a later step. Until then these
tables are hand-written: keep them in line with the code, and add no prose restating them. -->

### 选项

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `variant` | `'contained' \| 'divided'` | `'contained'` | M3风格:在自己的容器里装满了药丸的条,或者在分牌上方方方能平整的条 |
| `viewMode` | `'docked' \| 'fullscreen'` | `'docked'` | 打开视图的地方:在栏下或整个屏幕上。 打开的压缩窗口作为全屏幕对接 |
| `initialState` | `'bar' \| 'view'` | `'bar'` | 是否打开 |
| `placeholder` | `string` | `'Search'` | 提示文本和输入的可访问名称 |
| `value` | `string` | `''` | 初始查询 |
| `name` | `string` | — | 以周围窗体提交查询 |
| `suggestions` | `SearchSuggestion[] \| string[]` | `[]` | 所见清单: `{ text, value?, icon?, supportingText?, group? }`; `supportingText` 更改 `group` 添加分隔符 |
| `leadingIcon` | `string` | 搜索图标 | 用于主图标的 SVG( 视图显示后箭头) |
| `trailingItems` | `SearchTrailingItem[]` | — | 最多有两个后导图标按钮, 或一个和一个相机: `{ id, type: 'icon' \| 'avatar', content, ariaLabel?, onClick? }` |
| `showClearButton` | `boolean` | `true` | 文本时的按钮清晰 |
| `expandOnFocus` | `boolean` | `true` | 条子被聚焦时打开视图 |
| `collapseOnBlur` | `boolean` | `true` | 焦点离开搜索时关闭视图 |
| `collapseDelay` | `number` | `150` | 关闭模糊前的毫秒 |
| `minWidth` / `maxWidth` | `number` | `360` / `720` | 栏的宽度范围, 以像素为单位 |
| `fullWidth` | `boolean` | `false` | 装入容器 |
| `disabled` | `boolean` | `false` | 是否开始禁用 |
| `class` | `string` | — | 补充CSS类 |
| `prefix` | `string` | `'mtrl'` | CSS 类名称的前缀 |
| `onInput` / `onSubmit` / `onClear` / `onSuggestionSelect` | `SearchEvent` | — | `{ component, value, originalEvent, suggestion?, preventDefault, defaultPrevented }`; `suggestion` 设定为 `onSuggestionSelect` |
| `onExpand` / `onCollapse` | `SearchStateEvent` | — | `{ component, state, viewMode }` |
| `on` | `{ [event]: handler }` | — | 事件处理器,按事件名称 |

### 方法

| 方法 | 返回值 | 说明 |
|--------|---------|-------------|
| `getValue()` / `setValue(value, triggerEvent?)` | `string` / `SearchComponent` | 查询 |
| `getPlaceholder()` / `setPlaceholder(text)` | `string` / `SearchComponent` | 提示文本 |
| `expand()` / `collapse()` | `SearchComponent` | 打开或关闭视图 |
| `isExpanded()` / `getState()` | `boolean` / `'bar' \| 'view'` | 是否打开 |
| `setViewMode(mode)` / `getViewMode()` | `SearchComponent` / `SearchViewMode` | 关闭或全屏, 打开时也关闭 |
| `setVariant(variant)` / `getVariant()` | `SearchComponent` / `SearchVariant` | 包含或分割 |
| `setSuggestions(list)` / `getSuggestions()` / `clearSuggestions()` | `SearchComponent` / `SearchSuggestion[]` | 视图中的清单 |
| `setLeadingIcon(svg)` | `SearchComponent` | 酒吧的主要图标 |
| `setTrailingItems(items)` / `addTrailingItem(item)` / `removeTrailingItem(id)` | `SearchComponent` | 拖曳图标和相机 |
| `focus()` / `blur()` / `clear()` / `submit()` | `SearchComponent` | 投入行动 |
| `enable()` / `disable()` / `isDisabled()` | `SearchComponent` / `boolean` | 已禁用状态 |
| `on(event, handler)` / `off(event, handler)` | `SearchComponent` | 活动 |
| `destroy()` | `void` | 关闭视图并删除搜索 |

### 事件

| 事件 | 说明 |
|-------|-------------|
| `input` | 查询更改: 输入, 或打开或退出 |
| `submit` | 输入时被按了查询 |
| `clear` | 清除了查询后, 打开了清晰的按钮或逃逸。 `input` |
| `suggestionSelect` | 选择了一项建议; `suggestion` 拿着 |
| `expand` / `collapse` | 打开或关闭的视图 |
| `focus` / `blur` | 获得或失去的焦点投入 |

`input`, `submit`, `clear`, `suggestionSelect`, `focus` 和 `blur` 接收 `SearchEvent`: `{ component, value, originalEvent, suggestion?, preventDefault(), defaultPrevented }`. `expand` 和 `collapse` 实收 `{ component, state, viewMode }`。网站部分的活动是 `input`, `change` (a) 提交, `select` (建议),每个建议 `{ value }`,则 `open`, `close` 和 `action`.

## 无障碍

<!-- accessibility -->

## 样式设置

```css
.mtrl-search { }                                       /* the root; keeps the bar's place */
.mtrl-search--bar, .mtrl-search--view { }              /* closed, open */
.mtrl-search--docked, .mtrl-search--fullscreen { }
.mtrl-search--contained, .mtrl-search--divided { }
.mtrl-search--populated, .mtrl-search--focused, .mtrl-search--disabled, .mtrl-search--full-width { }
.mtrl-search__surface { }                              /* the bar and results; in the top layer while open */
.mtrl-search__container, .mtrl-search__input-wrapper, .mtrl-search__input { }
.mtrl-search__leading-icon, .mtrl-search__clear-button, .mtrl-search__trailing, .mtrl-search__trailing-icon, .mtrl-search__avatar { }
.mtrl-search__divider, .mtrl-search__content, .mtrl-search__suggestions { }
.mtrl-search__suggestion-list, .mtrl-search__suggestion-item, .mtrl-search__suggestion-item--selected { }
.mtrl-search__suggestion-icon, .mtrl-search__suggestion-text, .mtrl-search__suggestion-divider { }

.inbox-header .mtrl-search {
  --mtrl-search-min-width: 240px;  /* the bar's width range */
  --mtrl-search-max-width: 480px;
}
```

## 尺寸规格

From the M3 search specs (`SearchBarTokens`, `SearchViewTokens`):

| 属性 | 值 |
|-----------|-------|
| 栏 | 56dp, full corners, `surface-container-high`; 360–720dp wide |
| 投入 | 体型大, `on-surface`; 提示文本 `on-surface-variant` |
| 图标 | 48dp目标中的24dp,从尾端取出4dp; 文本为56dp;一个 30dp 变相器 |
| 国家 | 超过8%, 聚焦和按下10%; a 3dp `secondary` 焦点环 |
| 装有,停靠 | 药丸以下2分分的结果,a `surface-container-high` 容器有12个Dp角,至少高240dp,最多可显示屏幕的2/3 |
| 包含, 完整屏幕 | `surface-container-low`, 栏杆设置 12dp |
| 分拆, 接驳 | 酒吧的下角 平起平平地在1dp上方 `outline` 分隔符; 总体28dp角 |
| 分拆,全屏 | A 72dp header, no corners, `surface-container-high` |
| 闪光 | 0.32, docked |
| 建议 | 56dp one-line items, Body Large, 16dp padding |
| 动议 | 结果显示,超过300毫分,强调减速;无一项减速 |