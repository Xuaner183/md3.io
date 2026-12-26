import type { SkeletonConfig } from 'material-addons/components/skeleton';
import { choose, pick, section, type ComponentDefinition } from './types';

const variants = ['text', 'circle', 'rect'] as const;
const motions = ['wave', 'pulse'] as const;
const sizes = ['small', 'medium', 'large'] as const;

export const skeletonComponent: ComponentDefinition<SkeletonConfig> = {
  group: '扩展组件', name: '骨架屏', factory: 'createSkeleton', variable: 'skeleton',
  description: '装入时保留内容空间 。',
  summary: '显示与来件内容形状相同的占位符 。',
  styles: [],
  controls: [
    ...section('外观', [choose('variant', '形状', variants, 'text'), choose('size', '尺寸', sizes, 'medium'), choose('motion', '动议', motions, 'wave')]),
  ],
  scenarios: [
    { id: 'headline-loading', name: '装入文章', description: '留有空间,一篇文章的第一行。', options: { variant: 'text', size: 'large', motion: 'wave' }, source: 'https://github.com/floor/material-addons/tree/v3.2.0#skeleton' },
    { id: 'avatar-loading', name: '装入外观', description: '保留图片的足迹。', options: { variant: 'circle', size: 'large', motion: 'pulse' }, source: 'https://github.com/floor/material-addons/tree/v3.2.0#skeleton' },
  ],
  config: state => {
    const variant = pick(state, 'variant', variants, 'text');
    return { variant, size: pick(state, 'size', sizes, 'medium'), motion: pick(state, 'motion', motions, 'wave'), ...(variant === 'text' ? { lines: 3 } : {}) };
  },
};
