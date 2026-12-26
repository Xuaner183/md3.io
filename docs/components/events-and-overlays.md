---
created: 2026-10-02
updated: 2026-10-02
status: published
lead: Handlers, open state, Escape and stacked modals.
---

# 事件与浮层

两种规则对每个工厂都适用,上面加了几张自己的。这页是整个合同:一个操作员收到什么,什么时候,什么时候是真实的。 `open()` 返回, 如何运行 。 哪个方法读取组件的状态 。

## A config handler is a listener

配置 `on*` 选项( 选项)`onChange`, `onOpen`,...)是创建时注册的听众。它得到的与传递给的听众相同的参数 `on()`,它运行之前一个后面添加。

```typescript
import { createNavigationDrawer } from 'material';

const drawer = createNavigationDrawer({
  variant: 'modal',
  items: [{ id: 'inbox', label: 'Inbox' }],
  onOpen: () => console.log('first'),
});
drawer.on('open', () => console.log('second'));
document.body.append(drawer.element);
```

## What is true when `open()` returns

何时 `open()` 或 `close()` 返回时:

- **州变了**: `isOpen()` 新的国家的答复;
- **事件已释放**,在可切换功能后 `beforeopen` 或 `beforeclose` 地点
  组件有一个。

课、画、焦点和动画可能随即出现。所以,增加一个 `open` 电话前的听众 `open()`,不是在之后。 之后。

```typescript continued
drawer.open();
console.log(drawer.isOpen()); // true: 'first' and 'second' are already logged
```

打开一个打开的组件,或者关闭一个关闭的组件,没有做任何事情,也无所事事。

每一个覆盖都遵循这个规则,不管它的方法是什么,都叫:小吃栏,用 `show()` 和 `hide()`,拆分按钮 `expand()` 和 `collapse()`.

随需要加载的表面,如FAB菜单的菜单,可在之后涂上 `open()` returns.

## The event that opened an overlay

打开一个重叠的事件永远不会拒绝它。一个点击处理器打开的重叠忽略了该点击的准确性:其发送开始于 `open()` 跑,以后就别提了

## Escape and stacked modals

逃逸是每种模式的关键新闻:对话框、模式表和导航抽屉、取取器和全屏搜索。

- **只有最顶级的版本答案 。** 打开导航抽屉上的对话框, 逃出关闭
  对话,离开抽屉。
- **拒绝对多少份报刊都有效。** 拒绝模式 `closeOnEscape: false`,
  含1个 `beforeclose` 监听器阻止它,或者,对于导航抽屉, `dismissible: false`.
- **仍然可以强迫提出并非关键媒体的密切要求。** 背手势,为
  例如:浏览器在第三次拒绝时关闭模式。

## The elements' `open` attribute

在网络组件上, `open` 属性和财产立即应用,不发送任何信息。 `open` 和 `close` 当某一方法或用户打开或关闭元素时,事件会发出。

## The tooltip

工具提示在外边 `open()` 规则,根据设计,它 `show()` 和 `hide()` 除非他们有电话,否则他们要等待300和100毫秒的延迟 `true`,它们不会放出任何事件。读取 `isVisible()`.

## State getters

状态获取器是每个组件上的一种方法。

| 盖特 | 组件 |
|---|---|
| `isOpen()` | 对话框、菜单、选择、FAB菜单、底页、副页、导航抽屉、小吃栏、取枣机、取时器 |
| `isExpanded()` | 搜索、 拆分按钮、 导航轨接、 纸牌 |
| `isVisible()` | 工具提示、 工具栏 |
| `isHidden()` | 导航栏 |