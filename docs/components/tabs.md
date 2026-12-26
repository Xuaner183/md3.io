---
created: 2026-09-21
updated: 2026-11-30
status: published
---

# 选项卡

Tabs组织同级相关内容,一次一取. M3有两个变体: .
**小学** 选项卡坐在内容窗格的顶端,在应用程序栏下,以及 **中学** 选项卡下分其中之一视图。标签用于相关内容,而不是相继步骤。请参见 [M3 tabs guidelines](https://m3.material.io/components/tabs/overview).

## 用法

开始一个标签 `state: 'active'`; 组件不选择一个。 `change` 使用标签点火 `value` 选择变更时。

```example
tabs:
  tabs:
    - { text: Flights, value: flights, state: active }
    - { text: Trips, value: trips }
    - { text: Explore, value: explore }
  on change: showPanel(value)
```

## 示例

### Icons and a badge

带有标签的图标坐上, 并有高64dp的行。 标签带有图标, 不需要标签 。 `ariaLabel`;没有它,标签的名称就回到了它的值。徽章是一行或短篇,最多四个字符。

```example
tabs:
  tabs:
    - { text: Video, value: video, icon: videoIcon, state: active }
    - { text: Photos, value: photos, icon: photoIcon, badge: 3 }
    - { text: Audio, value: audio, icon: audioIcon }
```

### Secondary

```example
tabs:
  variant: secondary
  tabs:
    - { text: Overview, value: overview, state: active }
    - { text: Specifications, value: specs }
```

### Panels

给每个面板 `role="tabpanel"`,编号 `tabpanel-<groupId>-<value>` 和 `aria-labelledby="tab-<groupId>-<value>"`,当 `value` 仅是 `[A-Za-z0-9_-]`。任何其他字符都获得一个衍生的ID(`tabPanelIdFor`)而不是该模式。标签在他们的面板上用 `aria-controls`,并显示和隐藏它们,作为选择更改。 `groupId` 中,或 ID 被分配。 `[A-Za-z0-9_]`.

```html
<div role="tabpanel" id="tabpanel-travel-flights" aria-labelledby="tab-travel-flights">…</div>
<div role="tabpanel" id="tabpanel-travel-trips" aria-labelledby="tab-travel-trips" hidden>…</div>
```

工厂的行卷轴默认; `scrollable: false` 将它平分于标签(固定标签)。网络组件取标签, `variant`,选择和 `scrollable="false"` (from 3.17.0-next.4).

设定 `responsive` 选项 `createTabs` 来切换在窄屏幕上的标签组布局。行为是插件:导入 `tabsResponsive` 从 `material/components/tabs/responsive` 并传递结果作为选择。

```typescript
import { createTabs } from 'material/components/tabs';
import { tabsResponsive } from 'material/components/tabs/responsive';

const responsiveTabs = createTabs({
  tabs: [
    { text: 'Video', value: 'video', icon: videoIcon, state: 'active' },
    { text: 'Photos', value: 'photos', icon: photoIcon },
  ],
  responsive: tabsResponsive({
    smallScreen: { layout: 'icon-only' },
    breakpoints: { small: 600 },
  }),
});
```

在小断点( 默认为600px) 下方, 标签用图标和标签取用 `smallScreen.layout` (`'icon-only'` ),该组带有 `mtrl-tabs--responsive-small` 类。在创建组时,布局适用,因此,一个窄页绝不首先绘制已建布局。 `setupResponsiveBehavior(tabs, config)` 仍然有效,并且被贬值,以赞成选择;在4.0中被去掉。

## API

<!-- API: generated from mtrl's types and <m-tabs>'s spec in a later step. Until then these
tables are hand-written: keep them in line with the code, and add no prose restating them. -->

### 选项

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `tabs` | `TabConfig[]` | `[]` | 要建的标签, 顺序 |
| `variant` | `'primary' \| 'secondary'` | `'primary'` | 初等或二级标签 |
| `scrollable` | `boolean` | `true` | 横向滚动行从两边的52dp入. `false` 将行平分于标签( 固定标签) |
| `showDivider` | `boolean` | `true` | 沿着行底的 1dp 分隔符 |
| `autoActivate` | `boolean` | `false` | 箭头键是否也选择它移动到的标签。默认情况下,它只移动焦点,而空格或输入则选择 |
| `responsive` | `(tabs: TabsComponent) => void` | `undefined` | 响应版式插件来自 `tabsResponsive(config)` 在 `material/components/tabs/responsive` |
| `indicator` | `IndicatorConfig` | `{}` | 活性指标(下) |
| `groupId` | `string` | 分配的 | ID每个标签的ID 由, `tab-<groupId>-<value>`.当ID必须幸存下来时, 把它固定下来 |
| `on` | `{ change }` | `undefined` | 事件处理员在创建时登记,例如 `on()` |
| `class` | `string` | `undefined` | 列上其他 CSS 课程 |
| `prefix` | `string` | `'mtrl'` | CSS 类名称的前缀 |

#### Tab options

每一条目 `tabs`,并以此为理由 `addTab()`.

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `text` | `string` | `undefined` | 标签 |
| `icon` | `string` | `undefined` | 图标为 SVG 标记。 图标带有标签, 上方坐上, 排高64dp |
| `ariaLabel` | `string` | `undefined` | 标签的可访问名称带有图标,没有标签;没有它, 名称会回到标签的文本,然后是它的 `value`,然后加入任何徽章计数 |
| `value` | `string` | `undefined` | 将标签识别为 `change`, `setActiveTab()` 及其专门小组 |
| `state` | `'active' \| 'inactive'` | `'inactive'` | 标签是否启动 |
| `disabled` | `boolean` | `false` | 标签是否启动已禁用 |
| `badge` | `string \| number` | `undefined` | 标注内容; 保留为四个字符, 包括 “ +” |
| `badgeConfig` | `object` | `undefined` | 徽章的选项 : `variant`, `color`, `size`, `position`, `max` |
| `ripple` | `boolean` | `true` | 是否按下标签显示波纹 |
| `class` | `string` | `undefined` | 标签上的其他 CSS 类 |

#### Indicator options

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `widthStrategy` | `'auto' \| 'content' \| 'dynamic' \| 'fixed'` | `'auto'` | `auto`:标签的宽度在每边设置了2dp(至少24dp)用于主标签,而整个标签用于次要标签 |
| `height` | `number` | 3 primary, 2 secondary | 高度,像素 |
| `color` | `string` | 主题 `primary` | 指示器的颜色 |
| `visible` | `boolean` | `true` | 是否开始显示; `getIndicator().hide()` 和 `show()` 以后再换吧 |
| `fixedWidth` | `number` | `40` | 宽度 `fixed` 战略 |
| `animationDuration` | `number` | 春季( 春季) | 将材料默认的空间弹簧替换为固定的长度,以毫秒为单位 |
| `animationTiming` | `string` | 春季( 春季) | 放松使用与 `animationDuration` |

### 方法

#### Tabs

| 方法 | 返回值 | 说明 |
|--------|---------|-------------|
| `addTab(config)` | `TabComponent` | 构建标签并附加它 |
| `add(tab)` | `TabsComponent` | 附加一个用 `createTab` |
| `removeTab(tabOrValue)` | `TabsComponent` | 删除并销毁标签 |
| `getTabs()` | `TabComponent[]` | 标签,按顺序排列 |
| `getActiveTab()` | `TabComponent \| null` | 活动标签 |
| `setActiveTab(tabOrValue)` | `TabsComponent` | 选择标签、更新面板并发出 `change`。未知的数值清除选中范围 |
| `getIndicator()` | `TabIndicator` | 指标: `show()`, `hide()`, `setColor()`, `update()` |
| `on(event, handler)` / `off(event, handler)` | `TabsComponent` | 事件 : `change` |
| `destroy()` | `void` | 销毁每个标签和行 |

#### Tab

| 方法 | 返回值 | 说明 |
|--------|---------|-------------|
| `getValue()` / `setValue(value)` | `string` / `TabComponent` | 标签的值 |
| `isActive()` | `boolean` | 是否选中标签 |
| `setText(text)` / `getText()` | `TabComponent` / `string` | 标签 |
| `setIcon(icon)` / `getIcon()` | `TabComponent` / `string` | 图标 |
| `setBadge(content)` / `getBadge()` / `showBadge()` / `hideBadge()` | `TabComponent` / `string` | 警徽 警徽 军徽 |
| `enable()` / `disable()` | `TabComponent` | 已禁用状态 |
| `on(event, handler)` / `off(event, handler)` | `TabComponent` | 事件 : `click`, `focus`, `blur` |
| `destroy()` | `void` | 删除标签 |

### 事件

| 事件 | 有效载荷 | 说明 |
|-------|---------|-------------|
| `change` | `{ tab, value }` | 选中的标签已更改,按指针、 键盘或 `setActiveTab()`. `tab` 和 `value` 已经 `null` 当未知值清除选中范围时 |

网络组件的 `change` 携带 `{ value }`.

## 无障碍

<!-- accessibility -->

## 样式设置

```css
.mtrl-tabs { }                          /* the row */
.mtrl-tabs--primary, .mtrl-tabs--secondary, .mtrl-tabs--scrollable { }
.mtrl-tabs__scroll { }                  /* the scrolling container */
.mtrl-tabs__indicator, .mtrl-tabs__divider { }
.mtrl-tabs--responsive-small { }        /* below the small breakpoint */

.mtrl-tab { }                           /* one tab, a button */
.mtrl-tab--active { }
.mtrl-tab--text-only, .mtrl-tab--icon-only, .mtrl-tab--icon-and-text { }
.mtrl-tab-panel { }
```

## 尺寸规格

From the M3 tabs specs, then Compose's `PrimaryNavigationTabTokens` 和 `SecondaryNavigationTabTokens`:

| 属性 | 值 |
|-----------|-------|
| 高度 | 标有标签或图标的48dp, 标有两者的64dp |
| 标签 | 标题小; `primary` (初级)或 `on-surface` (中学)当活动, `on-surface-variant` 闲置时 |
| 图标 | 24dp |
| 标签标签 | 每边16分 |
| 初级指标 | 3dp, `primary`,上角 3dp,标签的宽度在两侧的2dp中设置,至少24dp |
| 二级指标 | 2dp, `primary`,标签的全宽 |
| 集装箱 | `surface`; `--mtrl-tabs-container-color` 换个位置 |
| 分隔线 | 1dp `outline-variant`,在行高处 |
| 可滚动边缘 | 首个标签和后一个标签前52dp |
| 国家 | 不活动标签转折 `on-surface` 悬浮, 聚焦和按下, 在一个 `on-surface` 层;主标签上的按键是 `primary`,由波纹绘制 |
| 动议 | 指示器在默认空间相间跳动 |