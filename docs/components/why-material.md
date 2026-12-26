---
created: 2026-11-05
updated: 2026-11-09
status: published
description: Material 3 and Expressive coverage, measured bundle sizes, browser and server support, and release history.
---

# 为什么选择 material

`material` 是一个独立的网络Material Design 3 组件库, 包含 Expressive 组件、 Plain JavaScript 工厂、 网络组件和框架绑定。本指南列出了它所传送的、 下载的页面以及选择前的检查限制 。请参见 。 [安装](installation.md) 用于安装。

- **即刻体验 Material 3 Expressive** 谷歌最新Material Design为网络所建:新.
  形状、运动和部件,单位:千分之 {{material.count}} 个组件。
- **一套组件，适配多种技术栈** 平面 JavaScript 工厂、 网络组件和 React、 Vue、 Svelte
  和 Solid 组件, 并带有服务器渲染。在 TypeScript 中。
- **轻量设计** 支持按需打包，无运行时依赖。核心仅 {{material.core}} 那么KB核心就够了
  每个组成部分都从 {{material.least}} KB（gzip 压缩后）。 [查看各组件体积](bundle-size.md)

## Material 3 and Expressive coverage

谷歌描述 [M3 表示为材料3的演化](https://m3.material.io/blog/building-with-m3-expressive),其中含有新的和更新的组件、弹簧运动以及形状、颜色和打字的改变。它并不取代每一个基线组件。 `material` 将基线组件与快取控制和外观组合起来,而不要求设计准则的每个选项: [构成部分目录](/components/) 拥有所有 {{material.count}} 组件,以及每一页的选项、限制和已知问题。

色彩角色、形状符号和运动在这些组件之间共享。见 [自定义属性](custom-properties.md) 定制和 [架构](architecture.md) 如何使同样的执行服务于不同的约束力。

## Measured bundle sizes

以下为已公布的 **material {{material.version}}** 大小表,取自其 [读取了 共线的行](https://github.com/floor/material/blob/v{{material.version}}/README.md#sizes)。这些是用包装包测量的精密、被克zip的输出,而不是估计或整个应用程序的大小。这里, kB 表示1000字节。 表格来自此站点建成时所安装的软件包,因此它跟随每个发布 。

{{material.sizes}}

完整样式表是 **约 {{material.stylesheet}} kB 语法**。该词 [释放更改日志](https://github.com/floor/material/blob/v{{material.version}}/CHANGELOG.md) 记录基本的包测量。

页面只支付它当捆绑树摇动 JavaScript 时的导入, 并且使用选择性样式条目。 导入 `material/styles` 故意带来整个样式表;导入 `material/styles/base` 和所需的组件样式保持成本选择。Web组件和框架绑定带其阴影根样式。 [构成部分目录](/components/) 显示每个组件大小; 共享代码意味着添加单个数字不是预测组合的可靠方法。 测量自己的生产结构。

## Browser support

支持的目标是 **当前 Chrome、边缘、 Firefox 和 Safari 语句**。该词 [库的浏览器支持语句](https://github.com/floor/material/blob/v3.16.17/README.md#browser-support) 也命名了 ES2022 JavaScript 地板及其元素使用的平台特性.

| 浏览器 | 组件、形式和上加 | CSS `linear()` 春季运动 |
|---------|-------------------------------|------------------------------|
| 时色色( C) | 支助 | 支助 |
| 边缘,当前 | 支助 | 支助 |
| 火狐,当前 | 支助 | 支助 |
| 萨法里,当前 | 支助 | Safari 17.2 and later |

在没有 CSS 的更老浏览器中 `linear()`,每个组件在不带弹簧转换的情况下都会正确进行,但前提是浏览器满足JavaScript和其他平台的要求。这个运动倒置并不是每个旧浏览器的支持承诺。

使用的元素 **窗体关联自定义元素** 格式值和验证,以及
**顶层** 结束 `popover` 和 `<dialog>` 。表格中的所有当前浏览器都提供了这些功能。当浏览器或嵌入式网页查看目标比当前发布时,请检查它是否更老。

## Frameworks and server rendering

There are **零运行时间依赖关系**。React, Vue, Svelte 和 Solid是可选的对等依赖: 库使用您的应用程序已有的框架 。 [已出版的 README 读取](https://github.com/floor/material/blob/v3.16.17/README.md#react-vue-svelte-and-solid) 说明共同执行和具有约束力的合同。

| 如何使用它的方式( 使用它的方式) | 条目 | 指南 |
|---------------|-------|-------|
| 香草JavaScript工厂 | `material` | [香草( 香草)](vanilla.md) |
| Web 组件 | `material/elements` | [Web 组件](web-components.md) |
| React 18 and 19 | `material/react` | [React](react.md) |
| Vue 3 | `material/vue` | [Vue](vue.md) |
| Svelte 5 | `material/svelte` | [Svelte](svelte.md) |
| Solid | `material/solid` | [Solid](solid.md) |

安保部门 `renderElement` 从 **`material/ssr`** 发射 **宣告阴影 DOM**,框架桥梁是 `material/ssr/react`, `material/ssr/vue`, `material/ssr/svelte` 和 `material/ssr/solid`。它们可以在服务器上生成相同的元素根并给浏览器中水合物。SSSR支持节点和Bun。工人可以通过该程序使用渲染器和所有四个桥。 `workerd` 和 `worker` 出口条件。 [服务器渲染指南](server-rendering.md#runtimes) 用于运行时间设置。普通工厂需要浏览器 DOM。使用服务器条目进行服务器输出。

此 [安保部门合同](https://github.com/floor/material/blob/v3.16.17/README.md#server-rendering) 描述一个样式化的第一个涂料和链接模式的内置样式,用于较小的 HTML 。链接模式可以在 WebKit 中绘制未样式化的根,直到其样式表到达。FAB 菜单选择退出服务器渲染,React 和Svelte 桥的上下文和 `Suspense`; 检查 [服务器发送指南](server-rendering.md) 设计这些功能之前

## Release history and reporting issues

释放是经常发生的;这就是人们看到的,而不是承诺的时间表或支持答复的时间。

读取 [更改日志](https://github.com/floor/material/blob/main/CHANGELOG.md) 更改和移徙说明,以及 [释放历史](https://github.com/floor/material/releases) 以检查实际运出的东西。根据您的应用程序的维护需求来评估历史。

报告错误或请求特性 [问题跟踪器](https://github.com/floor/material/issues)。包括软件包版本、浏览器和框架、小版复制以及您预期会发生的事情。一个独立项目仍然需要您可以检查的证据:工作实例、发布注释和可复制的问题报告比一揽子完整性索赔更有用。