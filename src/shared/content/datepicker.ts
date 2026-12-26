// The date picker's playground content: its named content sets and its registry entry.
import type { DatePickerConfig } from 'material/components/datepicker';
import { type ComponentState, type Scenario, bool, choose, date, disabled, section, string, text, toggle } from './types';

/**
 * A named date picker: the field the guidelines figure shows.
 * `default` is not here: today's "Choose a date" field stays exactly as it was.
 * The calendar is open on the stage. The factory config has no `open` field;
 * the preview and the Vanilla tab call `open()` after the picker is in the
 * page, and the element tabs set the `open` attribute.
 */
interface DateSet {
  name: string;
  label: string;
  /** A single date, or the start of a range. `YYYY-MM-DD`. */
  value: string;
  end?: string;
  supportingText?: string;
}

/**
 * Named date pickers from m3.material.io/components/date-pickers/guidelines
 * (read 7 October 2026). The trip's "Depart - Return dates" is the dialog
 * title: the full-screen header prints `label` there
 * (`material/src/components/datepicker/render.ts`, the modal title), and the
 * headline "Aug 17 – Aug 23" is the component's own formatting of the range.
 */
const dateSets: Record<string, DateSet> = {
  'profile-form': {
    name: '配置表单',
    label: 'DOB',
    value: '1979-08-18',
    supportingText: 'MM/DD/YYYY',
  },
  'trip-dates': {
    name: '旅行日期',
    label: '离开 - 返回日期',
    value: '2025-08-17',
    end: '2025-08-23',
    supportingText: '离开 - 返回日期',
  },
  'date-of-birth': {
    name: '出生日期',
    label: '出生日期',
    value: '1979-08-18',
  },
};

const dateSet = (state: ComponentState): DateSet | undefined => dateSets[string(state, 'dateSet')];

const dateSetControl = {
  ...choose('dateSet', '摘取日期者', ['default', 'profile-form', 'trip-dates', 'date-of-birth'], 'default', 'select'),
  labels: { default: 'Default', 'profile-form': 'Profile form', 'trip-dates': 'Trip dates', 'date-of-birth': 'Date of birth' },
};

const gated = { enabledWhen: 'dateContentDefault' } as const;

const source = 'https://m3.material.io/components/date-pickers/guidelines';

const datepickerScenarios: readonly Scenario[] = [
  {
    id: 'profile-form', name: '配置表单', source,
    description: '1979年18月8日,一个DOB球场,1979年8月的会展会会展会于18日开通.',
    options: { dateSet: 'profile-form' },
  },
  {
    id: 'trip-dates', name: '旅行日期', source,
    description: '出道-回回回日期为2025年8月17日至23日,全屏历.',
    options: { dateSet: 'trip-dates', variant: 'fullscreen', range: true },
  },
  {
    id: 'date-of-birth', name: '出生日期', source,
    description: '1979年8月18日的出生日期对话。',
    options: { dateSet: 'date-of-birth', variant: 'modal-input' },
  },
];

export const datepickerComponent = {
  group: 'Selection & input', name: '日期选择器', factory: 'createDatePicker', variable: 'datePicker',
  description: '选择日期或按键盘输入。探索日历和输入模式、范围、和选择限制。',
  summary: '日期和范围的日历和键盘条目。', styles: ['datepicker'],
  scenarios: datepickerScenarios,
  controls: [
    ...section('外观', [choose('variant', '变体', ['docked', 'modal', 'modal-input', 'fullscreen'], 'docked', 'select'), { ...choose('initialView', '初始视图', ['day', 'month', 'year'], 'day'), ...gated }]),
    ...section('内容', [dateSetControl, { ...text('label', '标签', 'Choose a date'), ...gated }, { ...date('value', 'Date', '2026-09-21'), ...gated }, { ...date('endDate', 'Range end', '2026-09-25'), enabledWhen: 'rangeEndEnabled' }, { ...choose('dateFormat', '日期格式', ['MM/DD/YYYY', 'DD/MM/YYYY', 'YYYY-MM-DD'], 'MM/DD/YYYY', 'select'), ...gated }]),
    ...section('行为', [{ ...toggle('range', '日期范围'), ...gated }, toggle('closeOnSelect', '关闭选中内容'), disabled, toggle('bounded', '限制日期'), { ...date('minDate', 'Earliest date', '2026-09-01'), enabledWhen: 'bounded' }, { ...date('maxDate', 'Latest date', '2026-10-31'), enabledWhen: 'bounded' }]),
  ],
  config: (state: ComponentState): DatePickerConfig => {
    const named = dateSet(state);
    const limits = state.bounded ? { minDate: string(state, 'minDate'), maxDate: string(state, 'maxDate') } : {};
    // A named picker carries the figure's own label and dates. The default
    // stays today's field, its label and date controls driving it.
    if (named) {
      const range = named.end !== undefined;
      return {
        variant: string(state, 'variant'), initialView: string(state, 'initialView'), selectionMode: range ? 'range' : 'single',
        value: range ? [named.value, named.end!] as [string, string] : named.value,
        dateFormat: string(state, 'dateFormat'), label: named.label,
        ...(named.supportingText ? { supportingText: named.supportingText } : {}),
        closeOnSelect: bool(state, 'closeOnSelect'), disabled: bool(state, 'disabled'), ...limits,
      };
    }
    return { variant: string(state, 'variant'), initialView: string(state, 'initialView'), selectionMode: bool(state, 'range') ? 'range' : 'single',
      ...(state.value ? { value: bool(state, 'range') && state.endDate ? [string(state, 'value'), string(state, 'endDate')] as [string, string] : string(state, 'value') } : {}), dateFormat: string(state, 'dateFormat'),
      label: string(state, 'label'), closeOnSelect: bool(state, 'closeOnSelect'), disabled: bool(state, 'disabled'), ...(state.bounded ? { minDate: string(state, 'minDate'), maxDate: string(state, 'maxDate') } : {}) };
  },
};
