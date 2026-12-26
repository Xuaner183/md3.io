// The Styles section's pages: the sidebar, the routes and the search index read this list.
export const stylePages = [
  { href: '/styles/workbench/', name: '工作台', title: '样式', description: '塑造自己的材料:调谐材料库的符号, 监视真实的组件, 并导出一个主题 。' },
  { href: '/styles/themes/', name: '颜色系统', title: '颜色系统', description: '6个出处颜色,9个样式和3个对比级:探索光和暗的图案以及它们来自的托纳调色板.' },
  { href: '/styles/color/', name: '颜色', title: '颜色', description: '材料库在每个主题中的每一个颜色角色,光和暗,都有它的CSS可变和对比.' },
  { href: '/styles/color-lab/', name: '色彩实验室', title: '色彩实验室', description: '探索带有种子或图像的运行时颜色,有七个变体,光和暗模式,活的组件,以及可复制的彩色符号.' },
  { href: '/styles/typography/', name: '字型学', title: '字型学', description: '材料3类型的15个角色作为材料库载运它们,并附有活取样品.' },
  { href: '/styles/shape/', name: '形状', title: '形状', description: '材料3的外形系统:其原理,角半径尺度,库的35个外形和外形形态.' },
] as const;

/** Styles pages still to come: shown on the overview, disabled. */
export const comingStyles = [
  { name: '升迁', summary: '阴影水平和肾脏表面。' },
  { name: '动议', summary: '减肥和持续期的标志。' },
  { name: '国家', summary: '倾斜,集中,按住并拖出层.' },
  { name: '图标', summary: '材料库组件中的相标符号 。' },
] as const;
