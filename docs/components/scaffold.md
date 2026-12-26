---
created: 2026-11-30
updated: 2026-12-22
status: draft
lead: A frame for a screen: layouts by width, panes and regions.
---

# 页面框架

脚手架是屏幕的框,或者一个部分的框。它总是有一个窗格,内容;其他的都是可选的:第一个旁边的第二个窗格,上下两边的栏杆,边上的栏杆。它按照它所给出的空间来安排,遵循自己的盒子而不是窗口,所以整个应用程序的页面可以是一页,卡片,对话框的内容或者电话大小的预览也可以是一页.

脚手架上的船只 `material` ;本页为 3.23.0。 `material`, `material/styles` 或 `material/elements` 包括它,所以每个使用导入自己的条目和自己的样式表.

| 以来 | 发生什么事了? |
|-------|-----------|
| 3.17.0 | 脚手架、其四大布局、服务器渲染和框架适配器 |
| 3.18.0 | `split-pane`拖把,拖把, `reflow`外加的窗帘、窗帘、上下栏杆 `margins`安全地区和统治者, `navigation="auto"` |
| 3.23.0 | 编织为您自己的数据和布局, 嵌入, M3 宽度 `large` 和 `extra-large` |

## Use it

一个邮件应用程序:一个平板板块中的材料信息列表,另一个选择的信息.

```typescript
import createScaffold from 'material/components/scaffold';
import { createList } from 'material/components/list';
import 'material/styles/base';
import 'material/styles/list';
import 'material/styles/scaffold';

const messages = [
  { id: 'ada', headline: 'Ada Vale', supportingText: 'Lunch on Friday?', body: 'The new place by the river keeps a table until noon.' },
  { id: 'sam', headline: 'Sam Holt', supportingText: 'The train tickets', body: 'Booked: the 8:15 on Friday, coach C.' },
];

const list = createList({
  ariaLabel: 'Messages',
  trackSelection: true,
  multiSelect: false,
  items: messages.map(({ id, headline, supportingText }) => ({ id, headline, supportingText })),
});
const detail = document.createElement('article');

const scaffold = createScaffold({
  layout: 'list-detail',
  panes: { list: list.element, detail },
  labels: { list: 'Messages', detail: 'Message' },
});
document.body.append(scaffold.element);

list.on('select', ({ item }) => {
  const message = messages.find(({ id }) => id === item.id);
  detail.textContent = message?.body ?? '';
  scaffold.show('detail');
});
```

脚手架上装满了盒子的高度所以给那个盒子一个: `height: 100dvh` 。在两个相容的相容相间,信件会打开列表的旁边;在其中,它会取代列表的位置,并且 `scaffold.dismiss()` 将列表带回(见 [显示窗格](#show-a-pane)).

## A small one

由420px所取出360个相框的脚手架: 栏杆保留了位置和相片相间滚动的列表.

```html
<div class="preview">
  <m-scaffold layout="single-pane" main-label="Inbox">
    <m-app-bar slot="top" headline="Inbox" no-scroll></m-app-bar>
    <m-list slot="main" aria-label="Mail" selection="none">
      <m-list-item headline="Ada Vale" supporting-text="Lunch on Friday?"></m-list-item>
      <m-list-item headline="Sam Holt" supporting-text="The train tickets"></m-list-item>
    </m-list>
    <m-navigation-bar slot="bottom" value="mail">
      <m-navigation-bar-item value="mail" icon="…">Mail</m-navigation-bar-item>
      <m-navigation-bar-item value="chat" icon="…">Chat</m-navigation-bar-item>
    </m-navigation-bar>
  </m-scaffold>
</div>
```

```css
.preview {
  width: 360px;
  height: 420px;
  overflow: hidden;
}
```

单面板没有角色和名字,除非 `main-label` 。对于内容 边缘到边缘,设置 `--mtrl-scaffold-margin-leading` 和 `--mtrl-scaffold-margin-trailing` 到 `0px` 有关元素。

## Layouts

| 版式 | 窗体 | 宽相框上 |
|--------|-------|-----------------|
| `list-detail` (默认) | `list`, `detail` | 列表是840px的正方形的固定相框 |
| `supporting-pane` | `main`, `supporting` | 支撑的相片是840px后方的固定相片相片相片 |
| `split-pane` | `primary`, `secondary` | 两块柔软的窗帘,从600px |
| `feed` | `feed` | 每个宽度都有一个平板,命名为"Feed" |
| `single-pane` | `main` | 每一宽一面的窗帘,没有自己的名字 |

默认值是 `list-detail`,它保留了两个面板的位置: 在一个面板上,说 `single-pane`。当一个相容的平面,布局的家用平面显示: `list`, `main`, `primary` 或 `feed`.

每个布局也是数据,以自己的名字导出: `listDetail`, `supportingPane`, `splitPane`, `feed` 和 `singlePane`。名称和值在每个API中都做同样的事情:

```typescript continued
import { splitPane } from 'material/components/scaffold';

const primary = document.createElement('section');
const secondary = document.createElement('section');

createScaffold({ layout: splitPane, panes: { primary, secondary }, container: document.body });
```

`supportingPosition: 'leading'` (`supporting-position="leading"` )将支持面板放在屏幕和文档中。 `setSupportingPosition(side)` 以后移动,在 `supporting-pane` ; 窗帘保留内容, 卷轴和内在的焦点。

## By width

脚手架测量的是自己的宽度,而不是窗口的宽度,所以对话框或分页视图内的一个在框后。宽度是 M3 的窗口大小类,读取在 [m3.material.io](https://m3.material.io/foundations/layout/breakpoints/overview) on 2026-12-22.

| 宽度 | 大小类 | 边距 | 窗体 |
|-------|------------|---------|-------|
| under 600px | `compact` | 16px | 选中的; 隐藏边区 |
| from 600px | `medium` | 24px | 选中的 1; 2 英寸 `split-pane` |
| from 840px | `expanded` | 24px | 二:固定的是一个360px |
| from 1200px | `large` | 24px | 二:固定的1个是412px |
| from 1600px | `extra-large` | 24px | 二,还有 [额外窗格](#the-extra-pane) 当它被要求和适合 |

两个选项在预设中, 整个像素中, 两种相片在何时和如何显示 : `twoPaneMinWidth` (`two-pane-min-width`以840px取代其可能从何而来宽度,以及 `fixedPaneWidth` (`fixed-pane-width`)是固定的平面板。这个平面板在600px的盒子中是两个平面板:

```html
<m-scaffold two-pane-min-width="600" fixed-pane-width="200" list-label="Messages" detail-label="Message">
  <div slot="list">Messages</div>
  <article slot="detail">The message</article>
</m-scaffold>
```

相隔24px。 只有在另一个至少保存了320px时, 才会显示第二个相隔:一个占用太多的铁轨将选定的相隔的相隔了 。

脚手架现在显示的是 读取,在页面上写: `getSize()`, `getVisible()` 和 `getPane()` 工厂, `size`, `visible` 和 `pane` 属性。 `sizechange` 告诉一个新的大小类。 在每个宽度上都显示相同的标记,让样式表选择: 大小类上分枝画出两次的折痕 。

### In your own styles

框架、其窗帘区和每个窗帘都取名容器: `mtrl-scaffold-frame`, `mtrl-scaffold-panes` 和 `mtrl-scaffold-pane`。该词 `breakpoint` 混合质询默认的面板,所以一个卡片网格 2 400px 面板共享在每一个上都显示为紧凑:

```scss
@use 'material/src/styles/abstract/mixins' as m;

.card-grid {
  display: grid;
  grid-template-columns: 1fr;

  @include m.breakpoint(medium) {
    grid-template-columns: repeat(2, 1fr);
  }
}

.banner {
  @include m.breakpoint(expanded, $of: frame) {
    display: flex;
  }
}
```

`$of: frame` 问整个框架, `$of: panes` 窗帘区域,和 `$of: viewport` 窗口,用于没有脚手架的页面。容器表格只使用五等号。自3.23.0起,响应的公用分类也使用这些宽度: `md`, `lg` 和 `xl` 从960年,1280年和1920px转移到了840年,1200年和1600px. 材料的升级说明显示如何只为公用事业保留旧的.

## Show a pane

当一个相容的相容, 选中的相容的相相容 。 `show(pane)` 首先,通过 `panerequest`,然后选择窗格并用 `panechange`;它回答是否窗帘变了。 `dismiss()` 显示布局的家用窗格的方式相同: 后按键调用它。 防止请求保留窗格,例如, 草稿未保存 。

```typescript continued
let unsaved = false;
scaffold.on('panerequest', (request) => {
  if (unsaved) request.preventDefault();
});
scaffold.on('panechange', ({ pane, visible }) => {
  console.log(pane, visible);
});

scaffold.show('detail');
scaffold.dismiss();
```

空窗格从未显示, 也没有布局 。 `setPane(pane)` 写入选择, 无需请求, 也不发生事件, 以该应用程序已经决定的值,如地址。关于元素, 元素 `pane` 属性和属性也一样,事件是DOM事件: `panerequest` 可注销为 `preventDefault()`,每个活动 `detail` 持有工厂的操作员得到的。

当保持焦点的相片开始时, 焦点移动到现在所选择的相片上。没有其它的相片会移动它 。

## Your own layout

版式是数据。 `defineLayout()` 窗帘名称成为了插槽, `show()` 带它们:

```typescript
import { createScaffold, defineLayout } from 'material/components/scaffold';

const inbox = document.createElement('nav');
const message = document.createElement('article');

const layout = defineLayout({
  panes: [
    { name: 'inbox', width: 248, label: 'Inbox', adapt: 'hide' },
    { name: 'message', width: 'flex', label: 'Message' },
  ],
  home: 'inbox',
  shows: { two: 'medium' },
});

const scaffold = createScaffold({ layout, panes: { inbox, message } });
document.body.append(scaffold.element);
scaffold.show('message');
```

- **`name`**:小写,而不是区域或窗格的名。它是窗格的槽。
- **`width`**: 固定窗格以整像素表示的宽度, 或 `'fixed'` M3的360px, 412px 的 1200px。 另一面板是
  `'flex'` 并取其余相.
- **`label`**: 辅助技术的窗格名称,除非 `labels` 给另一个。
- **`adapt`**: `'hide'` 未选中时隐藏窗格; `'reflow'` 保持它高于或低于选中的。
  没有它, 窗帘跟随脚手架的 [`reflow`](#reflow).
- **`home`**: 显示一个适合时的窗格, 以及在哪里 `dismiss()` 返回。默认情况下的第一个窗格。
- **`shows.two`**: 两种相框可能显示的相框宽度,大小类或整像素。它们一次显示
  柔性相窗还保留了320px在固定相和相相间24px相相相相相.

`defineLayout()` 扔出其它任何物:未知的键,第三个相板,两个固定或两个柔性相板(两个相板,使用) `splitPane`), a `home` 这不是个窗帘,在元素上 `layout` 使用预设名称或 JSON `serializeLayout(layout)` 写; 写 `layout` 财产和每个框架 `Scaffold` 选择定义本身。在新定义拥有时,改变布局会保留所选的窗格,否则则保留其家园。

在类型脚本中, `ScaffoldElement<typeof layout.home>` 从 `material/components/scaffold/element` 键入带有窗格的元素:其 `visible`,其编号为: `show()` 事件用他们的名字。

## Regions

`top`, `bottom`, `leading` 和 `trailing` 设置栏杆和栏杆:工厂的选项,元素上的插槽。 `top` 站在窗帘上,而不是他们。 `leading` 和 `trailing` 隐藏在600px下,其中一个导航栏进入 `bottom` instead.

`top-rail` 和 `bottom-rail` (`topRail` 和 `bottomRail` )是条条与窗格之间的条,用于工具栏、聊天输入或对内容起作用的FAB。除非填充,否则是空的。

```typescript continued
const toolbar = document.createElement('div');
toolbar.textContent = 'Inbox';

scaffold.setRegion('top', toolbar);
scaffold.setRegion('top', null);

const composer = document.createElement('form');
scaffold.setRegion('bottom-rail', composer);
```

脚手架没有抽屉:一个模式导航抽屉或工作表浮出水面。它也没有小吃栏:在每个脚手架外放置一款小吃栏。

## Pane bars

窗格可以有自有的条, 上下有: 标签在信件上, 列表下的行动。它的槽是窗格的名称和边缘,例如 `detail-top` 或 `list-bottom`每一个布局的窗帘和你自己的。

```html
<m-scaffold layout="list-detail" pane-bars="detail-top">
  <m-app-bar slot="top" headline="Inbox"></m-app-bar>
  <div slot="list">Messages</div>
  <m-tabs slot="detail-top" aria-label="Message">
    <m-tab value="thread">Thread</m-tab>
    <m-tab value="files">Files</m-tab>
  </m-tabs>
  <article slot="detail">The message</article>
</m-scaffold>
```

`pane-bars` (`paneBars` ))宣布行,因此行在元素升级前有其位置;即使空出也保留已宣布行. `align-pane-bars` (`alignPaneBars`将每个窗帘都用栏杆排出,即使一个窗帘有栏杆,另一个没有。 `setPaneBar(pane, edge, element)` 填充一行并 `null` 空出它: 空出它来, 空出它去, 空出它的去,

```typescript continued
const tabs = document.createElement('div');
tabs.textContent = 'Thread · Files';
scaffold.setPaneBar('message', 'top', tabs);
```

## Reflow

默认情况下, 已不匹配到选中的窗格的窗格会被隐藏 。 `reflow`,它依读取顺序堆放在上下,并保持其卷轴和内焦。您自己的布局遵循其 `adapt`随便啦 `reflow` says.

```html
<m-scaffold layout="supporting-pane" reflow main-label="Trip" supporting-label="Comments">
  <article slot="main">Three days in Lisbon</article>
  <aside slot="supporting">Comments</aside>
</m-scaffold>
```

## Resizing panes

`resizable` 在两个窗格之间的24px中放出拖动柄。 `split-pane`,主窗格。柔性窗格至少保持320px,或者分出窗格保持100px。

<!-- check-docs untriggered 'paneresize': only a drag, a key or a tap on the handle sizes a pane -->
```typescript
import { createScaffold } from 'material/components/scaffold';

const list = document.createElement('div');
const detail = document.createElement('article');

const scaffold = createScaffold({
  layout: 'list-detail',
  panes: { list, detail },
  resizable: true,
  snapAnchors: true,
  paneWidth: Number(localStorage.getItem('list-width')) || undefined,
  container: document.body,
});

scaffold.on('paneresize', ({ width, phase }) => {
  if (phase === 'commit') localStorage.setItem('list-width', String(width));
});
```

- **折叠**: 固定的窗帘被拖到180px下, 至 0。 输入, 或按住把手, 关闭并打开它
  也以它宽度的高度出现
- **`snapAnchors`**: 打开一个附近时, 控点的宽度会稳定 : `true` for 360, 412 and `'center'` (无)
  窗口中间,或您自己的列表。手柄上的自带将转到下一个。
- **`resizeToggle`**: 以指针切换指针上大小的是什么 : `'tap'` (默认) `'double-tap'` 或
  `'long-press'`.
- **`resizeMode`**: `'persistent'` (默认)当框架缩小到一个面板并再次拓宽时,保持宽度;
  `'temporary'` 忘记了那里。
- **`paneWidth`**: 宽度从整个像素开始, `0` 用来装一个封闭的固定窗帘 `getPaneWidth()` 读它,
  `null` 以布局本身的宽度表示,以及 `setPaneWidth(width)` 设置, 或返回布局 `null`.

`paneresize` 报告每个变化,最多一次是拖放时的框架(`phase: 'drag'`和一次,当它安定的时候(`phase: 'commit'`),与 `width`,无论窗帘是 `collapsed`, 响起 `anchor` 相遇了,而他们却 `mode`。脚手架没有存储任何内容:保留您的应用程序保存其设置的宽度,并用 `paneWidth`.

元素上,相同的选项是属性: `resizable`, `snap-anchors` (默认主机,或列表,例如 `"320,480,center"`), `resize-toggle`, `resize-mode`, `pane-width` 和 `handle-label`.

## The extra pane

从1600px开始,第三个平面可以站在后方,用于标准平面表:细节,过滤器,聊天。它显示它何时被要求,何时适合其他两个平面,其中320px是弹性平面;更窄的平面,脚手架会回到两个平面上。

```html
<m-scaffold layout="list-detail" extra-open extra-width="400" extra-label="Details">
  <div slot="list">Messages</div>
  <article slot="detail">The message</article>
  <aside slot="extra">Details</aside>
</m-scaffold>
```

`extraOpen` (`extra-open`) 问取取取取取出. `extraWidth` (`extra-width`,默认为400px)大小 `extraLabel` (`extra-label`,"Side set"默认情况下)将其命名. `setExtraOpen(open)` 打开或关闭它。当它显示时, `getVisible()` 和 `panechange` 将其列为 `extra`.

## Navigation that adapts

M3在紧凑的窗口下方放出一个导航栏,在宽度较大的窗口上放出一条铁路。 `navigation="auto"` 元素交换已排定的档期 `bottom` 导航栏和 a `leading` 宽度跨越大小等级的通航铁路,并保留所选取的,徽章和焦点: .

| 大小类 | 导航 |
|------------|------------|
| `compact` | 酒吧 酒吧 酒吧 |
| `medium` | 铁道,或者两扇窗帘显示时的酒吧 |
| `expanded` | 铁轨倒塌了 |
| `large`, `extra-large` | 铁路,扩建 |

```html
<m-scaffold layout="list-detail" navigation="auto">
  <m-navigation-bar slot="bottom" value="mail">
    <m-navigation-bar-item value="mail" icon="…">Mail</m-navigation-bar-item>
    <m-navigation-bar-item value="chat" icon="…">Chat</m-navigation-bar-item>
  </m-navigation-bar>
  <m-navigation-rail slot="leading" value="mail">
    <m-navigation-rail-item value="mail" icon="…">Mail</m-navigation-rail-item>
    <m-navigation-rail-item value="chat" icon="…">Chat</m-navigation-rail-item>
  </m-navigation-rail>
  <div slot="list">Messages</div>
  <article slot="detail">The message</article>
</m-scaffold>
```

和工厂, `createAdaptiveNavigation` 将酒吧和铁路从一个目的地列表中建设起来, 由它自己进入,所以一个不使用它的程序 既不携带:

```typescript continued
import { createAdaptiveNavigation } from 'material/components/scaffold/navigation';

const navigation = createAdaptiveNavigation(scaffold, {
  items: [
    { id: 'mail', label: 'Mail', icon: inboxIcon },
    { id: 'chat', label: 'Chat', icon: listIcon },
  ],
  active: 'mail',
  ariaLabel: 'Main',
  expandAt: 'large',
});
navigation.setBadge('chat', 3);
```

`expandAt` 铁路的扩张之处是: `'large'` (默认) `'extra-large'` 或 `'never'`. `getMode()` 答案( T) `'bar'`, `'rail-collapsed'` 或 `'rail-expanded'`, `modechange` 说出新的, `select` 选择目的地。将主导航控制在最外侧脚手架上。

## Margins, safe areas and rulers

`margins` 设置边框边框 : `'standard'`M3的16px紧凑和24px宽度,或者组件库自己的两步, `'compact'` (8px and 16px) and `'wide'` (24px and 32px).

`safeAreas` (`safe-areas`将框架固定在装置的安全区域, `env(safe-area-inset-*)`,用于一个根据notch或家庭指标提取的应用程序。 `--mtrl-scaffold-safe-area-top`, `-bottom`, `-left` 和 `-right` 控制他们。

脚手架公布其措施为CSS自定义属性,用于与之相接的内容,例如从内容开始的对相板的标题:

| 财产 | 拿着什么 |
|----------|---------------|
| `--mtrl-scaffold-margin-start`, `--mtrl-scaffold-margin-end` | 边边边 |
| `--mtrl-scaffold-spacer` | 24px 平面间间距 |
| `--mtrl-scaffold-columns` | The frame's columns: 4, 8 or 12 |
| `--mtrl-scaffold-pane-columns` | 窗帘的柱子,每扇窗帘 |
| `--mtrl-scaffold-content-gutter` | 窗帘内有地沟, 默认是空格 |
| `--mtrl-scaffold-size` | 大小类 |
| `--mtrl-scaffold-safe-top`, `-bottom`, `-left`, `-right` | 框架适用的安全区域 |
| `--mtrl-scaffold-title-ruler` | 标题线上方:铁路边线外加前导边线 |

与 `measureRulers` (`measure-rulers`),它也测量了CSS在第一次布局后无法知道的东西: `--mtrl-scaffold-rail-edge`, `--mtrl-scaffold-bar-top`, `--mtrl-scaffold-bar-bottom`, `--mtrl-scaffold-safe-start`, `--mtrl-scaffold-safe-end` 和每个窗帘 `--mtrl-scaffold-pane-width`给他们一个倒背的第一幅画:

```css
.page-title {
  padding-inline-start: calc(var(--mtrl-scaffold-rail-edge, 0px) + var(--mtrl-scaffold-margin-start));
}
```

脚本 `getRulers()` (无) `rulers` 属性)与数字一样,从来不让浏览器设置页面来读取。

## Nesting

窗帘可以自持一等脚手架,深一层。内层的可以测量它的窗帘,而不是窗口:线程的细节可以从520px的邮件窗帘上显示,不管其周围的帧是什么.

容器的名字在每一深度都是一样的,所以 `breakpoint` 规则内脚手架内置询问内窗。内脚手架没有占用安全区域,也没有占用外部已应用的外侧边,而是填充了外侧相板,因此内侧相板卷轴和外侧相板都不填入。将主导航保存在外侧相板内,并在内部的相板内使用标签。给每个可重塑相片的外侧相板自己。 `handleLabel`。听每个脚手架本身的元素:框架适配器忽略了从一个被嵌入的物体中出动的事件.

## The web component

网络组件是 `<m-scaffold>`。其条目注册它,其样式表有其自己的条目:

```typescript
import 'material/elements/css/scaffold';
import { defineScaffold } from 'material/components/scaffold/element';

defineScaffold();
```

```html
<m-scaffold layout="list-detail" list-label="Messages" detail-label="Message">
  <m-app-bar slot="top" headline="Inbox"></m-app-bar>
  <div slot="list">Messages</div>
  <article slot="detail">The message</article>
</m-scaffold>
```

每个选项都是骆驼案的属性和同名财产(见以下表1)。 [API](#api)。元素会写自己的 `size` 属性,所以一个页面的 CSS可以跟随它: `m-scaffold[size="compact"]`.

## In a framework

每个框架都有自己的条目,它带来元素的样式表。 `defaultPane` 设置第一个窗格。元素的对应值为 `show()` 和 `dismiss()`。一个让窗帘处于其状态的应用程序 `pane`中,并输入 `panerequest` 阻止请求并设定其状态。事件是以它们命名的道具: `onPanechange`, `onPanerequest`, `onSizechange` 和 `onPaneresize` 反应和固态。

```tsx react
import { useRef } from 'react';
import { Scaffold } from 'material/react/scaffold';
import type { ScaffoldElement } from 'material/components/scaffold/element';

export function Mail() {
  const scaffold = useRef<ScaffoldElement>(null);
  return (
    <Scaffold
      ref={scaffold}
      layout="list-detail"
      defaultPane="list"
      list={<button onClick={() => scaffold.current?.show('detail')}>Budget review</button>}
      detail={<button onClick={() => scaffold.current?.dismiss()}>Back to the list</button>}
    />
  );
}
```

```vue
<script setup lang="ts">
import { MScaffold } from 'material/vue/scaffold';
</script>

<template>
  <MScaffold layout="list-detail" default-pane="list">
    <template #list>Messages</template>
    <template #detail>The message</template>
  </MScaffold>
</template>
```

```svelte
<script lang="ts">
  import Scaffold from 'material/svelte/scaffold';
</script>

<Scaffold layout="list-detail" defaultPane="list">
  {#snippet list()}Messages{/snippet}
  {#snippet detail()}The message{/snippet}
</Scaffold>
```

```tsx solid
import { Scaffold } from 'material/solid/scaffold';

export const Mail = () => (
  <Scaffold
    layout="list-detail"
    defaultPane="list"
    list={<p>Messages</p>}
    detail={<article>The message</article>}
  />
);
```

使用自己的布局,反应和固态从您的面板名取出 `layout={layout}`。要输入除JSX之外的道具,请将道具命名为: `React.ComponentProps<typeof Scaffold<typeof layout.home>>`.

## On the server

`material/components/scaffold/server` 使元素带有其声明式阴影根和样式表内入,因此在任何脚本之前都有其布局。元素在升级时保留了该树:窗体卷轴、焦点和打出文本。

```typescript
import { renderScaffold } from 'material/components/scaffold/server';

const html = renderScaffold(
  { layout: 'list-detail', 'list-label': 'Messages', 'detail-label': 'Message' },
  '<div slot="list">Messages</div><article slot="detail">The message</article>',
);
```

每个脚手架都带着它的样式表,大约30 KB,在根上。对于一个有多个页面,通过 `{ styles: 'link', cssBase: '/assets/material/elements/css' }` 成为第三个论点,并服务材料的出版 `elements/css` 文件中: 根链接到相同的两个工作表, `hosts/scaffold.css` 和 `scaffold.css`,并仅保留其版式本身的规则。浏览器可以在工作表到达之前将根画出,因此保留自定义类前缀的内置默认值,或者在布局上必须站立而不提出任何请求的地方。

服务器不知道窗口,因此要让每个区域和窗格都显示,让样式表选择首先显示的内容。 自己的版式会进入 `layout` 以框架的服务器渲染方式,导入服务器进程及框架桥接中的条目([服务端渲染](server-rendering.md)第二个论点是经过你 [标记政策](markup.md);没有了它就写成原样,所以逃离用户所写的东西.

## Custom widths before upgrade

在手写之前 `<m-scaffold>` 升级时, 股票样式表会使用默认的断点。对于首张油漆上的自定义宽度, 装入已公布的 `material/styles/scaffold` 和 `material/elements/preupgrade.css` 样式表。将容器规则放在二者之后,放在页面头或链接的样式表上。

此列表- 详细布局使用 `two-pane-min-width="780"`, `fixed-pane-width="340"` 和 `navigation="auto"`。列表和细节的相接相接,从 780 px 。在 780 至 839 px 之间,底通航条保持可见,而主轨则保持隐藏。规则将相接的相接网格和通航线都改变。

```css
@container mtrl-preupgrade-scaffold (780px <= width < 840px) {
  m-scaffold[layout="list-detail"][two-pane-min-width="780"][fixed-pane-width="340"]:not(:defined) > [slot="list"] {
    display: block;
    flex: 0 0 340px;
    margin-inline: var(--mtrl-scaffold-margin-start) 24px;
    grid-column: 2;
    inline-size: 340px;
  }

  m-scaffold[layout="list-detail"][two-pane-min-width="780"][fixed-pane-width="340"]:not(:defined) > [slot="detail"] {
    display: block;
    flex: 1 1 0;
    margin-inline: 0 var(--mtrl-scaffold-margin-end);
    grid-column: 3;
  }

  m-scaffold[layout="list-detail"][two-pane-min-width="780"][fixed-pane-width="340"][navigation="auto"]:not(:defined) > [slot="leading"] {
    display: none;
  }

  m-scaffold[layout="list-detail"][two-pane-min-width="780"][fixed-pane-width="340"][navigation="auto"]:not(:defined) > [slot="bottom"] {
    display: block;
  }
}
```

查询遵循了脚手架的容器宽度。它的边距和网格列尊重所继承的 CSS 方向。在查询中使用字面长度, 并精确匹配属性值, 包括它们的拼写。要修改这个例子,请为每个宽带添加规则, 其面板计数、 面板宽度或导航模式与存量样式不同 。 使用 。 `:not([fixed-pane-width])` 以匹配忽略该属性的标记。

这些规则在元素定义时停止应用, 脚手架恢复了正常布局。其他布局需要自己的规则。 股票升级前的铁路高度和平面平面下栏位置在升级后仍然会有所不同。 脚手架 `renderScaffold` 写入不需要这些: 其根已经保持了宽度 。

## API

### 选项

工厂的选项,元素的属性;元素的属性是选项的名称.

| 选项 | 属性 | 类型 | 默认值 |
|--------|-----------|------|---------|
| `layout` | `layout` | 预设名称,或定义(属性: `serializeLayout`'s JSON) | `'list-detail'` |
| `pane` | `pane` | 排版的窗帘之一 | 排版的家来了 |
| `labels` | `<pane>-label`,例如, `list-label` | 窗格名称 | 每个窗格都是自己的,没有 `single-pane` |
| `supportingPosition` | `supporting-position` | `'leading'`, `'trailing'` | `'trailing'` |
| `twoPaneMinWidth` | `two-pane-min-width` | Whole pixels, 1 to 10000 | 840; 600 in `split-pane` |
| `fixedPaneWidth` | `fixed-pane-width` | Whole pixels, 1 to 10000 | 360; 412 from 1200px |
| `reflow` | `reflow` | `boolean` | `false` |
| `resizable` | `resizable` | `boolean` | `false` |
| `resizeMode` | `resize-mode` | `'persistent'`, `'temporary'` | `'persistent'` |
| `paneWidth` | `pane-width` | 整个像素, `0` 已关闭 | 版面宽度 |
| `snapAnchors` | `snap-anchors` | `true`,或像素和 `'center'` | 无 |
| `resizeToggle` | `resize-toggle` | `'tap'`, `'double-tap'`, `'long-press'` | `'tap'` |
| `handleLabel` | `handle-label` | `string` | 复出列表面板,在面板后, 其大小 |
| `extraOpen` | `extra-open` | `boolean` | `false` |
| `extraWidth` | `extra-width` | 整像素 | 400 |
| `extraLabel` | `extra-label` | `string` | "单子" |
| `paneBars` | `pane-bars` | 诸如 `'detail-top'` (属性:由空格分隔) | 无 |
| `alignPaneBars` | `align-pane-bars` | `boolean` | `false` |
| `margins` | `margins` | `'compact'`, `'standard'`, `'wide'` | `'standard'` |
| `safeAreas` | `safe-areas` | `boolean` | `false` |
| `measureRulers` | `measure-rulers` | `boolean` | `false` |
| | `navigation` | `'auto'` | 关闭 |
| `panes` | 窗格名称的插槽 | `HTMLElement` 每一个 | |
| `top`, `bottom`, `leading`, `trailing` | 相同名称的插槽 | `HTMLElement` | |
| `topRail`, `bottomRail` | 插槽 `top-rail`, `bottom-rail` | `HTMLElement` | |
| | 插槽 `<pane>-top`, `<pane>-bottom` | 窗帘条 | |
| `container` | | 此 `HTMLElement` 脚手架进去了 | |

### 方法

| 工厂 | 元素 | 做什么? |
|---------|---------|--------------|
| `show(pane)` | `show(pane)` | 问,然后选择窗帘; `true` 当它改变 |
| `dismiss()` | `dismiss()` | 问,然后选择主窗格 |
| `setPane(pane)` | `pane = …` | 选择一个窗格,没有请求也没有事件 |
| `getPane()` | `pane` | 选中的窗格 |
| `getVisible()` | `visible` | 屏幕上的窗帘,按顺序排列 |
| `getSize()` | `size` | 大小类 |
| `getRulers()` | `rulers` | 措施,作为数字 |
| `getPaneWidth()` | `getPaneWidth()` | 调整宽度,或 `null` |
| `setPaneWidth(width)` | `setPaneWidth(width)` | 设置调整宽度,或 `null` 用于布局 |
| `setRegion(region, element)` | 插槽 | 填充一个区域,或者用空地填充 `null` |
| `setPaneBar(pane, edge, element)` | 插槽 | 填入窗帘条,或用空心来填充 `null` |
| `setExtraOpen(open)` | `extraOpen = …` | 问取外出,或关上 |
| `setSupportingPosition(side)` | `supportingPosition = …` | 移动支持的窗格 |
| `on(event, handler)`, `off(event, handler)` | `addEventListener` | 活动 |
| `destroy()` | 删除元素 | 停止观察并去除脚手架 |

### 事件

| 事件 | 有效载荷 | 何时 |
|-------|---------|------|
| `panerequest` | `pane`, `from`;可取消 | 之前,我说, `show()` 或 `dismiss()` 更改窗格 |
| `panechange` | `pane`, `visible` | 窗帘变了,或者屏幕上的窗帘变了 |
| `sizechange` | `size` | 大小班换了之后 |
| `paneresize` | `width`, `collapsed`, `anchor`, `mode`, `phase` | 当拖动处理大小为窗格时 |

### Entries

| 条目 | 拿着什么 |
|-------|---------------|
| `material/components/scaffold` | `createScaffold` (也为默认导出), `defineLayout`, `serializeLayout`,五预设,类型 |
| `material/components/scaffold/element` | `defineScaffold`,该 `ScaffoldElement` 类型 |
| `material/components/scaffold/server` | `renderScaffold` |
| `material/components/scaffold/navigation` | `createAdaptiveNavigation` |
| `material/styles/scaffold` | 工厂的样式表 |
| `material/elements/css/scaffold` | 元素的样式表 |
| `material/react/scaffold`, `material/vue/scaffold`, `material/svelte/scaffold`, `material/solid/scaffold` | 框架组成部分 |

## 无障碍

### Landmarks and names

每个窗格都是 `group` 并有辅助技术的名称:它自己的(“列表”、“详细”),除非 `labels` 单面板不是,除非 `labels` 名称。自定义布局的窗格将使用 `label` 定义。给用户知道的名字。文档的顺序是屏幕、布局和宽度的顺序。

脚手架没有增加自己的地标: 应用的栏杆、栏杆和内容保留他们的角色。请给第一页 `main` 及其导航 `navigation` role.

### Focus when a pane hides

当显示焦点的窗格不再显示时,因为宽度改变或选择了另一个窗格, 焦点移动到现在选定的窗格。没有其它的移动焦点: 显示第二个窗格, 或 `setPane()`把它留在原地 离开原地

### The drag handle

与 `resizable`,两个窗帘之间有一个把手把。 `separator`,以 Tab 到达,其名称为“恢复列表面板”(在面板之后,其大小),除非 `handleLabel` 给出一个名称,它报告出面板的宽度作为它的值,可以承受的最小和最大.

| 键 | 行动 |
|-----|--------|
| 左右箭头 | 将控点移动到 24px |
| 移动并箭头 | 移动它48px |
| 家, 结束 | 最小或最大宽度 |
| 输入 | 关闭固定的窗帘,再以宽度打开; `split-pane`,在中央和最后宽度之间 |

柔性相框至少保持了320px,因此其内容会回流而不会被切取(WCAG 1.4.10).

### Reduced motion

选择的窗格从后方切换出幻灯片后出现的窗格。由于需要的移动减少,窗格和条会立即改变,没有幻灯片。