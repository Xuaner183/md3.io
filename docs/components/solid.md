---
created: 2026-09-30
updated: 2026-11-29
status: published
lead: Imports, rendering and events in Solid.
description: Material Design 3 Expressive components for Solid 1.8 or later: props, events, signals, refs and SolidStart server rendering, from the material library.
---

# Solid

`material/solid` 每一个 `material` 网络组件,用于 Solid 1 (1.8 或 以后) 和 SolidStart。 Solid 2 尚未支持。 `<m-*>` 元素,所以它看起来和行为都与元素一样。此页面只涵盖Solid特有的内容; [安装](installation.md) 拥有安装和基底样式表,每个组件页面都有其选项和事件。

## Components and props

组件以元素命名: `Button`, `Switch`, `Tabs`, `TextField`。在使用它们的地方导入它们。组件的道具是其元素的属性,在骆驼Case中: `supportingText` 备忘 `supporting-text`, `ariaLabel` 备忘 `aria-label`.

```tsx
import { Button, Slider, TextField } from 'material/solid';

export function Profile() {
  return (
    <>
      <TextField label="Email" type="email" supportingText="We never share it" required />
      <Slider ariaLabel="Volume" min={0} max={100} step={5} />
      <Button variant="filled">Save</Button>
    </>
  );
}
```

组件在首次挂起时登记其元素并导入 `material/solid` 加载元素样式,所以基准样式表是您添加的唯一 CSS 。

道具保持反应性: 传递一个信号的值, 元素随它而来。在服务器上,它们作为属性来输出,所以标记会随附它们。在浏览器中, Solid 设置自定义元素的道具为属性;每件 `material` 元素,每个孩子喜欢 `<Tab>`,每个属性都有属性,所以两者都到达同一个地段. `false` 删除布尔属性。您通过的任何其它属性,例如 `class`, `id` 或 `data-*`,降落在元素上。

## 事件

元素事件是 `on` 帕斯卡Case中的道具 : `onChange`, `onInput`, `onOpen`, `onClose`, `onSelect`。处理器接收元素的 `CustomEvent`,数据输入 `detail`;每个组件页面都列出其事件及其字段.

```tsx
import { Switch, TextField } from 'material/solid';

function search(query: string) {
  console.log('Searching for', query);
}

export function Settings() {
  return (
    <>
      <Switch onChange={(event) => console.log('Wi-Fi', event.detail.checked)}>Wi-Fi</Switch>
      <TextField label="Search" onInput={(event) => search(event.detail.value)} />
    </>
  );
}
```

事件是打字的,所以... ... `event.detail` 编辑器中检查。原始事件,例如 `onClick` 或 `onFocus` 并非组件的自有: 固态处理它们如同任何标签, 并带有浏览器的事件。

## Signals, controlled and uncontrolled

Solid没有双向绑定,所以一个值被控制如React:将信号值传递到活属性(`checked`, `value`, `selected`)并设置事件产生的信号。当信号发生变化时,组件将属性写入元素。

```tsx
import { createSignal } from 'solid-js';
import { Switch, Tabs, Tab } from 'material/solid';

export function Library() {
  const [wifi, setWifi] = createSignal(true);
  const [tab, setTab] = createSignal<string | null>('songs');
  return (
    <>
      <Switch checked={wifi()} onChange={(event) => setWifi(event.detail.checked)}>Wi-Fi</Switch>
      <Tabs value={tab()} onChange={(event) => setTab(event.detail.value)}>
        <Tab value="songs">Songs</Tab>
        <Tab value="albums">Albums</Tab>
      </Tabs>
      <p>Wi-Fi is {wifi() ? 'on' : 'off'}, showing {tab()}.</p>
    </>
  );
}
```

控制道具没有它的事件 并不会持有元素: 和本地输入一样, `checked={false}` 单是让用户打开开关,信号就掉出步子.

将状态留给元素,不要通过活属性。它的属性是元素的默认值,如 `checked` 在一个本地的复选框上,然后选择 `default` 前缀 : `defaultChecked`, `defaultValue`。当您需要时,从事件中读取其值 :

```tsx
import { Switch } from 'material/solid';

export function Notifications() {
  return (
    <Switch name="notifications" defaultChecked onChange={(event) => console.log('Notifications', event.detail.checked)}>
      Notifications
    </Switch>
  );
}
```

对话框、工作表或菜单从它打开 `open` 属性。通过一个信号,当用户关闭时将其放回:

```tsx
import { createSignal } from 'solid-js';
import { Button, Dialog } from 'material/solid';

export function DeleteDraft() {
  const [open, setOpen] = createSignal(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Delete</Button>
      <Dialog
        open={open()}
        headline="Delete draft?"
        actions={
          <>
            <Button variant="text" onClick={() => setOpen(false)}>Cancel</Button>
            <Button variant="text" onClick={() => setOpen(false)}>Delete</Button>
          </>
        }
        onClose={() => setOpen(false)}
      >
        <p>The draft will be deleted for good.</p>
      </Dialog>
    </>
  );
}
```

## Names in forms before 3.16.16

固定在3.16.16和3.17.0-后4.在3.0.0的更早发布中,浏览器上安装的控制器会离开它。 `name` 与表单无关 `form`。升级或作为属性传递: `{...{ 'attr:name': 'email' }}`,以及 `'attr:form'` 和表格的ID。 。

## Refs

`ref` 给 `<m-*>` 元素本身,及其属性和方法,一旦创建。从 `material/elements`,并使用在 `onMount` 或事件处理者。 `ref={(element) => …}`也一样

```tsx
import { Button, TextField } from 'material/solid';
import type { TextFieldElement } from 'material/elements';

export function Name() {
  let field: TextFieldElement | undefined;
  return (
    <>
      <TextField ref={field} label="Name" defaultValue="Ada Lovelace" />
      <Button onClick={() => field?.select()}>Select the name</Button>
    </>
  );
}
```

## Children

组件的子成为元素的内容: 按钮的标签, 对话框或卡片的文本。 组件的命名区域,如对话框 。 `headline` 和 `actions` 或顶端的应用程序栏 `leading` 和 `trailing`,是元素的指定槽:通过它们作为那些取用JSX的名字的道具,就像上面的对话框一样(一个被破碎的槽是驼峰: `headerAction`). `headline` 获取属性的文本, 或槽的 JSX 。

申报有儿童成分的物品清单: `Tab`, `Radio`, `Chip`, `ListItem`, `MenuItem`, `SelectOption`, `SearchSuggestion`, `NavigationRailItem`, `DrawerItem`, `ButtonGroupItem` 和 `CarouselItem`父母不做任何事情,父母不读,让他们直接成为父母的子女,在两者之间没有任何因素。 `<For>` 和 `<Show>` 不错: 父母在改变时会再次阅读它们。

```tsx
import { createSignal, For } from 'solid-js';
import { Radios, Radio } from 'material/solid';

const sizes = [{ value: 's', label: 'Small' }, { value: 'm', label: 'Medium' }, { value: 'l', label: 'Large' }];

export function Size() {
  const [size, setSize] = createSignal<string | null>('m');
  return (
    <Radios value={size()} onChange={(event) => setSize(event.detail.value)} ariaLabel="Size">
      <For each={sizes}>{(option) => <Radio value={option.value}>{option.label}</Radio>}</For>
    </Radios>
  );
}
```

固态设定一个孩子的道具 属性,经常在之前 `material` 定义了元素。 `material` 保留它们从0.1.0-后2; 带有更早的版本, a `<Tab>` 浏览器中打开的已丢失 `value`.

## Bare tags in JSX

自己写内容(`<m-switch checked>`), with Solid's `prop:` 和 `on:` 窗体,一次导入标签类型,在任意文件类型中脚本可以看到:

```tsx
import type {} from 'material/solid/jsx';

export const Wifi = () => <m-switch checked supporting-text="Saves battery">Wi-Fi</m-switch>;
```

仅是类型;元素仍然需要 `defineAll()` 或该组 `define` function.

## SolidStart and server rendering

组件在服务器上渲染。 SolidSart的 HTML 具有每个元素的标记,属性和子嗣, 并且一个可控值作为其属性: 开通信号的开关 `<m-switch checked>`。每个模块在没有DOM的情况下安全地导入,元素注册在 `onMount`,因此它随着页面水合物升级。 SolidStart 添加了水合脚本 Solid 需要; 手动服务器渲染器 `generateHydrationScript()` 页面头部。 `clientOnly` 用于这些组件,以及a `ref` 只在浏览器中设置。

直到元素升级,它没有阴影根,所以没有它的样式。 升级前的样式表给出每个元素最终大小,同时查看,所以当脚本到达时页面不会移动 。 `src/app.tsx`:

```typescript
import 'material/elements/preupgrade.css';
```

[服务端渲染](server-rendering.md) 解释服务器发送什么 以及升级是如何发生的,每个框架。