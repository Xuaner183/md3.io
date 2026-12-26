// The search's playground content: its named content set and its registry entry.
import type { SearchConfig, SearchSuggestion } from 'material/components/search';
import { symbols } from '../icons';
import { type ComponentState, type Scenario, bool, choose, disabled, pick, section, string, text, toggle } from './types';

/**
 * A named search. `default` is not here: today's places search stays exactly
 * as it was. Contacts and recipes are not here either: a search created already
 * open focuses its back button, and that focus ring paints on the first letter
 * (`material` `dist/components/search/features/states.js:243-247`). They wait
 * for the library. The local branch `held/search-open-view` keeps them as built.
 */
interface SearchSet {
  name: string;
  placeholder: string;
  value: string;
  suggestions: SearchSuggestion[];
  trailing?: NonNullable<SearchConfig['trailingItems']>;
}

const searchSets: Record<string, SearchSet> = {
  messages: {
    name: '信件',
    placeholder: '搜索您的邮件',
    value: '',
    suggestions: [],
    trailing: [{ id: 'mic', type: 'icon', content: symbols.mic, ariaLabel: '语音搜索' }],
  },
};

const searchSet = (state: ComponentState): SearchSet | undefined => searchSets[string(state, 'searchSet')];

const searchSetControl = {
  ...choose('searchSet', '搜索', ['default', 'messages'], 'default', 'select'),
  labels: { default: 'Default', messages: 'Messages' },
};

const gated = { enabledWhen: 'searchContentDefault' } as const;

const source = 'https://m3.material.io/components/search/guidelines';

const searchScenarios: readonly Scenario[] = [
  {
    id: 'messages', name: '信件', source,
    description: '搜索栏读取 搜索您的留言, 并带有麦克风。',
    options: { searchSet: 'messages' },
  },
];

export const searchComponent = {
  group: 'Selection & input', name: '搜索', factory: 'createSearch', variable: 'search',
  description: '从搜索栏开始,然后看到建议停靠或全屏。',
  summary: '以建议和扩展视图搜索 。', styles: ['search'],
  previewStyles: ['card', 'list', 'divider'],
  scenarios: searchScenarios,
  controls: [
    ...section('外观', [choose('variant', '样式', ['contained', 'divided'], 'contained'), choose('initialState', '状态', ['bar', 'view'], 'bar'), choose('viewMode', '查看模式', ['docked', 'fullscreen'], 'docked')]),
    ...section('内容', [searchSetControl, { ...text('placeholder', '占位符', 'Search places'), ...gated }, { ...text('value', '查询', ''), ...gated }, { ...choose('suggestions', '建议', ['places', 'none'], 'places'), ...gated }]),
    ...section('行为', [toggle('showClearButton', '清除按钮', true), toggle('expandOnFocus', '扩展焦点', true), toggle('collapseOnBlur', '模糊的折叠', true), disabled]),
  ],
  config: (state: ComponentState): SearchConfig => {
    const named = searchSet(state);
    const shared = {
      variant: pick(state, 'variant', ['contained', 'divided'], 'contained'),
      initialState: pick(state, 'initialState', ['bar', 'view'], 'bar'),
      viewMode: pick(state, 'viewMode', ['docked', 'fullscreen'], 'docked'),
      showClearButton: bool(state, 'showClearButton'), expandOnFocus: bool(state, 'expandOnFocus'),
      collapseOnBlur: bool(state, 'collapseOnBlur'), disabled: bool(state, 'disabled'), minWidth: 240, maxWidth: 480, name: 'query',
    };
    // A named search carries the figure's own placeholder, query and rows.
    // The default stays today's places list, its query and suggestions controls driving it.
    if (named) {
      return { ...shared, placeholder: named.placeholder, value: named.value, suggestions: named.suggestions, ...(named.trailing ? { trailingItems: named.trailing } : {}) };
    }
    return { variant: pick(state, 'variant', ['contained', 'divided'], 'contained'), initialState: pick(state, 'initialState', ['bar', 'view'], 'bar'), viewMode: pick(state, 'viewMode', ['docked', 'fullscreen'], 'docked'),
      placeholder: string(state, 'placeholder'), value: string(state, 'value'), suggestions: state.suggestions === 'none' ? [] : ['Paris', 'London', 'Lisbon', 'Tokyo'],
      showClearButton: bool(state, 'showClearButton'), expandOnFocus: bool(state, 'expandOnFocus'), collapseOnBlur: bool(state, 'collapseOnBlur'), disabled: bool(state, 'disabled'), minWidth: 240, maxWidth: 480, name: 'query' };
  },
};
