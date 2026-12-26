---
created: 2026-11-21
updated: 2026-11-21
status: published
---

# 有远见

Avatar 识别一个带有图像,单克或图标的人。当 Avatar 需要自己识别其对象时,请使用名称和辅助文本 。

## 安装

```install
material-addons material
```

## Create an avatar

```js
import 'material/styles/base';
import 'material-addons/styles';
import { createAvatar } from 'material-addons/components/avatar';

const avatar = createAvatar({
  variant: 'text',
  text: 'AL',
  label: 'Ada Lovelace',
  supportingText: 'Editor',
});

document.body.append(avatar.element);
```

## Configuration

- `variant` 接受 `text`, `image` 或 `icon`。文本化的变形符显示Unicode代码的前两个点。
- `size` 接受 `small`, `medium` 或 `large`,它画出一个24,30或40像素形状.
- `shape` 接受 `round` 或 `square`。通过厂房传递信任的图像或图标标记 `content` 或使用元素的默认槽。
- 设定 `href` 用于链接,或使用 `onClick` 当相机触发动作时。交互式相机的目标值为48比48像素。

设定 `ariaLabel` 以提供控件的名称。 `decorative` 当周围的内容已经给人命名时。

## Web Component

```html
<script type="module">
  import 'material/styles/base';
  import 'material-addons/elements/css/avatar';
  import { defineAvatar } from 'material-addons/elements/avatar';
  defineAvatar();
</script>
<m-avatar variant="text" text="AL" label="Ada Lovelace" supporting-text="Editor"></m-avatar>
```
