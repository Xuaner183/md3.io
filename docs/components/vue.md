---
created: 2026-09-30
updated: 2026-09-30
status: published
lead: Imports, rendering and events in Vue.
description: Material Design 3 Expressive components for Vue 3.3 or later: props, events, v-model, slots, template refs and Nuxt server rendering, from the material library.
---

# Vue

`material/vue` 每张有 Vue 3 组件 `material` 网络组件,用于 Vue 3.3 或以后的和 Nuxt。每个组件都使用 `<m-*>` 元素,所以它看起来和行为都与元素一样。此页面只涵盖 Vue 的特定内容 ; [安装](installation.md) 拥有安装和基底样式表,每个组件页面都有其选项和事件。

## Components

组件以元素命名,并带有 `M` 前面的 : `MButton`, `MSwitch`, `MTabs`, `MTextField`。在使用时导入它们:

```vue
<script setup lang="ts">
import { MButton, MSwitch } from 'material/vue';
</script>

<template>
  <MSwitch>Wi-Fi</MSwitch>
  <MButton variant="filled">Save</MButton>
</template>
```

没有要安装的插件。对于全局注册,请将它们传递给 `app.component()` 以您想要的任何组件。组件在首次挂起时注册其元素,并导入 `material/vue` 加载元素样式,所以基准样式表是您添加的唯一 CSS 。

`<m-switch>` 直接用模板写成的就是网页组件本身, Vue 将首先试图作为 Vue 组件解决, 并警告您。如果您将赤裸的元素混入其中,请告诉编译器,它们都是自定义元素 。 `compilerOptions.isCustomElement: (tag) => tag.startsWith('m-')` (单位:千美元) `@vitejs/plugin-vue`'s `template` 选项,或 `vue.compilerOptions` 在 `nuxt.config`). The `M` 组件不需要它。

## Props

组件道具是其元素的属性,写作任何 Vue 道具: kebab- case 或 cameasCase , 绑有 `:` 数字、布尔和表达式。

```vue
<script setup lang="ts">
import { MSlider, MTextField } from 'material/vue';
</script>

<template>
  <MTextField label="Email" type="email" supporting-text="We never share it" required />
  <MSlider aria-label="Volume" :min="0" :max="100" :step="5" />
</template>
```

它们是作为属性而提供的,所以服务器标记会携带它们. `false` 删除布尔属性。您通过的任何其它属性,例如 `class`, `id` 或 `data-*`,在元素上着陆,就像Vue的倒下属性所做的。

活国( B)`checked`, `value`, `selected`)也是道具,写成元素属性。它的属性是元素的默认值,因为 `checked` 在一个本地的复选框上,然后选择 `default` 前缀 : `default-checked`, `default-value`.

## 事件

每个元素事件都是同名的Vue事件: `@change`, `@input`, `@open`, `@close`, `@select`。有效载荷是元素的 `CustomEvent`,数据输入 `detail`;每个组件页面都列出其事件及其字段.

```vue
<script setup lang="ts">
import { MSwitch, MTextField } from 'material/vue';

function setWifi(on: boolean) {
  console.log('Wi-Fi', on);
}
function search(query: string) {
  console.log('Searching for', query);
}
</script>

<template>
  <MSwitch @change="setWifi($event.detail.checked)">Wi-Fi</MSwitch>
  <MTextField label="Search" @input="(event) => search(event.detail.value)" />
</template>
```

事件是打字的,所以... ... `event.detail` 编辑器中检查。原始事件,例如 `@click` 或 `@focus` 并非组件本身:它们掉入到元素中,处理器接收浏览器的事件。

## v-model

`v-model` 绑定元素的模型:持有其价值的财产。

| 组件 | `v-model` 绑定 |
|------------|-----------------|
| `MSwitch`, `MCheckbox` | `checked` |
| `MIconButton` (一个切入) | `selected` |
| `MCarousel` | `index` |
| `MTextField`, `MSlider`, `MSelect`, `MRadios`, `MTabs`, `MChips`, `MList`, `MSearch`, `MDatepicker`, `MTimepicker`, `MNavigationRail`, `MDrawer`, `MButtonGroup` | `value` |

硂 `modelValue` 和 `update:modelValue`每一个活的财产都有自己的 `v-model:<name>`,例如, `v-model:indeterminate` 在一个复选框上。

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { MSwitch, MTabs, MTab } from 'material/vue';

const wifi = ref(true);
const tab = ref('songs');
</script>

<template>
  <MSwitch v-model="wifi">Wi-Fi</MSwitch>
  <MTabs v-model="tab">
    <MTab value="songs">Songs</MTab>
    <MTab value="albums">Albums</MTab>
  </MTabs>
  <p>Wi-Fi is {{ wifi ? 'on' : 'off' }}, showing {{ tab }}.</p>
</template>
```

元素每次事件后绑定更新,所以文本字段 `v-model` 跟着每个键盘。没有收听器的道具不能持有元素: 和本地输入一样, `:checked="false"` 单是让用户打开开关。绑定在 `v-model`,或者将道具与它的事件配对。

对话框、工作表或菜单从它打开 `open` 属性。绑定它,当用户关闭时,将状态回到正则 :

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { MButton, MDialog } from 'material/vue';

const open = ref(false);
</script>

<template>
  <MButton @click="open = true">Delete</MButton>
  <MDialog :open="open" headline="Delete draft?" @close="open = false">
    <p>The draft will be deleted for good.</p>
    <template #actions>
      <MButton variant="text" @click="open = false">Cancel</MButton>
      <MButton variant="text" @click="open = false">Delete</MButton>
    </template>
  </MDialog>
</template>
```

## Slots and children

默认的槽成为元素的子: 按钮的标签, 对话框或卡片的内容。 组件的指定区域,如对话框 `headline` 和 `actions`一张卡片 `header-action` 或应用栏 `leading` 和 `trailing`,是 Vue 命名的空档: 填入 `<template #actions>`区域中也有文字道具,例如: `headline` 或 `subhead`,其中任一:纯文本的道具,加分的插槽。

```vue
<script setup lang="ts">
import { MButton, MCard } from 'material/vue';
</script>

<template>
  <MCard subhead="Updated today">
    <template #headline>Release <em>notes</em></template>
    <p>What changed in this version.</p>
    <template #actions>
      <MButton variant="text">Read more</MButton>
    </template>
  </MCard>
</template>
```

申报有儿童成分的物品清单: `MTab`, `MRadio`, `MChip`, `MListItem`, `MMenuItem`, `MSelectOption`, `MSearchSuggestion`, `MNavigationRailItem`, `MDrawerItem`, `MButtonGroupItem` 和 `MCarouselItem`父母不做任何事情,父母不读,让他们直接成为父母的子女,在两者之间没有任何因素。 `v-for` 和 `v-if` 不错: 父母在改变时会再次阅读它们。

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { MRadios, MRadio } from 'material/vue';

const sizes = [{ value: 's', label: 'Small' }, { value: 'm', label: 'Medium' }, { value: 'l', label: 'Large' }];
const size = ref('m');
</script>

<template>
  <MRadios v-model="size" aria-label="Size">
    <MRadio v-for="option in sizes" :key="option.value" :value="option.value">{{ option.label }}</MRadio>
  </MRadios>
</template>
```

## Template refs

模板参考给组件实例,其 `element` 是那个 `<m-*>` 元素,带有其属性和方法。 `null` 直到组件挂起。 `Exposed` 键入:

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { MButton, MTextField, type Exposed } from 'material/vue';
import type { TextFieldElement } from 'material/elements';

const field = ref<InstanceType<typeof MTextField> & Exposed<TextFieldElement>>();
</script>

<template>
  <MTextField ref="field" label="Name" default-value="Ada Lovelace" />
  <MButton @click="field?.element?.select()">Select the name</MButton>
</template>
```

## Nuxt and server rendering

组件在服务器上渲染. Nuxt的 HTML 具有每个元素的标记,属性和被位子,并有约束值作为其属性: `v-model` 打开的开关 `<m-switch checked>`。每个模块在没有DOM的情况下安全地导入,元素注册在 `onMounted`,因此升级为页面水合物。 `<ClientOnly>` 用于它们; 保存在您自己的浏览器专用代码中。 参考文件 `element` 为 `null` 打开服务器,请联系 `onMounted` 或在一个事件处理者。

直到元素升级,它没有阴影根,所以没有样式。 升级前的样式表给出每个元素最终大小,同时查看,所以当脚本到达时页面不会移动 。 在全球装入 。 `app.vue` 或 在内 `nuxt.config`'s `css`:

```typescript
import 'material/elements/preupgrade.css';
```

[服务端渲染](server-rendering.md) 解释服务器发送什么 以及升级是如何发生的,每个框架。