import type { ScrollFieldConfig } from 'material/components/scroll-field';
import { type ComponentState, bool, choose, disabled, pick, section, string, text, toggle } from './types';

/** The settings-card recipe's months, as its Date field names them (three letters, as the Month example). */
export const SETTINGS_MONTHS: readonly string[] = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
/** The days a month has, leap years included, by its index (0 is January). */
export const daysInMonth = (year: number, monthIndex: number): number => new Date(year, monthIndex + 1, 0).getDate();

const VALUE_SETS = {
  numbers: {
    values: Array.from({ length: 60 }, (_, i) => i),
    value: 15,
    format: (v: number | string) => String(v).padStart(2, '0'),
    formatCode: "(v) => String(v).padStart(2, '0')",
  },
  decimals: {
    values: Array.from({ length: 101 }, (_, i) => Number((i * 0.1).toFixed(1))),
    value: 2.5,
    format: (v: number | string) => Number(v).toFixed(1),
    formatCode: '(v) => Number(v).toFixed(1)',
  },
  strings: {
    values: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    value: 'M',
    format: (v: number | string) => String(v),
    formatCode: undefined,
  },
  steps: {
    values: Array.from({ length: 40 }, (_, i) => (i + 1) * 50),
    value: 450,
    format: (v: number | string) => Number(v).toLocaleString('en'),
    formatCode: "(v) => Number(v).toLocaleString('en')",
  },
} as const;

export const scrollFieldFormatCode = (state: ComponentState): string | undefined =>
  VALUE_SETS[pick(state, 'valuesSet', ['numbers', 'decimals', 'strings', 'steps'], 'numbers')].formatCode;

export const scrollFieldsComponent = {
  group: 'Selection & input',
  name: '滚动字段',
  factory: 'createScrollField',
  variable: 'field',
  description: '通过拖放、滚动、使用键盘或打字从有限或循环列表中选择一个值。',
  summary: '以可选文本输入来抓取滚动选择器 。',
  styles: ['scroll-field'],
  previewStyles: ['card', 'list', 'divider'],
  scenarios: [],
  controls: [
    ...section('外观', [
      choose('size', '尺寸', ['small', 'medium', 'large', 'auto'], 'medium'),
      choose('sizing', '大小', ['hug', 'fill', 'fixed'], 'hug'),
    ]),
    ...section('内容', [
      choose('valuesSet', '数值', ['numbers', 'decimals', 'strings', 'steps'], 'numbers'),
      text('label', '标签', 'Minutes'),
    ]),
    ...section('行为', [
      toggle('loop', '循环', true),
      toggle('textInput', '文本输入', true),
      choose('mode', '模式', ['scroll', 'input'], 'scroll'),
      toggle('error', '错误'),
      disabled,
    ]),
  ],
  config: (state: ComponentState): ScrollFieldConfig => {
    const preset = VALUE_SETS[pick(state, 'valuesSet', ['numbers', 'decimals', 'strings', 'steps'], 'numbers')];
    return {
      label: string(state, 'label'),
      values: preset.values,
      value: preset.value,
      format: preset.format,
      size: pick(state, 'size', ['small', 'medium', 'large', 'auto'], 'medium'),
      sizing: pick(state, 'sizing', ['hug', 'fill', 'fixed'], 'hug'),
      loop: bool(state, 'loop'),
      textInput: bool(state, 'textInput'),
      mode: pick(state, 'mode', ['scroll', 'input'], 'scroll'),
      ...(bool(state, 'error') ? { error: 'Out of range' } : {}),
      ...(bool(state, 'disabled') ? { disabled: true } : {}),
    };
  },
};
