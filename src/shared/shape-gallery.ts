// The components the Shape page's gallery renders under each corner step: a few real
// mtrl components per step, at rest. Each pairing is checked against mtrl's compiled
// CSS (test/styles.test.ts): the component's stylesheet reads that step's token.

export interface GalleryItem {
  /** The mtrl stylesheet (dist/styles/<component>.css) that reads the step. */
  component: string;
  label: string;
}

export const SHAPE_GALLERY: readonly { step: string; items: readonly GalleryItem[] }[] = [
  { step: 'extra-small', items: [{ component: 'text-field', label: '文本字段' }] },
  { step: 'small', items: [{ component: 'chips', label: '标签块' }] },
  { step: 'medium', items: [{ component: 'card', label: '纸牌' }, { component: 'button', label: '平方按钮' }] },
  { step: 'large', items: [{ component: 'fab', label: 'FAB' }] },
  { step: 'large-increased', items: [{ component: 'fab', label: '中等财务预算' }] },
  { step: 'extra-large', items: [{ component: 'fab', label: '大型财务分析室' }, { component: 'dialog', label: '对话框' }] },
  { step: 'full', items: [{ component: 'switch', label: '开关' }, { component: 'slider', label: '滑动器' }] },
];
