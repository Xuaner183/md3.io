---
created: YYYY-MM-DD
updated: YYYY-MM-DD
status: draft
---

# <Component>

<!--
The template every component doc follows. Copy it, keep the section order, and
delete any section that genuinely does not apply.

Two rules the test suite enforces (test/docs.test.ts):

  1. Every name in an Option or Method table must exist in the component's
     TypeScript source. Do not document an API you have not read.
  2. A doc that no page loads is a failure. Wire it with createDocs() in the
     component's client/content/components/<name>/index.js.

One rule it cannot enforce, so hold yourself to it: every measurement in the
Measurements table names the M3 token it comes from. A number without a source
cannot be checked, and this library has already shipped a wrong one that way.
-->

一段:成分是什么,何时达到,说它的目的,不是外表.

## Import

```javascript
import { createComponent } from 'material'
```

## Basic Usage

最短的可行, 与真正的选项名称。

```javascript
const component = createComponent({
  // ...
})
```

## Configuration

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `option` | `type` | `default` | 做什么? |

## Component API

将方法分组如下: `###` 标题,如果有超过六个。

| 方法 | 参数 | 返回值 | 说明 |
|--------|------------|---------|-------------|
| `method(arg)` | `arg: type` | `Component` | 做什么? |

## 事件

| 事件 | 有效载荷 | 说明 |
|-------|---------|-------------|
| `change` | `{ value }` | 当它起火时 |

## 示例

二三能答出个正正正正正.

## 无障碍

什么样的角色和ARIA赋予了组件集,键盘的作用,以及消费者仍然需要提供的任何东西.

## 样式设置

消费者可合理地针对CSS定制属性和BEM类。

## 尺寸规格

斯克衍生出值,每个值都带有它从来的信使,所以下个人物可以检查而不是相信.

| 属性 | 值 | 调试 |
|-----------|-------|-------|
| 集装箱角 | 16dp | `ContainerShape` (CornerLarge) (韩语). |