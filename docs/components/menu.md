---
created: 2026-09-21
updated: 2026-11-19
status: published
---

# 菜单

菜单显示临时表面的选择列表,从按钮或另一个控件打开: 外溢菜单, 上下文菜单, 图标按钮后面的选择 。 M3 具有 M3 表达式 **垂直** 菜单(默认)和 **基线** 菜单( 选项)`variant: 'baseline'`见《大会正式记录,第五十八届会议,补编第6号》(A/C.5/54/L. 1)。 [M3 menu guidelines](https://m3.material.io/components/menus/overview).

## 用法

菜单打开时,旁边的按钮:点击 `Enter`, `Space` 或 `Down` 在第一个项目上打开, `Up` 上一个,焦点在打开器关闭时返回。选择一个项关闭它。

```example
menu:
  trigger: { text: Edit }
  items:
    - { id: cut, text: Cut }
    - { id: copy, text: Copy }
    - { id: paste, text: Paste }
  on open: track('menu')
```

## 示例

### Icons, shortcuts and dividers

某个项目需要 `icon`, a `shortcut` 提示和 `disabled`; `{ type: 'divider' }` 绘制分组之间的线条。每个项目上都显示图标,或者没有图标。

```example
menu:
  trigger: { text: Edit }
  items:
    - { id: edit, text: Edit, icon: editIcon, shortcut: ⌘E }
    - { id: copy, text: Copy, icon: copyIcon, shortcut: ⌘C }
    - { type: divider }
    - { id: delete, text: Delete, disabled: true }
```

### The vertical menu

`variant: 'vertical'` 横跨默认 `createMenu`, `<m-menu>`,被嵌入子菜单,以及打开菜单的每个组件(`createSelect`, `createSplitButton`, `createFabMenu({ presentation: 'menu' })`,并 `createToolbar` 超时菜单:项目分开排列 `16dp` 圆形容器(`44dp` 和 转至 `12dp` 因为它们被徘徊、被聚焦、被压或被选中(`tertiary-container` 填入时没有后缀标记。 `color: 'vibrant'` 以第三产业为基础,更突出,可以省用。 `supportingText` 增加一行,以及 `{ type: 'gap' }` 将菜单分割成单独的表面。

```example
menu:
  trigger: { text: Share }
  variant: vertical
  color: vibrant
  items:
    - { id: share, text: Share, icon: shareIcon, supportingText: Anyone with the link }
    - { id: copy, text: Copy link, icon: copyIcon }
    - { type: gap }
    - { id: delete, text: Delete }
```

传球 `variant: 'baseline'` 单菜单上 `48dp` 基线菜单( 以`4dp` 容器角和选定项目上的一个后缀检查标记,或在启动时选择退出整个应用程序一次(在服务器上启动时,从不在请求处理器内):

```typescript
import { setComponentDefaults } from 'material';

setComponentDefaults('menu', { variant: 'baseline' });
```

### A submenu

带一个项目 `hasSubmenu` 和 `submenu` 打开嵌入式菜单, 或 `Right`。子菜单代码加载菜单中第一次的菜单。一个垂直菜单步骤返回到8dp角,而它的子菜单中有一个24dp,则打开。

```example
menu:
  trigger: { text: File }
  position: bottom-start
  items:
    - { id: new, text: New }
    - { id: export, text: Export as, hasSubmenu: true, submenu: [{ id: pdf, text: PDF }, { id: png, text: PNG }] }
    - { id: close, text: Close }
```

选择的输出 `select` 使用 `{ item, itemId, itemData }`; 网络组件发送 `select` 使用 `{ value }`,项目编号。 `positionTarget` 将菜单与打开器以外的元素相匹配, 选择器会用其字段来显示; 打开器仍然打开并重放焦点。 使用 : `manualOpen`,打开器只放菜单和应用程序的呼叫 `open()`:指针上上下文菜单使用它移动到那里的0个大小的开口器.

### Deferred delivery

选择到 `createDeferredMenu` 从 `material/components/menu/deferred` 以在启用代码分割时按需加载菜单执行。保留 `material/styles/menu` 正常装入 :

```typescript
import { createDeferredMenu } from 'material/components/menu/deferred';
import 'material/styles/menu';

const menuOpener = document.createElement('button');
menuOpener.textContent = 'Actions';
document.body.append(menuOpener);
const deferredMenu = createDeferredMenu({
  opener: menuOpener, items: [{ id: 'save', text: 'Save' }],
});
void deferredMenu.preload().catch(console.error); // optional warm-up; never opens or focuses
```

回来的 `DeferredMenuComponent` 接受打开/ 关闭请求, 队列 `setItems`, `setOpener`, `setPosition` 和 `setSelected`,并接受 `open`, `close`, `select` 和 `loaderror` 准备前订户。 `element` 为 `null` 直至准备就绪; `isReady()` 报告准备情况, `preload()` 返回 a `Promise<void>`寒冷的空地里, `isOpen()` 已经 `true` 时 `aria-expanded` 留下来 `false`关闭会取消演示文稿,即使加载在稍后完成。

装入失败 发射 `loaderror` 使用 `{ menu, error }` 拒绝 `preload()`;在打开前登记一个错误处理器, 并抓取等待的预装。 稍后的明文请求可以重试,尽管浏览器锁定的模块失败可能需要重新装入 。 `destroy()` 已关闭 :未完成的和未来预装拒绝使用 `AbortError`.

对于元素, `material/elements/menu` 出口 `defineMenu` ,并登记任何进口。申请可以推迟。 `material/elements/css/menu`,保留 `material/elements/preupgrade/menu.css` 升级前加载。 呼叫 `defineMenu()` 两种延迟导入解析后, 并等待注册后再调用元素方法。 初始打开的菜单会使用急切的注册和即时样式。请参见 。 [Web 组件](web-components.md).

## API

<!-- API: generated from mtrl's types and <m-menu>'s spec in a later step. Until then these
tables are hand-written: keep them in line with the code, and add no prose restating them. -->

### 选项

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `opener` | `HTMLElement \| string \| { element }` | 所需数额 | 打开菜单的元素, 并放在对面 |
| `positionTarget` | `HTMLElement` | 打开器 | 菜单的元素被放置在非打开器的对面 |
| `items` | `MenuContent[]` | `[]` | 项目、分和差距 |
| `variant` | `'baseline' \| 'vertical'` | `'vertical'` | `'vertical'` is the M3 Expressive menu (default); `'baseline'` 是48dp基线菜单(或全球设定为启动时的 `setComponentDefaults('menu', { variant: 'baseline' })`) |
| `color` | `'standard' \| 'vibrant'` | `'standard'` | 垂直菜单的颜色映射 |
| `position` | `MenuPosition` | `'bottom-start'` | `top`, `bottom`, `left` 或 `right` 单独或随同打开者 `-start` 或 `-end` |
| `offset` | `number` | `0` | 距离打开器, 以像素计 |
| `autoFlip` | `boolean` | `true` | 翻到另一边,留在景点 |
| `closeOnSelect` | `boolean` | `true` | 选择项目时关闭 |
| `closeOnClickOutside` | `boolean` | `true` | 关闭外部点击 |
| `closeOnEscape` | `boolean` | `true` | 关闭( O) `Escape` |
| `closeOnResize` | `boolean` | `false` | 窗口调整大小时关闭 |
| `openSubmenuOnHover` | `boolean` | `true` | 悬浮时打开子菜单 |
| `width` / `maxHeight` | `string` | `undefined` | CSS 长度; 过去 `maxHeight` 列表滚动 |
| `visible` | `boolean` | `false` | 是否打开 |
| `container` | `HTMLElement` | `document.body` | 菜单附后的地方 |
| `layer` | `'top'` | `undefined` | 菜单留在开口器旁边,在顶层显示,作为弹出器; `container` 则不使用 |
| `manualOpen` | `boolean` | `false` | 打开器只放菜单; 应用程序调用 `open()` |
| `listbox` | `boolean` | `false` | 列表框弹出一个只选择组合框 : `option` 选项,焦点由组合框保存 |
| `dense` | `boolean` | `false` | 折减为 3.1.0 (删除为 4.0): 紧凑项目和收紧间隔,用于工具栏 |
| `on` | `{ open, close, select }` | `undefined` | 创建时注册的事件处理者 |
| `class` | `string` | `undefined` | 补充CSS类 |
| `prefix` | `string` | `'mtrl'` | CSS 类名称的前缀 |

> **Density.** 此 `dense` 选项和 `dense` 属性从 3.1.0 贬值。库使用一个密度尺度, `--mtrl-density`;菜单不是它的一部分,因为材料建议不要在诸如从菜单中选择等重点任务中增加密度. `dense` 保持当前行为,并在 4. 0 中被删除。

#### Items

| 财产 | 类型 | 说明 |
|----------|------|-------------|
| `id` | `string` | 唯一标识符( 需要) |
| `text` | `string` | 标签 |
| `icon` | `string` | 图标标记 |
| `shortcut` | `string` | 拖曳快捷键提示,例如 `⌘C` |
| `supportingText` | `string` | 标签下第二行 |
| `disabled` | `boolean` | 无法选择, 被箭头跳过 |
| `hasSubmenu` / `submenu` | `boolean` / `MenuItem[]` | 嵌入式菜单 |
| `data` | `unknown` | 应用数据,以 `itemData` |

`{ type: 'divider' }` 和 `{ type: 'gap' }` 不同的组。

### 方法

| 方法 | 返回值 | 说明 |
|--------|---------|-------------|
| `open(event?, interactionType?)` | `MenuComponent` | 打开菜单; `'keyboard'` 突出第一个项目 |
| `close(event?, restoreFocus?)` | `MenuComponent` | 关闭菜单 |
| `toggle(event?)` | `MenuComponent` | 打开或关闭 |
| `isOpen()` | `boolean` | 是否打开 |
| `setItems(items)` / `getItems()` | `MenuComponent` / `MenuContent[]` | 这些项目 |
| `setSelected(itemId)` / `getSelected()` | `MenuComponent` / `string \| null` | 选中的项目 |
| `setOpener(opener)` / `getOpener()` | `MenuComponent` / `HTMLElement` | 打开的 |
| `setPosition(position)` / `getPosition()` | `MenuComponent` / `MenuPosition` | 职位 |
| `on(event, handler)` / `off(event, handler)` | `MenuComponent` | 活动 |
| `destroy()` | `void` | 销毁菜单并清理资源 |

### 事件

| 事件 | 有效载荷 | 说明 |
|-------|---------|-------------|
| `open` | `{ menu, originalEvent? }` | 菜单打开 |
| `close` | `{ menu, originalEvent?, restoreFocus }` | 菜单关闭了; `restoreFocus` 说焦点是否回到打开器 |
| `select` | `{ menu, item, itemId, value, itemData?, originalEvent?, preventDefault, defaultPrevented }` | 选定了一个项目 |

打开菜单关闭其它打开的根菜单,不管它打开了什么; 是一个 `close` 已经 `restoreFocus: false`.

## 无障碍

<!-- accessibility -->

## 样式设置

```css
.mtrl-menu { }                                         /* the surface */
.mtrl-menu--visible { }
.mtrl-menu--position-bottom { }                        /* one class per position */
.mtrl-menu__list, .mtrl-menu__group { }
.mtrl-menu__item, .mtrl-menu__item--disabled, .mtrl-menu__item--selected, .mtrl-menu__item--submenu { }
.mtrl-menu__item-content, .mtrl-menu__item-icon, .mtrl-menu__item-text { }
.mtrl-menu__item-shortcut, .mtrl-menu__item-supporting { }
.mtrl-menu__divider { }
```

| 角色( 垂直) | 标准 | 振动 |
|------|----------|---------|
| 集装箱 | `surface-container-low` | `tertiary-container` |
| 标签 | `on-surface` | `on-tertiary-container` |
| 图标和辅助文本 | `on-surface-variant` | `on-tertiary-container` |
| 选中的容器 | `tertiary-container` | `tertiary` |
| 选中标签 | `on-tertiary-container` | `on-tertiary` |

## 尺寸规格

| 属性 | 基线 | 垂直 |
|-----------|----------|----------|
| 集装箱角 | 4dp | 16dp; 8dp 在一个开放子菜单后, 24dp 用于子菜单 |
| 集装箱垫装 | 8dp 上下两端 | 4dp 全部回合( 4Dp) (`GroupPadding`) |
| 项目高度 | 48dp | 44dp |
| 项目角 | 无 | 4dp, 活动时为12dp; 第一轮和最后一轮向外 |
| 项之间的空格 | 无 | 2dp |
| 项目标签 | 标签大 | 体型大 |
| 辅助文本 | 中线 | 中线 |
| 拖曳文本 | 标签大 | 标签小 |
| 引导图标 | 24dp | 20dp |
| 项目编入 | 12dp | 8dp and 16dp |