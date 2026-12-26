// The carousel's playground content: its slides builders and its registry entry, moved
// from src/shared/components.ts. The photographs themselves live in
// src/shared/carousel-photos.ts.
import type { CarouselConfig, CarouselSlide } from 'material/components/carousel';
import { type CarouselVariant, carouselPhoto, carouselPhotos, carouselPhotoUrl } from '../carousel-photos';
import { type ComponentState, type Control, type Scenario, bool, choose, pick, range, section, string, toggle } from './types';

/** Every captioned photo, the layout's own twenty-four first: a collection long enough to browse. */
const carouselSlides = (state: ComponentState) => {
  const variant = pick(state, 'variant', ['multi-browse', 'uncontained', 'hero', 'hero-center', 'full-screen'], 'multi-browse');
  return carouselPhotos(variant).map(photo => ({ image: carouselPhotoUrl(variant, photo.id), alt: `${photo.title}, ${photo.location}`, ...(state.captions ? { title: photo.title, description: photo.location } : {}) }));
};

/** One photo of a named collection, by catalog id; the caption it carries, if it carries one. */
type SetPhoto = readonly [id: number, title?: string];

/** A named collection: catalog photos with the captions the set fixes. */
interface CarouselSet {
  name: string;
  /** The carousel's accessible name; the default stays "Places to explore". */
  ariaLabel: string;
  /** The layout whose photo size the set's image URLs ask for. */
  size: CarouselVariant;
  photos: readonly SetPhoto[];
}

/**
 * Named collections from m3.material.io/components/carousel/guidelines (read 6
 * October 2026); each photo was opened and checked to be what its figure shows.
 * `default` is not here: each layout shows its own twenty-four photos first,
 * then the rest of the catalog. The figures' trailing "Show all" is in neither set: the carousel
 * offers no place for one action after the last item
 * (material/src/components/carousel/types.ts, CarouselConfig), so it is
 * recorded as a gap rather than faked.
 */
const carouselSets: Record<string, CarouselSet> = {
  // The figure: one large plant photo, a narrow second, and no captions of any kind.
  'featured-collection': {
    name: '特色收藏',
    ariaLabel: '特色收藏',
    size: 'hero',
    photos: [[958], [530], [106], [803], [55]],
  },
  // The figure: three items, widest first, "79 Events" and "12 Cities" on the
  // first two and nothing visible on the third.
  'curated-lists': {
    name: '被解析的列表',
    ariaLabel: '被解析的列表',
    size: 'multi-browse',
    photos: [[453, '79 Events'], [348, '12 Cities'], [832]],
  },
};

const carouselSet = (state: ComponentState): CarouselSet | undefined => carouselSets[string(state, 'carouselSet')];

const setSlides = (set: CarouselSet): CarouselSlide[] => set.photos.map(([id, title]) => {
  const photo = carouselPhoto(id);
  return { image: carouselPhotoUrl(set.size, id), alt: `${photo.title}, ${photo.location}`, ...(title ? { title } : {}) };
});

const carouselSetControl: Control = {
  ...choose('carouselSet', '收藏', ['default', 'featured-collection', 'curated-lists'], 'default', 'select'),
  labels: { default: 'Default', ...Object.fromEntries(Object.entries(carouselSets).map(([id, set]) => [id, set.name])) },
};

/**
 * The carousel's scenarios, from m3.material.io (read 6 October 2026). Options
 * name playground controls only; a named collection fixes its own captions.
 * The featured set's width (460) holds its one large photo at the figure's
 * share of the stage; the curated set's (240) sits both captioned items at
 * the largest keyline size, where their captions read in full.
 */
const carouselScenarios: readonly Scenario[] = [
  {
    id: 'featured-collection', name: '特色收藏', source: 'https://m3.material.io/components/carousel/guidelines',
    description: '一个花园的特色是它的植物:一幅大相片,更窄的预览片,更是同类.',
    options: { carouselSet: 'featured-collection', variant: 'hero', itemWidth: '460' },
  },
  {
    id: 'curated-lists', name: '被解析的列表', source: 'https://m3.material.io/components/carousel/guidelines',
    description: '浏览所保存列表:79个事件,12个城市,以及第三个没有自己标签的.',
    options: { carouselSet: 'curated-lists', variant: 'multi-browse', itemWidth: '240' },
  },
];

export const carouselComponent = {
  group: '内容容器', name: '轮播图', factory: 'createCarousel', variable: 'carousel',
  description: '浏览带有旋转木马布局的收藏。刷新、滚动或使用箭头键。',
  summary: '五道出一一一一观相藏.', styles: ['carousel'],
  // The preview's remote (icon buttons and a slider), which the copied code does not build.
  previewStyles: ['icon-button', 'slider'],
  previewOnly: ['.carousel-remote'],
  scenarios: carouselScenarios,
  controls: [
    ...section('外观', [choose('variant', '变体', ['multi-browse', 'uncontained', 'hero', 'hero-center', 'full-screen'], 'multi-browse', 'select'), { ...range('cornerRadius', '角半径', '28'), max: 48 }]),
    ...section('版式', [{ ...range('itemWidth', '项目宽度', '280'), min: 120, max: 480, step: 20 }, { ...range('gap', '差距', '8'), max: 32 }, { ...range('padding', '铺垫', '16'), max: 48 }]),
    ...section('内容', [carouselSetControl, { ...toggle('captions', '说明', true, 'slidesDefault'), replaced: 'slidesDefault' }, { ...choose('initialSlide', '当前幻灯片', Array.from({ length: carouselPhotos('multi-browse').length }, (_, index) => String(index)), '0', 'select'), enabledWhen: 'slidesDefault' }]),
    ...section('行为', [toggle('snap', '与项目对齐', false)]),
  ],
  config: (state: ComponentState): CarouselConfig => {
    const set = carouselSet(state);
    const slides = set ? setSlides(set) : carouselSlides(state);
    return {
      variant: pick(state, 'variant', ['multi-browse', 'uncontained', 'hero', 'hero-center', 'full-screen'], 'multi-browse'),
      itemWidth: Number(state.itemWidth), gap: Number(state.gap), padding: Number(state.padding), cornerRadius: Number(state.cornerRadius), snap: bool(state, 'snap'),
      // A named collection is shorter than the default collection.
      initialSlide: Math.min(Number(state.initialSlide), slides.length - 1),
      ariaLabel: set?.ariaLabel ?? 'Places to explore',
      slides,
    };
  },
};
