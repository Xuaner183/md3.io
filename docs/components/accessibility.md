---
created: 2026-12-23
updated: 2026-12-23
status: draft
description: What material's components do for accessibility, what stays the app's, how it is checked and what is still open.
lead: Accessible by default where a component can be; honest about where it can't.
---

<!-- M3's rules on this page come from m3.material.io's foundations, read 2026-12-23 in the copy of the 2026-12-17
     revision: designing/structure, designing/flow, designing/elements, designing/color-contrast, writing/text-resizing,
     overview/assistive-technology. What the library does comes from a source review of material at 5d01eb882 on
     2026-12-23 (reading the code and its tests, not a new browser or screen reader run) and from material's
     ACCESSIBILITY.md. -->

# 无障碍

`material` 目标 [WCAG 2.2 Level AA](https://www.w3.org/TR/WCAG22/) **其组成部分**。页面是否与整体一致:内容、颜色、标题和如何将组件组合在一起是应用程序。此页面说明组件的处理、它们留给你的内容、检查方式以及仍然开放的内容。

M3的无障碍指导载于 [基金会](https://m3.material.io/foundations/designing/overview)。库用于每个组件的设计和互动。

## What the components do

### Names, roles and states

每个控制都具有平台所知道的角色,它建立在本地元素之上,因为本地元素有一个(无线电是本地的无线电输入 ) 。 检查、选择、扩展、残疾和需要的州都暴露在辅助技术中。

M3要求每个控件都有标签,标签中不要重复角色:"Search",而不是"Search按钮"("Search Butter").[要件](https://m3.material.io/foundations/designing/elements)。带有文本标签的控件由它命名。图标按钮没有文本,所以 **给它贴个标签**:

```typescript
import createIconButton from 'material/components/icon-button';
import 'material/styles/base';
import 'material/styles/icon-button';

const search = createIconButton({ icon: '<svg viewBox="0 0 24 24"><path d="M9.5 3a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13z"/></svg>', ariaLabel: 'Search' });
document.body.append(search.element);
```

一个被命名的控制器隐藏了它的装饰性SVG从辅助技术,并暴露出它的名称,角色和状态(英语:[WCAG 2.2, 4.1.2](https://www.w3.org/TR/WCAG22/#name-role-value)。文本字段将其支持文本和错误与输入联系起来,因此两者都与输入一起阅读([1.3.1](https://www.w3.org/TR/WCAG22/#info-and-relationships), [3.3.1](https://www.w3.org/TR/WCAG22/#error-identification), [3.3.2](https://www.w3.org/TR/WCAG22/#labels-or-instructions)错误的言语, 并说它所在的地, 是你的。

### Focus

焦点显示为二次颜色的3px环, 2px 超出控制范围; 菜单项目将其画入内部, 菜单将剪接它。它显示为键盘( )`:focus-visible`),不为一击.

M3要求对话打开时集中注意力,关闭时将打开的内容还给对话([流动](https://m3.material.io/foundations/designing/flow)。对话框、模式抽屉和底页和侧面工作表都这样做:焦点移动在内部,Tab和Shift+Tab留在开阔地表,逃出,焦点返回开阔地表。关闭地表会离开分页顺序。

### Keyboard

M3要求,每个任务都可以在没有鼠标的情况下完成,有Tab,箭头和常用的密钥([流动](https://m3.material.io/foundations/designing/flow)。标签在组件之间移动;在一个组内,一站和箭头在部分之间移动:

| 构成部分 | 密钥 |
|---|---|
| 工具栏 | 一站。箭头沿着工具栏“家园和尽头”移动到它的尽头。其中的文本字段保留了自己的箭头。 |
| 选项卡 | 左右, 以页面方向, 将已启用的标签包入。 Home and End 。 |
| 标签块 | 一组的一站。箭头会移动到芯片之间,并会移除动作,“家园和终点;进入或空间”动作。 |
| 分块按钮 | 左右相接于一页所取取取取取去而不用取取取取相. |
| 导航栏、铁路和抽屉 | 每个目的地都是一站。箭头会包住, 家和尽头跳出。 抽屉会打开并关闭左右部分 。 |
| 菜单 | 箭头,打出名字,"家园"和"结束","逃出"留下子菜单,"Tab"关闭. |
| 下拉选择框 | 焦点留在字段上。 箭头、 家、 结束和打字移动到启用的选项上。 输入或空格选择, 退出关闭 。 |
| 搜索和建议 | 箭头通过建议移动。输入选择或搜索、逃逸或关闭。 |
| 滑动器 | 跑道方向的箭头,上下页为大步道,出自"出自"出从"出自"入自"出自出自"出取自"出自:"出自"取自"出从来"出自"从"出自于"出自"去自"出自于出自"出"出自"起自"出自来"出自于来"出自自"出自自来"出取自于"出从"入"出自"自"出自去"出自""出自"来"出自来自"出自所出自"出道"出自"的"出自". |
| 摘取日期者 | 箭出日出周出,出出周出出出出出家出出出出后出出入入入取. |
| 时间选择器 | 拨号的箭头将数值相接, Enter 或 Space 选择 。 |
| 轮播图 | 箭指沿条道出出出出出一横道出出出. |
| 脚手架手柄 | 箭头会调整相框大小, 移动在更大的步子中。 家和结束到极限, Enter 崩溃并恢复 。 |
| 对话框、抽屉、床单 | 焦点在打开时留在里面, 越狱结束, 焦点返回 。 |

在显示时,可操作的小吃栏会被F8所接通;该应用可以选择另一个密钥或无.

### Announcements

小吃栏是状态信息:在读时不注意焦点([WCAG 2.2, 4.1.3](https://www.w3.org/TR/WCAG22/#status-messages)。文本字段的错误在出现时被宣布,并且是文本,而不仅仅是颜色([1.4.1](https://www.w3.org/TR/WCAG22/#use-of-color)。进度指标是一个带有其值的标签区域,没有数值,而不确定。进度并不是在每一个步骤上都读取:在您自己的信件中宣布什么是重要,例如已经做或失败。

### Targets

M3要求至少48×48dp的触摸目标,计算出围绕一个小图标的被贴([结构](https://m3.material.io/foundations/designing/structure)) 组件的目标可以大于它所绘制的目标:一个小图标按钮保留一个48px目标. 密度改变所绘制的东西,每步4px,并保留它所能绘制的目标; 密度改变一个目标,每步4平x; 密度改变目标,每步1平克; 密度改变所画的,每步4plx,每步4等; 大小变化,每步1分1平克;在目标可以绘制时,每步4分1平克,每步4正; 大小变化 大小变化,每个目标每步4平克; 大小变化。 [网格和间隔](grids-spacing.md#density) 拥有规则。

在细指针下,密集的菜单和选择行相隔36到38px,相距相近于M3的48dp;在触摸上,或者指针未知时,它们会保留48px.这是鼠标驱动的应用程序的取舍,一个应用程序可以选择出触摸目标到任何地方(鼠标驱动的).[网格和间隔](grids-spacing.md#density)).

### Contrast and preferences

M3要求4.5:1小文本,3:1大文本和图形,3:1在控件容器与它坐在一起的背景之间(例如:[颜色对比](https://m3.material.io/foundations/designing/color-contrast)),主题的颜色对在光和暗的4.5:1,高对比的7:1测试。一个页面在组件(一幅图像、一幅自定义的颜色、一层)后面放什么,会改变真实对比:在页面上检查它。

- **高对比度。** `data-theme-contrast="medium"` 或 `"high"` 根部选择一个对比;没有它,
  `prefers-contrast: more` 选择高。
- **超越色相.** 库的规则是,一个州将其颜色与另一个提示,一个检查标记或文本相配,以及
  控制保持可区分([WCAG 2.2, 1.4.1](https://www.w3.org/TR/WCAG22/#use-of-color), [1.4.11](https://www.w3.org/TR/WCAG22/#non-text-contrast)) ; 已经
  检查时使用高对比度和强制颜色。
- **被强迫的颜色。** 在 Windows 对比主题下( Name`forced-colors: active`与系统相配的组件
  颜色,并画出它们与它们之间的边缘,如果背景不再显示。
- **减取取取取.** 下 `prefers-reduced-motion` 移动被切下,而淡出可以留下;滚动和
  进步指示器的波也跟着它,结果和控件的状态没有动画不变.
  这是组件库自己的规则:WCAG的标准([2.3.3](https://www.w3.org/TR/WCAG22/#animation-from-interactions))是AAA, 超越( )
  目标AA,所以它不声称符合要求。

### Right-to-left

组件跟随最近的 `dir`镜像M3镜像 并保存它保存的 [Right-to-left](rtl.md) 详细情况。

### Before scripts run

服务器上配置的组件在脚本运行前被绘制和可读, 并设置其名称和角色, 并保持焦点和升级时的键入。 在此之前它无法操作: 窗体、 菜单或对话框需要其脚本。如果任务必须工作而不使用脚本,请给它一个本地链接或格式 。 [服务端渲染](server-rendering.md) 解释服务器发送什么。

## What stays the app's

组件不能知道页面,这些是你的:

- **页面的结构.** 标记和标题,正如M3所问
  ([结构](https://m3.material.io/foundations/designing/structure):一个 `main`,每个标签的区别
  导航区域,当有多个,一个 `h1` ,不跳过
  。脚手架上标出它的窗格,并将焦点从它隐藏的窗格上移出。
- **读取令.** 源顺序是屏幕阅读器读取的顺序,无论布局显示什么.
- **标签和图像。** 每个图标控件的标签, `alt` 包含信息的图像的文本,以及
  空的,一个空的 `alt` 用于装饰。卡片的图像没有 `alt` 被当成装饰
- **Words.** 错误,说明如何修复, 和消息,什么进步指标不能说。
- **添加的颜色,** 以及你们所舍弃的物料的对比。
- **Text at 200%.** M3 请求接口与文本工作两倍大
  ([文本调整大小](https://m3.material.io/foundations/writing/text-resizing)。类型比例表可以调整,但
  库中还没有对每个组件进行200%的一般检查(以下)。

## How it is checked

- **材料方面:** 键盘导航、焦点封装和返回,在Chrimium、Firefox和WebKit中;文本字段
  单位测试中的标签、描述和错误; Chromium 无障碍树中的名称和检查状态; 对比
  组合; 强制颜色; 减少运动; 右到左。
- **网站里有:** 每个组件的无障碍标签在浏览器中对照其记录的名称,角色进行检查,
  键,状态,焦点,目标和对比,在Chrimium,以及Firefox和WebKit中按需.
- **尚未确定:** 屏幕阅读器、切换访问、放大器和语音等结果。我们正在测试这些工具。
  自己,按任务来完成,并将发布我们在这里发现的 设备,软件及其版本;
  工作由我们自己进行测试,而不是与参与者一起进行的一项研究。
  [#2146](https://github.com/floor/material/issues/2146)。一个无障碍树显示名称和角色;它没有显示
  任务与屏幕阅读器配合。

## Known issues

- 带有分档动作的卡可以添加额外的分页站( Q)[#1847](https://github.com/floor/material/issues/1847)).
- 一个输入芯片去除目标比M3的48dp更窄:测试要求至少48px高但只宽34px
  ([#1343](https://github.com/floor/material/issues/1343)).
- 尚未对文本进行200%的常规检查, 长译标签, 以及扩展标签的触控和持有 。

报告无障碍问题,包括: **错误报告** 材料中 [问题模板](https://github.com/floor/material/issues/new/choose): 材料版本,组件,浏览器和OS,辅助技术及其版本,以及步骤。一个安全问题通过材料中的私人路线。 [SECURITY.md](https://github.com/floor/material/blob/main/SECURITY.md).

## Check an app

- 单用键盘通过每个任务: Tab, Shift+Tab, 箭头, Enter, Space, Escape.
- 注意焦点:总是可见,当某事关闭或消失时,永不丢失.
- 打开屏幕阅读器(VoiceOver,NVDA,TalkBack),并完成主要任务:打开,选择,修正出错,等待,撤销.
- 将页面缩放为200%, 将文本大小单提高至200% 。
- 切换到高对比度,一个Windows对比度主题并减少运动.
- 换为右相左相.