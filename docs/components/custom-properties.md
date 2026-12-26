---
created: 2026-09-30
updated: 2026-12-23
status: published
lead: Built-in themes, generated schemes and contrast.
---

# 自定义属性

主题 `material` 是一组 CSS自定义属性:每一个 材料 3 个颜色角色, 命名为 `--mtrl-sys-color-<role>`. `primary`, `on-primary`, `primary-container`,表面,轮廓和其余部分都是M3定义的角色,组件从它们中取出颜色。改变主题会改变这些属性,而不会改变其他属性,所以不需要JavaScript,也不需要重建,它也会到达网络组件,因为自定义属性继承到阴影根.

基线宣布M3的45个角色为"轻而暗",每个主题都设定为自己的调色板. [样式 › 颜色](/styles/color/) 显示所有,在每一个已发送的主题中。

## The baseline

底样式表每页装入一次, 持有 M3 的基准主题( 初级) `#6750A4`继续 `:root`,带有形状和状态符号。类型尺度是 `material/styles/typography`:

```typescript
import 'material/styles/base';
import 'material/styles/typography';
```

由于没有其他的,整个页面都按照系统所偏好使用基线,光线或暗线.

选择应用程序的一个基准条目 :

| 条目 | 使用时 |
|-------|----------|
| `material/styles/base` | 使用工厂或页面级别 `data-ripple`; 包括全球光- DOM 连锁规则 |
| `material/styles/base-elements` | 使用元素或框架适配器,保留重置和系统对比响应,而不使用全球连带规则 |
| `material/styles/base-lite` | 使用省略重置和对比模式的元素页面 |

`base-elements` 保持基线光/暗的主题、颜色、形状和打字面符号、重置、级联层顺序以及 `prefers-contrast: more` 响应。每个自定义元素已经将其波纹规则带入了阴影根。在一个 Bun-minized 捆绑(gzip 级 9)中,其CSS为293 B gzip (970 B 生) ,小于 `base`明确 `data-theme-contrast` 属性仍然需要 `material/styles/contrast`. `base-lite` 保留主题,符号,体主题和减动开关,但不能有对比模式.

基座只持有三个体中符号,页面文本读取("活"字:"活"字为"活"字.`--mtrl-sys-typescale-body-medium-font`, `-font-size` 和 `-line-height`。当页面使用类型类或文本工具、依赖标题和段落样式或读取一个时,导入打印样式表 `--mtrl-sys-typescale-*` 以自定义的 CSS 表示。 `.mtrl-headline-small` 元素保持正体字体大小,并 a `var(--mtrl-sys-typescale-*)` 计算值时,没有倒计时无效。

打印样式表必须在底部后加载: 两种样式 `h1` 到 `h6` 和 `p`。然后是胜利。导入会处理它,因为模块首先导入基数。如果组合器将两者分割成不同的块,则确保组合器的CSS负载首先:导入命令不是每个组合器的CNS命令。 `<link>` 标签, 设置 `dist/styles/typography.css` 之后 `dist/styles/base.css`.

此 `material/styles/typography` JavaScript 条目导入完整基数,因此它删除 `base-elements` 保存。要保留带有打字功能的较小的基数,请为独立者服务 `dist/styles/typography.css` 以您选择的 CSS 为基础。

## Another theme

主题是一个再导入一个,它适用于元素名称的任意位置 `data-theme`. `data-theme-mode="dark"` 在同一元素上,它会变成它黑暗的角色:

```typescript
import 'material/themes/vibrant';

document.documentElement.dataset.theme = 'vibrant';
document.documentElement.dataset.themeMode = 'dark';
```

属性工作于任意元素, 不仅仅是 `<html>`。角色是自定义属性,因此元素内部的一切都取出主题,其余的页面保留自己的功能。一个预览面板、一个侧边栏或一个暗页头可以每个都有主题:

```html
<header data-theme="vibrant" data-theme-mode="dark">
  <m-button variant="filled">Sign in</m-button>
</header>
<main>…</main>
```

`data-theme-mode` 属于具有 `data-theme`: 将两个角色一起宣布为暗中角色。 主题文件不是在级联层,而基底样式是相上,所以主题胜过基线,不管样式表的加载顺序是什么 。

## Dark mode

基准遵循该系统: `material/styles/base` 将黑暗的角色设定在 `:root` 下级 `@media (prefers-color-scheme: dark)`。一个命名的主题不会。一次 `data-theme` 设定,其轻重角色将一直应用到 `data-theme-mode="dark"` 问黑暗的,包括 `data-theme="baseline"`,这就是一个应用程序如何在暗系统中提供光线设置。要跟随系统,要用另一个主题,请保持属性与媒体查询同步:

```typescript
const dark = matchMedia('(prefers-color-scheme: dark)');
const root = document.documentElement;

const follow = () => { root.dataset.themeMode = dark.matches ? 'dark' : 'light'; };
follow();
dark.addEventListener('change', follow);
```

删除 `data-theme` 返回页面到基线和系统模式。

## The shipped themes

每个主题都是自己的条目 `material/themes/<name>`,所以一个应用程序只装入它使用的应用程序。

- **M3的图案变种.** `neutral`, `vibrant`, `expressive`, `fidelity`, `content`,
  `monochrome`, `rainbow` 和 `fruit-salad` are M3's dynamic-scheme variants, generated with
  Google 的从基线种子取出颜色库,基线是第九个,即Tonal Spot。
  仅作为自己的条目存在,从未在完整样式表中存在。
- **高对比度。** `highcontrast` M3的高相接子方案从基线种子,
  7:1 或更多。 底部样式表和每个主题也都遵循
  操作系统 `prefers-contrast: more`。明确设定对比,与
  `data-theme-contrast="medium"` 或 `"high"`导入 `material/styles/contrast` 和
  `material/themes/<name>-contrast` 主题旁边

整张风格表, `material/styles`,已包含基线和高对比度,因此,只有方案变量需要导入。明确对比度仍然是单独的 `contrast` 和 `<name>-contrast` stylesheets.

### Theme origins

`material/core/theme` 出口 `BASELINE_SEED` (`'#6750a4'`), `THEME_ORIGINS`, `BuiltInThemeName` 和只读来源类型(`ThemeOrigin`, `GeneratedThemeOrigin`, `BaselineThemeOrigin`, `AuthoredThemeOrigin`, `ThemeOriginVariant`),描述10个内置主题中每个主题的标准调色板是如何形成的:

```typescript
import { BASELINE_SEED, THEME_ORIGINS, type BuiltInThemeName } from 'material/core/theme';

const origin = THEME_ORIGINS['vibrant' as BuiltInThemeName];
// { kind: 'generated', seed: '#6750a4', variant: 'vibrant', contrast: 0 }
```

每张唱片都使用三种形状之一:

- **`generated`:** 携带 `seed`, `variant`发电机的标称 `contrast` 投入(`0` 备忘
  标准, `1` 备忘 `highcontrast`),以及任何额外项目 `secondary` 或 `tertiary` seed.
- **`baseline`:** `{ kind: 'baseline', seed: '#6750a4', variant: 'tonal-spot', contrast: 0 }` —
  记录其记录的种子关联,同时其标准调色板按公布时保持
  tokens.
- **`authored`:** 专为手写主题保留,带有有文件可查的来源 `seed` 或 `null`,
  使用 `variant: null` 和 `contrast: null` 而不是发明未经验证的秘方。

现有的调色板值和主题选择没有改变,用户对比偏好不会改变这些记录。这是出处数据,不是主动主题检测器,也不是每个调色板可以从记录中重生的保证。常数是靠着这个的。 `material/core/theme` (不是根或 ) (没有根或 `material/core`),以及 `THEME_ORIGINS` 记录被冻结,在未使用时可以摇动树木。

## Contrast

每个主题都支持三个相对的级别. `data-theme-contrast="standard"`, `"medium"` 或 `"high"` 与“E”和“E”的相同元素 `data-theme` 和 `data-theme-mode`:

```html
<html data-theme="vibrant" data-theme-mode="dark" data-theme-contrast="high">
```

属性是选择入内。完整样式表包括它;选择性样式添加 `material/styles/contrast` 基准,和 `material/themes/<name>-contrast` 。没有导入属性,则不改变颜色。操作系统的偏好不需要导入。

```typescript
import 'material/styles/base';
import 'material/styles/contrast';
import 'material/themes/vibrant';
import 'material/themes/vibrant-contrast';
```

如何选择关卡 :

- **没有属性,** `prefers-contrast: more` 在每个主题上选择高对比度
  元素独立。
- **明确 `standard` 选择退出** 有关该要素; `medium` 也超越了偏好。
- **设置不会继承一个嵌入主题 。** 装入 `data-theme-contrast` 自动调试
  与每个元素相同 `data-theme`选择出在根上并不
  选择一个没有嵌入式主题 `data-theme-contrast="standard"` 自己来的
- **其内容是:** 这就是我们所要面对的 `data-theme`,或
  当页面没有时, 根 `data-theme`。在任何其他要素上,它无所作为:
  继承其主题祖先的等级。

默认基线支持设置,而不包含 `data-theme`。关于这个无主题根,标准与更高对比都遵循系统的颜色方案, `.dark-theme`,而忽略 `data-theme-mode`.

水平的得出方式:

- 中高使用M3的对比度为0.5和1.0.
- 手写的主题用Tonal Spot从他们的有记录的种子中得出,倒下
  保持其轻度的二级和三级色调和铬
- 中立调色板来自种子,而标准颜色不变.
- 成功、警告和信息与主题的初级相协调,与M3自定义颜色相协调
  对比曲线;它们的文本对在标准与中对比时至少达到4.5:1,以及
  7:1 高对比度。 [状态颜色](#status-colours) 固定基线灯的覆盖。
- 此 `highcontrast` 主题本身是一个主题,支持所有三个设置。

导入 `material/styles/contrast` 之后 `material/styles/base`,如同打字样式表:选入工作表共享底级联层,因此它们内部的顺序很重要。对比度的颜色并不取决于它。一个明确的级别是一个比标准规则更具体的选择者,以及 `prefers-contrast: more` 由维基百科中的相关条目: 维基百科 - 维基百库中相关的原始文献: 维基语录 `:not([data-theme-contrast])`,因此任一负载顺序都会解决相同的颜色。

### Status colours

已运出的主题和运行时间方案协调 `success`, `warning` 和 `info` 以主题为主色调。它们解决了每个状态及其 `on-*` colour with M3 [custom-colour](https://m3.material.io/styles/color/advanced/define-new-colors) 对比曲线。这些文本对至少达到 **4.5:1** 标准对比和中对比,至少 **7:1** 以光和暗两种模式,在高对比度下。

用于固定在 `baseline` 光学方案,这些在主题样式之后的覆盖保留了之前的未协调状态值 :

```css
:root {
  --mtrl-sys-color-success: rgb(0, 108, 78);
  --mtrl-sys-color-warning: rgb(151, 72, 0);
  --mtrl-sys-color-info: rgb(0, 97, 164);
}
```

## Runtime colour

对于应用程序运行时选择的颜色, 使用 `material/theme`。它从种子生成一个方案,并写入与主题样式表相同的色彩作用自定义属性。这是运行时对应的 [材料颜色系统](https://m3.material.io/styles/color/system/overview)。不需要额外的色彩图书依赖。

```typescript
import { createScheme, applyScheme } from 'material/theme';

const runtimeScheme = createScheme('#006a6a');
applyScheme(runtimeScheme);
```

`createScheme(seed, options)` 接受六分弦、 ARGB 整数或 `Hct` 选项如下:

| 选项 | 数值 | 默认值 |
|--------|--------|---------|
| `variant` | 下表的工厂 | `tonalSpot` |
| `mode` | `'light'` 或 `'dark'` | `'light'` |
| `contrast` | 连续数从 `-1` (减少)改为: `1` (高; ) `0` 标准,以及 `0.5` 介质 | `0` |

`applyScheme(scheme, target, { prefix })` 写入生成的角色,包括统一状态颜色,并在线于 `target`默认为 `document.documentElement` 编辑 `mtrl` 前缀。通过一个区域或另一个容器作为 `target` 以将方案范围扩展至其子树;自定义属性也到达了网络组件的阴影根。对于自定义的 Sass前缀, 传递与 `{ prefix: 'your-prefix' }`.

### Variant factories and names

这九家工厂是来自 `material/theme`,所以未使用的工厂可以被树震动。 `variant`,例如, `createScheme('#984061', { variant: expressive })` 导入后 `expressive` 从那个入口。

| 工厂 | 字符串名称 |
|---------|-------------|
| `tonalSpot` | `'tonal-spot'` |
| `vibrant` | `'vibrant'` |
| `expressive` | `'expressive'` |
| `fidelity` | `'fidelity'` |
| `content` | `'content'` |
| `neutral` | `'neutral'` |
| `monochrome` | `'monochrome'` |
| `rainbow` | `'rainbow'` |
| `fruitSalad` | `'fruit-salad'` |

字符串名称是 `ThemeVariant` 类型。当一个控制器提供一个名称而不是一个工厂时, `material/theme/variants` 提供 `createSchemeByName` 具有相同种子、模式和对比选项:

```typescript
import { createSchemeByName } from 'material/theme/variants';

const namedScheme = createSchemeByName('#6750a4', {
  variant: 'vibrant',
  mode: 'dark',
  contrast: 0.5,
});
applyScheme(namedScheme);
```

### Colour from an image

`sourceColorFromImage` 是从 `material/theme/image`返回时返回 `Promise<Hct>` 在对图像的颜色进行定量和打分后, 将图像通过已装入或完成的图像 `decode()`,带有像素,浏览器可以通过画布读取:

```typescript
import { sourceColorFromImage } from 'material/theme/image';

async function applyImageTheme(image: HTMLImageElement, target: Element) {
  const imageSeed = await sourceColorFromImage(image);
  applyScheme(createScheme(imageSeed), target);
}
```

图像处理代码只有在应用程序导入该条目时才被加载.

### Opt into the 2025 colour specification

`material/theme` keeps the 2021 colour specification. For the 2025 implementation, import `material/theme/2025` 并传 `spec: '2025'` 成员名单 `createScheme`:

```typescript
import * as theme2025 from 'material/theme/2025';

const updatedScheme = theme2025.createScheme('#6750a4', {
  variant: theme2025.expressive,
  mode: 'dark',
  spec: '2025',
});
theme2025.applyScheme(updatedScheme);
```

输入接受 `spec: '2021' | '2025'` 两者 `createScheme` 和 `createSchemeByName`。 弃权 `spec`,或通过 `'2021'`,保留了2021个颜色;仅导入会改变无颜色。四个变体支持2025: `tonalSpot`, `vibrant`, `expressive` 和 `neutral`. `fidelity`, `content` 和 `monochrome` 回到2021年,即使当 `'2025'` 请。

2025年的执行仍然落后于其单独条目:它补充说 **0 B** 仅导入的应用程序 `material/theme`.

## Your own theme

### From a seed colour

对于浏览器时的颜色生成, 使用 [运行时颜色](#runtime-colour) 上方。这里的下层路由在构建时生成一个命名的主题样式表时有用。

M3 builds a whole scheme from one colour. Google's [material-color-utilities](https://github.com/material-foundation/material-color-utilities) 进行色彩科学,以及 `schemeToTokens` 从 `material/core/theme` 将光明和黑暗的图谋变成 `material`的自定义属性。这是函数 `material`自己的主题是用它生成的,所以您这样制作的主题就完全宣告了一个运出的主题的用途。它使用角色名kebab- case或骆驼Case,如果一个角色缺失或不是 `#rrggbb` colour.

以您所选的名称安装主题的函数 :

```typescript
import { schemeToTokens, type SchemeRoles } from 'material/core/theme';

function installTheme(name: string, light: SchemeRoles, dark: SchemeRoles) {
  const tokens = schemeToTokens({ light, dark });
  const block = (declarations: Record<string, string>) =>
    Object.entries(declarations).map(([property, value]) => `${property}: ${value};`).join(' ');
  const style = document.createElement('style');
  style.textContent = `[data-theme="${name}"] { ${block(tokens.light)} }
[data-theme="${name}"][data-theme-mode="dark"] { ${block(tokens.dark)} }`;
  document.head.append(style);
}
```

此构建时速图使用 `@material/material-color-utilities` 成为你的应用的依赖性( )`npm install @material/material-color-utilities`运行时间 `material/theme` API 上方不需要额外的软件包 :

```typescript fragment
import { argbFromHex, hexFromArgb, Hct, SchemeTonalSpot, type DynamicScheme } from '@material/material-color-utilities';
import { THEME_ROLES } from 'material/core/theme';

// A scheme's colour for each role material sets; the library names them in camelCase
const roles = (scheme: DynamicScheme) => Object.fromEntries(THEME_ROLES.map((role) => {
  const getter = role.replace(/-(\w)/g, (_, letter: string) => letter.toUpperCase()) as keyof DynamicScheme;
  return [role, hexFromArgb(scheme[getter] as number)];
}));

const seed = Hct.fromInt(argbFromHex('#0b57d0'));
installTheme('brand', roles(new SchemeTonalSpot(seed, false, 0)), roles(new SchemeTonalSpot(seed, true, 0)));
document.documentElement.dataset.theme = 'brand';
```

`SchemeVibrant`, `SchemeExpressive` 和其他变体采用相同的参数,最后一个是对比度: `1` 给出高相近的图案。同样的符号可以写入一个 `.css` 以文件代替构建时间。

### By hand

一个主题只是CSS,所以你可以写一个。您从页面中忽略了继承的角色,所以一个品牌色彩可以只改变主家族,并保持基线的表面:

```css
[data-theme="brand"] {
  --mtrl-sys-color-primary: #0b57d0;
  --mtrl-sys-color-on-primary: #ffffff;
  --mtrl-sys-color-primary-container: #d8e2ff;
  --mtrl-sys-color-on-primary-container: #001a41;
}

[data-theme="brand"][data-theme-mode="dark"] {
  --mtrl-sys-color-primary: #adc6ff;
  --mtrl-sys-color-on-primary: #002e69;
  --mtrl-sys-color-primary-container: #004494;
  --mtrl-sys-color-on-primary-container: #d8e2ff;
}
```

将每对的对比值保持在4.5:1或以上,就像所发运的主题一样;从一个通体调色板中取出音符,就像种子路线一样,免费得到.

## Colour with transparency

一种有色或半透明的角色是 `color-mix`,作为 `material`自己的风格做:

```css
.selected-row {
  background: color-mix(in srgb, var(--mtrl-sys-color-primary) 12%, transparent);
}
```

此 `--mtrl-sys-color-<role>-rgb` 双胞胎,写给 `rgba(var(…), a)`,于0.10被删除。 `rgba(var(--mtrl-sys-color-primary-rgb), 0.12)` 成为上面的规则, α作为百分比。

## The other tokens

`material/styles/typography`,随基数导入,将类型尺度放在 `:root`。基部保持形状和状态,身体中度的大小符号:

- **类型尺度 :** `--mtrl-sys-typescale-<role>-font`, `-font-size`, `-line-height`,
  `-letter-spacing` 和 `-font-weight` 每一个角色来自 `display-large` 到 `label-small`.
  字体来自两个面孔, `--mtrl-ref-typeface-brand` (播放、标题、标题)和
  `--mtrl-ref-typeface-plain` (体,标签)。类型级(`.mtrl-body-large`和
  文档的标题和段落读取,所以一个面孔设置在 `:root` 到达他们所有的地方。
- **形状 :** `--mtrl-sys-shape-corner-<step>`,从 `none` (0) through `small` (8px),
  `medium` (12px) and `extra-large` (28px) to `full`.
- **状态层 :** `--mtrl-sys-state-hover-state-layer-opacity` (0.08), and the `focus`,
  `pressed` 和 `dragged` opacities.

```css
:root {
  --mtrl-ref-typeface-brand: "Google Sans", "Roboto", sans-serif;
}

.promo-card {
  border-radius: var(--mtrl-sys-shape-corner-extra-large);
  font: var(--mtrl-sys-typescale-title-large-font-weight) var(--mtrl-sys-typescale-title-large-font-size) / var(--mtrl-sys-typescale-title-large-line-height) var(--mtrl-sys-typescale-title-large-font);
}
```

组件也读取了打字机和转角的台阶,以M3的值为倒数,所以设定了品牌取出或转角. `:root`,或者在页面的一部份, 到达那里的每一部分:工厂和网络组件。

```css
.compact-app {
  --mtrl-ref-typeface-plain: "Inter", sans-serif;
  --mtrl-sys-shape-corner-medium: 6px;
}
```

在预建的样式表中,组件类型大小,权重和状态层的不透明度会固定在M3的值上,少数组件仍然会画出自己的角(对话框,工具提示,菜单). [样式 › 排版](/styles/typography/) 显示整个类型尺度。

### Typography role fallbacks

编译应用程序 `material`萨斯源可以选择加入 `$typescale-tokens: true` 因此,组件文本消耗 `--mtrl-sys-typescale-<role>-*` 用于自定义属性 `font`, `font-size`, `line-height`, `letter-spacing` 和 `font-weight`。每个属性保留其作为倒置值的现有值,角色字体通过 `--mtrl-ref-typeface-brand` 或 `--mtrl-ref-typeface-plain` 向汇编的家庭:

```scss
@use "material/src/styles/config" with ($typescale-tokens: true);
@use "material/src/styles/main";
```

将应用程序样式表与 Dart Sass 和 编辑 `node_modules` 载入路径 :

```sh
sass --load-path=node_modules app.scss app.css
```

仅覆盖应用程序想要自定义的角色属性 :

```css
.application {
  --mtrl-sys-typescale-label-large-font-size: 18px;
  --mtrl-sys-typescale-label-large-font-weight: 600;
}
```

- **默认配置文件被保存 :** `$typescale-tokens` 默认为 `false`; 省略或通过
  `false` 保存现有的 CSS,没有重复的预建样式表家族。
  预建样式、 正常框架适配器条目和默认内置服务器渲染保留其
  当前简介。
- **部分超常和CSS级联:** 不需要完整的符号表。缺少属性
  ,而错误的 CSS 类型的值则遵循正常 CSS 无效值行为。
  角色字体在解决后继承给祖先的值 – 设置角色
  字体,在更改参考面时。
- **组件细节 :** 徽章文本在大小、行高和重度属性时进行消耗
  隐藏文本和点保持零字体大小; 按钮组预升级项目使用相同的大小角色
  以示他们的升级按钮。
- **自定义元素 :** 编译匹配的升级前 CSS( Q)`material/src/styles/preupgrade`和
  阴影样式键( 实验性) `material/src/styles/element-styles`; 参见
  [Web 组件](web-components.md#application-compiled-element-styles).

## Sass configuration

以至于那些像泰尔温德的公用物品, [尾风 CSS](tailwind.md).

`material/src/styles/config` 是一个共享配置网关, 发送零 CSS。在汇编中导入任何 Sass 材料之前配置一次( NAME OF TRANSLATORS) 。`themes/*`, `main`, `elements`, `preupgrade`, `element-styles`;或选择性工作表);随后的条目通过平面继承选择 `@use` 没有其他 `with (...)` 条款:

```scss
@use "material/src/styles/config" with (
  $contrast-emit: preference,
  $tag-prefix: "app",
  $direction-arms: true
);
@use "material/src/styles/themes/vibrant";
@use "material/src/styles/main";
@use "material/src/styles/elements";
```

| 开关 | 默认值 | 记录的行为 |
|--------|---------|---------------------|
| `$contrast-emit` | `all` | 选择 `all`, `explicit`, `preference` 或 `none` 对比规则排放。 |
| `$prefix` | `"mtrl"` | 设置每个类和符号的前缀。 `"m"` 发射 `.m-*` 和 `--m-*` 只;在 JavaScript 中设置相同的前缀,请参见 [The `m-` prefix](stylesheets.md#the-m--prefix). |
| `$tag-prefix` | `"m"` | 设置未定义自定义元素规则的标记前缀。 |
| `$direction-arms` | `false` | 真相发生时,会向一个捆绑者的CSS管道发射物理方向臂. |
| `$typescale-tokens` | `false` | 启用上面的应用程序打字配置 。 |
| `$spring-tokens` | `false` | 武器是弹簧活性信号的通道,通过 `motion.spring-tokens` (下正显. |

选择配置会保留已有的输出,而仅加载网关不会添加 CSS 。 两种符号标记都是布尔的 。 符号地图不是一个支持的公用配置表层( 使用 CSS 定制属性来表示符号值 。 配置在依赖性加载后, 或将网关和后置条目都配置为 。 `with (...)`,生成 Sass 标准已装入错误。独立直接对比(`material/src/styles/themes` 或 `material/src/styles/main`)和标记前缀(`material/src/styles/elements`) 配置在独立使用时仍然支持。

与 `$spring-tokens: true` 在入口上, `@use "material/src/styles/motion"` 和 `@include motion.spring-tokens` 程序想要默认的 13 个字 `--mtrl-sys-motion-spring-*` 属性,来自库运动映射图,组件 CSS 将其读取为今天的字面值倒置。加载 `motion` 单是释放出什么,而未设置开关则保持已发送的 CSS 不变。调度组件状态的 JavaScript 保留了四升的最后期限,所以比这些界限长一圈的泉被切出。

## Token catalogue

`material/tokens/catalogue.json` 和 `material/tokens/catalogue.schema.json` (包装在 `dist/tokens/catalogue.json` 和 `dist/tokens/catalogue.schema.json`)提供可选的静态 JSON 描述所安装的建筑的自定义属性映射和校验状态. 解析构建工具而非深入的公用软件包条目 `dist`:

```typescript fragment
import { readFileSync } from 'node:fs';

const path = Bun.resolveSync('material/tokens/catalogue.json', process.cwd());
const catalogue = JSON.parse(readFileSync(path, 'utf8'));
const verified = catalogue.tokens.filter((row: { verification: string }) => row.verification === 'verified');
```

组合文档使用 schema 版本 **2** (`schemaVersion: 2`)和记录 `catalogueRevision`, `packageVersion`, `sourceCommit`, `inputsDigest`, `emissionsDigest`, 根数 `reasons` 传说,保留 `sources` 分类账, `tokens` 列和 `gaps`。每个符号行都带有其 `cssName`, 材料 `m3Id` 并证明, `family`, `group`, `verification` 状态, `reason` 代码和 `source` 参考文献 :

```json
{
  "cssName": "--mtrl-sys-shape-corner-large",
  "m3Id": null,
  "family": "system",
  "group": "shape",
  "verification": "verified",
  "reason": "shape-step-dp",
  "source": "m3-shape-scale"
}
```

- **仅限建工具数据 :** 没有运行时代码或样式表导入目录,因此它添加 `0 B`
  以切入到任何 JavaScript 或 CSS 导入中,除非应用程序明确捆绑它。
- **核查说明:** `verified` 需要保留材料来源证据,匹配已排放
  覆盖每个排放环境的CSS, 以及经过浏览器的断言; `unverified` 保留其
  通过根解析理由代码 `reasons` 传奇; `not-applicable` 识别
  库-内部属性; `gaps` 名单中没有任何候选人被故意拒绝。
  状态是一毛线组件符合性证书,准确的颜色值不是
  普遍核实只是因为语义角色背景被记录下来.
- **倾斜的公众投影:** 详细的排放背景、完整的消费者归属和
  引用的文献是作为CI审查文物生成的,而不是在公共包件中发运。
  阅读数比硬编码集成数要多。

## Density

`--mtrl-density` 是一个继承的自定义整数属性。将其设置在一个容器上,从 `0` 违约情况降至 `-5`,以压缩其中的组件,包括网络组件:

```css
.dense-panel {
  --mtrl-density: -2;
}
```

班级 `.mtrl-density--1` 结束 `.mtrl-density--5` 用于这些负值的快捷键。例如, `class="mtrl-density--2"` 套装 `--mtrl-density: -2` 有关元素。

每个负步骤都通过下列方法降低参与集装箱的高度: **4px**。在组件自己的下层之前。按钮、图标按钮、按钮组合、列表、抽屉、文本字段和选择的顺序都遵循比例。类型和图标大小保持不变。在默认布局中使用至少48×48 CSS px的触摸目标。

交互列表行和页面列表框选项可以将目标位于48 CSS px 下方 `-3` 结束 `-5`,则将单行行的 CSS px 降至36。提供这些级别作为选择输入,并提供返回的可访问控制 `0`。将控制至少保留在48×48 CSS px。一个完全可操作的目标24×24 CSS px平方符合 [WCAG 2.5.8 size requirement](https://www.w3.org/TR/WCAG22/#target-size-minimum)。独立列表框弹出可以保持其48 CSS px 最小选项高度。请参见 [Material 3 density guidance](https://m3.material.io/foundations/layout/grids-spacing/density).

固定地平面接头 `--mtrl-density: 0` 。因此,宽页密度不会缩小其中的控制。卡片、工具提示和 FAB 不会读取密度属性。