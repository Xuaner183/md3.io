---
created: 2026-11-30
updated: 2026-12-21
status: published
lead: What to import, what each sheet holds, and how your CSS wins.
---

# 样式表

导入要导入的样式表, 以及每个样式表所持有的样式。 网页组件和框架组件在阴影根中都带有自己的样式: 仅需要一个基底, 用于主题及其符号。 工厂在页面中渲染,所以需要页面样式表 。

## Factories: all, or only what you use

导入所有文件一次 :

```typescript
import 'material/styles';
```

或者基础,然后你使用的组件:

```typescript
import 'material/styles/base';
import 'material/styles/button';
import 'material/styles/text-field';

// Another theme, and the utility classes, if you want them
import 'material/themes/vibrant';
import 'material/styles/utilities';
```

一种方式,而不是两种方式。每个条目都导入它所依赖的(选择会带文字字段和菜单),一个捆绑机保存一个副本。这些条目导入 CSS,这样它们就不会在平地节点装入 。

工厂按钮都保持充填的页面,小而圆的可以使用更小的页来代替按钮的:

```typescript
import 'material/styles/base';
import 'material/styles/button-filled-small-round';
import createButton from 'material/components/button';

const save = createButton({ text: 'Save', variant: 'filled', size: 's', shape: 'round' });
document.body.append(save.element);
```

以后设定的任何其他变体、大小或形状,需要 `material/styles/button`。标签、卡片和其他组件可能已经带来该标签;那么小工作表只是额外的。

## What each one holds

| 导入 | 握着 |
|--------|-------|
| `material/styles/base` | 光和暗的基线主题,颜色、形状和打字面符号,重置和波纹 |
| `material/styles/base-elements` | 同样的没有页面的连环规则:对于网页组件的页面 |
| `material/styles/base-lite` | 主题、其符号、正文主题和减动开关;没有重设、波纹或对比模式 |
| `material/styles/contrast` | 基线的中高对比度,用于明确对比属性 |
| `material/styles/typography` | 类型尺度、等级(`.mtrl-display-large` 到 `.mtrl-label-small`),文本公用事业、标题和段落 |
| `material/styles/utilities` | 公用事业类 |
| `material/styles/<component>` | 其中一个组成部分,它依赖于什么 |
| `material/styles` | 标准组件、打字和十二个主题及其对比水平 |
| `material/styles/m` | 下方的主页 `m-` 前缀, 基线和高对比度主题下 `--m-*` |
| `material/elements/styles-m` | 对于网页组件:元素样式表和 `m-` 前缀设置。没有主题:装入它 `material/styles/m` |

- **每页一个基数.** `base` 。网页组件只能使用 `base-elements`,因为每个
  阴影根有它自己的波纹,或者 `base-lite`,不重置和对比模式。 `data-ripple`
  页面中,需要 `base`.
- **字型学** 用于使用类型类或材料标题的页面,或读取 `--mtrl-sys-typescale-*`
  在其自己的CSS中表示。它会装入其导入处理的基底后。
- **切入组件**,例如 [脚手架](scaffold.md),有他们自己的样式表,没有在这些。

## The `m-` prefix

除了最后两行之外,上面的每一班和每道标志都带有 `mtrl-` 前缀( 单词)`.mtrl-button`, `--mtrl-sys-color-primary`。该前缀被折旧:在 4. 0 中,默认变为 `m-` (`.m-button`, `--m-sys-color-primary`). Nothing breaks until then, and a page can opt in now, in two steps: its styles from the `m-` 所持有主题的 Sass 条目,以及 JavaScript 中设置的前缀.

对于网络组件, `material/elements/styles-m` 带入元素样式表并设置前缀。没有页面 `m-` 样式 组件没有主题: 已填入的按钮是透明的。

```typescript
import 'material/styles/m';
import 'material/elements/styles-m';
```

对于工厂,在创建任何组件或元素之前,在代码中设置前缀. `setPrefix` 单是改变工厂的名字,不是CSS

```typescript
import { setPrefix } from 'material/core';
import 'material/styles/m';

setPrefix('m');
```

在第一个组件存在后设置它 。 `material/styles/m` 是在下面的主工作表 `--m-*`,包括基线和高对比度主题;升级前的CSS不在其中,并遵循代码中设置的前缀。 `preupgradeStyles()`。用 Sass 编译的主题从配置中取出前缀(`$prefix: "m"`,参见 [自定义属性](custom-properties.md#sass-configuration); 现成的主题文件保留默认前缀。服务器渲染内线样式、默认、发出 `m-` CSS; 链接模式服务于 `mtrl-` 前缀被更改时样式表和抛出。

## Your CSS wins

底部和每个组件样式表都按顺序排列 `mtrl.*` 级联层,所以你自己的无层CSS 压倒了它们无论它的特性。 `material/styles` 不存在层:那里, 具体和顺序决定。 有了 Tailwind, 可以看到 [尾风 CSS](tailwind.md)。要改变组件的外观,请设置其自定义属性;主题请参见 [自定义属性](custom-properties.md).

## Compile them yourself

萨斯源号飞船 `material/src/styles`: 数据 [萨斯配置](custom-properties.md#sass-configuration) 盖上开关,以及 [Web 组件](web-components.md#application-compiled-element-styles) 阴影样式。改变最大大小的一条是对比规则:

```scss
@use "material/src/styles/themes" with ($contrast-emit: none);
```

| `$contrast-emit` | 标准轻而黑暗的角色之外的规则 |
|------------------|------------------------------------------------|
| `all` (默认) | 中高对比度,按属性和系统偏好分列 |
| `explicit` | 仅按属性 |
| `preference` | 仅凭系统优先 |
| `none` | 无:页面没有回答 |

你输入的样式表保存了全部