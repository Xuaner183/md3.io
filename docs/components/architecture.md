---
created: 2026-09-21
updated: 2026-11-19
status: published
description: How the material library is built in layers, from features and component factories to web components and the React, Vue, Svelte and Solid components.
lead: Composition, lifecycle and the component APIs.
---

# 架构

此 `material` 库是分层构建的:小特性组成组件工厂,网络组件包接工厂,而React、Vue、Svelte和Solid组件则由网络组件生成。每层都添加一个东西,并保持下层的完整,因此,一个组件的外观和行为都与您使用的图层相同。库没有运行时的依赖性。

<!-- figure: layers -->

## Factories: features in a pipe

工厂会使用配置并返回组件:带有其对象 `element` 和 API。它通过特性管道构建一个基数,每个函数都取出组件,并用一个能力返回:事件、元素、波纹、标签、生命周期。例如,切换会编曲事件、其元素、本地输入、标签、音轨、支持文本、检查和禁用状态、生命周期,最后是其公共API。

只有当工厂使用时才会包含一个特性,这就是保持捆绑小:md3.io的组件页显示每个组件的大小,从构建中测量出.

相同的图案扩展了一个组件。 添加标题到任意按钮的特性 :

```typescript
import { createButton } from 'material';
import type { ButtonConfig, ButtonComponent } from 'material';
import { pipe } from 'material/core/compose';

// A feature takes a component and returns it, enhanced
const withTitle = (title: string) => (component: ButtonComponent) => {
  component.element.title = title;
  return component;
};

const createCustomButton = (config: ButtonConfig) => pipe(
  createButton,
  withTitle('Saves a draft')
)(config);
```

或从核心特征中构建出一个新的组件:

```typescript
import { pipe, createBase, withEvents, withElement, withLifecycle } from 'material/core/compose';
import type { ElementComponent } from 'material/core/compose';

const withLabel = (label: string) => <C extends ElementComponent>(component: C) => {
  component.element.textContent = label;
  return component;
};

const createCustomComponent = (config: { label: string }) => pipe(
  createBase,
  withEvents(),
  withElement({ tag: 'div', className: 'custom' }),
  withLabel(config.label),
  withLifecycle()
)({ prefix: 'mtrl', componentName: 'custom', ...config });
```

每个工厂都遵守同样的合同: `on()` 和 `off()` 用于事件、设置和获取其状态,以及 `destroy()` 以删除其元素和它添加的每个听众。

## Styles and tokens

样式为平版 CSS, 以 Sass 写并编译。 类跟随 BEM,前缀 `mtrl-`: `.mtrl-button`, `.mtrl-button--filled`, `.mtrl-button__label`。每个 M3 名称是符号的值,一个 CSS自定义属性: 颜色角色( )`--mtrl-sys-color-primary`),类型比例(`--mtrl-sys-typescale-body-large-font-size`),形状和状态分层.

- `material/styles/base` 是一个工厂和页面的基数 `data-ripple`包括全球连锁规则
- `material/styles/base-elements` 保持基线光/暗主题、颜色/形状/相片,
  重置、级联顺序和系统对比(`prefers-contrast: more`用于要素和框架
  应用程序。它省略了每个元素阴影根中已经携带的全球连带 CSS: 捆绑 CSS
  is 293 B gzip (970 B raw) less than `base`.
- `material/styles/base-lite` 用于元素页省去重置和对比模式;
  它保留主题、符号、体质主题和减动开关。选择一个基项。
- `material/styles/typography` 保持类型比例。
- `material/styles/contrast` 和 `material/themes/<name>-contrast` 供应明确 `data-theme-contrast` 属性。 `base` 和 `base-elements`,每个主题,已经遵循 `prefers-contrast`.
- `material/styles/<component>` 是一个部件的样式表,对于工厂。
- `material/themes/<name>` 设置另一个主题的颜色角色, 应用时使用 `data-theme` 和
  `data-theme-mode` 。大多数主题都是用谷歌的种子颜色生成的。
  彩色库,所以他们的角色遵循了M3的计画.

规则位于CSS级联层(`mtrl.base`, `mtrl.button` ),所以一个应用自己的风格在不与特异性相争的情况下获胜. [样式](/styles/) 显示每个符号为 `material` 输入 JavaScript 条目导入完整基数; 参见 [自定义属性](custom-properties.md#the-baseline) 用于在装入 CSS 打印时保持较小的基数。

对于象征出处和萨斯建筑, `material/core/theme` 冻结的出口 `THEME_ORIGINS` 记录和记录 `BASELINE_SEED` for all 20 built-in themes, `material/src/styles/config` 提供配置即时 Sass 网关(包括选择进入) `$typescale-tokens: true` 角色倒置),以及 `material/tokens/catalogue.json` (`material/tokens/catalogue.schema.json`(a) 船舶的建造工具符号目录,并附有核查状态和理由代码;见 [自定义属性](custom-properties.md).

## Application icons

四格由库自取出,以语义名:通航道所取. `menu` 和 `menu-open`,该 `close` 边工作表和对话框关闭按钮所使用的十字、 FAB 菜单的近距离控制、 输入芯片去除控制以及过滤芯片的非菜单跟踪动作,以及 `expand-more` 三角形 选定字段的下拉和过滤芯片的后排菜单。 `setIcons` 以名称取代其中的任何一项, `getIcon(name, fallback)` 以倒数计算出已登记值; `material`, `material/core` 和 `material/core/icons`.

- 在创建组件或水分之前设置图标:组件在创建时读取注册,
  ,而现有组件在变化时不会更新。
- 要求合并所提供的名称; `null`, `undefined` 或空字符串清除名称和
  恢复其内置的格律.
- 组件自己的图标选项胜出: 铁路的每层图标优先
  组件默认,然后是注册,然后是内置的,以及芯片本身 `trailingIcon`
  与其他槽一样,击败注册。
- 不覆盖, 浏览器和服务器标记将保留现有的格言;小吃栏和分拆
  按钮保持他们的内置 不论注册员说。

## Web components

每个网络组件都由一个小块来宣布,该小块将它的属性和属性映射到工厂的配置和设置上,其事件映射到工厂,以及其儿童元素(S.`<m-tab>`, `<m-menu-item>`)到工厂的物项。一个元素框架将每个光谱变成自定义元素,所以它们都具有相同的行为:

- **影子DOM(英语:Shadow DOM).** 元素使其工厂处于阴影根中,其组件的
  CSS 是一个共享的、被采纳的样式表(a) `<style>` ),所以页面样式和 `material`风格从不碰撞。 Tokens
  仍然可以到达它,因为定制属性继承。
- **属性作为默认值 。** 属性给出初始状态;一旦用户或脚本
  更改它, 元素状态获胜, 并重置一个形式返回属性 。
- **Forms.** 输入与形式相关:它们提交值、重置、恢复和报告
  有效性,如本地控件, 并工作 `<label for>`.
- **升级前.** 升级前规则在脚本前给出每个元素的最终大小
  运行,所以服务器发送的页面不会移动.

## Framework components

反应、 Vue、 Svelte 和 Solid 组件由元素谱来生成, 绝不是手工写出。每个组件都使其 `<m-*>` 将事件映射到框架公约中(`onChange`, `@change`, `onchange`,在它第一次挂起时登记该元素,并加载其 CSS。工厂或元素中的固定件一次到达每个框架。这些框架是该单元的可选同伴依赖性 `material` 软件包,从 `material/react`, `material/vue`, `material/svelte` 和 `material/solid`.

## Overlays and the top layer

菜单、 选择、 对话框、 工作表、小吃栏和工具提示可以在浏览器的上层打开, 上方是每个堆叠的上下文, 平台的焦点和解析。在该对话框内显示模式对话框时显示的小吃栏,因此它可以保持可见和可达到 。

## Where to go next

- [安装](installation.md) 添加 `material` 给一个应用。
- 使用指南: [工厂](vanilla.md), [Web 组件](web-components.md),
  [React](react.md), [Vue](vue.md), [Svelte](svelte.md) 或 [Solid](solid.md).
- [自定义属性](custom-properties.md) 以物配主, [服务端渲染](server-rendering.md) 给安保部门