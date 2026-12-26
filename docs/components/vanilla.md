---
created: 2026-09-30
updated: 2026-09-30
status: published
lead: Imports, rendering and events with JavaScript factories.
---

# 工厂

工厂是 `material` 本身:每个组件有一个函数,它构建其 DOM 并返回一个对象来驱动它。没有框架、没有自定义元素和阴影根,因此组件的标记在您的页面中, 样式为您导入的样式表。 网络组件和框架组件是在这些工厂上建立的。 [安装](installation.md) 覆盖安装和基底样式表;此页面覆盖工厂特有的内容.

## Create a component

每个组成部分都有一个 `create*` 厂房,它需要一个配置对象。每个选项都是可选的,每个组件页面都列出它们。

```typescript
import { createSwitch } from 'material';

const wifi = createSwitch({ label: 'Wi-Fi', checked: true });
document.querySelector('#settings')!.append(wifi.element);
```

工厂返回组件 : `element`,其根 DOM 元素,以及改变其的方法。该元素尚未在页面中。将其放在属于何处,就像您创建的任何元素一样。

覆盖是例外。 菜单、 工具提示和对话框将表观显示在 `document.body` 自己(对话框和菜单需要 `container` 因为它们必须浮出一页。 [顶层](#overlays-and-the-top-layer) 选择让它们保持原地

## Listen to events

`on(event, handler)` 添加一个听众和 `off(event, handler)` 删除它。 两者都返回组件, 从而链条。 处理器接收一个普通对象, 而不是 DOM `Event`: 开关的 `change` 携带 `{ checked, value }`,文本字段的 `input` 携带 `{ value, isEmpty }`。每个组件页面的“事件”表列出了其事件及其领域。

```typescript continued
wifi.on('change', ({ checked }) => setWifi(checked));
```

要删除一个收听器,请保留您添加的函数:

```typescript
import createTextField from 'material/components/text-field';
import type { TextFieldEvents } from 'material/components/text-field';

const query = createTextField({ label: 'Search' });
const onInput: TextFieldEvents['input'] = ({ value }) => runSearch(value);

query.on('input', onInput);
query.off('input', onInput);
```

塞特斯并不是都沉默不语的. `check()` 开关时 `change`,单击时,文本字段的 `setValue()` 输出无。不要使用一个听众来从自己的角度告诉用户的更改;请在代码中保留 。

## Setters and methods

组件的状态通过它的方法改变, 绝不通过它的类或属性改变: `check()`, `disable()`,文本字段的 `setValue('Paris')`。盖特斯读回来: `isChecked()`, `getValue()`。大多数设置器返回组件,所以调用链条。

```typescript
const airplane = createSwitch({ label: 'Airplane mode', checked: true });
airplane.uncheck().disable();
```

方法使组件各部分步入: `disable()` 切换器上禁用其内置输入并设置根 `--disabled` 组合类。 直接更改 DOM 跳过此选项, 接下来的方法调用可能会取消它 。

## Destroy what you remove

`destroy()` 从页面中删除组件的元素, 移除其听众, 并释放其元素以外的内容: 收听器打开 `document` 或 `window`, 观察者, 计时器。例如, 菜单会从文档上点击外部, 并打开窗口进行大小调整 。只删除元素会让全部运行, 并且它会让组件保存在内存中 。

```typescript
const bluetooth = createSwitch({ label: 'Bluetooth' });
document.body.append(bluetooth.element);

// When the view goes away
bluetooth.destroy();
```

当创建组件的视图消失时, 立即调用它 。 `destroy()`,组件已完成:创建新的组件,以再次显示。

## Styles

导入基准样式表一次,然后每个您使用的组件一个样式表 :

```typescript
import 'material/styles/base';
import 'material/styles/switch';
import 'material/styles/select';
```

组件样式表会带来它所依赖的: `material/styles/select` 并装入文本字段和菜单。替代选项是 `material/styles`,其中包含每个组件和捆绑的主题。它简单,比一个有少数组件需要的页面大好几倍。其他主题是它们自己的导入(`material/themes/<name>`),作为 [安装](installation.md#themes-and-dark-mode) shows.

班级是BEM,与 `mtrl-` 前缀( 单词)`mtrl-switch__track`),颜色、类型和形状来自 `--mtrl-sys-*` 自定义属性。每个组件的Styling 部分列出要被覆盖的类和属性。

## Import paths and tree-shaking

包除了样式表之外没有副作用,所以捆绑器只保留所导入的东西。两条路径都到达工厂,两条树摇:

```typescript
import { createButton, createMenu } from 'material';
import createDialog from 'material/components/dialog';
```

根入有出自"出厂"的"出厂"和"出厂"的主要类型. `material/components/<name>` 具有一个组件,其厂房作为默认导出,其类型和常数。常数只存在于其中: `import { BUTTON_VARIANTS } from 'material/components/button/constants'`公用事业的构成情况 `material/core`; [架构](architecture.md) 说明如何在它们的基础上发展。

一些功能按要求加载:菜单的子菜单是单独的块,只取自一个有嵌入项的菜单。您的捆绑器会自己拆分它们。

## Overlays and the top layer

默认情况下, 重叠状态会持续运行 `document.body` 堆叠到 `z-index`。该词 `layer: "top"` 选项使其在打开器或打开器外设置 `container`,并在浏览器的上层显示它们: 上方 `z-index`,在任意 `overflow: hidden` 父,如果打开者有的话,则在打开者的阴影根内。菜单、工具提示和小吃栏打开作为弹出符;对话框、模式表和模式导航抽屉 `showModal()`,使其余的页面变得惰性,并将线条变为对话框的 `::backdrop`.

```typescript
const sort = createButton({ text: 'Sort' });
document.querySelector('#toolbar')!.append(sort.element);

const menu = createMenu({
  opener: sort,
  items: [
    { id: 'name', text: 'Name' },
    { id: 'date', text: 'Date' },
  ],
  layer: 'top',
});
menu.on('select', ({ itemId }) => showView(itemId));
```

选项存在于菜单、 选择、 拆分按钮、 工具提示、小吃栏、 对话框、 底页和侧面工作表以及导航抽屉上。它默认关闭, 浏览器没有弹出或 `showModal()` 支持它什么都不做。网络组件每封面都使用它。

## When to choose Vanilla

选择最小捆绑和全控的工厂:没有元素层,没有阴影根,没有框架运行时间。它们适合一个没有框架,没有框架的页面 `material` 没有任何组件, 也没有您从自己的状态代码驱动的组件。每个组件页面除了名称外, 还会显示组件添加到应用程序、 已修改和已加到的: 开关中选择了 Vanilla, 也就是工厂的大小, 以及其它选择的 Web 组件的大小。 区别在于元素层, 也就是其它的花式共享 。

选择 [网络组件](web-components.md) 当您的标记是 HTML,或者 [React](react.md) 以及其它适配器,当你的应用程序被写在一个。