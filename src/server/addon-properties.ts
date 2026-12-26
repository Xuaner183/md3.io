// The add-ons' Overview, as a component's (the owner, 2026-11-27): At a glance, then one section per
// property, its values side by side in one stage (component-properties.ts draws them). The values are
// material-addons' elements, server-rendered and upgraded by the catalog script (src/client/catalog/<slug>.ts).
// The sentences follow each add-on's document (docs/addons/<slug>.md) and its element's attributes
// (material-addons/dist/elements/<slug>.d.ts). Color picker and Form have no element: they keep their
// scenario Overview for now.
import { symbols } from '../shared/icons';
import { ACCORDION_README_URL } from '../shared/content/accordion';
import type { ExpressiveNote, PropertySection } from './component-properties';

const escape = (text: string) => text.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
type Attributes = Record<string, string | number | boolean | undefined>;
const attributes = (attrs: Attributes) => Object.entries(attrs)
  .map(([name, value]) => value === true ? ` ${name}` : value === false || value === undefined ? '' : ` ${name}="${escape(String(value))}"`).join('');
const m = (name: string, attrs: Attributes = {}, content = '') => `<m-${name}${attributes(attrs)}>${content}</m-${name}>`;

// Avatar: Ada Lovelace, as the document's example.
const ada = (attrs: Attributes) => m('avatar', { variant: 'text', text: 'AL', label: '艾达·洛芙蕾丝', 'supporting-text': 'Editor', ...attrs });
const avatar: PropertySection[] = [
  { key: 'variant', title: '变体', text: '其文本的前两个字符的单词,图像,或图标.',
    values: [
      { label: 'text', markup: ada({}) },
      { label: 'icon', markup: m('avatar', { variant: 'icon', label: '来宾', 'supporting-text': 'Viewer' }, symbols.person) },
    ] },
  { key: 'size', title: '尺寸', text: '小,中和相接相接相接取出一幅24,30和40像素外形.',
    values: ['small', 'medium', 'large'].map(size => ({ label: size, markup: ada({ size }) })) },
  { key: 'shape', title: '形状', text: '圆形,或有圆角的正方形.',
    values: ['round', 'square'].map(shape => ({ label: shape, markup: ada({ shape, size: 'large' }) })) },
];

// Skeleton: the placeholder's three shapes and its two motions.
const skeleton: PropertySection[] = [
  { key: 'variant', title: '变体', text: '文字行,为相形圆相相相相相,或为相相相相取相相相相.',
    values: [
      { label: 'text', markup: m('skeleton', { variant: 'text', lines: 3 }) },
      { label: 'circle', markup: m('skeleton', { variant: 'circle', size: 'large' }) },
      { label: 'rect', name: '矩形', markup: m('skeleton', { variant: 'rect' }) },
    ] },
  { key: 'motion', title: '动议', text: '脉来相克,或出出一波而过占位.',
    values: ['pulse', 'wave'].map(motion => ({ label: motion, markup: m('skeleton', { variant: 'text', lines: 3, motion }) })), stack: true },
  { key: 'size', title: '尺寸', text: 'The size scale matches the content\'s footprint.',
    values: ['small', 'medium', 'large'].map(size => ({ label: size, markup: m('skeleton', { variant: 'circle', size }) })) },
];

// Stepper: an order pickup, as the document's example.
const pickup = (attrs: Attributes) => m('stepper', { value: 'store', 'aria-label': 'Order pickup', ...attrs },
  m('step', { value: 'store', label: '存储' }, '<p>Choose a shop near you.</p>') + m('step', { value: 'time', label: '时间' }, '<p>Select a collection time.</p>')
  + m('step', { value: 'pay', label: '付款' }, '<p>Pay now or at the shop.</p>'));
const stepper: PropertySection[] = [
  { key: 'orientation', title: '方向', text: '水平头像制表;垂直头像打开自己的面板,这适合更窄的布局.',
    values: ['horizontal', 'vertical'].map(orientation => ({ label: orientation, markup: pickup({ orientation }) })), stack: true },
  { key: 'label-placement', title: '标签设置', text: '在水平阶地上,标签会坐到它的号码后,或者放在它的下方。',
    values: ['end', 'bottom'].map(placement => ({ label: placement, markup: pickup({ orientation: 'horizontal', 'label-placement': placement }) })), stack: true },
];

// Accordion: Workshop details and Quarterly budget, from the README at 9a47dd80.
const accordionStage = (attrs: Attributes, preset = 'compact') =>
  m('accordion-list', { 'data-accordion-preset': preset, ...attrs });
const accordion: PropertySection[] = [
  { key: 'layout', title: '版式', text: '区域制作一个一栏披露表;表格制作一个CSS-网格表格,并有列、可扩展子行和可选行总行。',
    values: [
      { label: 'sections', markup: accordionStage({ layout: 'sections' }, 'sections') },
      { label: 'table', markup: accordionStage({ layout: 'table', sort: 'auto' }, 'table') },
    ], stack: true },
  { key: 'variant', title: '变体', text: '平地透明,地表使用表地表,地表容器将列表包裹在地表-集装箱-低地壳中,表面有开板.',
    values: ['plain', 'surface', 'surface-container'].map(variant => ({ label: variant, markup: accordionStage({ variant }) })), stack: true },
  { key: 'dividers', title: '分割符', text: '全宽分出式变相分出器,16 px逻辑起动相位分出器,或无.',
    values: ['full', 'inset', 'none'].map(dividers => ({ label: dividers, markup: accordionStage({ dividers }) })), stack: true },
  { key: 'density', title: '密度', text: '材料密度步数0至-3相距行高下为每步4px至44px地层.',
    values: ['0', '-1', '-2', '-3'].map(density => ({ label: density, markup: accordionStage({ density }) })), stack: true },
  { key: 'chevron', title: '雪佛龙', text: '扩展-多切夫龙默认地坐到后端,或者逻辑起步.',
    values: ['end', 'start'].map(chevron => ({ label: chevron, markup: accordionStage({ chevron }) })), stack: true },
];

export const ADDON_PROPERTIES: Partial<Record<string, PropertySection[]>> = {
  accordion, avatar, skeleton, stepper,
};

const team = [['AL', 'Ada Lovelace', 'Editor'], ['GH', 'Grace Hopper', 'Reviewer'], ['KJ', 'Katherine Johnson', 'Viewer']];
export const ADDON_NOTES: Partial<Record<string, ExpressiveNote>> = {
  accordion: {
    points: '<ul><li>Groups related sections in a table-shaped disclosure list with Drawer reveal motion.</li>'
      + '<li>Use Accordion for a cohesive set of sections or expandable table rows, or a List when items navigate or select without disclosing panels.</li>'
      + `<li>Material Design 3 has no dedicated Accordion component, so this add-on makes no component-level conformance claim (<a href="${ACCORDION_README_URL}">README</a>).</li>`
      + '<li>Composes core Drawer motion, state layers, ripple and outline-variant dividers with general Material tokens.</li></ul>',
    stage: accordionStage({ variant: 'surface', dividers: 'full' }, 'sections'),
    caption: '讲习班详细情况: 日程安排开放,并附有辅助文本,地点关闭,并贴有徽章。',
  },
  avatar: {
    points: '<ul><li>Identifies a person with a monogram, an image or an icon.</li>'
      + '<li>A name and supporting text beside it when the avatar has to identify its subject on its own.</li>'
      + '<li>A link with <code>href</code>, or a button with <code>onClick</code>, with a target of at least 48 by 48 pixels.</li>'
      + '<li>Decorative when the surrounding content already names the person.</li></ul>',
    stage: `<div class="property-scene">${team.map(([text, label, role]) => m('avatar', { variant: 'text', text, label, 'supporting-text': role })).join('')}</div>`,
    caption: '分享文件的人, 每个人的名字都放在他们的相片旁边。',
  },
  skeleton: {
    points: '<ul><li>A placeholder in the shape of the content that is loading.</li>'
      + '<li>Lines for text, a circle for an avatar, a rectangle for a block.</li>'
      + '<li>A pulse or a wave shows that something is on its way.</li>'
      + '<li>It marks its region busy; replace it when the content is ready.</li></ul>',
    stage: `<div class="property-scene">${m('skeleton', { variant: 'circle', size: 'large', motion: 'wave' })}${m('skeleton', { variant: 'text', lines: 3, motion: 'wave' })}</div>`,
    caption: 'A profile loading: the avatar\'s circle, then its lines of text.',
  },
  stepper: {
    points: '<ul><li>A workflow in steps, each with a clear label and its own panel.</li>'
      + '<li><code>linear</code> keeps people to the order: each step done before the next.</li>'
      + '<li>Horizontal on wide screens, vertical on narrow ones; <code>auto</code> chooses.</li></ul>',
    stage: pickup({ 'label-placement': 'bottom' }),
    caption: '分三步订货: 商店、时间、付款',
  },
};
