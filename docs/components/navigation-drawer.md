---
created: 2026-09-21
updated: 2026-11-30
status: published
---

# 导航抽屉

导航抽屉在一个边缘垂直列表中保存着应用程序的顶级目的地,并有分隔符、区域标签和可扩展的区块来将其分组。一个目的地是按钮,或者它拥有一个本地链接时的本地链接。 `href`. M3 has two: **标准**,在扩大窗口的布局中插入; **模式**,在一行后页上,用于紧凑和中度窗口。 [工作表](sheet.md);对于简短的行动清单,a [菜单](menu.md)。参见 [M3导航抽屉准则](https://m3.material.io/components/navigation-drawer/overview).

## 用法

`items` 目的地、分区(`type: 'divider'`)和分节标签(`type: 'section'`); `active` 标记当前目的地,并 a `badge` 正在跟踪文本,如未读的数 。 `activeIcon` 图标,选择目标时显示。 `selected-icon`.

```example
navigation-drawer:
  headline: Mail
  open: true
  items:
    - { id: inbox, label: Inbox, icon: inboxIcon, badge: '24', active: true }
    - { id: outbox, label: Outbox, icon: outboxIcon }
    - { type: divider }
    - { type: section, label: Labels }
    - { id: family, label: Family, icon: labelIcon }
```

## 示例

### Links and expandable sections

目的地为 `href` 是个真实的 `<a>`:它导航,可以在新的标签中打开,而当前标签带有 `aria-current="page"` ——服务器上接取的抽屉在客户端JavaScript负载之前会先暴露链接.

```example
navigation-drawer:
  open: true
  headline: Workspace
  items:
    - { id: home, label: Home, icon: homeIcon, href: /, active: true }
    - { id: projects, label: Projects, icon: inboxIcon, href: /components/ }
    - { id: settings, label: Settings, icon: settingsIcon, href: /styles/ }
```

带有 `items` 列表是一个可扩展的段落:其子是嵌入式目的地,标签旁的切夫龙按钮打开并关闭。如果点击标签,则也会打开并关闭,除非该部分本身是目的地(`selectable: true`,或一个 `href`:然后选择它。 一节会自己打开以显示已激活的目的地 。 (3. 16 个没有切发按钮: 列是切换 。见 。 [Upgrading, from 3.16 to 3.17](upgrading.md#from-316-to-317).)

```typescript
import { createNavigationDrawer } from 'material/components/drawer';

const drawer = createNavigationDrawer({
  headline: 'Workspace',
  items: [
    { id: 'home', label: 'Home', icon: homeIcon, href: '/' },
    {
      id: 'projects',
      label: 'Projects',
      icon: inboxIcon,
      expanded: true,
      items: [
        { id: 'active', label: 'Active', href: '/components/' },
        { id: 'archived', label: 'Archived', href: '/docs/' },
      ],
    },
  ],
});
drawer.expandSection('projects');
document.body.append(drawer.element);
```

### Modal

模式抽屉打开页面并锁定:页面不滚动,焦点移动到活动目的地。 `Escape` 关闭它; `dismissible: false` 保持开口。

```example
navigation-drawer:
  variant: modal
  headline: Mail
  items:
    - { id: inbox, label: Inbox, icon: inboxIcon, active: true }
    - { id: outbox, label: Outbox, icon: outboxIcon }
  action openNavigation: open
```

与 `layer: 'top'`,一个模式抽屉是本地的 `<dialog>` 上面的顶层, 上面的每个z指数 和外面的任何剪接祖先, 和它的支点是 `::backdrop`。网络组件的 `modal` 抽屉总是在顶层。

### Dense, at the end

`dense` 即第五步(`-5`,36dp项高,带有48dp触摸目标,保留打字、24dp图标、徽章、分机和 `12px 0` 工作表编印( 不变) `--mtrl-density` 比例; `position: 'end'` 将抽屉固定到端边,即从右到左的布局中左侧. `width` 是像素作为数字,或任何 CSS 长度。

```example
navigation-drawer:
  open: true
  dense: true
  position: end
  width: 280
  items:
    - { id: users, label: Users, active: true }
    - { id: billing, label: Billing }
    - { id: audit, label: Audit log }
```

选择的输出 `select` 使用 `{ id, label, index, originalEvent }`, `index` 只计算目的地; 网络组件发送 `change` 使用 `{ value }`目的地的身份证 `setActive()`, `setBadge()` 和 `setItems()` 保持抽屉与应用程序同步, 并释放任何。

## API

<!-- API: generated from mtrl's types and <m-drawer>'s spec in a later step. Until then these
tables are hand-written: keep them in line with the code, and add no prose restating them. -->

### 选项

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `variant` | `'standard' \| 'modal'` | `'standard'` | 内出,或用斜线插入页面 |
| `position` | `'start' \| 'end'` | `'start'` | 锁定到哪个边缘; RTL 下的镜像 |
| `open` | `boolean` | `false` | 是否打开 |
| `dismissible` | `boolean` | `true` | 斜线和逃逸是否关闭了模式抽屉 |
| `layer` | `'top'` | `undefined` | 顶层的抽屉,作为本地的 `<dialog>` |
| `headline` | `string` | `undefined` | 目标之上的文字 |
| `ariaLabel` | `string` | 标题,或 `'Navigation'` | 抽屉里可以使用的名字 |
| `items` | `NavigationDrawerItemConfig[]` | `[]` | 目标、分隔符和区域标签 |
| `width` | `string \| number` | `360` | 宽; 数字为像素。 设置为 `--mtrl-drawer-width` 根上键入 |
| `dense` | `boolean` | `false` | 步骤 `-5` 自动调试 `--mtrl-density` 比例(36dp项高, 目标为48dp;类型和24dp图标保持不变) |
| `ripple` | `boolean` | `true` | 按下物品的拉链, 剪切到物品形状 |
| `class` | `string` | `undefined` | 额外CSS类 |
| `prefix` | `string` | `'mtrl'` | 类名前缀 |
| `componentName` | `string` | `'drawer'` | 类生成中使用的组件名称 |
| `onSelect` | `(event: DrawerSelectEvent) => void` | `undefined` | 选择目的地时调用 |
| `onExpand` / `onCollapse` | `(event: DrawerSectionEvent) => void` | `undefined` | 当区域打开或关闭时调用 |
| `onOpen` / `onClose` | `() => void` | `undefined` | 打开或关闭时调用 |

#### Items

| 选项 | 类型 | 默认值 | 说明 |
|--------|------|---------|-------------|
| `type` | `'item' \| 'divider' \| 'section'` | `'item'` | 何为本条目 |
| `id` | `string` | `undefined` | 标识符,用于 `setActive`, `setBadge` 和选定事件 |
| `label` | `string` | `undefined` | 目标文本和文本 a `section` |
| `icon` | `string` | `undefined` | 引导图标,作为 HTML 字符串 |
| `activeIcon` | `string` | `undefined` | 选择此目标时显示图标,作为 HTML 字符串。 元素将其当作 `selected-icon` |
| `href` | `string` | `undefined` | 使目的地成为本土 `<a>` 链接而不是按钮 |
| `items` | `NavigationDrawerItemConfig[]` | `undefined` | 一份非空列表使得该项目成为可扩展的一款, 其儿童被巢居目的地 |
| `expanded` | `boolean` | 省略:儿童 `active` 决定 | 一节是否开始扩展——当其一个孩子是时,省略打开一节。 `active`; 明确 `false` 保持关闭 |
| `selectable` | `boolean` | `false` | 制作一个没有 `href` 目的地,它的切夫龙旁边。 |
| `badge` | `string` | `undefined` | 拖曳文本,如未读数 |
| `active` | `boolean` | `false` | 是否选中此目标 |
| `disabled` | `boolean` | `false` | 无法被箭头键点击或到达,并携带 `aria-disabled` |
| `sectionLabel` | `string` | `undefined` | 一节案文,作为替代 `label` |

### 方法

| 方法 | 返回值 | 说明 |
|--------|---------|-------------|
| `open()` / `close()` / `toggle()` | `DrawerComponent` | 打开或关闭; 打开将焦点移到活动目标, 或第一个 |
| `isOpen()` | `boolean` | 是否打开 |
| `setActive(id)` / `getActive()` | `DrawerComponent` / `string \| null` | 当前目的地 |
| `setItems(items)` / `getItems()` | `DrawerComponent` / `NavigationDrawerItemConfig[]` | 替换或读取整个列表 |
| `setBadge(id, badge)` | `DrawerComponent` | 设置徽章,或用它清除 `''` |
| `expandSection(id)` / `collapseSection(id)` / `toggleSection(id)` | `DrawerComponent` | 打开、关闭或翻转可扩展的段落 |
| `isSectionExpanded(id)` | `boolean` | 是否打开了区域 |
| `getExpandedSections()` | `string[]` | 扩大部分的编号 |
| `setHeadline(text)` / `getHeadline()` | `DrawerComponent` / `string` | 标题 |
| `on(event, handler)` / `off(event, handler)` | `DrawerComponent` | 活动 |
| `addClass(...classes)` | `DrawerComponent` | 将类添加到根 |
| `getClass(name)` | `string` | 带有组件前缀的类名 |
| `destroy()` | `void` | 删除 scrim, 取消对密钥处理器的剪贴, 恢复页面滚动 |

### 事件

| 事件 | 有效载荷 | 说明 |
|-------|---------|-------------|
| `select` | `{ id, value, label, index, originalEvent }` | 选择了目的地 |
| `expand` / `collapse` | `{ id, value, label, expanded }` | 可扩展的段落打开或关闭;网络组件转发 `{ value, expanded }` |
| `open` / `close` | 无 | 抽屉打开或关闭 |

`<m-drawer-item>` 带 `value`, `icon`, `selected-icon`, `badge`, `label`, `href` 和 `disabled`,或 ,或 `type` 用于分块或分块; 嵌入 `<m-drawer-item>` 元素使其成为一个可扩展的部分,其中 `expanded` 属性开始打开。

## 无障碍

<!-- accessibility -->

## 样式设置

`width` 将根内置为 `--mtrl-drawer-width`。一个标准抽屉的动画显示它的宽度在 0 至 0 之间,所以页面会绕它回流;一个模式抽屉保持它的宽度,并把它的页上滑出。

```css
.mtrl-drawer { }                                          /* the root */
.mtrl-drawer--open, .mtrl-drawer--standard, .mtrl-drawer--modal { }
.mtrl-drawer--start, .mtrl-drawer--end, .mtrl-drawer--dense { }
.mtrl-drawer__scrim { }                                   /* modal only; --visible while open */
.mtrl-drawer__sheet { }                                   /* the panel that slides */
.mtrl-drawer__headline, .mtrl-drawer__items { }
.mtrl-drawer__item, .mtrl-drawer__item-icon, .mtrl-drawer__item-label, .mtrl-drawer__item-badge { }
.mtrl-drawer__active-indicator { }                        /* the shape behind the current destination */
.mtrl-drawer__divider, .mtrl-drawer__section-label { }
```

自定义抽屉上的属性 :

| 财产 | 默认值 | 变动 |
|----------|---------|---------|
| `--mtrl-drawer-child-indent` | `12px` | 区块行的缩进在标题下,并带有图标 |
| `--mtrl-drawer-section-child-indent` | `0px` | 头下没有一样 |
| `--mtrl-drawer-selected-label-weight` | `500` | 选定目的地的重量 |
| `--mtrl-drawer-section-motion-duration`, `--mtrl-drawer-section-motion-easing` | 菜单 | 开场和闭幕 |
| `--mtrl-drawer-section-reveal-scale` | 菜单 | 其规模随开口; `1` 保持行的全尺寸 |

## 尺寸规格

| 属性 | 值 |
|-----------|-------|
| 宽度 | 360dp,最多是窗口减去56dp的抽屉 |
| 角点 | 16分在离锚地很远的边缘 |
| 目标 | 高56dp,从表的侧面取出12dp,一个28dp的药丸; 图标 24dp, 12dp 标签前的标签 |
| 选中标签 | Weight 500; `--mtrl-drawer-selected-label-weight` 换个位置 |
| 分隔线 | 1dp `outline-variant`, inset 28dp |