---
created: 2026-12-01
updated: 2026-12-01
status: published
lead: Cascade layers, tokens as utilities and dark mode beside Tailwind CSS 4.
---

# 尾风 CSS

如何使用 `material` 尾风 CSS 4 : 一条线命令级联层, 主题块将物质符号转换为公用设备。 例子有尾风 CSS 4.3.5 和 Vite 8.4 。

## Order the layers

尾风的公用设施在层层 `utilities` 及其重置,飞行前,在 `base`。材料的每个组件样式表都在 `mtrl`设置 `mtrl` 在两边之间,在页中任何其他CSS之前:

```css
/* app.css */
@layer theme, base, mtrl, components, utilities;
@import "tailwindcss";
```

首先导入此文件,然后导入组件样式表 :

```javascript fragment
import './app.css';
import 'material/styles/base';
import 'material/styles/typography';
import 'material/styles/button';
```

命令有两件事:

- **飞行前留在组件下方** If `mtrl` 先是飞前重新装入工厂 装满的按钮会丢失
  其背景和角点。
- **公用事业胜过部件。** `createButton({ text: 'Save', class: 'rounded-none' })` 有个方角

使用该 [每个组件样式表](stylesheets.md). `material/styles`,每个组件的平面,是无层的:它的规则胜过公用事业。

## Web Components and frameworks

网络组件,以及React,Vue,Svelte或Solid组件,从它的阴影根中画出,飞行前和公用设施都无法到达。关于元素的效用会给主机样式,这样它就可以将其放置:

```html
<m-button class="mt-4">Save</m-button>
```

要改变组件的外观, 设置其自定义属性或符号( Q) :[自定义属性](custom-properties.md)).

## Tokens as utilities

`@theme inline` 使一个符号有用,并保留该符号 `var()` ,所以工具遵循主题、暗模式和对比。列出您使用的角色 :

```css
@theme inline {
  --color-primary: var(--mtrl-sys-color-primary);
  --color-on-primary: var(--mtrl-sys-color-on-primary);
  --color-primary-container: var(--mtrl-sys-color-primary-container);
  --color-on-primary-container: var(--mtrl-sys-color-on-primary-container);
  --color-surface: var(--mtrl-sys-color-surface);
  --color-on-surface: var(--mtrl-sys-color-on-surface);

  --radius-corner-xl: var(--mtrl-sys-shape-corner-extra-large);

  --font-brand: var(--mtrl-ref-typeface-brand);
  --text-title-large: var(--mtrl-sys-typescale-title-large-font-size);
  --text-title-large--line-height: var(--mtrl-sys-typescale-title-large-line-height);
  --text-title-large--letter-spacing: var(--mtrl-sys-typescale-title-large-letter-spacing);
  --text-title-large--font-weight: var(--mtrl-sys-typescale-title-large-font-weight);
}
```

```html
<div class="bg-primary-container text-on-primary-container rounded-corner-xl p-6 text-title-large font-brand">
  Material roles, Tailwind spacing
</div>
```

`bg-primary/50` 也行。 类型符号需要 `material/styles/typography`。这些名字是: `rounded-corner-xl` 尾风是自己人 `rounded-xl` 照样

## Dark mode

尾风 `dark:` 遵循系统。 `data-theme-mode`,基线则在未设定主题时遵循系统([暗模式](custom-properties.md#dark-mode))这一变体同时如下:

```css
@custom-variant dark {
  &:where([data-theme-mode="dark"], [data-theme-mode="dark"] *) { @slot; }
  @media (prefers-color-scheme: dark) {
    &:where(:root:not([data-theme]) *) { @slot; }
  }
}
```

上面的彩色公用设施不需要 `dark:`:他们的角色随模式而变化.

## Sass

Tailwind CSS 4 [设计时不使用 CSS 预处理器](https://tailwindcss.com/docs/compatibility)汇编材料的短片(第1行)[配置](custom-properties.md#sass-configuration))到自己的样式表,并导出旁边的样式表 `app.css`.