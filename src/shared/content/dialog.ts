// The dialog's playground content: its named content sets and its registry entry.
import type { DialogConfig } from 'material/components/dialog';
import { type ComponentState, type Control, type Scenario, bool, choose, paragraph, section, string, text, toggle } from './types';

/** A named dialog: the headline, body and action buttons the guidelines figure shows. */
interface DialogSet {
  name: string;
  title: string;
  body: string;
  buttons: NonNullable<DialogConfig['buttons']>;
}

/**
 * Named dialogs from m3.material.io/components/dialogs/guidelines (read 6 October
 * 2026). `default` is not here: today's save-changes dialog stays exactly as it
 * was. The guidelines' create-event figure is not a set: its Create action sits
 * in the header, which this dialog builds from title, subtitle and close only —
 * see briefs/gaps.md.
 */
const dialogSets: Record<string, DialogSet> = {
  'location-permission': {
    name: '地点许可',
    title: '使用定位服务吗?',
    body: 'Let this service help other apps determine your location. This means sharing anonymous location data, even when no apps are running.',
    buttons: [{ text: '不同意', variant: 'text' }, { text: '同意', variant: 'tonal' }],
  },
  'discard-draft': {
    name: '丢弃草稿',
    title: '丢弃未保存的更改 ?',
    body: "You have changes that won't be saved if you close.",
    buttons: [{ text: '继续编辑', variant: 'text' }, { text: '丢弃', variant: 'text' }],
  },
  'out-of-stock': {
    name: '库存出',
    title: '库存出',
    body: 'The item in your cart is no longer available',
    buttons: [{ text: 'OK', variant: 'text' }],
  },
};

const dialogSet = (state: ComponentState): DialogSet | undefined => dialogSets[string(state, 'dialogSet')];

const dialogSetControl: Control = {
  ...choose('dialogSet', '对话框', ['default', 'location-permission', 'discard-draft', 'out-of-stock'], 'default', 'select'),
  labels: { default: 'Default', ...Object.fromEntries(Object.entries(dialogSets).map(([id, set]) => [id, set.name])) },
};

/**
 * The dialog's scenarios, from m3.material.io (read 6 October 2026). Options name
 * playground controls only; every one opens declared, like a dialog caught mid-task.
 */
const dialogScenarios: readonly Scenario[] = [
  {
    id: 'location-permission', name: '地点许可', source: 'https://m3.material.io/components/dialogs/guidelines',
    description: "A first-run ask to share location even when no apps are running; the two buttons make either answer one tap.",
    options: { dialogSet: 'location-permission', open: true, closeButton: false, actions: true },
  },
  {
    id: 'discard-draft', name: '丢弃草稿', source: 'https://m3.material.io/components/dialogs/guidelines',
    description: '关闭未保存的更改编辑器: 返回编辑, 或将草稿丢弃 。',
    options: { dialogSet: 'discard-draft', open: true, closeButton: false, actions: true },
  },
  {
    id: 'out-of-stock', name: '库存出', source: 'https://m3.material.io/components/dialogs/guidelines',
    description: "Checkout finds the cart's item no longer available; one acknowledgement closes the notice.",
    options: { dialogSet: 'out-of-stock', open: true, closeButton: false, actions: true },
  },
];

export const dialogComponent = {
  group: '内容容器', name: '对话框', factory: 'createDialog', variable: 'dialog',
  description: '专注于决定,打开对话来尝试它的内容、行动和解雇。',
  summary: '任务或决定的焦点面.', styles: ['progress', 'button', 'divider', 'dialog'],
  scenarios: dialogScenarios,
  controls: [
    ...section('外观', [choose('size', '尺寸', ['small', 'medium', 'large', 'fullwidth', 'fullscreen'], 'small', 'select'), choose('animation', '动画', ['scale', 'slide-up', 'slide-down', 'fade'], 'scale', 'select'), toggle('divider', '分割符')]),
    ...section('内容', [dialogSetControl, { ...text('title', '标题', 'Save your changes?'), enabledWhen: 'dialogContentDefault', replaced: 'dialogContentDefault' }, { ...text('subtitle', '字幕', ''), enabledWhen: 'dialogContentDefault', replaced: 'dialogContentDefault' }, { ...text('content', '体质', 'Keep your changes before leaving this view.'), enabledWhen: 'dialogContentDefault', replaced: 'dialogContentDefault' }, toggle('actions', '显示动作', true), choose('footerAlignment', '行动协调', ['right', 'left', 'center', 'space-between'], 'right', 'select')]),
    ...section('行为', [toggle('open', '打开'), toggle('closeButton', '关闭按钮', true), toggle('closeOnOverlayClick', '退职', true), toggle('closeOnEscape', '与逃逸有关的解雇', true)]),
  ],
  config: (state: ComponentState): DialogConfig => {
    const named = dialogSet(state);
    const title = named?.title ?? string(state, 'title');
    return {
      ...(named ? { title, content: paragraph(named.body) } : { title, subtitle: string(state, 'subtitle'), content: paragraph(string(state, 'content')) }),
      ariaLabel: title.trim() || 'Example dialog',
      size: string(state, 'size'),
      animation: string(state, 'animation'),
      divider: bool(state, 'divider'),
      open: bool(state, 'open'),
      closeButton: bool(state, 'closeButton'),
      closeOnOverlayClick: bool(state, 'closeOnOverlayClick'),
      closeOnEscape: bool(state, 'closeOnEscape'),
      footerAlignment: string(state, 'footerAlignment'),
      buttons: named
        ? (state.actions ? named.buttons.map((button) => ({ ...button, closeDialog: true })) : [])
        : state.actions
          ? [{ text: '取消', variant: 'text', closeDialog: true }, { text: '保存', variant: 'filled', closeDialog: true }]
          : [],
    };
  },
};
