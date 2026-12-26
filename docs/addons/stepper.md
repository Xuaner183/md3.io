---
created: 2026-11-21
updated: 2026-11-21
status: published
---

# 步骤条

步器将任务分解为一组命令的面板。它显示进度并保持当前步骤的识别 。

## Create a workflow

```js
import { createStepper } from 'material-addons/components/stepper';
import 'material/styles/base';
import 'material-addons/styles';

const pickup = createStepper({
  ariaLabel: 'Order pickup',
  orientation: 'auto',
  steps: [
    { value: 'store', label: 'Store', content: 'Choose a shop near you.' },
    { value: 'time', label: 'Pickup time', content: 'Select a collection time.' },
  ],
});
document.body.append(pickup.element);
```

给每一步一个马厩 `value` 和明确的, `label`使用时 `linear` 要求在行动之前完成早期步骤。 `next()` 和 `prev()` 用于小组行动,或 `goTo(value)` 用于一个命名步骤。 `beforechange` 事件可以防止移动,以及 `change` 报告新的步骤。

## Frameworks

在 HTML 中,声明 `<m-step>` 儿童在其中 `<m-stepper>`。面板内容留在光度DOM中,所以输入和按钮正常工作。适配器提供 `Stepper` 和 `Step`,与 `M` Vue 中的前缀。

给步子一个可访问的名称, 以识别其工作流程。 水平头像制表符。 垂直头像会扩展自己的面板, 适合更窄的布局 。