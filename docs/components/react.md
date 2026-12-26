---
created: 2026-09-30
updated: 2026-11-30
status: published
lead: Imports, rendering and events in React.
description: Material Design 3 Expressive components for React 18 and 19: props, events, forms, refs, children and Next.js server rendering, from the material library.
---

# React

`material/react` 每个元素都有反应组件: `Switch` 使为 `<m-switch>`, `Tabs` 使为 `<m-tabs>`元素能起作用,所以所有的东西都 [Web 组件指南](web-components.md) 这里持有: 形式,造型,上层. [安装](installation.md) 覆盖安装和基底样式表;此页面覆盖 React 组件添加的内容。

## Components and props

以名称导入组件 。 `material/react` 加载元素的 CSS,每个组件在首次装入时会登记其元素,所以没有 `defineAll()` 打电话

```tsx
import { Switch, TextField } from 'material/react';

export function Settings() {
  return (
    <form>
      <TextField name="city" label="City" supportingText="Where you live" variant="outlined" />
      <Switch name="wifi" defaultChecked>Wi-Fi</Switch>
    </form>
  );
}
```

道具是从元素中键入的"骆驼Case"中的元素属性和属性: `supportingText` 是那个 `supporting-text` 属性。格式控件 `name`。任何其他道具,例如: `id`, `style`, `aria-*`, `data-*` 或反应事件,如 `onClick`,转到主机元素。 `className` 18和19的反射:组件以 `class`.

要制作另一个标记前缀, 调用 `configure` 第一次,在第一次审判之前:

```tsx
import { configure } from 'material/react';

configure({ prefix: 'md' });
```

## 事件

每个元素事件都是 `on` 道具 : `change` 为 `onChange`, `select` 为 `onSelect`。处理器接收元素的 `CustomEvent`,有效载荷在 `event.detail`,为每个组件打出。它们取代 React 的同名处理器,并保留元素的含义: a `TextField`'s `onChange` 跟着本地人走 `change`,当编辑被执行时,不是 React 的每键 `onChange`使用时 `onInput` 每一次键盘键盘; 双键键 `{ value }`.

组件会一次性地给听众附加一个并总是给您最新的处理器打电话,所以内置箭头函数不会花费什么.

拥有此组件的组件 `on…` 其元素事件道具( :`onChange`, `onInput`, `onSelect`及其定义 `default…` 与元素自身有效载荷键入的道具。 任何其他 HTML 属性都会传递到主机。要将一组 HTML 特性分散到一个组件中,请省去它所拥有的道具 :

```tsx fragment
type Rest = Omit<React.HTMLAttributes<HTMLElement>, 'onChange'>;
```

## Controlled and uncontrolled

组件遵循 React 输入。 给出正方形值( $`checked`, `value`并且它确实
**控制**:组件在每次渲染后写入元素,如果操作者不改变,就放回,就像React为 `<input checked>`.

```tsx
import { useState } from 'react';
import { Switch } from 'material/react';

export function WifiSetting() {
  const [wifi, setWifi] = useState(false);
  return (
    <Switch checked={wifi} onChange={(event) => setWifi(event.detail.checked)}>
      Wi-Fi
    </Switch>
  );
}
```

给 `defaultChecked` 或 `defaultValue` 而不是,或者什么都没有,它就是 **不受控制**: 道具是元素的默认属性, 元素保持自己的状态, 并重置表格返回默认值。 读取 `onChange`或从表格上

使用这种方法的道具是元素活态: `checked` 开关或复选箱, `value` 。其他的道具是设置,元素在每个渲染时都遵循。

## Forms

形式控制是形式相关要素,所以是简单的 `<form>` 你应当看见他们,他们只归顺, `name`,以及 `new FormData(form)` 这使得不受控制的组件很适合反应19的形式动作,它接收了 `FormData`:

```tsx
import { Button, Switch, TextField } from 'material/react';

export function Booking() {
  return (
    <form action={(data) => submitForm(data)}>
      <TextField name="city" label="City" required />
      <Switch name="newsletter" value="yes">Send me offers</Switch>
      <Button type="submit">Book</Button>
    </form>
  );
}
```

A `required` 字段是空块,它如同本地输入一样,在动作后,窗体重置,将每个控件返回到默认状态。

## Refs

`ref` 给您以元素,其属性和输入方法。元素类型来自 `material/elements`:

```tsx
import { useRef } from 'react';
import { Button, TextField } from 'material/react';
import type { TextFieldElement } from 'material/elements';

export function Rename() {
  const field = useRef<TextFieldElement>(null);
  return (
    <>
      <TextField ref={field} label="Name" defaultValue="Untitled" />
      <Button onClick={() => field.current?.select()}>Select all</Button>
    </>
  );
}
```

方法,例如: `select()`, `toggle()`, `show()` 和 `close()` ,是元素的,如组件页列出它们。 `focus()` 是主机的,并将焦点移动到内部的控制上。

## Children and slots

子进入元素,如 HTML 中。 文本是按钮、 切换或复选框的标签。 复合件的项目是声明组件, 以标记命名 : `Tab` 备忘 `<m-tab>`, `MenuItem`, `SelectOption`, `Radio`。一个命名的插槽是它名称的道具,它占用了JSX,比如一个对话框的道具. `actions` 或者一张卡片 `headerAction`; `headline` 将属性的文本取出,或 JSX 取出槽。每个组件的页面列出其槽。

```tsx
import { useState } from 'react';
import { Button, Dialog, Tab, Tabs } from 'material/react';

export function Library() {
  const [tab, setTab] = useState<string | null>('songs');
  const [confirming, setConfirming] = useState(false);
  return (
    <>
      <Tabs value={tab} onChange={(event) => setTab(event.detail.value)}>
        <Tab value="songs">Songs</Tab>
        <Tab value="albums">Albums</Tab>
      </Tabs>
      <Dialog
        headline={<strong>Discard draft?</strong>}
        actions={<Button variant="text" onClick={() => setConfirming(false)}>Cancel</Button>}
        open={confirming}
        onClose={() => setConfirming(false)}
      >
        Your changes will be lost.
      </Dialog>
    </>
  );
}
```

## Bare tags in JSX

组件是通常的方式。要自己写( Name`<m-switch checked>`),在任意文件类型脚本中导入标记类型一次:

```tsx
import type {} from 'material/react/jsx';

export const Wifi = () => (
  <m-switch checked label="Wi-Fi" onchange={(event) => setWifi(event.detail.checked)} />
);
```

仅是类型,所以没有到达捆绑;元素仍然需要 `defineAll()` 或该组 `define` 函数,例如 [Web 组件](web-components.md)。在赤色标签上,用小写听 `onchange`: React 19 hands `onChange` 其合成事件,不包含 `detail`,而 React 18 则完全没有自定义元素上的事件道具。`<Switch onChange>`)这些差异无一例外。

## React 18 and 19

组件在两者上都表现相同,适配器在两者上都检查。它们自己设置属性并附加听众,而不是依赖React 19对自定义元素的支持,它们使用 `forwardRef`,所以也重新调整18号工作。升级时没有什么可改变的。

## Next.js and server rendering

`material/react` 开始于 `"use client"`,这样您就可以从服务器组件导入组件:它们是客户端组件,Next.js仍然在服务器上制作。事件处理器和参考器需要您自己的客户端组件,就像任何客户端组件一样。服务器 HTML是元素的标记,其属性是:字符串、数字和布尔道具,一个控制值作为其默认属性,以及子。对象、函数和听众等待水合。元素在第一个挂载时在浏览器中注册,从不导入。

在此之前,服务器的 `<m-switch>` 。在根版式中导入一次预升级样式表,因此每个元素都有其从第一个涂料中运出的最后一个框,升级时没有变化。要将阴影根本身发送,导入 `material/ssr/react` 也在这里( E)[服务端渲染](server-rendering.md#the-shadow-root-from-the-server)):

```tsx
import type { ReactNode } from 'react';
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

## Bundle size

每个组件都是自己的模块:导入 `Switch` 将开关元素及其 CSS 带入, 其它则不。 组件的成本比其网页组件多出1 KB gzip ,每个组件页面都显示其大小。对于最小的捆绑, 则使用 [工厂](vanilla.md) 跳过元素层 。