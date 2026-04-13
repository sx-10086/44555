/**
 * Element Plus 组件速查：标签名、常见 Props、与主题相关的 CSS 变量。
 * 与演示页 UI 分离，便于维护；详细 API 以官方文档为准。
 * @see https://element-plus.org/zh-CN/
 */

export const globalThemeCssVars = [
  { name: '--el-color-primary', note: '主色，影响按钮、链接等' },
  { name: '--el-color-success', note: '成功色' },
  { name: '--el-color-warning', note: '警告色' },
  { name: '--el-color-danger', note: '危险色' },
  { name: '--el-color-info', note: '信息色' },
  { name: '--el-text-color-primary', note: '主文字色' },
  { name: '--el-text-color-regular', note: '常规文字' },
  { name: '--el-border-color', note: '边框色' },
  { name: '--el-border-radius-base', note: '基础圆角' },
  { name: '--el-font-size-base', note: '基础字号' },
  { name: '--el-component-size', note: '默认尺寸（large / default / small 会联动）' },
]

export const elementPlusComponents = [
  {
    tag: 'el-container',
    rootHint: 'flex 容器；默认纵向；子级为 header/footer/aside/main 的组合',
    props: ['direction(vertical/horizontal)', '与原生相同可 class、style 控制整体宽高'],
    cssVars: ['--el-header-height', '--el-footer-height（header/footer 未传 height 时用默认）'],
  },
  {
    tag: 'el-header / el-footer',
    rootHint: '顶栏 / 底栏，配合纵向 el-container',
    props: ['height（如 60px、44px，不设则用组件默认高度）'],
    cssVars: ['--el-header-height', '--el-footer-height'],
  },
  {
    tag: 'el-aside',
    rootHint: '侧栏，常放在横向子 container 里',
    props: ['width（如 200px、16%）'],
    cssVars: [],
  },
  {
    tag: 'el-main',
    rootHint: '主内容区，在 flex 布局中占满剩余空间',
    props: ['无专用宽高 prop，用 class / style 设 padding、min-height、overflow 等'],
    cssVars: [],
  },
  {
    tag: 'el-button',
    rootHint: '通常渲染为 <button>；link 等类型可为 <a>',
    props: ['type', 'size', 'plain', 'text', 'bg', 'round', 'circle', 'loading', 'disabled', 'icon', 'native-type'],
    cssVars: ['--el-button-bg-color', '--el-button-text-color', '--el-button-border-color', '--el-button-hover-bg-color'],
  },
  {
    tag: 'el-input',
    rootHint: '外层 .el-input，内部含 <input> 或 <textarea>',
    props: ['model-value / v-model', 'type', 'size', 'placeholder', 'clearable', 'show-password', 'disabled', 'readonly', 'maxlength', 'prefix-icon', 'suffix-icon'],
    cssVars: ['--el-input-bg-color', '--el-input-text-color', '--el-input-border-color', '--el-input-height'],
  },
  {
    tag: 'el-select',
    rootHint: '组合组件：输入框 + 下拉面板',
    props: ['model-value / v-model', 'placeholder', 'clearable', 'filterable', 'multiple', 'disabled', 'size'],
    cssVars: ['--el-select-input-focus-border-color', '--el-select-border-color-hover'],
  },
  {
    tag: 'el-option',
    rootHint: '子项，需放在 el-select 内',
    props: ['label', 'value', 'disabled'],
    cssVars: [],
  },
  {
    tag: 'el-form',
    rootHint: '<form> 语义容器 + 校验状态',
    props: ['model', 'rules', 'label-width', 'label-position', 'inline', 'disabled', 'size'],
    cssVars: ['--el-form-label-font-size'],
  },
  {
    tag: 'el-form-item',
    rootHint: '表单项，含 label 与校验信息区',
    props: ['label', 'prop', 'required', 'rules', 'error', 'show-message'],
    cssVars: [],
  },
  {
    tag: 'el-table',
    rootHint: 'div 表格布局（非原生 <table>）',
    props: ['data', 'stripe', 'border', 'height', 'max-height', 'highlight-current-row', 'size'],
    cssVars: ['--el-table-border-color', '--el-table-header-bg-color', '--el-table-row-hover-bg-color'],
  },
  {
    tag: 'el-table-column',
    rootHint: '列定义',
    props: ['prop', 'label', 'width', 'min-width', 'fixed', 'sortable', 'type(index/selection/expand)'],
    cssVars: [],
  },
  {
    tag: 'el-dialog',
    rootHint: 'Teleport 到 body 的遮罩 + 对话框',
    props: ['model-value / v-model', 'title', 'width', 'fullscreen', 'modal', 'close-on-click-modal', 'destroy-on-close'],
    cssVars: ['--el-dialog-width', '--el-dialog-margin-top', '--el-dialog-bg-color'],
  },
  {
    tag: 'el-card',
    rootHint: '卡片容器',
    props: ['header', 'shadow', 'body-style'],
    cssVars: ['--el-card-border-color', '--el-card-padding'],
  },
  {
    tag: 'el-tabs / el-tab-pane',
    rootHint: '选项卡头 + 面板',
    props: ['v-model(name)', 'type', 'tab-position；pane: label, name, disabled, lazy'],
    cssVars: ['--el-tabs-header-height'],
  },
  {
    tag: 'el-tag',
    rootHint: 'span 类标签',
    props: ['type', 'size', 'effect(dark/light/plain)', 'closable', 'round'],
    cssVars: ['--el-tag-bg-color', '--el-tag-text-color', '--el-tag-border-color'],
  },
  {
    tag: 'el-alert',
    rootHint: '提示条',
    props: ['title', 'type', 'description', 'closable', 'show-icon', 'effect'],
    cssVars: ['--el-alert-padding', '--el-alert-title-font-size'],
  },
  {
    tag: 'el-pagination',
    rootHint: '分页控件',
    props: ['current-page', 'page-size', 'total', 'layout', 'background', 'small', 'disabled'],
    cssVars: ['--el-pagination-font-size', '--el-pagination-button-width'],
  },
  {
    tag: 'el-row / el-col',
    rootHint: '24 栅格行 / 列',
    props: 'row: gutter, justify, align；col: span, offset, xs/sm/md/lg/xl 响应式',
    cssVars: ['--el-gutter'],
  },
  {
    tag: 'el-space',
    rootHint: '子元素间距容器',
    props: ['direction', 'size', 'wrap', 'alignment', 'fill'],
    cssVars: [],
  },
  {
    tag: 'el-divider',
    rootHint: '分割线',
    props: ['direction', 'content-position', 'border-style'],
    cssVars: ['--el-border-color'],
  },
  {
    tag: 'el-switch',
    rootHint: '开关',
    props: ['model-value / v-model', 'disabled', 'loading', 'size', 'active-text', 'inactive-text'],
    cssVars: ['--el-switch-on-color', '--el-switch-off-color'],
  },
  {
    tag: 'el-radio-group / el-radio',
    rootHint: '单选',
    props: 'group: model-value, size, disabled；radio: label, border, disabled',
    cssVars: [],
  },
  {
    tag: 'el-checkbox-group / el-checkbox',
    rootHint: '多选',
    props: 'group: model-value；checkbox: label, true-value, false-value, indeterminate, border',
    cssVars: [],
  },
  {
    tag: 'el-dropdown',
    rootHint: '下拉菜单触发器 + 菜单',
    props: ['trigger', 'placement', 'split-button', 'disabled'],
    cssVars: [],
  },
  {
    tag: 'ElMessage（服务）',
    rootHint: '非标签：ElMessage({ message, type })，需单独 import',
    props: ['message', 'type', 'duration', 'showClose', 'grouping'],
    cssVars: [],
  },
  {
    tag: 'el-icon',
    rootHint: '图标容器，内放 @element-plus/icons-vue 组件',
    props: ['size', 'color'],
    cssVars: [],
  },
  {
    tag: 'el-breadcrumb / el-breadcrumb-item',
    rootHint: '面包屑导航',
    props: ['separator；item: to, replace'],
    cssVars: [],
  },
  {
    tag: 'el-progress',
    rootHint: '进度条 / 环形',
    props: ['percentage', 'type(line/circle/dashboard)', 'status', 'stroke-width', 'width'],
    cssVars: ['--el-color-success 等状态色'],
  },
  {
    tag: 'el-badge',
    rootHint: '徽标（数字 / 点）',
    props: ['value', 'max', 'is-dot', 'hidden', 'type'],
    cssVars: ['--el-badge-bg-color', '--el-badge-radius'],
  },
]
