import type { StepperConfig } from 'material-addons/components/stepper';
import { choose, pick, section, type ComponentDefinition } from './types';
import { stepperSteps } from './stepper-demo';

const orientations = ['auto', 'horizontal', 'vertical'] as const;

export const stepperComponent: ComponentDefinition<StepperConfig> = {
  group: '扩展组件', name: '步骤条', factory: 'createStepper', variable: 'stepper',
  description: '将任务分解为步骤, 并一次显示一个面板 。',
  summary: '引导某人通过多步任务.',
  styles: [],
  previewLayout: 'fill',
  controls: [
    ...section('内容', [choose('workflow', '工作流程', ['pickup', 'account'], 'pickup', 'select')]),
    ...section('版式', [choose('orientation', '方向', orientations, 'auto')]),
  ],
  scenarios: [
    { id: 'pickup-order', name: '点菜', description: '检查订单前先编辑商店和取货时间.', options: { workflow: 'pickup' }, source: 'https://github.com/floor/material-addons/tree/v3.2.0#stepper' },
    { id: 'account-setup', name: '账户设置', description: '创建账户和工作空间, 继续前检查所需的字段 。', options: { workflow: 'account', orientation: 'vertical' }, source: 'https://github.com/floor/material-addons/tree/v3.2.0#stepper' },
  ],
  config: state => {
    const account = state.workflow === 'account';
    return { steps: stepperSteps(account), ariaLabel: account ? 'Account setup' : 'Order pickup', orientation: pick(state, 'orientation', orientations, 'auto'), autoBreakpoint: 480, linear: true };
  },
};
