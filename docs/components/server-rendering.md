---
created: 2026-09-30
updated: 2026-11-30
status: published
lead: What the server sends, layout shift and each framework.
---

# 服务端渲染

`material`其组件建于浏览器中:一个网络组件在升级后在其阴影根内建出工厂,一个工厂需要 `document`。所以服务器发送每个组件作为其元素,主机标签带有其属性和光度DOM,浏览器一旦其脚本定义就升级。此页面覆盖了第一个颜料和每个框架需要的内容;它持有平原 [网络组件](web-components.md) 服务器模板中也显示。

## What the server sends

下一步,js、Nuxt、SvelteKit和SolidStart将框架组件变成其元素。一个开着标签的开关的到来是:

```html
<m-switch checked>Wi-Fi</m-switch>
```

字符串、数字和布尔成为属性,约束值成为其默认属性(`checked`, `value`),而儿童则留有孩子。对象、功能和听众等待浏览器,在浏览器中,组件在首次挂起时会登记其元素,并且组件升级到位。框架水合了自己的标记;阴影根是元素的单独,所以两者从未有异议。

## Importing on the server

每一个 `material` 模块在不带 DOM 的情况下安全导入,包括框架条目。导入 `material/elements` 注册无,框架组件仅在挂载时才登记其元素,这在服务器上永远不会发生。所以不需要导入守护符和 `material`组件不需要只使用客户端的包装。 只需调用浏览器: 运行一个像 `createButton()`,或 ,或 `defineAll()`,在客户端代码或效果中。

## Avoiding layout shift

在升级之前,一个元素没有阴影根,所以其风格都没有:一个按钮显示为它的赤色标签,然后在脚本到达时跳到其真实大小.

升级前样式表会修正大小。 将其放入服务器上 `<head>`,在底版表后,从第一个漆上应用:

```html
<head>
  <link rel="stylesheet" href="/css/mtrl-base.css">
  <link rel="stylesheet" href="/css/mtrl-preupgrade.css">
</head>
```

档案是 `material/styles/base` 和 `material/elements/preupgrade.css`:按框架指南,在您的捆绑者处理 CSS 时, 提供副本或导入:

```typescript
import 'material/styles/base';
import 'material/elements/preupgrade.css';
```

使用一个元素的页面可以装入该元素的文件, `material/elements/preupgrade/<name>.css`,作为元素(`text-field`, `select`, `icon-button`。每个文件都持有该元素的规则,在同一级联层:

```typescript fragment
import 'material/elements/preupgrade/button.css';
```

规则是为 `m-` 前缀。如果在另一个下注册的元素,在服务器上建立同样的规则,并将其内入到 `<style>`:

```typescript
import { preupgradeStyles } from 'material/elements/preupgrade';

const head = `<style>${preupgradeStyles('md')}</style>`;
```

编译 Sass 的应用程序也可以构建分层的升级前规则(包括 `[data-mtrl-ssr]` 倒转) `material/src/styles/preupgrade` 配置通过 `material/src/styles/config` ——比如设置自定义 `$tag-prefix` 或启用 `$typescale-tokens: true` (见A/C.5/61/L.48,第16段) [Web 组件](web-components.md#application-compiled-element-styles)).

### What it does

每一条规则都属于 `:not(:defined)`,因此它们都无法达到升级的元素。在此之前,它们会给每个元素一个框:

- **宿主盒:  ⁇ .** 显示、高度、宽度或最小宽度、边距和角,其中
  装满的按钮有它的容器颜色, 文本字段有它的容器和
  indicator.
- **其文字以终作取.** 按钮的标签设置在类型样式中并配上颜色
  ; 文本字段显示其标签和输入行上的值。
- **宣言中的儿童没有被画出来。** `<m-tab>`, `<m-chip>`, `<m-list-item>` 和类似
  升级后只是意味着什么所以在房间保留时就藏起来
- **重叠使什么也做不了。** 顶层打开对话框、工作表、菜单、工具提示或小吃栏
  并且没有在页面上留有空间,所以它会一直隐藏到升级,即使与 `open`.

颜色来自主题,所以基底样式表也从头部走出。规则坐落在自己的级联层中, `mtrl.preupgrade`,所以你的CSS胜过它们。装入 `material/elements/preupgrade.css` 。元素 CSS 模块不应用这些规则,元素本身的 CSS 也不包括这些规则。

`material` 测量 CI 中的此值: 每一个元素, 在其共同配置中, 以及 React 服务器渲染, 必须在第一次涂料和升级之间将布局转换为小于 0.01 (累积布局 Shift 分数) 。

### Its limits

- **支持文本一行.** 文本字段、 选择或取日期器 `supporting-text`
  或 `maxlength` 字段下保留一行。支持将文字围入第二行
  线条一旦升级,仍然会推动后续的走向。
- **升级时会出现一个开放式的上覆.** 与 $1 的对话框 `open` 显示其脚本时
  跑步,一开始不是画画,它动不了
- **大小,不是行为。** 在升级元素前, 外观正确,但无所作为:它忽略了
  clicks.
- **一个人先做的一些事情是失去的.** 在一张用宣示式阴影DOM绘制的页面上,
  文本字段保留文本在脚本之前的键入,以及一个复选框、一个开关和收音机按钮
  保留所选内容。焦点丢失,所以下一个密钥无处可去,密码被清除。
  检查了3.17.0-next.6, Chromium, Firefox 和 WebKit。
  导航栏或铁路保持其重点。
- **脚本没有值之前发送的窗体** 备忘 `material`'s text fields and checkboxes, not
  甚至是他们的默认。

## Per framework

每个框架指南都有关于服务器渲染的部分;简而言之:

- **[Next.js](react.md#nextjs-and-server-rendering).** `material/react` 开始于
  `"use client"`,因此服务器组件可以使其组件;处理器和校对器需要一个
  客户端组件。导入根版式中的两个样式表。
- **[纳克特](vue.md#nuxt-and-server-rendering).** 组件注册到 `onMounted`,所以,我说
  没有 `<ClientOnly>` 。装入升级前样式表 `app.vue` 或 在内
  `nuxt.config`'s `css`.
- **[SvelteKit](svelte.md#sveltekit-and-server-rendering).** 没有什么可以关闭
  服务器: 一次在根中导入升级前样式表 `+layout.svelte`.
- **[SolidStart](solid.md#solidstart-and-server-rendering).** 固态启动添加固态
  水分脚本; 手工服务器渲染点 `generateHydrationScript()` 头部没有
  `clientOnly` 样式表导入到 `src/app.tsx`.

在全部四个中,对元素的回放只在浏览器中设置,所以在挂载钩或事件处理器中到达元素.

没有框架的服务器模板将客户端脚本中的元素注册:

```typescript
import 'material/elements/css';
import { defineAll } from 'material/elements';

defineAll();
```

## The shadow root from the server

`material/ssr` 仅将一个元素与其阴影根, 服务器相匹配。 浏览器在解析时附加了该根,在任何脚本运行之前,第一个涂料就是组件。不使用它保存预升级样式表作为倒置的页面 。

此呼叫只使用服务器,因此文件检查不会在浏览器中运行 :

```typescript fragment
import { renderElement } from 'material/ssr';

renderElement('m-button', { variant: 'filled' }, 'Save');
```

四个桥架使框架的组件发出相同的根。在服务器的靴子夹中导入用于框架的:

| 框架 | 桥 |
|---|---|
| React | `material/ssr/react` |
| Vue | `material/ssr/vue` |
| Svelte | `material/ssr/svelte` |
| Solid | `material/ssr/solid` |

导入桥在服务器的整个过程中,而不是在导入它的文件上进行:一旦装入,它所制造的每一个路径都有阴影根,而之前提供的路径没有。每次请求通过的地方,导入它。

在Next.js的App路由器中,即根布局,在开发与生产中:

```tsx react
import type { ReactNode } from 'react';
import 'material/ssr/react';
import 'material/styles/base';
import 'material/elements/preupgrade.css';

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
```

在一个页面中不,该页面仅在请求后更改其他页面; `instrumentation.js`,对所构建的页面没有影响 `next build`. Checked on Next.js 16 with 3.17.0-next.6.

升级前,每个工具栏项目都是自己的制表站;升级后,工具栏是一.

### Styles: inline or linked

**内置是默认值 。** 每个根都带有整个CSS作为 `<style>`,所以它最初在每台引擎中都是在没有额外要求的情况下被命名的。这有两个成本。

压缩的好坏取决于压缩器. gzip 无法看到比它的32 KB 窗口更后退的重复,一个选择的根大约是44 KB 样式文本,因此 gzip 永远找不到之前的选中文本. 被测量的页面:

| 页次 | 齐普 | 布鲁特利 |
|---|---|---|
| 30 selects | 141.0 KB | 5.0 KB |
| 30 buttons (16 KB a root) | 6.4 KB | |
| 30 dialogs | 10.3 KB | |
| 选择、文本字段、对话框和按钮依次 | 83.9 KB | 8.1 KB |

当同一元素重复时, 更小的根会压缩好。 不同类型中大根会非常地交替压缩,因为每个类型的上一份都出自窗口。因此服务 Brotli,或者使用链接模式来连接许多选择的页面,或者将大根( 文本字段, 对话框) 相接而来 。

未压缩, HTML 较大: 0. 5到 0. 9 MB 表示30到 44 根 (489 KB 表示30个按钮, 671 KB 表示44个根的列表页,878 KB 表示出30个大根),这对存储或流出 HTML未压缩的任何东西都很重要.

**链接模式** 写 `<link>` 标记代替样式文本。服务 `dist/elements/css` 名称位于您命名的基部 :

```typescript fragment
renderElement(tag, attributes, children, { styles: 'link', cssBase: '/css' });
```

相同的页面是 HTML 的 15- 40 KB, 样式表会一次取出并缓存。它的提醒: WebKit 绘制了未样式的根,直到样式表到达( 大约 470ms,每个样式表 300ms 相去; 头部预加载不起作用) 。 Chromium 和 Firefox在绘制它们之前等待它们 。当应用程序编译自己的元素 shadow CSS(例如) 时, `$typescale-tokens: true` 途经 `material/src/styles/element-styles`),点 `cssBase` ,在应用编译的阴影 CSS目录中,同时服务组件依赖和来自未更改的主机工作表 `dist/elements/css`,并在客户端上注册相同的应用程序所构建的页;默认的内置SSR保留默认的预建CSS配置.

在Playwright的引擎上测量(Chrimium 153,Firefox 155,WebKit 26.6);大小为HTML. `renderElement` 返回,在9级时为gzip,默认时为brotli。

### With the pre-upgrade stylesheet

服务器在不设桥接(Next.js, Nuxt, SvelteKit, SolidStart)的情况下发送的框架页面不保留 HTML 和水合功能之间的元素框: 装入前级样式表,如上。 链接从第一个涂料中保留了框, 任何脚本之前 。

页面可以同时使用. `renderElement`,每道桥在发出阴影根时写道 `data-mtrl-ssr` 。样式表的最后一条规则匹配尚未定义的主机属性,并设定 `all: revert-layer`,在比任何预升级选择器更高的特定性。所以样式表不会给服务器已经提供的主机、其 `::before` 和 `::after`或直接的孩子,他们自己 等待升级。

- 属性在升级后会停留, 因为它没有做任何工作 : `:not(:defined)` 已经不再匹配。
- 木马和FAB菜单选择退出阴影根,而不携带属性:
  样式表仍然保留着它们的框。
- 没有桥的页面不写属性.
- Vue 菜单或拆分按钮, 选择退出服务器渲染, 并具有一个 async 子显示
  其原始项目直到升级,当页面也加载了升级前样式表。

### Runtimes

节点和 Bun 支持在 `material` 3.0.0.自3.14.0起,五个苏维埃社会主义共和国子路径条目也解决了服务器在以下结构下建造的问题: `workerd` 和 `worker` 出口条件,在出口条件之前 `browser`,因此,在工人运行时间(Cloudflare Workers解决了这个问题)中提供的服务器可以装入真正的渲染器而不是浏览器的分贝,包括四个框架桥及其渲染回滚行为。普通的节点和浏览器分辨率没有变化。

### React: hydration, Suspense

React Bridge 压制 React 向主机发送的水合警告,因为服务器添加了 `data-mtrl-ssr`。因此 React不报告服务器和客户端之间不同的主机属性,而随着服务器发送,会保留一个不同的直接文本子.

来,来,来,拿 `Suspense` 当其服务器给定的阴影根需要解析子时, 其组件外的边界。 组件内部的边界会使其返回该根 :

- 空倒置的按钮没有标签位,而文本倒置则给它一个位置
  并显示倒置文本;
- 在标签中,标签周围的边界会让服务器上发根没有标签,其中
  要么倒计时;
- 标签标签内的边界保留标签,并带有空的或倒回的文本标签。

### React and Svelte: context

与 `material/ssr/react` 和 `material/ssr/svelte`,服务器上生成的阴影根是用单独的渲染符构建的,不包含组件上方的提供者。页面上的渲染,光线DOM,可以看到所提供的值。

直至组件升级:

- 默认的儿童读取上下文显示所绘阴影根中的默认;
- 需要上下文的儿童离开该部分而无宣示性阴影根,而
  。反应和Svelte 每一个日志都有一个只命名为
  element.

将文本保存在组件外: 将解析后的字符串作为道具或属性传递, 或接受客户端的文本直到升级。 计划为以后的3. x 发布设定一个固定。 Vue 和 Solid 桥在阴影根和光 DOM 中都可以看到所提供的值 。

### Markup

图标和 `content` 字符串是标记,在服务器上写作HTML,在浏览器上写作。 `configureHTML` 适用于 `material/ssr` 和四座桥也一样。