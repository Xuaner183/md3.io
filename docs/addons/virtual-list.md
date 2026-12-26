---
created: 2026-12-20
updated: 2026-12-20
status: published
---

# 虚拟列表

虚拟列表会让一个窗口化的材料列表从按键项目中产生: 仅绘制所查看的行,不管列表中有多少项。它遵循 [虚拟列表 README](https://github.com/floor/material-addons/blob/b666093eef1b0e2890cf59e5ce1b3c4b3fb2be53/src/components/virtual-list/README.md) 在 `material-addons`.

Material Design 3没有专门的虚拟列表组件,因此这个适配器不会进行组件级的相符合性要求;它使用材料列表解剖学和符号。 适配器是工厂专用的:没有元素和标记,没有服务器渲染。 等同范围是 物质 `^3.20.1` 用于核心行渲染器,运行时依赖为 vlist `^3.12.0`.

## Create a list

```js
import { createVirtualList } from 'material-addons/virtual-list';
import 'material/styles';
import 'material-addons/styles';

const container = document.createElement('div');
container.style.height = '240px';
document.body.append(container);

const contacts = createVirtualList({
  container,
  ariaLabel: 'Workshop contacts',
  variant: 'segmented',
  items: [
    { id: 'ada', headline: 'Ada Morrison' },
    { id: 'kai', headline: 'Kai Alvarez' },
    { id: 'sam', headline: 'Sam Reed' },
  ],
});
```

容器需要元素或选择字符串,需要定义宽度和高度; 缺少的容器会丢出“ 容器找不到” 错误。每个项目都需要一个稳定 `id` 其字符串形式是独特的,加上材料行字段,例如 `headline`。行是核心材料列表项目:标题、支持文本、线上、行数、前行和后行槽、已禁用状态、设置分隔符和子标题。对于显示列表,请使用不插件拖曳的厂名;给项目一个稳定的ID,并保留在内容有固定高度时已知的每行高。

## 选项

| 选项 | 默认值 | 行为 |
| --- | --- | --- |
| `container` | 所需数额 | 用于定义宽度和高度的容器的元素或选择字符串。 |
| `items` | `[]` | 键入条目。每个条目都需要一个稳定 `id` 其字符串形式是独特的,加上材料行字段,例如 `headline`. |
| `variant` | `"standard"` | `"segmented"` 添加核心分割列表间隙,行角和选择形状. |
| `orientation` | `"vertical"` | `"horizontal"` 沿内线轴滚动,默认为56 px 跨大小和内线内插. |
| `overscan` | vlist 默认 | 挂起于可见窗口以外的多行数 。 |
| `ariaLabel` | 无 | 列表内容元素中可访问的名称 。 |
| `item` | `{ height: 56 }` 垂直, 显示 `{ width: 56 }` 水平; `{ width: 280 }` 水平与 `carousel()` | Main-axis `height` 或 `width`, `gap`, `striped`, `estimatedHeight` 和 `estimatedWidth` 。用于测量行。 `autosize()`,适配器在未设定固定大小或估计时会写出56 px 估计;没有它,则写出56 pX 的固定. 分位差距默认为2 px;标准差距默认为0. |
| `status` | 继续 `data()` | 数据( ) 状态区域的信件( E)`loading`, `empty`, `error`, `retry`),或 ;或 `false` 以略去其义. |
| `reverse` | vlist 默认 | 转投Vlist的卷轴模型. |
| `scroll` | vlist 默认 | 已转发到 vlist 的滚动配置 。 |
| `defer` | vlist 默认 | 转至Vlist的初始移交延期. |

固定高地沿核心56,72和88 dp线迷你. set. `item.height`,或每个索引函数,当内容使用不同的固定或测量大小时。适配器拥有 `classPrefix`, `padding` 和 `item.template`,这些字段的调用值被忽略,所以材料行画仍然控制.

## Plugins and methods

将插件拖转递回作为第二个参数; 返回的列表保留 vlist 的本地方法、事件和处理器,而无需代理 API 。该列表没有自己的事件:它的事件是 vlist 。

| 插件( E) | 行为 | 方法 |
| --- | --- | --- |
| `selection()` | 键盘和指针选择以单或多模式,按下状态并禁用跳过. | `select`, `deselect`, `toggleSelect`, `selectAll`, `clearSelection`, `getSelected`, `getSelectedItems`, `selectNext`, `selectPrevious` |
| `a11y()` | 列表框角色,在没有选择插件拥有时,主动-选项跟踪并完成键盘导航. | 无 |
| `groups()` | 排序组头,粘接的演示页头和数据索引映射. | `getGroupLayout` |
| `scrollbar()` | 以音轨、拇指、拖放和键盘支持来覆盖滚动条。 | `refreshScrollbar` |
| `autosize()` | 测量一个观察者的自然行高, 把它钉住, 并重新测量装入的介质。 | `isMeasured`, `remeasure`, `setMeasuredSize`, `getMeasuredCount` |
| `data()` | async页面, 稀少的占位符, 装入行和状态状态 。 | `reload`, `loadVisibleRange`, `loadInitial`, `getTotal`, `setTotal` |
| `page()` | 带有活应用程序栏插件和粘贴头的文档滚动口模式. | 无 |
| `snapshots()` | 锁定或后遗症卷轴捕获和恢复跨列表的娱乐. | `getScrollSnapshot`, `restoreScroll` |
| `materialSearch()` | 单数 `search()` 预设,并突出显示范围到行文本; 配对为核心搜索栏。 | `setQuery`, `getQuery`, `nextMatch`, `prevMatch`, `getMatches`, `openSearch`, `closeSearch` |
| `materialSortable()` | 单数 `sortable()` 和48分贝的猎物和被咬的鬼魂 | `isSorting` |
| `materialTransition()` | 单数 `transition()` 并有材料进出时间。 | `insertItem`, `removeItem`, `removeItems` |
| `materialCarousel()` | 单数 `carousel()` 与材料预设,空格,快取默认和密钥行相接. | `next`, `prev`, `goTo`, `getCarouselState` |

插件来自 `vlist`; 编号 `material*` 帮助者来自 `material-addons/virtual-list/recipes`,以及他们的风格来自 `material-addons/virtual-list/recipes.css`,而基数列表没有包含。返回的列表也暴露了 vlist 的核心 API : `items`, `total`, `getItemAt`, `getIndexById`, `setItems`, `appendItems`, `prependItems`, `insertItem`, `updateItem`, `removeItem`, `removeItems`, `element`, `scrollToIndex`, `getScrollPosition`, `remeasureItem`, `on`, `off` 和 `destroy`。通过这些方法,将新项目标识中的挂起的行重新刷新到不折不扣的更新项目。

某些组合被拒绝,每个组合丢出 vlist 的明显错误: Carousel 与 Groups , AutoSize, Search, S排序和 Page 相冲突; 搜索与 Data,Tree and Carousel 相冲突;有选择和 A11y 的动作模式相冲突;有 Grid, Masonry, Table, Trea and Carousel可排序相冲突;有与 Grid, Table and Mersonry 相冲突;有重复插件相相相相冲突;有重复的插件会丢出重复的 Plugin 错误. 水平从右列表丢出 vlister 的明显错误;有水平列表左到右列表相冲突. 保留 。

## When to use it

当每行可以同时绘制时使用核心列表:其可选行使用相同的动作按钮,交互行类和状态层. 虚拟列表增加了池回收,焦点停车和授权激活,因此千人列表会保持快速。使用它,使用它 `materialCarousel()`,其中长水平条会画出每张幻灯片;虚拟旋转木马会保留核心28 dp角的活字符并覆盖媒体,将活字圈包裹到它的端口,并保持适配器的8 px内置的内置.

## Lifecycle

`destroy()` 删除列表的 DOM, 集合行, 排行绑定, 状态组件和插件听器, 并安全两次拨打。 回收在集合主机重新油漆前释放适配器的类和行绑定,因此 Stalestate不漏入下一行 。

## 无障碍

显示列表使用本地列表语义:内容为 `role="list"` 使用 `role="listitem"` 分行, 使用分隔符 `role="separator"` 使用 `role="presentation"`。显示内容是单个制表站,这样键盘用户就可以滚动列表,分组标题则可以保留在列表项目中。

添加中 `a11y()` 或 `selection()` 将内容转换成列表框, 并设置一个单标签站和一个活动选项。 选项会显示选定的状态、 位置和设置大小, 结构行会保持演示式。 键盘导航覆盖向上和向下箭头、 向上、 向下、 向上和向上, 并跳过已禁用行, 选择和 A11y 接受空间和 Enter 选择 。

当活动选项离开挂载窗口时,当行返回时, 其引用会被按键的ID清除并恢复。 焦点会留在列表内容上,而当行循环运行时, 选定的行会保持状态,而被禁用行会禁用。 数据( ) 状态区域会宣布加载、 空和出错;其他应用程序消息需要您自己的状态元素 。