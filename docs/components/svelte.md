---
created: 2026-09-30
updated: 2026-09-30
status: published
lead: Imports, rendering and events in Svelte.
description: Material Design 3 Expressive components for Svelte 5: props, events, binding, snippets and SvelteKit server rendering, from the material library.
---

# Svelte

`material/svelte` 每一个有 Svelte 5 组件 `material` 网络组件,用于Svelte apps和SvelteKit。每个组件都使用 `<m-*>` 元素,所以它看起来和行为都与元素一样。本页面只涵盖斯维尔特特有的内容; [安装](installation.md) 拥有安装和基底样式表,每个组件页面都有其选项和事件。

## Components

组件以元素命名: `Button`, `Switch`, `Tabs`, `TextField`。在使用时导入它们:

```svelte
<script lang="ts">
  import { Button, Switch } from 'material/svelte';
</script>

<Switch>Wi-Fi</Switch>
<Button variant="filled">Save</Button>
```

他们以 `.svelte` 源文件,没有编译 JavaScript: 软件包 `svelte` 导出条件点,您的构建会用自己的组件编译它们。 Vite 的 Svelte 插件, 包括 SvelteKit 和 Vite 的Svelte 模板, 都没有任何设置。它们用 runes 来写,因此需要 Svelte 5; 使用 Svelte 4 。 [网络组件](web-components.md) directly.

组件在首次挂起时登记其元素并导入 `material/svelte` 加载元素样式,所以基准样式表是您添加的唯一 CSS 。

## Props

元件道具是其元素的属性,在骆驼Case中: `supportingText` 备忘 `supporting-text`, `ariaLabel` 备忘 `aria-label`。通过编号和括号中的表达式。

```svelte
<script lang="ts">
  import { Slider, TextField } from 'material/svelte';
</script>

<TextField label="Email" type="email" supportingText="We never share it" required />
<Slider ariaLabel="Volume" min={0} max={100} step={5} />
```

它们是作为属性而提供的,所以服务器标记会携带它们. `false` 删除布尔属性。您通过的任何其它属性,例如 `class`, `id` 或 `data-*`,降落在元素上。

活国( B)`checked`, `value`, `selected`)也是道具,写成元素属性。它的属性是元素的默认值,因为 `checked` 在一个本地的复选框上,然后选择 `default` 前缀 : `defaultChecked`, `defaultValue`.

## 事件

元素事件是回调道具,小写为Svelte 5命名它们: `onchange`, `oninput`, `onopen`, `onclose`, `onselect`。处理器接收元素的 `CustomEvent`,数据输入 `detail`;每个组件页面都列出其事件及其字段.

```svelte
<script lang="ts">
  import { Switch, TextField } from 'material/svelte';

  function setWifi(on: boolean) {
    console.log('Wi-Fi', on);
  }
  function search(query: string) {
    console.log('Searching for', query);
  }
</script>

<Switch onchange={(event) => setWifi(event.detail.checked)}>Wi-Fi</Switch>
<TextField label="Search" oninput={(event) => search(event.detail.value)} />
```

事件是打字的,所以... ... `event.detail` 编辑器中检查。原始事件,例如 `onclick` 或 `onfocus` 并非组件本身:它们与任何标签一样,通过浏览器事件到达元素。

## Binding

每一个活的财产 `$bindable`,所以,我说 `bind:` 以自己的名字对每个作品进行创作: `bind:checked` 开关或复选箱, `bind:selected` 切换图标按钮上, `bind:index` 骑着木马, `bind:value` 。其它,例如复选框的 `indeterminate`绑住同样的方式。

```svelte
<script lang="ts">
  import { Switch, Tabs, Tab } from 'material/svelte';

  let wifi = $state(true);
  let tab = $state<string | null>('songs');
</script>

<Switch bind:checked={wifi}>Wi-Fi</Switch>
<Tabs bind:value={tab}>
  <Tab value="songs">Songs</Tab>
  <Tab value="albums">Albums</Tab>
</Tabs>
<p>Wi-Fi is {wifi ? 'on' : 'off'}, showing {tab}.</p>
```

绑定在元素的每个事件后写回,所以一个文本字段的 `bind:value` 跟踪每个键盘。 `bind:` 元素不持有:就像本地输入, `checked={false}` 仅让用户打开开关。

对话框、工作表或菜单从它打开 `open` 属性。通过您的状态,并在用户关闭时将其重新排入正题 :

```svelte
<script lang="ts">
  import { Button, Dialog } from 'material/svelte';

  let open = $state(false);
</script>

<Button onclick={() => (open = true)}>Delete</Button>
<Dialog {open} headline="Delete draft?" onclose={() => (open = false)}>
  <p>The draft will be deleted for good.</p>
  {#snippet actions()}
    <Button variant="text" onclick={() => (open = false)}>Cancel</Button>
    <Button variant="text" onclick={() => (open = false)}>Delete</Button>
  {/snippet}
</Dialog>
```

## Snippets and children

其一部分的儿童是其一 `children` 片段,它成为元素的内容 : 按钮的标签, 对话框或卡片的文本。 组件的指定区域,如对话框 `headline` 和 `actions`一张卡片 `header-action` 或应用栏 `leading` 和 `trailing`,则命名为片断 : `{#snippet actions()}`,如同上面的对话框。一个虚名是 CameasCase : `{#snippet headerAction()}`。一个区域,它也有一个正文道具,例如: `headline` 或 `subhead`,其中任一:纯文本的道具,标记的片段。

```svelte
<script lang="ts">
  import { Button, Card } from 'material/svelte';
</script>

<Card subhead="Updated today">
  {#snippet headline()}Release <em>notes</em>{/snippet}
  <p>What changed in this version.</p>
  {#snippet actions()}
    <Button variant="text">Read more</Button>
  {/snippet}
</Card>
```

申报有儿童成分的物品清单: `Tab`, `Radio`, `Chip`, `ListItem`, `MenuItem`, `SelectOption`, `SearchSuggestion`, `NavigationRailItem`, `DrawerItem`, `ButtonGroupItem` 和 `CarouselItem`父母不做任何事情,父母不读,让他们直接成为父母的子女,在两者之间没有任何因素。 `{#each}` 和 `{#if}` 不错: 父母在改变时会再次阅读它们。

```svelte
<script lang="ts">
  import { Radios, Radio } from 'material/svelte';

  const sizes = [{ value: 's', label: 'Small' }, { value: 'm', label: 'Medium' }, { value: 'l', label: 'Large' }];
  let size = $state<string | null>('m');
</script>

<Radios bind:value={size} ariaLabel="Size">
  {#each sizes as option (option.value)}
    <Radio value={option.value}>{option.label}</Radio>
  {/each}
</Radios>
```

## Reaching the element

`bind:this` 某个组成部分的,该组成部分的 `element` 是那个 `<m-*>` 元素,带有其属性和方法。 `null` 直到组件挂起。 `{@attach}`,当元素挂起时,它本身会得到:

```svelte
<script lang="ts">
  import { Button, TextField } from 'material/svelte';

  let field = $state<ReturnType<typeof TextField>>();
</script>

<TextField bind:this={field} label="Name" defaultValue="Ada Lovelace" {@attach (element) => element.focus()} />
<Button onclick={() => field?.element?.select()}>Select the name</Button>
```

你所说的方法大多有道具或捆绑,不过: `open` 在对话中, `bind:checked` 而不是 `toggle()`.

## SvelteKit and server rendering

组件在服务器上渲染。 SvelteKit 的 HTML 中包含每个元素的标记、 属性和子程序, 并有一个约束值作为其属性: 绑定开关正在打开 `<m-switch checked>`。每个模块在没有 DOM 的情况下安全导入,组件在浏览器中挂起时元素会登记,因此升级为页面水合物。服务器没有关闭。

直到元素升级,它没有阴影根,所以没有它的样式。 升级前的样式表给出每个元素最终大小,同时查看,所以当脚本到达时页面不会移动 。在您的根中导入一次 。 `+layout.svelte`:

```typescript
import 'material/elements/preupgrade.css';
```

[服务端渲染](server-rendering.md) 解释服务器发送什么 以及升级是如何发生的,每个框架。