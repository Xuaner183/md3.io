import type { ComponentSlug } from '../shared/components';

// Family labels follow https://m3.material.io/components (read 2026-11-30). Their members use md3.io slugs.
const families = [
  { id: 'buttons', name: '按钮', slugs: ['button-group', 'button', 'extended-fab', 'fab-menu', 'fab', 'icon-button', 'segmented-button', 'split-button'] },
  { id: 'date-time-pickers', name: '时间拾取器( T)', slugs: ['datepicker', 'timepicker'] },
  { id: 'loading-progress', name: '正在装入进度( P)', slugs: ['loading-indicator', 'progress'] },
  { id: 'navigation', name: '导航', slugs: ['navigation-drawer', 'navigation-bar', 'navigation-rail'] },
  { id: 'sheets', name: '工作表', slugs: ['bottom-sheet', 'side-sheet'] },
] as const satisfies readonly { id: string; name: string; slugs: readonly ComponentSlug[] }[];

const familyBySlug = new Map<string, (typeof families)[number]>(
  families.flatMap(family => family.slugs.map(slug => [slug, family] as const)),
);
export const componentFamilyOf = (slug: string) => familyBySlug.get(slug);

const buttonOrder: readonly string[] = families[0].slugs;
const byName = (a: { name: string }, b: { name: string }) => a.name.localeCompare(b.name, 'en');
export function componentDirectory<T extends { slug: string; name: string; href: string }>(items: readonly T[]) {
  const sorted = [...items].sort(byName);
  const sections = families.map(({ id, name }) => ({
    id, name, items: sorted.filter(item => componentFamilyOf(item.slug)?.id === id)
      // Buttons follow the family's own order, as the M3 overview lists them.
      .sort((a, b) => id === 'buttons' ? buttonOrder.indexOf(a.slug) - buttonOrder.indexOf(b.slug) : 0),
  })).filter(section => section.items.length);
  const others = sorted.filter(item => !componentFamilyOf(item.slug));
  return {
    entries: [...sections, ...others].sort(byName),
    sections: [...sections, { id: 'other', name: '所有其他构成部分', items: others }],
  };
}
