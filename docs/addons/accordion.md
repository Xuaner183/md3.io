---
created: 2026-12-20
updated: 2026-12-20
status: published
---

# 手风琴

将相关章节与表格形状的披露列表相组合,并带有“材料绘图器”显示运动。使用Ancion来设置一组相通的章节或可扩展的表格行,或 [列表](/components/list/) 当项目导航或选择而不披露面板时。

Material Design 3没有专用的 Andion 组件,因此 Andion不提出组件级的相容性要求。它由主材料抽取器运动和样式组成, 并带有一般的 材料 符号 。 [手风琴读取器](https://github.com/floor/material-addons/blob/9a47dd80e43e79d46268ca84adec6bbb232e7bf8/src/components/accordion/README.md) 在 `material-addons`.

## 安装

```install
material-addons material
```

## Import and styles

导入 `createAccordion` 从 `material-addons/components/accordion` 并列 `material/styles` 和 `material-addons/styles`。对等范围是 Material 。 `^3.20.1`,而Andion 则不增加运行时间依赖。

```javascript
import 'material/styles';
import 'material-addons/styles';
import { createAccordion } from 'material-addons/components/accordion';

const details = createAccordion({
  rows: [
    {
      id: 'schedule',
      title: 'Schedule',
      supportingText: 'Tuesday, 10:00–12:00',
      expanded: true,
      content: 'Doors open at 09:45. Bring a laptop for the working session.',
    },
    {
      id: 'venue',
      title: 'Venue',
      badge: 'Room 4',
      renderContent: () => 'The workshop meets in the second-floor studio.',
    },
  ],
});

document.body.append(details.element);
```

## Web Component

元素形式是 `<m-accordion-list>` 从 `material-addons/elements/accordion`,其阴影风格在 `material-addons/elements/css/accordion`.

```html
<script type="module">
  import 'material/styles';
  import 'material-addons/elements/css/accordion';
  import { defineAccordionList } from 'material-addons/elements/accordion';

  defineAccordionList();

  const list = document.querySelector('m-accordion-list');
  list.rows = [
    {
      id: 'schedule',
      title: 'Schedule',
      supportingText: 'Tuesday, 10:00–12:00',
      expanded: true,
      content: 'Doors open at 09:45. Bring a laptop for the working session.',
    },
    {
      id: 'venue',
      title: 'Venue',
      badge: 'Room 4',
      content: 'The workshop meets in the second-floor studio.',
    },
  ];
</script>
<m-accordion-list variant="surface" dividers="full"></m-accordion-list>
```

它的平面选项是属性 `layout`, `multiple`, `density`, `variant`, `dividers`, `chevron`, `motion`, `expandable` 和 `sort`。该清单 `rows`, `columns`, `total` 和 `sort` 属性 映射厂房选项,它会发出 `open`, `close`, `toggle` 和 `sort` events.

## 选项

| 选项 | 默认值 | 行为 |
| --- | --- | --- |
| `rows` | `[]` | 显示和键盘顺序中的行。 |
| `layout` | `"sections"` | `"sections"` 是一个列的表格; `"table"` 使 CSS 网格表格包含列、组和可选的总数。 |
| `columns` | 一节列已按键 `title` | 表格栏 : `key`, `title`, `align` (`"start"` 或 `"end"`), `width`, `sortable` 和 `format(value, row?)`; 全部单元格通过无行。 |
| `total` | `false` | 由列键入的可选行总值, 以小标题制成, 上面有分隔符 。 |
| `sort` | `false` | `false`,初始数据 `{ key, direction }`,或 ,或 `"auto"` 以在本地排序行,同时保持每个组的开放状态。 |
| `expandable` | 有内容的行 | `"all"`, `"none"` 或上游决定哪一行披露。 |
| `multiple` | `false` | `true` 允许数行保持开放; `false` 一次打开一个。 |
| `density` | `0` | 材料密度步骤 `0` 到 `-3`将一行高压下,每步4平方厘米, 升至44平方厘米。 |
| `variant` | `"surface"` | `"plain"` 透明; `"surface"` 表格表面; `"surface-container"` 使用表面-容器-低空壳,表面有开口面板. |
| `dividers` | `"full"` | `"full"`, `"inset"` (16 px 逻辑开始) 或 `"none"`. |
| `chevron` | `"end"` | `"start"` 或 `"end"`,或带有位置和自定义图标节点或标记字符串的对象。默认图标是核心扩展-更多格来法。 |
| `motion` | `true` | `false` 取消过渡; 减少运动总是被尊重。 |
| `onOpen`, `onClose`, `onToggle`, `onSort` | 无 | 回调匹配事件 。 |

### Row fields

| 外地 | 默认值 | 行为 |
| --- | --- | --- |
| `id`, `title` | `id` 需要; `title` 分区布局需要 | 唯一非空的 ID。在分区布局中 `title` 是带有支持文本和徽章的可见标签和按钮名称;在表格布局中,第一个单元格显示第一个列单元格值,其编号为: `title` 以为后退. |
| `supportingText` | 无 | 副体-小行在各节标题下布局. |
| `leadingIcon` | 无 | 装饰性24 px 首发图标节点在区块布局. |
| `badge` | 无 | 选项跟踪文本, 显示在标题后各节的布局 。 |
| `expandable` | 人数 `expandable` | 每一行都推翻了披露控制。 |
| `expanded` | `false` | 开始打开;单模式会尊重第一个扩展的合格行. |
| `disabled` | `false` | 禁用行及其控件。 |
| `cells` | 无 | 按列或列顺序键入的表格单元格值;第一列标注披露。 |
| `children` | 无 | 表格子行显示在组面板内,并在逻辑起始时缩进; `content` 或 `renderContent`,两相相出相,分行先出相. |
| `content` | 无 | 带有元素和可选内容的字符串、节点或组件 `destroy` 插入创建时;在表格布局中,它会在任何子行下方的横行中进行。 |
| `renderContent` | 无 | 在第一次扩展时创建内容或组件, 优先于 `content`,并按分行排列。 |
| `onAction` | 无 | 在分区布局中的披露切换旁添加一个单独的动作按钮。 |

## Events and API

听好了,你听,我听,我听清楚了,我听清楚,我听清楚 `on` 和 `off` 用于 `open`, `close`, `toggle` 和 `sort` events. `open`, `close` 和 `toggle` 细节载 `id` 和 `expanded`; `sort` 细节载 `key` 和 `direction`。匹配的回调收到同样的细节。

| 方法 | 行为 |
| --- | --- |
| `open(id)`, `close(id)`, `toggle(id)` | 展开或倒塌一行, 释放匹配事件 。 |
| `openAll()`, `closeAll()` | 以多模式打开每个可扩展的已启用行, 或以单模式打开的第一个; 关闭所有已打开行 。 |
| `isOpen(id)`, `getExpanded()` | 读取一行或开行的ID. |
| `setExpanded(id, expanded)` | 静静地设定状态,没有事件。 |
| `updateRow(id, patch)` | 替换行的字段并重建,同时保留开放状态。 |
| `setRows(rows)` | 替换行并保留保留所保留行的打开状态。 |
| `setColumns(columns)`, `setTotal(total)` | 替换表格栏或总行。 |
| `setSort(sort)` | 设置手动或自动排序并刷新列排序状态。 |
| `destroy()` | 删除收听器, 连线绑定, 排 DOM 和 根; 安全可两次拨打 。 |

## Styling and lifecycle

默认的表面使用体中行、 轮廓变量分划符和表面音量。 表格布局在标签上加了一个大标题行 `surface-container`,结尾对应的表格数字,缩入子行和标题-小总行.

重力,焦点,压和波纹状态使用核心 Draver 状态层规则和核心波纹;焦点环为核心 3 dp二等环. 强制颜色使用 `CanvasText` 和 `Highlight` 系统颜色。

所有运动都使用核心抽取器部分的符号和弹簧; `motion: false` 删除过渡。 丰富的面板内容随网格轨迹相接, 并且永远不会被倒塌所破坏 ; `destroy()` 释放控制、连锁、懒惰内容和创建的显示组件 `destroy`.

## 无障碍

在区域布局中,每个披露都是在其中的本地按钮 `h3` 标题, 与 `aria-expanded` 和 `aria-controls` 。动作和分拆切换按钮坐落在同一个位置 `h3` 以单独的兄弟姐妹身份排列,所以互动内容从不嵌入。在表格布局中,披露按钮坐落在其行的第一个单元格中。

表格布局带 `role="table"`,其中标题、每组和总数以及其中的行、列标题和单元格。子行是其组中的行;丰富的面板显示一个横行单元格。可排序列标题载出 `aria-sort` 并包入本地排序按钮。折叠面板为 `inert`,隐藏了无障碍树的子行和丰富的内容.

封闭式面板为 `inert` 和能见度隐藏在揭示后; 将焦点放在面板内,在倒塌前返回到其切换上,包括阴影根内. `Tab` 访问每个启用的控制顺序 。 `ArrowDown`, `ArrowUp`, `Home` 和 `End` 将启用的控件之间移动,并跳过已禁用行; `Enter` 和 `Space` 切换焦点披露并激活排序按钮。

Annion 将不添加活区域。当需要应用程序通知时, 将状态更改为您自己的状态 。