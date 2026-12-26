---
created: 2026-09-30
updated: 2026-11-30
status: published
lead: Custom elements: imports, rendering and events.
---

# Web 组件

`material/elements` 每个组件都作为自定义元素: `<m-switch>`, `<m-tabs>`, `<m-dialog>`。每个元素在自己的阴影根内建立工厂,因此它的工作原理是平版HTML,服务器模板和任何框架. [安装](installation.md) 覆盖安装和样式;本页面覆盖元素的特有内容.

## Register the elements

导入 `material/elements` 登记什么也没有触摸到DOM,所以它在服务器上是安全的. `defineAll()` 登记每个元素; 减少船舶,登记所使用的元素,每个单位使用其CSS:

```typescript
import 'material/elements/css/switch';
import { defineSwitch } from 'material/elements';

defineSwitch();
```

没有CSS,a `define*` 函数警告并命名导入。两次注册是无害的,所以一页上有两个捆绑,或者一个热重装,不要丢出。标记从 `m-`; 传递一个前缀来使用自己的:

```typescript
import 'material/elements/css';
import { defineAll } from 'material/elements';

defineAll({ prefix: 'md' });
```

然后该页面使用 `<md-switch>`, `<md-tabs>`,等等。 , 等, 等,请检查date=中的日期值 (帮助) , yes.

### Deferred menu registration

`material/elements/menu` 是专用条目导出 `defineMenu`; 导入它时没有登记。 急切的登记是 :

```typescript
import 'material/elements/css/menu';
import { defineMenu } from 'material/elements/menu';

defineMenu();
```

要推迟一个关闭的菜单, 装入 `material/elements/preupgrade/menu.css` 升级前, 推迟两个 `material/elements/menu` 和 `material/elements/css/menu`调用。 `defineMenu()` 当两种导入都解决了; 调用者必须等待注册后才能使用元素方法。最初打开的菜单需要急切的注册和即时样式。见 [菜单](menu.md#deferred-delivery).

## Attributes and properties

属性有同名财产,在骆驼场(Camas Case)中(`supporting-text` 为 `supportingText`),并设置一个设置; `label` 时间档标签的倒置现在仅是一个属性。丰富的值,如菜单的锚定元素,仅是属性。

值是例外,就像本地人一样 `<input>`开关 `checked` 属性,或文本字段 `value`,是 **默认**:它设置状态,当它改变时移动它,直到用户或一个脚本改变状态。从此属性在属性上保持原样, 并重置返回到它 。

```typescript
import type { SwitchElement } from 'material/elements';

const wifi = document.querySelector('m-switch') as SwitchElement;
wifi.checked = false;         // the live state
wifi.hasAttribute('checked'); // the default, unchanged
```

交互从来不写默认,所以拥有属性的框架从不看到属性在它下面的变化。只反映打开和关闭的: 覆盖 `open` 和铁路的 `expanded`,作为 `open` 开始 `<dialog>`.

大多数属性更新组件所在。 少数,如按钮 `icon`,在创建时读取:改变一个重建内部组件,保持其状态。 `wifi.toggle()`, `dialog.show()`。在元素定义之前设定的财产。

## 事件

某元素从主办方发出工厂事件,名称相同, `CustomEvent`泡沫和横穿阴影的根。 `detail`: `{ checked, value, valueAttribute }` 开关 `change`,在其中 `value` 即布尔斯人, `valueAttribute` 是输入的 `value` 属性。每个组件页面都列出它们。

```typescript continued
wifi.addEventListener('change', (event) => {
  const { checked } = (event as CustomEvent<{ checked: boolean }>).detail;
  setWifi(checked);
});
```

内控器的本土 `change` 和 `input` 活动报告用户的更改和一种方法的更改( Q)`toggle()`,从不设定属性,也不改变属性。 `cancel`,在逃逸时,可以拒绝 `preventDefault()`.

## Children, declarations and slots

综合材料从儿童的角度解读其项目,但并没有产生任何效果: `<m-tab>` 在 `<m-tabs>`, `<m-radio>` 在 `<m-radios>`, `<m-menu-item>` 在 `<m-menu>`, `<m-select-option>` 在 `<m-select>`,等等。他们的文字是标签,除非他们有 `label` 属性。父手表,所以添加、删除或编辑一个更新。

它们是数据: 父母在自己的阴影根中绘制标签、选项和目的地, 孩子们没有框。因此,点击、 样式或测试定位器会到父母那里,或者通过它的角色和名称到它内部的控制。

```html
<m-tabs value="songs">
  <m-tab value="songs">Songs</m-tab>
  <m-tab value="albums">Albums</m-tab>
</m-tabs>
```

其他内容进入插槽。按钮、开关或复选框的孩子是它的标签,带有 `label` 属性作为倒置。对话框有 `headline` 插槽, 其内容的默认插槽, 以及 `actions` slot.

```html
<m-dialog headline="Discard draft?">
  Your changes will be lost.
  <div slot="actions">
    <m-button variant="text">Cancel</m-button>
    <m-button variant="text">Discard</m-button>
  </div>
</m-dialog>
```

元素没有 `destroy()`拆除它会破坏工厂;移动它(按键重排)会保存它;返回的则会从它的属性再被建造.

## Forms

开关,复选框,收音机,滑行,文字字段,选择,搜索,取枣和取时器都是形式相联的,与原生控制相通.

- **数值 :** 元素在其下提交的 `name`,以及 `new FormData(form)` 读取它,开关或者
  复选框提交它的 `value` (或 ) 或 减 减 `on`)当检查时,没有其他情况。
- **重置( T) :** `form.reset()` 返回每个控件的属性。
- **有效性 :** `required`,并设置文本字段 `pattern`,设置元素的有效性:无效
  控件 屏蔽提交和匹配 `:invalid`。它不逐一看错误:
  设定 `error` 和 `supporting-text` 当你的应用想显示原因时
- **恢复 :** 当浏览器恢复一个窗体(背向导航,自动填充)时,每个控件
  得到它的价值。
- **标签 :** a `<label for>` 指向元素激活它:它切换开关,聚焦
  文本字段。已禁用 `<fieldset>` 禁用其中的控件。

`<m-button type="submit">` 提交表格,以及 `type="reset"` 重新装好

```html
<form>
  <label for="city">Where to?</label>
  <m-text-field id="city" name="city" label="City" required></m-text-field>
  <m-switch name="newsletter" value="yes">Send me offers</m-switch>
  <m-button type="submit">Book</m-button>
</form>
```

## Styling from outside

使用 `material/styles/base-elements` 用于元素和框架页,保留基线光/暗主题、颜色/形状/型相符、重置、级联顺序和系统对比(`prefers-contrast: more`). Its bundled CSS saves 293 B gzip (970 B raw) against `material/styles/base` ,省略每个元素阴影根已经携带的全局光-DOM波纹规则。使用 `base` 工厂或页面级别 `data-ripple`,或 ,或 `material/styles/base-lite` 用于元素页面去除重置和对比模式。 `data-theme-contrast` 还需要 `material/styles/contrast`。选择一个碱基; 打印 JavaScript 条目导入完整的碱基,所以参见 [自定义属性](custom-properties.md#the-baseline) 用于单独装入 CSS 的打字机。

阴影根将页面的 CSS 保存出,除了继承的。 所选的基数和主题将保留在页面中: `--mtrl-sys-*` 颜色、类型和形状符号是自定义属性,继承了这些属性,因此 `data-theme` 以祖先为主题,其中每个元素。组件的自定义属性同样起作用:

```css
m-button {
  --mtrl-button-shape: 8px;
}
```

宿主就是你所设置的盒子: `inline-block` 除非组件是块,例如卡。一个文本字段会填充您给它宽度。选择器无法在内部到达,元素会显示否。 `::part` 然而:自定义属性是外观的外观.

### Application-compiled element styles

选择自定义元素到 Sass 排版角色倒置配置文件( Name`$typescale-tokens: true`),或配置 `$tag-prefix` 和 `$contrast-emit` 一次通过 `material/src/styles/config` (见A/C.5/61/L.48,第16段) [自定义属性](custom-properties.md#typography-role-fallbacks)):

1. 编译匹配升级前的 CSS 程序 `material/src/styles/preupgrade` 包括:
   `mtrl.preupgrade` 层和链接- SSR回滚; 添加 `$tag-prefix: "md"` 登记时
   下项 `{ prefix: 'md' }`):

   ```scss
   @use "material/src/styles/config" with ($typescale-tokens: true);
   @use "material/src/styles/preupgrade";
   ```

2. 通过实验编译每个需要的阴影样式密钥 `material/src/styles/element-styles`
   条目 :

   ```scss
   @use "material/src/styles/config" with ($typescale-tokens: true);
   @use "material/src/styles/element-styles" with ($name: "button");
   ```

3. 装入 `material/styles/base-elements` 并登记每张需要的密钥(`ripple`, `progress` 和
   `button` 按钮;其他元素需要自己的完整密钥集) `registerStyles`
   打电话前 `defineButton()`:

   ```typescript fragment
   import 'material/styles/base-elements';
   import { defineButton, registerStyles } from 'material/elements';

   const names = ['ripple', 'progress', 'button'];
   const sheets = await Promise.all(names.map(async name => {
     const response = await fetch(`/app-css/${name}.css`);
     if (!response.ok) throw new Error(`Cannot load ${name} styles`);
     return [name, await response.text()];
   }));
   registerStyles(Object.fromEntries(sheets));
   defineButton();
   ```

角色属性( E)`--mtrl-sys-typescale-<role>-*`)通过元素主机继承到阴影根. 应用程序拥有已编译的文件,它们的加载和额外的 CSS 成本. Register 样式在定义或创建元素之前—— 稍后 `registerStyles` 调用不会替换已有阴影根已经采用的工作表。 普通框架适配器条目会保留默认的 CSS 导入。对于链接的SSY (SSR) 来说,`styles: 'link'`),点 `cssBase` ,同时从应用程序编译的 CSS 阴影目录中提供组件依赖性和不变的主机工作表 `dist/elements/css` (默认内置SSR保留其默认 CSS).

## Server-rendered HTML

在它的脚本定义之前, 元素是服务器发送的标记,未样式。 升级前样式表同时给出每个元素的最后一个框,所以升级时不会跳出 : 标签在最后类型样式中, 声明儿童隐藏在房间里, 覆盖在隐藏中。 元素本身的 CSS 不包括它们。对于服务器的页面, 将其放入 `<head>` 因此,它们从第一个涂料中应用:

```html
<link rel="stylesheet" href="/css/mtrl-preupgrade.css">
```

文件是: 存档 `material/elements/preupgrade.css`: 提供副本,或导入您捆绑者处理 CSS 的文本。它是为 `m-`;对于另一个前缀,在服务器上构建规则并加入规则, 或编译 `material/src/styles/preupgrade` 使用 `material/src/styles/config` 在萨斯语中:

```typescript
import { preupgradeStyles } from 'material/elements/preupgrade';

const css = preupgradeStyles('md');
```

## The top layer

菜单, 选择, 拆分按钮, 工具提示,小吃栏, 对话框, 模式表单, 模式导航抽屉和铁路, 搜索视图和取取自浏览器上层的取取自其阴影根内侧的取自器: 上方 `z-index`,在任意 `overflow: hidden` 模式 `showModal()`,所以外页是惰性的。菜单 `anchor` 和工具提示的 `for` 以 id 来命名目标,在元素的自根中,然后是文档 :

```html
<m-button id="sort">Sort</m-button>
<m-menu anchor="sort">
  <m-menu-item value="name">Name</m-menu-item>
  <m-menu-item value="date">Date</m-menu-item>
</m-menu>
```

## Many instances

每个元素都自作主张地打出影子根,许多元素的第一个渲染成本比页面中的同一家工厂还要高。 `material` 3.0.0-next.0, Chromium 153,1000个文本场以约290ms为元素上架,而工厂则以约150ms为元素;CPU减速了4次,大约为1.4 s,大约为0.63 s.这些是15个跑道的中位数.

窗体或页面的长度要小得多。对于一次创建的数百个实例,例如一个长长的可编辑表格,请使用 [工厂](vanilla.md) ;它们与同一页上的元素相混合。

反应、Vue、Svelte和Solid组件使这些要素成为了其中的要素,因此所有这些要素也都在那里存在;其指南涵盖了每个框架所添加的内容。