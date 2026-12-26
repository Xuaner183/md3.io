---
created: 2026-11-25
updated: 2026-11-25
status: published
lead: The size of each component, tree-shaking and how to measure.
---

# 打包体积

材料是可树摇的:一个应用为它进口的组件支付费用,而别无其他。本页上每个数字都是材料本身的测量值。 **material {{material.sizeVersion}}**,在承诺时测量 `{{material.sizeCommit}}` 在 {{material.sizeDate}}.

## Size table

每行只从软件包条目中导入该组件, 即应用程序的操作方式, 并算出捆绑者保存的部件 。 **已缩小** 和 **齐普** 是初始负载: 输入的代码在任何需要的负载之前拉入。 **vs 核心** 材料核心的克孜比成本, {{material.sizeCore}} 每个组件都从内核开始。 **已推迟** 是gzipped代码,它稍后会装入 `import()`,只有在特性需要时(例如按钮的进度指标)。数字是 JavaScript;样式表是单独测量的,以 [为什么选择 material](why-material.md#measured-bundle-sizes).

{{material.sizeTable}}

一个应用支付核心一次, 加上每个组件的 **vs 核心**. 组件共享代码,因此两个组件加在一起的成本通常低于它们两个数字加起来的成本.

## Tree-shaking

只有您导入的组件到达您的捆绑。 材料检查此所有 {{material.sizeCount}} 组件:测量单项导入,如果捆绑带有另一组件的代码,则失败。

例如,只导入按钮就会产生 **{{material.sizeButton}}** 被捆绑了 {{material.sizeButtonCore}} 上方为:

```ts
// Only the button is bundled: no other component
import { createButton } from 'material';
```

包件恐惧症报告包件输出的每件件件件的大小( Q)`export * from 'material'`, {{material.sizeAll}} 。一个进口几个组件的应用程序支付一小部分。

## Measuring

数字来自材料本身的脚本, [`scripts/size.ts`](https://github.com/floor/material/blob/v{{material.sizeVersion}}/scripts/size.ts),在材料存储库中:

```bash
bun run size
```

写着 [`SIZES.md`](https://github.com/floor/material/blob/v{{material.sizeVersion}}/SIZES.md) 使用 `bun run size --markdown > SIZES.md`,而材料的 CI 则在一行从新计量中漂移时失败,所以每个发布标记的表格就是该发布标记的计量。这个网站复制了它运行的版本的表格(A/C.5/52/L.`bun run sizes:sync`),拒绝在复制时构建另一个版本的名称.