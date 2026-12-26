---
created: 2026-12-07
updated: 2026-12-07
status: published
lead: The memory material keeps, how it checks the cost, and what changed to lower it.
---

# 业绩

本指南涵盖了组件创建时存储材料的保存和工作。参见 [打包体积](bundle-size.md) 为何一个应用程序下载。

## Memory per component

此 [heap budget check][heap] measures the JavaScript heap retained by idle components in Chromium after garbage collection. It reports the median per-instance cost separately for factories and custom elements. A ceiling is the limit that fails the [heap budget workflow][heap-workflow].

<!-- heap-report -->

## What was done

### Loading less

- **单独测量每个组件。** 此 [树摇摆大小检查](bundle-size.md#tree-shaking)
  一次导入一个组件,如果捆绑带有另一个组件的代码则失败。
- **需要时加载菜单和日历 。** 推迟的菜单和取日期器条目允许
  应用程序在需要时会装入更重的操作。 [Changelog, 3.11.0][deferred]
- **直接导入助手 。** 组件不拉便导入其使用的助手
  无关代码通过核心切入点. [Changelog, 3.17.0][imports]

### Keeping less in memory

- **对照每个组件的上限检查保留内存。** [Heap budget check][heap]
- **分享无国籍的木马帮手。** 旋转木马共享幻灯片辅助工具并共享拖动启动
  处理器,当幻灯片首先离开窗口时,分配幻灯片再利用缓存。
  [Changelog, 3.17.1][carousel-idle]
- **只挂载靠近当前位置的旋转木马滑行.** 滑动引擎保留
  装入的相机像阅读器滚动的相机小。 [Changelog, 3.17.0][carousel-scroll]
- **需要时指定文本字段特性 。** 字段准备帮助文本和计数器
  内容在首个使用上,并共享其主图标,前缀,后缀的实现.
  [Changelog, 3.17.3][runtime]

### Creating faster

- **批量样式表方向读取 。** 自定义元素共享批次的读取量 。
  [Changelog, 3.17.0][imports]
- **将应用程序栏的滚动读取出创建 。** 第一次读取在框上运行
  连接后,在每个栏的升级过程中避免布局通过.
  [Changelog, 3.17.3][runtime]
- **将取枣者的日历建在第一个打开的上 。** 日历及其重点目标
  在同一框架内,我们已准备好。 [Changelog, 3.17.3][runtime]

## Benchmark scope

此 [heap budget check][heap] measures retained memory. Creation-time figures need a finer measurement method. Comparisons across libraries need measurements from the same session and environment.

## What is next

- 将内存上限扩大到今天检查的五个组件之外 。 [Track memory coverage][coverage]
- 使共享清理对象更小. [Track cleanup memory][cleanup]
- 在不到一个显示框中测量组件创建 。 [Track creation timing][timing]
- 对于材料4.0,每个组件使用一个对象. [Track the 4.0 design][one-object]

## Measuring

此 [workflow][heap-workflow] installs Chromium with Playwright. From a checkout of material, install Chromium with `bunx playwright install chromium`,然后运行 [heap budget check][heap].

<!-- heap-command -->

[deferred]: https://github.com/floor/material/blob/v3.11.0/CHANGELOG.md#3110---2026-11-10 [imports]: https://github.com/floor/material/blob/v3.17.0/CHANGELOG.md#3170---2026-12-04 [carousel-idle]: https://github.com/floor/material/blob/v3.17.1/CHANGELOG.md#3171---2026-12-05 [carousel-scroll]: https://github.com/floor/material/blob/v3.17.0/CHANGELOG.md#3170---2026-12-04 [runtime]: https://github.com/floor/material/blob/v3.17.4/CHANGELOG.md#3173---2026-12-07 [heap]: https://github.com/floor/material/blob/v3.17.4/scripts/check-heap-budgets.ts [heap-workflow]: https://github.com/floor/material/blob/v3.17.4/.github/workflows/heap-budgets.yml [coverage]: https://github.com/floor/material/issues/1092 [cleanup]: https://github.com/floor/material/issues/1093 [timing]: https://github.com/floor/material/issues/1094 [one-object]: https://github.com/floor/material/issues/1095