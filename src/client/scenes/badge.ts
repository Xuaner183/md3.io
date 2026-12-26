import createBadge, { type BadgeConfig } from 'material/components/badge';
import createIconButton from 'material/components/icon-button';
import createList, { type ListItem } from 'material/components/list';
import createNavigationBar from 'material/components/navigation-bar';
import { createAppBar } from 'material/components/top-app-bar';
import { symbols } from '../../shared/icons';

function heading(text: string): HTMLHeadingElement {
  const element = document.createElement('h2');
  element.textContent = text;
  return element;
}

function mailScene(host: HTMLElement, config: BadgeConfig, message: (value: string) => void) {
  const folders = [
    { id: 'inbox', label: '收件箱', icon: symbols.inbox, activeIcon: symbols.inboxFill, active: true, rows: [
      { headline: '玛雅·帕特尔', supportingText: '订单已经发了' },
      { headline: '工作室日历', supportingText: '星期一审查的最新时间' },
    ] },
    { id: 'sent', label: '发送', icon: symbols.send, rows: [
      { headline: '致:卢卡·比安奇', supportingText: '今日回顾的说明' },
    ] },
    { id: 'archive', label: '存档', icon: symbols.archive, rows: [
      { headline: '旅行台', supportingText: '预订确认' },
    ] },
  ];
  const inbox = folders[0]!;
  const title = heading(inbox.label);
  const list = document.createElement('m-list');
  list.setAttribute('aria-label', 'Messages');
  list.setAttribute('selection', 'none');
  const showFolder = (folder: typeof inbox) => {
    title.textContent = folder.label;
    list.replaceChildren(...folder.rows.map(({ headline, supportingText }) => {
      const item = document.createElement('m-list-item');
      item.setAttribute('headline', headline);
      item.setAttribute('supporting-text', supportingText);
      return item;
    }));
  };
  showFolder(inbox);
  const bar = createNavigationBar({ items: folders, itemLayout: 'vertical', ariaLabel: '邮件文件夹' });
  host.append(title, list, bar.element);

  // The navigation factory marks the active button with aria-current. Its
  // built-in badge takes a label but has no max, color or position controls.
  const target = bar.element.querySelector<HTMLElement>('[aria-current="page"]')!;
  const badge = createBadge({ ...config, target });
  badge.wrapper?.classList.add('badge-scene__inbox');
  if (badge.isVisible()) {
    badge.element.id = 'inbox-unread-count';
    target.setAttribute('aria-describedby', badge.element.id);
  }
  bar.on('select', ({ index }) => {
    const folder = folders[index]!;
    showFolder(folder);
    message(folder.label);
  });
  return () => { badge.destroy(); bar.destroy(); };
}

function chatScene(host: HTMLElement, config: BadgeConfig, message: (value: string) => void) {
  const badge = createBadge(config);
  const items: ListItem[] = [
    { id: 'studio', headline: '工作室组', supportingText: '玛雅:我已发去新草图', leading: { type: 'avatar', content: 'S' }, trailing: { type: 'custom', content: badge.element } },
    { id: 'luca', headline: '卢卡·比安奇', supportingText: '车站见', leading: { type: 'avatar', content: 'L' }, trailing: { type: 'text', content: '9:24' } },
    { id: 'riley', headline: '陈丽', supportingText: '湖边的照片', leading: { type: 'avatar', content: 'R' }, trailing: { type: 'text', content: '8:10' } },
  ];
  const list = createList({ items, ariaLabel: '对话' });
  host.append(heading('Chats'), list.element);
  list.on('select', ({ item }) => message(`Selected ${item.headline}`));
  return () => { list.destroy(); badge.destroy(); };
}

function notificationScene(host: HTMLElement, config: BadgeConfig, message: (value: string) => void) {
  const bar = createAppBar({ title: '工作空间', scrollable: false });
  const bell = createIconButton({ icon: symbols.notifications, ariaLabel: '通知' });
  bar.addTrailingElement(bell.element);
  const badge = createBadge({ ...config, target: bell.element });
  if (badge.isVisible()) {
    badge.element.id = 'workspace-new-notification';
    bell.element.setAttribute('aria-describedby', badge.element.id);
  }
  const summary = document.createElement('p');
  summary.className = 'badge-scene__summary';
  summary.textContent = 'Today';
  const list = createList({
    ariaLabel: '通知', trackSelection: false,
    items: [{ headline: '设计审查', supportingText: '玛雅分享了新素描' }],
  });
  const panel = document.createElement('div');
  panel.id = 'workspace-notifications';
  panel.hidden = true;
  panel.append(list.element);
  bell.element.setAttribute('aria-controls', panel.id);
  bell.element.setAttribute('aria-expanded', 'false');
  bell.on('click', () => {
    const open = panel.hidden;
    panel.hidden = !open;
    bell.element.setAttribute('aria-expanded', String(open));
    message(open ? 'Notifications opened' : 'Notifications closed');
  });
  host.classList.add('badge-scene--app-bar');
  host.append(bar.element, summary, panel);
  return () => { badge.destroy(); bell.destroy(); bar.destroy(); list.destroy(); };
}

export function createBadgeScene(scene: 'mail' | 'chat' | 'notifications', config: BadgeConfig, message: (value: string) => void) {
  const element = document.createElement('div');
  element.className = 'badge-scene';
  const mount = { mail: mailScene, chat: chatScene, notifications: notificationScene }[scene];
  return { element, destroy: mount(element, config, message) };
}
