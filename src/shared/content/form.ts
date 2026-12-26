import { choose, section, type ComponentDefinition } from './types';

export interface FormDemo {
  label: string;
  name: string;
  email: string;
  submit: string;
}

export const formComponent: ComponentDefinition<FormDemo> = {
  group: '扩展组件', name: '表单', factory: 'createForm', variable: 'form',
  description: '构建布局中的字段,验证其值,并在提交前跟踪编辑。',
  summary: '创建带有字段、验证和提交格式。',
  styles: ['text-field', 'button'],
  previewLayout: 'fill',
  controls: section('内容', [choose('workflow', '表单', ['registration', 'contact'], 'registration', 'select')]),
  scenarios: [
    { id: 'event-registration', name: '事件登记', description: '收集事件所需的名称和电子邮件地址 。', options: { workflow: 'registration' }, source: 'https://github.com/floor/material-addons/tree/v3.2.0#form' },
    { id: 'contact-details', name: '联系方式', description: '编辑已有的联系人信息并保存更改。', options: { workflow: 'contact' }, source: 'https://github.com/floor/material-addons/tree/v3.2.0#form' },
  ],
  config: state => state.workflow === 'contact'
    ? { label: '联系方式', name: '艾达·洛芙蕾丝', email: 'ada@example.com', submit: 'Save' }
    : { label: '事件登记', name: '', email: '', submit: 'Register' },
};

export function formSnippet({ label, name, email, submit }: FormDemo): string {
  return `import { createForm } from 'material-addons';
import { createButton, createTextField } from 'material';
import 'material/styles/base';
import 'material/styles/text-field';
import 'material/styles/button';
import 'material-addons/styles';

const form = createForm({
  layout: [
    [createTextField, 'name', { label: '名称', required: true }],
    [createTextField, 'email', { label: '电子邮件', type: 'email', required: true }],
    [createButton, 'submit', { text: ${JSON.stringify(submit)} }],
  ],
  data: ${JSON.stringify({ name, email })},
  onSubmit: async data => console.log(data),
});
form.form.setAttribute('aria-label', ${JSON.stringify(label)});
document.body.append(form.element);

// When the view is removed:
// form.destroy();
`;
}
