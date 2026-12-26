---
created: 2026-09-30
updated: 2026-12-19
status: published
---

# 安装

`material` 是一个无依赖的 Material Design 3 Web 组件库。你可以用原生 JavaScript 工厂函数创建组件，也可以使用 Web 组件，或在 React、Vue、Svelte 和 Solid 中使用同一套组件。本文将带你完成安装并创建第一个组件。在页面顶部选择开发方式，即可查看对应的步骤和示例。

有关功能覆盖范围、实测体积、浏览器支持和当前限制，请参阅[为什么选择 material](why-material.md)。

## 安装

`material` 使用裸模块说明符（例如 `import { createButton } from 'material'`），因此需要使用 [Vite](https://vite.dev/) 等打包工具。新建项目时，先运行以下命令。

```bash
npm create vite@latest my-app
cd my-app
```

然后安装 `material`:

```install
material
```

React、Vue、Svelte 和 Solid 都是可选的对等依赖。`material` 会使用应用已有的框架，不会自行安装这些框架。

## 选择使用方式

| 使用方式 | 导入路径 | 适用场景 |
|-----|-------------|----------|
| [原生 JavaScript](vanilla.md) | `material` | 追求最小打包体积、完全控制，适用于任意技术栈 |
| [Web 组件](web-components.md) | `material/elements` | 纯 HTML、服务端模板和各类框架 |
| [React](react.md) | `material/react` | React 18 和 19, Next.js |
| [Vue](vue.md) | `material/vue` | Vue 3, Nuxt |
| [Svelte](svelte.md) | `material/svelte` | Svelte 5, SvelteKit |
| [Solid](solid.md) | `material/solid` | Solid, SolidStart |

Web 组件基于工厂函数构建，框架组件则渲染 Web 组件，因此它们的外观和行为保持一致。选择页面顶部的标签后，下方步骤将随之切换。更多信息请参阅[框架指南](frameworks.md)。

每个 Web 组件都需要在自己的影子 DOM 内应用样式，首次渲染开销比工厂函数更高。一般表单或页面的组件数量较少。如果要一次渲染数百个实例，例如大型可编辑表格，建议使用原生 JavaScript 工厂函数。详见 [Web 组件](web-components.md#many-instances)。

## 添加样式

每个应用都需要加载一份基础样式表。使用工厂函数时，请加载完整版基础样式，并导入 `material/styles/typography` 以使用排版层级。[样式表](stylesheets.md)列出了所有样式表和按需加载的方法。

```typescript
import 'material/styles/base';
import 'material/styles/typography';
```

使用自定义元素或前端框架时，请根据页面需要选择基础样式表。

| 入口 | 包含内容 |
|-------|----------|
| `material/styles/base` | 主题、设计令牌、样式重置、系统对比度和全局涟漪规则。工厂函数和页面级 `data-ripple` 需要此入口 |
| `material/styles/base-elements` | 基准浅色和深色主题、颜色、形状和字体令牌、样式重置、层叠顺序与系统对比度（`prefers-contrast: more`），不含全局涟漪规则 |
| `material/styles/base-lite` | 主题、设计令牌、页面主体主题和减少动态效果开关，不含样式重置、涟漪或对比度模式 |

元素的影子 DOM 已包含涟漪样式，因此使用 `base-elements` 比 `base` 节省 293 B（gzip 压缩后，原始大小相差 970 B）。显式设置 `data-theme-contrast` 仍需导入 `material/styles/contrast`。排版模块的 JavaScript 入口会引入完整版基础样式。如需保留精简版，请按[自定义属性](custom-properties.md#the-baseline)中的说明单独加载排版 CSS。

<div data-for-framework="vanilla">

使用**原生 JavaScript** 工厂函数时，还需导入各组件的样式表。

```typescript
import 'material/styles/button';
```

</div>
<div data-for-framework="html">

**Web 组件**在影子 DOM 中自带样式，无需在页面级别加载组件样式表。只需注册一次。

```typescript
import 'material/elements/css';
import { defineAll } from 'material/elements';

defineAll();
```

</div>
<div data-for-framework="react">

**React** 组件在影子 DOM 中自带样式，无需在页面级别加载组件样式表。从 `material/react` 导入组件后，它会在首次挂载时注册所渲染的元素。

</div>
<div data-for-framework="vue">

**Vue** 组件在影子 DOM 中自带样式，无需在页面级别加载组件样式表。从 `material/vue` 导入组件后，它会在首次挂载时注册所渲染的元素。

</div>
<div data-for-framework="svelte">

**Svelte** 组件在影子 DOM 中自带样式，无需在页面级别加载组件样式表。从 `material/svelte` 导入组件后，它会在首次挂载时注册所渲染的元素。

</div>
<div data-for-framework="solid">

**Solid** 组件在影子 DOM 中自带样式，无需在页面级别加载组件样式表。从 `material/solid` 导入组件后，它会在首次挂载时注册所渲染的元素。

</div>

## 第一个组件

下面的填充按钮会在点击后向控制台输出 `Saved`。

```example
button:
  text: Save
  variant: filled
  on click: console.log('Saved')
```

每个组件页面都有类似的示例，你可以在交互演示中尝试不同选项。

## 主题与深色模式

基础样式表包含基准主题。要切换主题，只需再导入一份主题样式表，并在目标元素上指定主题名称。通常会将主题应用于整个页面。

```typescript
import 'material/themes/vibrant';

document.documentElement.dataset.theme = 'vibrant';
document.documentElement.dataset.themeMode = 'dark';
```

在[样式 › 颜色](/styles/color/)中浏览主题和各个颜色角色，或参阅[自定义属性](custom-properties.md)创建自己的主题。

## 后续步骤

- [组件](/components/)：在线试用组件，查看适用于所选框架的代码。
- [框架](frameworks.md)：了解各框架的事件、表单和服务端渲染。
- [架构](architecture.md)：了解 `material` 的实现方式。
