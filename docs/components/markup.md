---
created: 2026-11-30
updated: 2026-11-30
status: published
lead: Icons and content options as HTML, and the policy that sanitizes them.
---

# 标记和消毒

图标和 `content` 选项是标记: 库将它们写为 HTML。 文本选项,如按钮 `text`,从不是 HTML。大多数应用程序都没有做:

| 标记来自哪里 | 怎么办 |
|-----------------------------|------------|
| 自己的代码: 导入图标, 模板 | 没什么 |
| 用户或内容系统的选择 | [命名图标](#name-your-icons) |
| 标记用户或内容系统写入 | [设置策略](#set-a-policy) |
| 任意, 在一个强制信任类型的页面上 | [设置策略](#set-a-policy) |

## Name your icons

保存一个名字,而不是标记,在自己的图标中查找。没有人的标记到达页面,所以没有什么可以消毒的:

```typescript
import { createButton } from 'material';

const icons = new Map([
  ['save', '<svg viewBox="0 0 24 24"><path d="M5 5h14v14H5z"/></svg>'],
  ['send', '<svg viewBox="0 0 24 24"><path d="M4 4l16 8-16 8z"/></svg>'],
]);

// From a user or a content system: text only.
const choice = { icon: 'send', label: 'Send' };

const button = createButton({ text: choice.label, icon: icons.get(choice.icon) ?? '' });
document.body.append(button.element);
```

## Set a policy

当标记本身来自别人时,在被写出之前先去清理. `configureHTML` 将标记到标记的函数。材料不包括消毒剂:使用一个不断更新的,例如DOMPurify。

```typescript fragment
import DOMPurify from 'dompurify';
import { configureHTML } from 'material';

configureHTML({ sanitize: (html) => DOMPurify.sanitize(html) });
```

浏览器的自有 [`setHTML`](https://developer.mozilla.org/en-US/docs/Web/API/Element/setHTML) 不适合这里:它写到的地方很安全,但是一个策略返回了被重新解析的字符串,它并不在每个浏览器中 。

下 `require-trusted-types-for 'script'` 平板字符串抛出,所以返回 a `TrustedHTML` 您的内装安全政策允许:

```typescript fragment
const policy = window.trustedTypes.createPolicy('app', {
  createHTML: (html) => DOMPurify.sanitize(html),
});
configureHTML({ sanitize: (html) => policy.createHTML(html) });
```

放在第一个组件之前。它适用于工厂、网络组件和 [服务器渲染](server-rendering.md) 一样,没有了,就照原样写

## What reaches it

- **每个不是空的字符串**,包括了组件库自己的图标.
- **任何其他价值** ,然后通过它。
- **`null`, `undefined` 和 `''`** 清除元素,不要到达它。
- **A `TrustedHTML`** 页面的 `trustedTypes.isHTML` 承认,无论政策回报如何,都是按原样写成的
  。一个只看起来像一个的物体是不可信的。

政策涵盖作为数据抵达的标记,而不是已经运行在页面或其框架的脚本。

## Attributes that are markup

绝不在其中之一中放入用户的文本,没有策略。 an `avatar` 标记:不是一个人的名字,也不是一个图像的地址。

| 元素 | 标记属性 |
|---------|----------------------------|
| `<m-button>` | `icon` |
| `<m-extended-fab>` | `icon` |
| `<m-fab>` | `icon` |
| `<m-icon-button>` | `icon`, `selected-icon` (同时 `toggle` 和 `selected`) |
| `<m-navigation-rail>` | `expand-icon` (当铁路倒塌时) `collapse-icon` (铁路扩建时) |
| `<m-search>` | `leading-icon`, `trailing-icon`, `avatar` (不是一个人的名字或图像 URL) |
| `<m-slider>` | `icon`, `inset-icon` (尺寸为M、L或XL,而不是一个范围或中心滑动器,当赛道能够保持它时), `inset-icon-at-min` (相同,而数值为最低) |
| `<m-split-button>` | `icon` |
| `<m-switch>` | `icon` |
| `<m-text-field>` | `leading-icon`, `trailing-icon` |

在组件内的项目上:

| 元素 | 标记属性 |
|---------|----------------------------|
| `<m-button-group-item>` | `icon`, `selected-icon` (仅限图标的项目,同时选中) |
| `<m-chip>` | `icon`, `trailing-icon`, `avatar` (只输入芯片,而且它优先于 `icon`; 不是一个人的名字或图像 URL) 。 |
| `<m-navigation-drawer-item>` | `icon`, `selected-icon` (当目的地为活动) |
| `<m-list-item>` | `leading-icon`, `leading-avatar` (不是一个人的名字或图像 URL), `trailing-icon` |
| `<m-menu-item>` | `icon` |
| `<m-navigation-bar-item>` | `icon`, `selected-icon` (当目的地为活动) |
| `<m-navigation-rail-item>` | `icon`, `selected-icon` (当目的地为活动) |
| `<m-search-suggestion>` | `icon` |
| `<m-select-option>` | `icon` (写入菜单) |
| `<m-tab>` | `icon` |

联邦银行的菜单 `icon`, and its items', is markup as well. That menu is not rendered on the server, where the attribute stays escaped; the policy applies when it upgrades.

## The scaffold on the server

`renderScaffold`孩子们通过政策, `trustedChildren` 选项不:它被写成给定,所以它只用于标记您所写的应用程序。见 [页面框架](scaffold.md#on-the-server).