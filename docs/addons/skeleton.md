---
created: 2026-11-21
updated: 2026-11-21
status: published
---

# 骨架屏

骨架保留了装入时内容的形状。它没有键盘站 。

## Create a placeholder

```js
import { createSkeleton } from 'material-addons/components/skeleton';
import 'material/styles/base';
import 'material-addons/styles';

const placeholder = createSkeleton({ variant: 'text', lines: 3, motion: 'wave' });
document.body.append(placeholder.element);
```

使用 `text` 用于行, `circle` 用于一个外形,或 `rect` 选择 `pulse` 或 `wave` 。将内容的脚印与大小或大小匹配 `blockSize` 和 `inlineSize` options.

## Loading state

内容准备好时替换占位符。对于一组占位符,设置包含区域繁忙状态并经过 `busy: false` 。在独立的骨架上,默认繁忙状态会标出自己的根。

## Frameworks

导入 `defineSkeleton` 和匹配的阴影样式表 `material-addons/elements` 和 `material-addons/elements/css/skeleton`。该部分是 `<m-skeleton>`,适配器导出 `Skeleton` 或 `MSkeleton` 维埃语