// The time picker's playground content: its named content sets and its registry entry.
import type { TimePickerConfig } from 'material/components/timepicker';
import { TIME_FORMAT, TIME_PICKER_ORIENTATION, TIME_PICKER_TYPE } from 'material/components/timepicker';
import { type ComponentState, type Scenario, bool, choose, disabled, section, string, text, toggle } from './types';

/**
 * A named time picker: the open dialog the guidelines figure shows.
 * `default` is not here: today's 09:30 dial stays exactly as it was, and it
 * stays closed. A named set passes `open: true`, which the factory honors.
 */
interface TimeSet {
  name: string;
  title: string;
  /** `HH:mm`. The typed-time hour is ours: the figure's hour field is empty. */
  value: string;
}

/**
 * Named time pickers from m3.material.io/components/time-pickers/guidelines
 * (read 7 October 2026). The page behind the first two figures is a calendar
 * "Add title" screen and is not part of the picker.
 */
const timeSets: Record<string, TimeSet> = {
  'event-time': { name: '活动时间', title: '选择时间', value: '07:00' },
  'evening-event': { name: '晚间活动', title: '选择时间', value: '20:00' },
  // Hour 9 is ours. The figure's hour field is empty; the minute is 00 and the period is AM.
  'typed-time': { name: '输入时间', title: '输入时间', value: '09:00' },
};

const timeSet = (state: ComponentState): TimeSet | undefined => timeSets[string(state, 'timeSet')];

const timeSetControl = {
  ...choose('timeSet', '时间选择器', ['default', 'event-time', 'evening-event', 'typed-time'], 'default', 'select'),
  labels: { default: 'Default', 'event-time': 'Event time', 'evening-event': 'Evening event', 'typed-time': 'Typed time' },
};

const gated = { enabledWhen: 'timeContentDefault' } as const;

const source = 'https://m3.material.io/components/time-pickers/guidelines';

const timepickerScenarios: readonly Scenario[] = [
  {
    id: 'event-time', name: '活动时间', source,
    description: 'Select time, 07:00 AM, on the 12-hour dial.',
    options: { timeSet: 'event-time' },
  },
  {
    id: 'evening-event', name: '晚间活动', source,
    description: 'Select time, 20:00, on the 24-hour dial.',
    options: { timeSet: 'evening-event', format: '24h' },
  },
  {
    id: 'typed-time', name: '输入时间', source,
    description: '进入时间,上午9点在小时和分钟的球场。',
    options: { timeSet: 'typed-time', type: 'input' },
  },
];

export const timePickerComponent = {
  group: 'Selection & input', name: '时间选择器', factory: 'createTimePicker', variable: 'timePicker',
  description: '在滚动字段、拨号或键盘、页面或对话框中选择时间。请尝试时钟格式、方向和精确度。',
  summary: '滚动字段、拨号或键盘上的时间输入。', styles: ['progress', 'button', 'timepicker'],
  scenarios: timepickerScenarios,
  controls: [
    ...section('外观', [choose('type', '变体', ['dial', 'scroll', 'input'], 'dial'), toggle('inline', '内入'), choose('format', '时钟格式', ['12h', '24h'], '12h'), choose('orientation', '方向', ['vertical', 'horizontal'], 'vertical')]),
    ...section('内容', [timeSetControl, { ...text('title', '标题', 'Select time'), ...gated }, { ...text('value', '时间', '09:30'), kind: 'time', ...gated }]),
    ...section('行为', [toggle('showSeconds', '显示秒'), choose('minuteStep', '分钟步骤', ['1', '5', '15'], '1'), toggle('bounded', '限制时间'), { ...text('minTime', '最难熬的时间', '09:00'), kind: 'time', enabledWhen: 'bounded' }, { ...text('maxTime', '最近时间', '17:30'), kind: 'time', enabledWhen: 'bounded' }]),
  ],
  config: (state: ComponentState): TimePickerConfig => {
    const named = timeSet(state);
    const shared = {
      type: state.type === 'input' ? TIME_PICKER_TYPE.INPUT : state.type === 'scroll' ? TIME_PICKER_TYPE.SCROLL : TIME_PICKER_TYPE.DIAL,
      format: state.format === '24h' ? TIME_FORMAT.MILITARY : TIME_FORMAT.AMPM,
      orientation: state.orientation === 'horizontal' ? TIME_PICKER_ORIENTATION.HORIZONTAL : TIME_PICKER_ORIENTATION.VERTICAL,
      showSeconds: bool(state, 'showSeconds'), minuteStep: Number(state.minuteStep),
      ...(state.bounded ? { minTime: string(state, 'minTime'), maxTime: string(state, 'maxTime') } : {}),
      ...(bool(state, 'inline') ? { inline: true } : {}),
      name: 'time',
    };
    // A named dialog carries the figure's own title and time, and it is open.
    // The default stays today's closed 09:30 dial, its title and time controls driving it.
    if (named) return { ...shared, title: named.title, value: named.value, open: true };
    return { type: state.type === 'input' ? TIME_PICKER_TYPE.INPUT : state.type === 'scroll' ? TIME_PICKER_TYPE.SCROLL : TIME_PICKER_TYPE.DIAL,
      format: state.format === '24h' ? TIME_FORMAT.MILITARY : TIME_FORMAT.AMPM,
      orientation: state.orientation === 'horizontal' ? TIME_PICKER_ORIENTATION.HORIZONTAL : TIME_PICKER_ORIENTATION.VERTICAL,
      title: string(state, 'title'), value: string(state, 'value'), showSeconds: bool(state, 'showSeconds'), minuteStep: Number(state.minuteStep), ...(state.bounded ? { minTime: string(state, 'minTime'), maxTime: string(state, 'maxTime') } : {}), ...(bool(state, 'inline') ? { inline: true } : {}), name: 'time' };
  },
};
