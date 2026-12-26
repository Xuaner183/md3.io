// Styles › Shape: an overview and four pages, laid out as the header patterns are (cards,
// then pages of captioned tiles). Built on M3's shape pages, read 2026-12-19:
// https://m3.material.io/styles/shape/overview-principles
// https://m3.material.io/styles/shape/corner-radius-scale
// https://m3.material.io/styles/shape/shape-morph
// Everything drawn is material's own: the 35 shapes from material/core/shapes, the corners
// from its --mtrl-sys-shape-corner-* tokens, and the components real material elements.
import { renderElement } from 'material/ssr';
import { polygonClip, shapeArch, type MaterialShapeName } from 'material/core/shapes';
import { renderStyles } from './element-styles';
import { docCard } from './catalog';
import { loadPhotoManifest } from './photos';
import { shapeScale, shapeUsage } from './tokens';
import { M3_CORNER_SCALE } from '../shared/m3-shape';
import { SHAPE_LABELS, SHAPE_NAMES, shapePath } from '../shared/shape-library';
import { components } from '../shared/components';
import { symbols } from '../shared/icons';

export const M3_SHAPE = 'https://m3.material.io/styles/shape/';
const escape = (value: string) => value.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const el = (tag: string, attributes: Record<string, string | number | boolean>, inner = '') => renderElement(tag, attributes, inner, renderStyles);
/** Plain markup for an element inside a card: the card's own render renders it. */
const raw = (tag: string, attributes: Record<string, string | number | boolean>, inner = '') =>
  `<${tag}${Object.entries(attributes).filter(([, value]) => value !== false).map(([name, value]) => value === true ? ` ${name}` : ` ${name}="${escape(String(value))}"`).join('')}>${inner}</${tag}>`;
const label = (step: string) => step.charAt(0).toUpperCase() + step.slice(1).replaceAll('-', ' ');
/** A photo's local copy (scripts/build-photos.ts), or picsum's when the build has not made one. */
const photo = (slot: string) => loadPhotoManifest()?.slots[slot]?.webp2 ?? `https://picsum.photos/id/${slot}`;
/** A shape's own export in material/core/shapes (shapeCircle, shapeCookie4Sided…): importing it carries that shape alone. */
export const shapeExport = (name: MaterialShapeName) => `shape${name.charAt(0).toUpperCase()}${name.slice(1)}`;
const paths = Object.fromEntries(SHAPE_NAMES.map(name => [name, shapePath(name)])) as Record<MaterialShapeName, string>;

// ─── Drawing ───
// A figure is an SVG on a 240 × 150 stage. Its colours are the tile's palette: --a, --b, --c
// and --d fill the forms, --on writes on --a, and the stage is --bg (styles/styles-pages.css).

type Palette = 'primary' | 'secondary' | 'tertiary' | 'bold' | 'surface' | 'inverse';
/** A shape placed on a stage: its 0–100 outline scaled to `size` at (x, y), turned `turn` degrees. */
const place = (name: MaterialShapeName, x: number, y: number, size: number, fill: string, turn = 0, extra = '') =>
  `<g transform="translate(${x} ${y}) rotate(${turn} ${size / 2} ${size / 2}) scale(${size / 100})"><path class="f-${fill}" d="${paths[name]}"${extra}/></g>`;
const text = (x: number, y: number, size: number, value: string, fill = 'on', weight = 500) =>
  `<text class="f-${fill}" x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" style="font-size:${size}px;font-weight:${weight}">${escape(value)}</text>`;
const svg = (body: string) => `<svg viewBox="0 0 240 150" aria-hidden="true">${body}</svg>`;
let clipCount = 0;
/** A photo cut to a shape. */
const cropped = (slot: string, name: MaterialShapeName, x: number, y: number, size: number) => {
  const id = `shape-clip-${++clipCount}`;
  return `<clipPath id="${id}"><path d="${paths[name]}" transform="translate(${x} ${y}) scale(${size / 100})"/></clipPath>`
    + `<image href="${photo(slot)}" x="${x}" y="${y}" width="${size}" height="${size}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>`;
};
/** A library shape's size, centred in the stage (the owner, 2026-12-22: a little smaller). */
const LIBRARY_SIZE = 112;
/** A morph's size, centred in the 240 × 150 stage (the owner, 2026-12-22: centred, a little smaller). */
const MORPH_SIZE = 112;
const centred = (from: MaterialShapeName, to: MaterialShapeName, fill = 'a', scheme = 'expressive') =>
  looping(from, to, (240 - MORPH_SIZE) / 2, (150 - MORPH_SIZE) / 2, MORPH_SIZE, fill, scheme);
/** A shape that morphs between two, again and again, once it is on screen (src/client/styles/styles-shape.ts). */
const looping = (from: MaterialShapeName, to: MaterialShapeName, x: number, y: number, size: number, fill = 'a', scheme = 'expressive') =>
  `<g transform="translate(${x} ${y}) scale(${size / 100})"><path class="f-${fill}" data-morph-loop="${from} ${to}" data-scheme="${scheme}" d="${paths[from]}"/></g>`;

interface Tile { name: string; stage: string; palette?: Palette; codes?: string[]; note?: string; live?: boolean }
/** A tile: a material card, its drawing as the media and its caption as the content. */
const tile = ({ name, stage, palette = 'surface', codes = [], note, live }: Tile) => el('m-card', { variant: 'filled', class: 'shape-tile' },
  `<div slot="media" class="shape-tile__stage shape-pal--${palette}${live ? ' shape-tile__stage--live' : ''}">${stage}</div>`
  + `<div class="shape-tile__body"><h3>${escape(name)}</h3>${note ? `<p class="shape-tile__note">${note}</p>` : ''}${codes.length ? `<p class="shape-tile__codes">${codes.map(code => `<code>${escape(code)}</code>`).join(' ')}</p>` : ''}</div>`);

interface Section { id: string; title: string; text: string; tiles: Tile[]; large?: boolean }
const sections = (list: Section[]) => ({
  html: list.map(({ id, title, text: body, tiles, large }) => `<section class="shape-group"><h2 id="${id}">${escape(title)}</h2><p>${body}</p>`
    + `<div class="shape-tiles${large ? ' shape-tiles--large' : ''}">${tiles.map(tile).join('')}</div></section>`).join(''),
  toc: list.map(({ id, title }) => ({ id, title })),
});
const quote = (page: string, words: string) => `<a href="${M3_SHAPE}${page}">M3</a>: “${escape(words)}”`;

// ─── Principles ───

const list = (avatars: string) => [0, 1, 2].map(i => `<rect class="f-d" x="76" y="${24 + i * 38}" width="${i === 1 ? 120 : 140}" height="10" rx="5"/><rect class="f-d f-soft" x="76" y="${38 + i * 38}" width="${i === 2 ? 70 : 96}" height="7" rx="3.5"/>`).join('') + avatars;

function principles(): Section[] {
  return [
    {
      id: 'harmony', title: '和谐地使用形状和文字',
      text: `${quote('overview-principles', 'Use shape and type together for products to feel cohesive and polished.')} In material, any of the library's 35 shapes can hold content: <code>shapeClip('cookie9Sided')</code> from <code>material/core/shapes</code> gives a CSS <code>clip-path</code> value for an element, and <code>materialShapePath()</code> an SVG path. For a pill, the corner scale's last step: <code>border-radius: var(--mtrl-sys-shape-corner-full)</code>.`,
      tiles: [
        { name: '在饼干上键入', codes: ["shapeClip('cookie9Sided')"], palette: 'primary', stage: svg(place('cookie9Sided', 62, 17, 116, 'a') + text(120, 75, 52, 'Aa')) },
        { name: '药片上贴上标签', codes: ['--mtrl-sys-shape-corner-full'], palette: 'secondary', stage: svg(['Hiking', 'Coast', 'City'].map((word, i) => `<rect class="f-${i ? 'd' : 'a'}" x="${28 + i * 64}" y="57" width="${i ? 56 : 58}" height="36" rx="18"/>${text(57 + i * 64 - (i ? 1 : 0), 75, 13, word, i ? 'b' : 'on')}`).join('')) },
        { name: '爆破时的号码', codes: ["shapeClip('softBurst')"], palette: 'tertiary', stage: svg(place('softBurst', 66, 12, 126, 'a', 8) + text(129, 75, 46, '42', 'on', 600)) },
      ],
    },
    {
      id: 'morph', title: '连接函数和感觉的墨菲形状',
      text: `${quote('overview-principles', 'Interaction states, like when a button is selected. Actions in progress, like a friend typing, or a page loading. Changes in the environment, like sound, temperature, or time of day.')} In material, two components morph on their own: the loading indicator through its shapes, and the standard button group, whose pressed button widens while its neighbours make room. material has no public morph function yet, so the other morphs on these pages are drawn by md3.io itself.`,
      tiles: [
        { name: '选择', note: 'Circle to 4-sided cookie, drawn by md3.io', palette: 'bold', live: true, stage: svg(looping('circle', 'cookie4Sided', 70, 25, 100)) },
        { name: '进行中的工作', note: 'Built in: the loading indicator', codes: ['<m-loading-indicator>'], palette: 'primary', live: true, stage: `<div class="shape-tile__center">${raw('m-loading-indicator', { contained: true, size: 96, 'aria-label': 'Loading' })}</div>` },
        { name: '时间', note: 'Sunny to very sunny, drawn by md3.io', palette: 'tertiary', live: true, stage: svg(looping('sunny', 'verySunny', 70, 25, 100, 'a', 'standard') + place('semiCircle', 176, 20, 34, 'd', 140)) },
      ],
    },
    {
      id: 'tension', title: '大胆一点,敢于拥抱紧张',
      text: `${quote('overview-principles', 'Material historically focused on rounded shapes. However, using sharp shapes, thereby adding tension, creates more dynamic design, one that’s more memorable and expressive.')} In material, the corner scale starts at <code>none</code>, and the library has sharp shapes beside the round ones: <code>shapeSquare</code>, <code>shapeDiamond</code>, <code>shapeTriangle</code>, <code>shapeSlanted</code>. <code>border-radius: var(--mtrl-sys-shape-corner-none)</code> gives one sharp corner on a round form.`,
      tiles: [
        { name: '圆相之间一个正方形', codes: ['shapeSquare', 'shapeCircle'], palette: 'surface', stage: svg([0, 1, 2, 3].map(i => i === 2 ? `<rect class="f-c" x="${22 + i * 52}" y="54" width="42" height="42"/>` : `<circle class="f-d" cx="${43 + i * 52}" cy="75" r="21"/>`).join('')) },
        { name: '圆形的尖角', codes: ['--mtrl-sys-shape-corner-none'], palette: 'primary', stage: svg('<path class="f-a" d="M60 20H180V100A30 30 0 0 1 150 130H60A30 30 0 0 1 30 100V50A30 30 0 0 1 60 20Z" transform="translate(15 0)"/>') },
        { name: '方块相并并相并', palette: 'inverse', stage: svg('<rect class="f-a" x="34" y="30" width="86" height="90"/><circle class="f-c" cx="164" cy="75" r="45"/>') },
      ],
    },
    {
      id: 'versatile', title: '形状多才多艺,不是语义',
      text: `${quote('overview-principles', 'The loading indicator can be wavy, but the waveform is not a strict symbol of progression.')} In material, the wave is an option, not a meaning: a progress indicator takes <code>shape: 'wavy'</code> or <code>'flat'</code>, and the same shapes that turn in the loading indicator can hold a button or a photo.`,
      tiles: [
        { name: '进步的一波一波', codes: ["shape: 'wavy'"], palette: 'secondary', stage: svg(`<path class="s-a" d="${Array.from({ length: 31 }, (_, i) => `${i ? 'L' : 'M'}${30 + i * 4} ${75 + Math.sin(i * 0.9) * 8}`).join('')}"/><path class="s-d" d="M164 75H204"/><circle class="f-a" cx="212" cy="75" r="4"/>`) },
        { name: '浪浪作为容器', codes: ["shapeClip('cookie12Sided')"], palette: 'primary', stage: svg(place('cookie12Sided', 70, 15, 120, 'a') + '<path class="f-on" d="M120 57v36l30-18z" transform="translate(-6 0)"/>') },
        { name: '变形为进步', palette: 'tertiary', live: true, stage: svg(`<g class="shape-spin" style="transform-origin:120px 75px">${['circle', 'cookie4Sided', 'triangle', 'pill', 'gem'].map((name, i) => { const a = i / 5 * Math.PI * 2; return place(name as MaterialShapeName, 108 + Math.cos(a) * 44, 63 + Math.sin(a) * 44, 26, i % 2 ? 'a' : 'd'); }).join('')}</g>`) },
      ],
    },
    {
      id: 'sparingly', title: '节制使用抽象形状',
      text: `${quote('overview-principles', 'Shapes without clear meaning behind why they’re different can add more visual clutter than delight')}. In material, the components keep to the corner scale; the library's abstract shapes are opt-in, one import each, so a page only carries the ones it uses.`,
      tiles: [
        { name: 'Do', note: 'One shape, with a reason: the person who wrote', palette: 'surface', stage: svg(list([0, 1, 2].map(i => i === 1 ? place('flower', 34, 18 + i * 38, 32, 'c') : `<circle class="f-a" cx="50" cy="${34 + i * 38}" r="15"/>`).join(''))) },
        { name: '注意, 注意, 千万不要离开', note: 'A different shape for everything', palette: 'surface', stage: svg(list((['heart', 'pixelTriangle', 'boom'] as MaterialShapeName[]).map((name, i) => place(name, 34, 18 + i * 38, 32, ['a', 'c', 'b'][i]!)).join(''))) },
      ],
    },
    {
      id: 'aesthetic', title: '以形状强调美学时刻',
      text: `${quote('overview-principles', 'Get creative when using shape in graphics, for photography cropping, personalized avatar masking, and other non-interactive elements.')} In material, <code>shapeClip()</code> crops a photo or masks an avatar with a single <code>clip-path</code>, and <code>polygonClip()</code> does the same for a shape of your own.`,
      tiles: [
        { name: '剪辑相片', codes: ["shapeClip('arch')"], palette: 'secondary', stage: svg(cropped('1018/480/480', 'arch', 64, 8, 134) + place('sunny', 30, 92, 40, 'a', 0)) },
        { name: '伪装出神通', codes: ["shapeClip('flower')"], palette: 'primary', stage: svg(cropped('158/320/320', 'cookie7Sided', 20, 38, 70) + cropped('452/320/320', 'clover4Leaf', 86, 38, 70) + cropped('1018/480/480', 'flower', 152, 38, 70)) },
        { name: '图形', palette: 'bold', stage: svg(place('arch', 18, 40, 96, 'a') + place('pill', 92, 6, 82, 'c', 35) + place('flower', 138, 62, 80, 'd', 0) + place('circle', 104, 100, 30, 'on')) },
      ],
    },
    {
      id: 'depth', title: '形状可以是2.5D',
      text: `${quote('overview-principles', 'Apply motion and shape differently on each layer to give it the illusion of depth.')} material gives the shapes; the layers are yours: each one an element with its own shape and its own CSS transform, as in these tiles. Move your pointer over the first one.`,
      tiles: [
        { name: '指针下层', palette: 'tertiary', live: true, stage: `<div class="shape-tile__depth" data-depth-figure>${svg(`<g class="shape-layer" style="--depth:0.3">${place('cookie6Sided', 6, 12, 124, 'd')}${place('pill', 150, -6, 96, 'd', 30)}</g><g class="shape-layer" style="--depth:0.7">${place('clover8Leaf', 100, 46, 82, 'a', 10)}</g><g class="shape-layer" style="--depth:1.3">${place('gem', 56, 70, 56, 'b')}${place('circle', 190, 102, 28, 'c')}</g>`)}</div>` },
        { name: '运动中的图层', note: 'Each layer turns at its own speed', palette: 'inverse', live: true, stage: svg(`<g class="shape-spin shape-spin--slow" style="transform-origin:120px 75px">${place('cookie12Sided', 50, 5, 140, 'd')}</g><g class="shape-spin shape-spin--back" style="transform-origin:120px 75px">${place('flower', 72, 27, 96, 'a')}</g><g class="shape-spin" style="transform-origin:120px 75px">${place('sunny', 96, 51, 48, 'c')}</g>`) },
      ],
    },
  ];
}

// ─── The corner radius scale ───

const shown = (step: string) => { const radius = shapeScale[step]; return radius === undefined ? '—' : radius >= 1000 ? 'full' : `${radius}dp`; };
/** The component pages that read a step, from material's CSS: real components only, by name. */
const usedBy = (step: string) => (shapeUsage[step] ?? []).filter(slug => slug in components).map(slug => ({ slug, name: components[slug as keyof typeof components].name })).sort((a, b) => a.name.localeCompare(b.name));
const box = (corners: string, extra = '') => `<div class="shape-box" style="${corners}${extra}"></div>`;

/**
 * Real components at rest under each step: `component` is the material stylesheet that
 * reads the step's token, checked against its compiled CSS (test/styles.test.ts).
 */
export const STEP_COMPONENTS: { step: string; component: string; name: string; render: () => string }[] = [
  { step: 'extra-small', component: 'text-field', name: '文本字段', render: () => raw('m-text-field', { variant: 'outlined', label: '去哪儿? 去哪? 说说看 Where to?', value: 'Lake Annecy' }) },
  { step: 'small', component: 'chips', name: '标签块', render: () => raw('m-chips', { selection: 'single', value: 'hiking', 'aria-label': 'Trip type' }, '<m-chip value="hiking">Hiking</m-chip><m-chip value="coast">Coast</m-chip>') },
  { step: 'medium', component: 'card', name: '纸牌', render: () => raw('m-card', { variant: 'filled', headline: '湖边小屋', subhead: 'Medium corners', class: 'shape-tile__card' }) },
  { step: 'large', component: 'fab', name: 'FAB', render: () => raw('m-fab', { icon: symbols.add, 'aria-label': 'New trip' }) },
  { step: 'large-increased', component: 'fab', name: '中等财务预算', render: () => raw('m-fab', { icon: symbols.edit, 'aria-label': 'Edit', size: 'medium' }) },
  { step: 'extra-large', component: 'fab', name: '大型财务分析室', render: () => raw('m-fab', { icon: symbols.send, 'aria-label': 'Send', size: 'large' }) },
  { step: 'full', component: 'switch', name: '开关', render: () => raw('m-switch', { checked: true, icon: symbols.check, 'aria-label': 'Flexible dates' }) },
  { step: 'full', component: 'slider', name: '滑动器', render: () => `<div class="shape-tile__wide">${raw('m-slider', { value: 60, 'aria-label': 'Budget' })}</div>` },
];

/** M3's rounding styles (corner-radius-scale): [top-start, top-end, bottom-end, bottom-start]. */
export const ROUNDINGS: { name: string; corners: [string, string, string, string] }[] = [
  { name: '已整数', corners: ['full', 'full', 'full', 'full'] },
  { name: '额外大顶部', corners: ['extra-large', 'extra-large', 'none', 'none'] },
  { name: '大顶', corners: ['large', 'large', 'none', 'none'] },
  { name: '大端端端点', corners: ['none', 'large', 'large', 'none'] },
  { name: '大开始', corners: ['large', 'none', 'none', 'large'] },
  { name: '额外的小顶部', corners: ['extra-small', 'extra-small', 'none', 'none'] },
];
/**
 * A step's corner: its token, with material's own value behind it. md3.io's pages do not
 * load material's base sheet, so the token alone would be empty here and draw a square.
 */
const token = (step: string) => {
  const radius = shapeScale[step] ?? 0;
  return step === 'none' ? '0' : `var(--mtrl-sys-shape-corner-${step}, ${Math.min(radius, 9999)}px)`;
};
const roundingStyle = (corners: string[]) => ['start-start', 'start-end', 'end-end', 'end-start'].map((corner, i) => `border-${corner}-radius:${token(corners[i]!)};`).join('');

function scale(): Section[] {
  const palettes: Palette[] = ['primary', 'secondary', 'tertiary'];
  return [
    {
      id: 'scale', title: '10个步骤',
      text: `${quote('corner-radius-scale', 'The Material 3 shape system uses a size-based scale with ten styles. Styles are assigned to components based on the desired amount of roundedness.')} In material, each step is a CSS custom property its stylesheet sets on <code>:root</code>, from <code>--mtrl-sys-shape-corner-none</code> (0) to <code>--mtrl-sys-shape-corner-full</code> (9999px). Each tile here is drawn with the step's own token.`,
      tiles: M3_CORNER_SCALE.map(({ step }, i) => {
        const users = usedBy(step);
        return { name: label(step), palette: palettes[i % 3], codes: [shown(step), `--mtrl-sys-shape-corner-${step}`], stage: box(`border-radius:${token(step)}`), note: users.length ? `Read by ${users.map(({ slug, name }) => `<a href="/components/${slug}/">${escape(name)}</a>`).join(', ')}` : 'No component reads it alone yet' };
      }),
    },
    {
      id: 'components', title: '组件中的比例',
      text: '真实 <code>material</code> 组件在休息时,每个组件在样式表所读的步下。较大的组件取取较大的角:小端的字段和芯片,中间的牌,大块的FAB和额外的大块对话框。一个组件通过自己的变量读取其步数,例如 <code>--mtrl-按钮形状</code>,所以一个人可以改变,而不需要其他人。',
      tiles: STEP_COMPONENTS.map(({ step, name, render }) => ({ name, codes: [step], palette: 'surface', stage: `<div class="shape-tile__center">${render()}</div>` })),
    },
    {
      id: 'symmetry', title: '对称',
      text: `${quote('corner-radius-scale', 'Symmetric shapes have the same values for all corners, while asymmetric shapes can have corners with different values. Both symmetric and asymmetric shapes use the same 10-step scale.')} With material, an asymmetric shape is plain CSS: one radius per corner, each a step's token, on the logical properties (<code>border-start-start-radius</code>…), so start and end follow the writing direction.`,
      tiles: ROUNDINGS.map(({ name, corners }, i) => ({ name, palette: palettes[i % 3], codes: [corners.every(step => step === corners[0]) ? corners[0]! : corners.join(' ')], stage: box(roundingStyle(corners)) })),
    },
    {
      id: 'inner-corners', title: '内角',
      text: `${quote('corner-radius-scale', 'Asymmetrical shapes are used in M3 components with closely-grouped items, such as menus and split buttons. These are called inner corners.')} In material, the connected button group sets its buttons' <code>--mtrl-button-shape</code>: the group's radius on the outer corners, <code>--mtrl-button-group-inner-corner</code> on the inner ones.`,
      tiles: [
        { name: '已连接的按钮组', note: 'Round outside, small steps inside', palette: 'surface', stage: `<div class="shape-tile__center">${raw('m-button-group', { kind: 'connected', selection: 'single', required: true, value: 'week', 'aria-label': 'Range' }, ['Day', 'Week', 'Month'].map(word => `<m-button-group-item value="${word.toLowerCase()}">${word}</m-button-group-item>`).join(''))}</div>` },
        { name: '分组菜单', note: 'Large outer corners, extra small inner ones', palette: 'secondary', stage: `<div class="shape-stack">${box(roundingStyle(['large', 'large', 'extra-small', 'extra-small']))}${box(roundingStyle(['extra-small', 'extra-small', 'extra-small', 'extra-small']))}${box(roundingStyle(['extra-small', 'extra-small', 'large', 'large']))}</div>` },
      ],
    },
    {
      id: 'customizing', title: '自定义',
      text: `${quote('corner-radius-scale', 'Generally, products should consistently use the Material 3 shape styles. However, customization is sometimes necessary, and even encouraged, for hero moments or custom components.')} In material, set a step on <code>:root</code> (<code>--mtrl-sys-shape-corner-medium: 28px</code>) and every component on it follows; set one component's variable, or a button's <code>shape</code> option (<code>'round'</code> or <code>'square'</code>), and only it changes.`,
      tiles: [
        { name: 'Medium at 12dp', note: 'material\'s value', palette: 'surface', stage: `<div class="shape-tile__center">${raw('m-card', { variant: 'filled', headline: '湖边小屋', subhead: 'Medium: 12dp', class: 'shape-tile__card' })}</div>` },
        { name: 'Medium at 28dp', note: 'One style change: every card follows', codes: ['--mtrl-sys-shape-corner-medium: 28px'], palette: 'surface', stage: `<div class="shape-tile__center" style="--mtrl-sys-shape-corner-medium:28px">${raw('m-card', { variant: 'filled', headline: '湖边小屋', subhead: 'Medium: 28dp', class: 'shape-tile__card' })}</div>` },
        { name: '按钮,圆形', note: 'Fully rounded, the default', palette: 'surface', stage: `<div class="shape-tile__center shape-tile__row">${(['filled', 'tonal', 'outlined'] as const).map(variant => raw('m-button', { variant, shape: 'round' }, label(variant))).join('')}</div>` },
        { name: '平方按钮', note: 'One component remapped', codes: ["shape: 'square'"], palette: 'surface', stage: `<div class="shape-tile__center shape-tile__row">${(['filled', 'tonal', 'outlined'] as const).map(variant => raw('m-button', { variant, shape: 'square' }, label(variant))).join('')}</div>` },
        { name: '已四舍五入', palette: 'primary', stage: box('border-radius:28px') },
        { name: '剪切( E)', note: 'Straight corners; <code>material</code> has no cut family yet', palette: 'primary', stage: '<div class="shape-box shape-box--cut"></div>' },
      ],
    },
    {
      id: 'optical', title: '光学圆度',
      text: `${quote('corner-radius-scale', 'When nesting rounded objects, avoid using the same corner radii for both objects.')} Take the padding off the outer radius: outer radius − padding = inner radius. material does not compute it for you; in CSS, <code>calc(var(--mtrl-sys-shape-corner-extra-large) - 12px)</code> gives the inner radius of a 12px padding.`,
      tiles: [
        { name: 'Do', note: 'Outer 48dp, padding 14dp, inner 34dp', palette: 'tertiary', stage: '<div class="shape-nest" style="--outer:48px;--pad:14px;--inner:34px"><div></div></div>' },
        { name: 'Don\'t', note: 'The same 48dp inside and out', palette: 'tertiary', stage: '<div class="shape-nest" style="--outer:48px;--pad:14px;--inner:48px"><div></div></div>' },
      ],
    },
  ];
}

// ─── The shape library ───

const FAMILIES: { id: string; title: string; text: string; names: MaterialShapeName[] }[] = [
  { id: 'basic', title: '基本表格', text: '圆形、多边形及其圆形表兄弟: 库的平稳端。在材料中,每个形状都是它自己的导出 <code>材料/核心/形状</code>,因此一个页面只包含它导入的形状; <code>材质形状Path( 名称, 大小)</code> 给出其 SVG 路径,并 <code>形状剪贴板( 名称)</code> a CSS <code>clip-path</code>.', names: ['circle', 'square', 'oval', 'pill', 'semiCircle', 'arch', 'fan', 'slanted', 'arrow', 'triangle', 'diamond', 'pentagon', 'gem', 'clamShell'] },
  { id: 'cookies', title: '饼干和太阳', text: '扇贝边缘从四起起起至十二起起起起起入入入入入出入入入入取出出出入入入出出出出出入出出出入取出出入出入出出入出取出出出出取出出入入出出入入取出入出出取出入出入入出入出入取出入入出取出入入入取入出出出取入出出入取入出入出取入出入入取入入出出取入入出', names: ['cookie4Sided', 'cookie6Sided', 'cookie7Sided', 'cookie9Sided', 'cookie12Sided', 'sunny', 'verySunny'] },
  { id: 'bursts', title: '花和花 衬衫', text: '指向和被打出形体,对于最响亮的时刻。', names: ['burst', 'softBurst', 'boom', 'softBoom', 'flower', 'clover4Leaf', 'clover8Leaf'] },
  { id: 'soft', title: '柔软又有乐趣', text: '普法,有像素和亲切的形式.', names: ['puffy', 'puffyDiamond', 'pixelCircle', 'pixelTriangle', 'bun', 'heart', 'ghostish'] },
];

function library(): Section[] {
  const palettes: Palette[] = ['primary', 'secondary', 'tertiary', 'bold', 'surface', 'inverse'];
  let n = 0;
  return [
    ...FAMILIES.map(({ id, title, text: body, names }) => ({
      id, title, text: body,
      tiles: names.map(name => ({ name: SHAPE_LABELS[name], palette: palettes[n++ % palettes.length], codes: [`${shapeExport(name)}()`], stage: svg(place(name, (240 - LIBRARY_SIZE) / 2, (150 - LIBRARY_SIZE) / 2, LIBRARY_SIZE, 'a')) })),
    })),
    {
      id: 'in-use', title: '使用中',
      text: `${quote('corner-radius-scale', 'Use the shape library for mostly visual elements. Avoid applying unconventional shapes to text-heavy containers.')} Pass one shape export from <code>material/core/shapes</code> to <code>polygonClip</code> to tree-shake the rest of the library, or look one up by name with <code>shapeClip</code>. For a shape of your own, <code>roundedPolygon()</code>, <code>regularPolygon()</code> and <code>star()</code> build it, <code>polygonPath()</code> draws it and <code>polygonClip()</code> clips with it.`,
      tiles: [
        { name: '拱门上的照片', palette: 'secondary', codes: ['polygonClip(shapeArch())', "shapeClip('arch')"], stage: `<div class="shape-tile__center"><img class="shape-tile__photo" src="${photo('1018/480/480')}" width="480" height="480" alt="" style="clip-path:${polygonClip(shapeArch())}"></div>` },
        { name: '一张9边饼干的照片', codes: ["shapeClip('cookie9Sided')"], palette: 'tertiary', stage: svg(cropped('1018/480/480', 'cookie9Sided', 66, 8, 134)) },
        { name: '神通神通', palette: 'primary', stage: svg(cropped('158/320/320', 'cookie12Sided', 20, 38, 70) + cropped('452/320/320', 'puffy', 86, 38, 70) + cropped('158/320/320', 'clover8Leaf', 152, 38, 70)) },
      ],
    },
  ];
}

// ─── Shape morph ───

const PAIRS: [MaterialShapeName, MaterialShapeName][] = [['circle', 'cookie4Sided'], ['square', 'flower'], ['pill', 'sunny'], ['triangle', 'heart'], ['gem', 'clover8Leaf'], ['burst', 'softBoom']];

function morph(): Section[] {
  const palettes: Palette[] = ['bold', 'primary', 'secondary', 'tertiary', 'inverse', 'surface'];
  return [
    {
      id: 'pairs', title: '任何形状变成任何其他',
      text: `${quote('shape-morph', 'The Material shape library contains many types of shapes that can all morph seamlessly into each other')}. In material, every shape of the library is a rounded polygon (<code>materialShape(name)</code>), the form a morph works on. material has no public morph function yet, so the morphs on this page are drawn by md3.io itself.`,
      tiles: PAIRS.map(([a, b], i) => ({ name: `${SHAPE_LABELS[a]} to ${SHAPE_LABELS[b].toLowerCase()}`, palette: palettes[i], live: true, stage: svg(centred(a, b)) })),
    },
    {
      id: 'motion', title: '两项动议办法',
      text: `${quote('shape-morph', 'Shape morphing uses the expressive motion scheme by default. This can be switched to the standard motion scheme as needed.')} The expressive spring is the bouncier one. In material, its components pick their own spring; there is no public setting for a morph's scheme yet.`,
      tiles: [
        { name: '表达式', note: 'The default', palette: 'primary', live: true, stage: svg(centred('cookie9Sided', 'pill', 'a', 'expressive')) },
        { name: '标准', palette: 'primary', live: true, stage: svg(centred('cookie9Sided', 'pill', 'a', 'standard')) },
      ],
    },
    {
      id: 'components', title: '组件',
      text: `${quote('shape-morph', 'Material uses shape morphing in the standard button group and loading indicator components.')} In material, both morph out of the box: <code>&lt;m-loading-indicator&gt;</code> loops through its shapes, or follows a <code>value</code> from 0 to 1, and in <code>&lt;m-button-group kind="standard"&gt;</code> a pressed button widens while its neighbours make room.`,
      tiles: [
        { name: '加载指示器', note: 'Shapes morph while a short wait lasts', palette: 'surface', live: true, stage: `<div class="shape-tile__center shape-tile__row">${raw('m-loading-indicator', { 'aria-label': 'Loading' })}${raw('m-loading-indicator', { contained: true, 'aria-label': 'Loading' })}</div>` },
        { name: '标准按钮组', note: 'Press a button: it widens, its neighbours make room', palette: 'surface', live: true, stage: `<div class="shape-tile__center">${raw('m-button-group', { kind: 'standard', selection: 'single', value: 'b', 'aria-label': 'Standard button group' }, ['A', 'B', 'C'].map(word => `<m-button-group-item value="${word.toLowerCase()}">${word}</m-button-group-item>`).join(''))}</div>` },
      ],
    },
  ];
}

// ─── The pages ───

export const SHAPE_PAGES = [
  { slug: 'principles', title: '原则', summary: 'Seven ideas from M3 on using shape well, each drawn with material\'s shapes.', build: principles,
    media: () => svg(place('cookie12Sided', 10, 8, 150, 'd') + place('clover8Leaf', 110, 30, 96, 'a', 10) + place('gem', 64, 74, 60, 'b') + place('circle', 196, 108, 26, 'c')), palette: 'tertiary' as Palette },
  { slug: 'corner-radius-scale', title: '角半径尺度', summary: '从无到满有十步,谁读取,对称相通,内角相通和光学圆相通.', build: scale,
    media: () => `<div class="shape-steps">${['none', 'extra-small', 'small', 'medium', 'large', 'extra-large', 'extra-extra-large', 'full'].map(step => `<span style="border-radius:${token(step)}"></span>`).join('')}</div>`, palette: 'primary' as Palette },
  { slug: 'library', title: '形状库', summary: 'All 35 shapes of M3\'s library, each one its own export in material/core/shapes.', build: library,
    media: () => svg((['flower', 'cookie4Sided', 'heart', 'sunny', 'pixelCircle', 'arch'] as MaterialShapeName[]).map((name, i) => place(name, 20 + (i % 3) * 72, 6 + Math.floor(i / 3) * 72, 62, ['a', 'c', 'd'][(i + Math.floor(i / 3)) % 3]!)).join('')), palette: 'secondary' as Palette },
  { slug: 'morph', title: '形状形态', summary: '任何形状的形态都变成任何其他的,具有表现或标准运动.', build: morph,
    media: () => svg(looping('circle', 'cookie9Sided', 56, 0, 150)), palette: 'bold' as Palette },
] as const;

const media = (page: (typeof SHAPE_PAGES)[number]) => `<div slot="media" class="shape-media shape-pal--${page.palette}">${page.media()}</div>`;

export const shapeOverview = () => ({
  html: `<div class="docs-grid shape-overview" data-shape-page>${SHAPE_PAGES.map(page => docCard({ name: page.title, href: `/styles/shape/${page.slug}/`, summary: page.summary, media: media(page) })).join('')}</div>`
    + `<p class="shape-source">From <a href="${M3_SHAPE}overview-principles">M3's shape guidelines</a>, read on 19 December 2026.</p>`,
});

export function shapeSection(slug: string) {
  const page = SHAPE_PAGES.find(item => item.slug === slug);
  if (!page) return undefined;
  const { html, toc } = sections(page.build());
  return { title: page.title, summary: page.summary, html: `<div class="shape-page" data-shape-page>${html}</div>`, toc };
}

export const shapeDrawer = () => ({ name: '形状', id: 'shape', href: '/styles/shape/', items: SHAPE_PAGES.map(page => ({ name: page.title, href: `/styles/shape/${page.slug}/` })) });
