---
created: 2026-09-21
updated: 2026-11-30
status: published
---

# 轮播图

木马显示一系列在屏幕上和屏幕上滚动的物品,随着它们移动和安放而改变大小:艺术品、相片、有特色的条目,浏览而不是全文阅读。 M3有五个布局: **multi-browse**, **未装入**, **英雄 , 英雄 , ( 英雄 )**,
**中相线英雄** 和 **full-screen**。参见 [M3 carousel guidelines](https://m3.material.io/components/carousel/overview).

## 用法

木马可以填满它给定的高度,没有自己的高度:在木马上或容器上放上一个. `change` 与火 `value` 的索引,如 `getValue()` 返回时,返回。

```example
carousel:
  ariaLabel: Places to explore
  slides:
    - { image: /assets/playground/landscape-1.svg, alt: Hills under a pale sky, title: Highlands }
    - { image: /assets/playground/landscape-2.svg, alt: Cliffs over the sea, title: Coast }
    - { image: /assets/playground/landscape-3.svg, alt: Dunes at noon, title: Desert }
  on change: showSlide(value)
```

## 示例

### Hero, with a call to action

`variant` 选择布局。 `hero` 显示一个大项和一瞥下个; `hero-center` 把它放在两个小的中间 `itemWidth` 是一个大项的首选宽度,在主角中设置最大宽度。幻灯片 `buttonText` 和 `buttonUrl` 添加链接。

```example
carousel:
  variant: hero
  itemWidth: 480
  ariaLabel: Collections
  slides:
    - { image: /assets/playground/landscape-4.svg, alt: A forest path, title: Spring collection, description: Out now, buttonText: Browse, buttonUrl: /collections/spring }
    - { image: /assets/playground/landscape-5.svg, alt: A lake at dawn, title: Lakeside }
```

### Uncontained

物品保持一码并跑出后端边缘,列表会自由滚动,而不在物品上安放.

```example
carousel:
  variant: uncontained
  itemWidth: 240
  ariaLabel: Recent photos
  slides:
    - { image: /assets/playground/landscape-1.svg, alt: Hills under a pale sky }
    - { image: /assets/playground/landscape-2.svg, alt: Cliffs over the sea }
    - { image: /assets/playground/landscape-3.svg, alt: Dunes at noon }
```

`multi-browse`,默认值,显示的容器至少是一个大,一个中,一个小项目,以及更大的项目。 `full-screen` 显示一个边缘到边缘的项目,并垂直滚动。布局遵循了 Compose 的密钥行:每个项目的大小和位置来自滚动相偏。在厂房中,幻灯片的大小 `content` (一个元素或标记)替换图像和文本,以及 `next()`, `prev()` 和 `goTo(index)` 移动自动机。

幻灯片 `image` 可能用下列方式表示文件的内在大小: `width` 和 `height`,以像素表示。浏览器在图像到达之前保留了该比例的框,因此旋转木马不会作为文件载荷跳出。 `loading` 选择文件获取时:打开旋转木马的幻灯片是 `"eager"`,以后的每一个 `"lazy"`,幻灯片也可以覆盖。 `decoding` 将同名的提示传递到图像中。所有四个都可选。

## API

<!-- API: generated from mtrl's types and <m-carousel>'s spec in a later step. Until then these
tables are hand-written: keep them in line with the code, and add no prose restating them. -->

### 选项

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `variant` | `'multi-browse' \| 'uncontained' \| 'hero' \| 'hero-center' \| 'full-screen'` | `'multi-browse'` | 版式 |
| `slides` | `CarouselSlide[]` | `[]` | 这些项目 |
| `itemWidth` | `number` | `280` | 大型项目以像素表示的宽度; 英雄布局的最大值 |
| `gap` | `number` | `8`, `16` 用于全屏 | 像素中项目之间的间距 |
| `padding` | `number` | `16`, `0` 用于全屏 | 容器边缘与物品之间的空格 |
| `cornerRadius` | `number` | `28` | 以像素表示的物件角半径 |
| `snap` | `boolean` | `true`, `false` 用于未装入的 | 滚动是否在项目上结算 |
| `initialSlide` | `number` | `0` | 首选项目 |
| `minSmallItemWidth` / `maxSmallItemWidth` | `number` | `40` / `56` | 小型项目的宽度范围 |
| `ariaLabel` | `string` | `'Carousel'` | 旋转木马的名字可以读取 |
| `class` | `string` | `undefined` | 补充CSS类 |
| `prefix` | `string` | `'mtrl'` | CSS 类名称的前缀 |

#### Slides

| 外地 | 类型 | 说明 |
|-------|------|-------------|
| `image` | `string` | 图像 URL |
| `alt` | `string` | 图像的备选案文; `title` 没有它, `''` 用于装饰图像 |
| `width` / `height` | `number` | 图像的内在大小, 以像素为单位 |
| `loading` | `'eager' \| 'lazy'` | `'eager'` 第一次幻灯片, `'lazy'` 给其他任何人 |
| `decoding` | `'sync' \| 'async' \| 'auto'` | 传到 `<img>` |
| `title` / `description` | `string` | 图像上的文字 |
| `buttonText` / `buttonUrl` | `string` | 呼叫对行动链接 |
| `content` | `HTMLElement \| string` | 应用软件本身的内容, 而不是图像和文本 |

### 方法

| 方法 | 返回值 | 说明 |
|--------|---------|-------------|
| `next()` / `prev()` | `CarouselComponent` | 下一个或上一个项目, 止于结尾 |
| `goTo(index)` | `CarouselComponent` | 卷到一个项目,除非 减少的动作开始 |
| `getCurrentSlide()` | `number` | 协调人职位中的项目 |
| `getVariant()` | `CarouselVariant` | 版式 |
| `addSlide(slide, index?)` / `removeSlide(index)` | `CarouselComponent` | 添加或删除项目 |
| `addSlides(slides, index?)` | `CarouselComponent` | 添加多个有一幅布局的项目; 结尾没有索引。 from 3. 17 |
| `slides.updateSlide(index, slide)` | `SlidesAPI` | 替换项目内容到位 |
| `slides.getSlide(index)` / `slides.getCount()` / `slides.getElements()` | `CarouselSlide \| null` / `number` / `HTMLElement[]` | 读取项目 |
| `on(event, handler)` / `off(event, handler)` | `CarouselComponent` | 活动 |
| `addClass(...classes)` | `CarouselComponent` | 将类添加到根 |
| `destroy()` | `void` | 移除旋转木马、其观察者和听众 |

### 事件

| 事件 | 有效载荷 | 说明 |
|-------|---------|-------------|
| `change` | `{ value }` | 另一项目已解决到联络职位; `value` 其指数。 `goTo()` 仅报告目的地 |

网络组件的 `change` 携带 `{ value }` too.

## 无障碍

测量值 [M3的旋转木马无障碍指南](https://m3.material.io/components/carousel/accessibility), read 2026-12-04.

<!-- accessibility -->

## 样式设置

组件写 `--mtrl-carousel-corner` 根部,角半径,和 `--mtrl-carousel-fade` 上,从大到小的 1 ,文本会以小的 来覆盖,它也会写每个项目的 `transform` 和 `clip-path` 滚动时:不要从 CSS 设置它们。 根还带有一个修改符的布局,例如 : `mtrl-carousel--hero`,样式表不作样式。

```css
.mtrl-carousel { }
.mtrl-carousel--vertical, .mtrl-carousel--snap { }
.mtrl-carousel__scroller, .mtrl-carousel__track, .mtrl-carousel__item, .mtrl-carousel__image { }
.mtrl-carousel__content, .mtrl-carousel__title, .mtrl-carousel__description, .mtrl-carousel__button { }
```

## 尺寸规格

由作曲家 `CarouselDefaults`:

| 属性 | 值 |
|-----------|-------|
| 项之间的空格 | 8dp; 16dp全屏显示 |
| 集装箱垫装 | 16dp |
| 项目角 | 28dp |
| 小项 | 40 to 56dp wide |
| 锁定大小 | 集装箱外10dp |