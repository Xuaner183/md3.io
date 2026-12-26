import { renderElement } from 'material/ssr';
import { treeShaking } from './sizes';
import { components, componentSlugs } from '../shared/components';
import { docHref, frameworkCards, ownApiCards, escapeHTML, PACKAGE_MANAGERS, installSpecifier } from './content';
import { mtrlVersion } from './tokens';
import { renderStyles } from './playground-panel';
import { shapePath } from '../shared/shape-library';
import { WAVES_DEFAULTS, wavesMarkup, type WavesShape } from '../client/patterns/waves';

export const GET_STARTED_HREF = '/get-started/';
const shaking = treeShaking(Object.fromEntries(componentSlugs.map(slug => [slug, components[slug].name])), []);
const card = (name: string, href: string, summary: string) => ({ name, href, summary });
const guideCard = ({ name, href }: { name: string; href: string }) => card(name, href, name === 'Factory' ? 'Imports, rendering and events with JavaScript factories.' : name === 'Web Components' ? 'Imports, rendering and events with custom elements.' : `Imports, rendering and events in ${name}.`);
// 安装 first, then 架构 (the owner, 2026-12-03).
export const getStartedSections = [
  { id: 'install', title: '安装', shape: 'dunes', mark: 'pixelTriangle', icon: 'download', href: '#install',
    summary: '选择包管理器，创建第一个组件。', text: '安装 material，导入样式并渲染第一个组件。',
    cards: [card('安装说明', '/get-started/installation/', '首次导入模块、加载样式表并使用组件。'), card('升级指南', docHref('upgrading'), '按时间倒序查看各版本的变化。')] },
  { id: 'architecture', title: '架构', shape: 'petals', mark: 'flower', icon: 'layers', href: '#architecture',
    summary: '组件组合、生命周期和 API。', text: '工厂函数、自定义元素和框架组件共用同一套实现。',
    // A whole app's frame first: the scaffold, in Core (the owner, 2026-12-22).
    cards: [card('构建应用', docHref('layout'), '使用统一的页面框架，根据可用宽度排列各个面板。'), card('架构', docHref('architecture'), '组件组合、生命周期和 API。'), ...ownApiCards.map(guideCard)] },
  { id: 'frameworks', title: '框架', shape: 'rings', mark: 'clover4Leaf', icon: 'code', href: '#frameworks',
    summary: 'React, Vue, Svelte and Solid.', text: '在 React、Vue、Svelte 和 Solid 中使用组件。',
    cards: frameworkCards.map(guideCard) },
  { id: 'server-rendering', title: '服务端渲染', shape: 'ribbons', mark: 'burst', icon: 'cloud', href: '#server-rendering',
    summary: '了解服务端输出、布局偏移和各框架的处理方式。', text: '在服务端渲染页面，再由浏览器接管交互。',
    cards: [card('服务端渲染', docHref('server-rendering'), '了解服务端输出、布局偏移和各框架的处理方式。')] },
  // Its topic goes to Styles (the owner, 2026-12-01).
  { id: 'make-it-yours', title: '自定义外观', shape: 'pebbles', mark: 'cookie6Sided', icon: 'palette', href: '/styles/',
    summary: '内置主题、配色方案生成和对比度设置。', text: '选择颜色角色、字体和形状。',
    cards: [card('样式', '/styles/', '使用 CSS 自定义属性设置颜色角色、排版、形状和密度。'), card('自定义属性', docHref('custom-properties'), '内置主题、配色方案生成和对比度设置。')] },
] as const;

const mark = (name: Parameters<typeof shapePath>[0]) => `<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false"><path d="${shapePath(name)}"/></svg>`;
const art = (shape: WavesShape, seed: string) => wavesMarkup({ ...WAVES_DEFAULTS, shape, seed: `get-started-${seed}`, waves: 5 });
const linkCard = (name: string, href: string, summary: string, icon: string, heading: 'h2' | 'h3' = 'h3') => renderElement('m-card', { variant: 'filled', class: 'doc-card start-card' }, `<div class="doc-card__body"><span class="start-card__badge" aria-hidden="true">${mark('cookie4Sided').replace('<svg ', '<svg class="start-card__shape" ')}<span class="start-card__icon">${icon}</span></span><${heading}><a href="${escapeHTML(href)}">${escapeHTML(name)}</a></${heading}><p>${escapeHTML(summary)}</p></div>`, renderStyles);
// Five even waves, as m3.material.io/get-started's separator (the owner's capture, 2026-12-03).
const separator = '<svg class="start-wave" viewBox="0 0 112 12" aria-hidden="true" focusable="false"><path d="M1 6 Q6.5 1 12 6 T23 6 T34 6 T45 6 T56 6 T67 6 T78 6 T89 6 T100 6 T111 6"/></svg>';

export function getStartedHtml(install: string, icon: (name: string) => string): string {
  // The overviews' wrapper, inset and breakpoint (the owner, 2026-12-03); the header stays special: the topic
  // cards inside it, its height from them.
  return `<div class="page-wrap docs-overview start-page"><header class="start-header"><div class="start-header__art" aria-hidden="true">${art('swell', 'header')}</div><div class="start-header__body"><div class="start-marks">${mark('flower')}${mark('pixelTriangle')}${mark('clover4Leaf')}</div><h1>快速入门</h1><p>${shaking.count} 个 TypeScript 组件，带你从安装走到主题页面的搭建。<br>按应用需求选择 API 和样式。</p><nav class="start-topics" aria-label="入门主题">${getStartedSections.map(section => linkCard(section.title, section.href, section.summary, icon(section.icon), 'h2')).join('')}</nav></div></header>
  ${getStartedSections.map((section, index) => `<section class="start-section" id="${section.id}" aria-labelledby="${section.id}-title"><div class="start-section__picture" aria-hidden="true">${art(section.shape, section.id)}<span class="start-section__mark">${mark(section.mark)}</span></div><div class="start-section__content"><h2 id="${section.id}-title">${escapeHTML(section.title)}</h2><p class="start-intro">${escapeHTML(section.text)}</p>${section.id === 'install' ? `<div class="start-install">${install}</div>` : ''}<div class="start-cards">${section.cards.map(c => linkCard(c.name, c.href, c.summary, icon(section.icon))).join('')}</div>${index < getStartedSections.length - 1 ? separator : ''}</div></section>`).join('')}</div>`;
}

/** The same content and destinations for crawlers and text clients. */
export function getStartedMarkdown(): string {
  return `# 快速入门\n\n${shaking.count} 个 TypeScript 组件，带你从安装走到主题页面的搭建。\n\n` + getStartedSections.map(section => `## ${section.title}\n\n${section.text}\n\n${section.id === 'install' ? PACKAGE_MANAGERS.map(manager => `\`\`\`sh\n${manager.command} ${installSpecifier(mtrlVersion)}\n\`\`\`\n`).join('\n') + '\n' : ''}${section.cards.map(c => `- [${c.name}](${c.href}): ${c.summary}`).join('\n')}`).join('\n\n') + '\n';
}
