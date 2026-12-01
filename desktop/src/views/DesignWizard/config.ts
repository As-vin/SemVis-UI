export const PLATFORM_OPTIONS = [
  { key: "web", label: "Web 网页", icon: "globe", desc: "响应式网页应用，适配桌面与平板" },
  { key: "mobile", label: "移动端", icon: "smartphone", desc: "手机端 App 或 H5 页面" },
  { key: "desktop", label: "桌面端", icon: "monitor", desc: "PC 客户端或管理系统" },
] as const;

export const CONTENT_TYPE_OPTIONS = [
  // 页面类型
  { key: "page", label: "通用页面", desc: "完整页面布局，含导航、内容区、页脚" },
  { key: "login", label: "登录页", desc: "账号密码登录、第三方登录、记住密码" },
  { key: "register", label: "注册页", desc: "用户注册、表单验证、协议同意" },
  { key: "reset-password", label: "找回密码", desc: "邮箱/手机验证、重置密码流程" },
  { key: "profile", label: "个人中心", desc: "用户信息、头像、资料编辑" },
  { key: "settings", label: "设置页", desc: "系统设置、偏好配置、账号安全" },
  { key: "messages", label: "消息中心", desc: "站内信、通知列表、消息详情" },
  { key: "notifications", label: "通知中心", desc: "系统通知、提醒、推送管理" },
  { key: "search-page", label: "搜索页", desc: "搜索结果、筛选条件、排序" },
  { key: "404", label: "404页面", desc: "页面未找到、友好提示、返回首页" },
  { key: "500", label: "500页面", desc: "服务器错误、重试、联系支持" },
  { key: "empty", label: "空状态页", desc: "无数据、引导操作、插画展示" },
  // 表单
  { key: "form", label: "通用表单", desc: "数据录入表单，含输入、选择、提交" },
  { key: "single-form", label: "单列表单", desc: "垂直排列的单列表单布局" },
  { key: "multi-form", label: "多列表单", desc: "多列并排的高级表单布局" },
  { key: "step-form", label: "分步表单", desc: "多步骤向导式表单填写" },
  { key: "chat-form", label: "对话式表单", desc: "聊天交互风格的表单填写" },
  { key: "conditional-form", label: "条件表单", desc: "根据选择动态显示字段" },
  { key: "upload-form", label: "文件上传表单", desc: "拖拽上传、进度、文件列表" },
  // 列表
  { key: "list", label: "通用列表", desc: "数据列表，含筛选、排序、分页" },
  { key: "card-list", label: "卡片列表", desc: "网格卡片排列展示" },
  { key: "media-list", label: "图文列表", desc: "左图右文或上图下文列表" },
  { key: "compact-list", label: "紧凑列表", desc: "高密度信息紧凑排列" },
  { key: "tree-list", label: "树形列表", desc: "层级折叠展开的树形结构" },
  { key: "timeline-list", label: "时间线列表", desc: "按时间轴排列的事件列表" },
  { key: "waterfall", label: "瀑布流", desc: "不规则高度的多列瀑布流布局" },
  // 数据展示
  { key: "table", label: "数据表格", desc: "数据表格、排序筛选、行操作" },
  { key: "tree-table", label: "树形表格", desc: "带层级展开的表格" },
  { key: "virtual-table", label: "虚拟滚动表格", desc: "大数据量虚拟滚动表格" },
  { key: "stat-card", label: "统计卡片", desc: "关键指标数字卡片" },
  { key: "trend-chart", label: "趋势图", desc: "折线/面积趋势图表" },
  { key: "ranking", label: "排行榜", desc: "排序列表、奖牌、分数" },
  { key: "data-panel", label: "数据面板", desc: "多指标综合数据看板" },
  { key: "calendar", label: "日历", desc: "月视图、周视图、事件日程" },
  // 导航
  { key: "top-nav", label: "顶部导航", desc: "水平顶部菜单导航" },
  { key: "side-nav", label: "侧边栏导航", desc: "垂直侧边栏菜单导航" },
  { key: "breadcrumb", label: "面包屑", desc: "层级路径导航指示器" },
  { key: "tabs", label: "标签页", desc: "内容切换标签页" },
  { key: "steps", label: "步骤条", desc: "流程步骤指示器" },
  { key: "pagination", label: "分页器", desc: "页码翻页导航" },
  { key: "dropdown-menu", label: "下拉菜单", desc: "下拉弹出式菜单" },
  // 反馈
  { key: "modal", label: "弹窗", desc: "模态对话框，用于确认、提示、表单" },
  { key: "alert-modal", label: "告警弹窗", desc: "确认/取消操作的警告弹窗" },
  { key: "drawer", label: "侧边弹窗", desc: "从右侧滑入的抽屉弹窗" },
  { key: "bottom-sheet", label: "底部弹窗", desc: "从底部滑入的底部面板" },
  { key: "toast", label: "消息通知", desc: "轻量全局消息提示" },
  { key: "loading", label: "加载状态", desc: "转圈、骨架屏等加载反馈" },
  { key: "skeleton", label: "骨架屏", desc: "内容加载中的灰色占位" },
  { key: "empty-state", label: "空状态", desc: "无数据时的友好展示" },
  { key: "result-page", label: "结果页", desc: "成功/失败/警告结果展示" },
  // 操作
  { key: "button-group", label: "按钮组", desc: "一组相关操作按钮" },
  { key: "toolbar", label: "工具栏", desc: "顶部操作工具栏" },
  { key: "batch-action", label: "批量操作栏", desc: "多选后的批量操作栏" },
  { key: "quick-action", label: "快捷操作", desc: "悬浮快捷按钮、快捷键" },
  { key: "context-menu", label: "右键菜单", desc: "右键触发的上下文菜单" },
  // 其他保留
  { key: "component", label: "独立组件", desc: "独立 UI 组件，如卡片、按钮组" },
  { key: "layout", label: "页面布局", desc: "页面骨架结构，导航+侧边栏+内容区" },
  { key: "dashboard", label: "数据大屏", desc: "数据可视化仪表盘，图表+指标卡" },
  { key: "landing", label: "营销落地页", desc: "主视觉+功能介绍+CTA" },
  { key: "blog", label: "博客文章", desc: "文章阅读页，标题+正文+目录+评论" },
] as const;

export const LAYOUT_OPTIONS = [
  { key: "centered", label: "居中布局", desc: "内容居中，两侧留白，适合登录/表单" },
  { key: "left-aligned", label: "左对齐", desc: "内容靠左，适合阅读/文档" },
  { key: "right-aligned", label: "右对齐", desc: "内容靠右，适合特殊创意布局" },
  { key: "full-width", label: "全宽布局", desc: "内容铺满，适合落地页/大屏" },
  { key: "sidebar", label: "侧边栏", desc: "左侧导航 + 右侧内容，适合管理系统" },
  { key: "grid", label: "网格布局", desc: "等分网格排列，适合卡片/仪表盘" },
] as const;

export const COMPONENT_OPTIONS = [
  { key: "button", label: "按钮", desc: "主按钮、次要按钮、图标按钮" },
  { key: "title", label: "标题", desc: "页面标题、段落标题" },
  { key: "input", label: "输入框", desc: "文本输入、搜索框、密码框" },
  { key: "select", label: "下拉选择", desc: "单选/多选下拉、级联选择" },
  { key: "checkbox", label: "复选框", desc: "多选勾选、开关复选" },
  { key: "radio", label: "单选框", desc: "互斥单选、卡片单选" },
  { key: "switch", label: "开关", desc: "状态切换开关" },
  { key: "table", label: "表格", desc: "数据表格、排序筛选" },
  { key: "card", label: "卡片", desc: "信息卡片、商品卡片" },
  { key: "tabs", label: "标签页", desc: "内容切换标签页" },
  { key: "steps", label: "步骤条", desc: "流程步骤指示器" },
  { key: "modal", label: "弹窗", desc: "对话框、确认框、抽屉" },
  { key: "alert", label: "提示", desc: "警告提示、消息通知" },
  { key: "avatar", label: "头像", desc: "用户头像、头像组" },
  { key: "badge", label: "徽标", desc: "数字红点、状态徽标" },
  { key: "progress", label: "进度条", desc: "线性/环形进度条" },
  { key: "slider", label: "滑块", desc: "数值范围滑块" },
  { key: "datepicker", label: "日期选择", desc: "日历、日期范围选择" },
] as const;

export const EFFECT_OPTIONS = [
  { key: "hover-glow", label: "悬停发光", desc: "鼠标悬停时产生光晕效果" },
  { key: "entrance-fade", label: "淡入入场", desc: "元素进入时淡入显示" },
  { key: "loading-skeleton", label: "骨架屏", desc: "加载时展示灰色占位骨架" },
  { key: "hover-lift", label: "悬停上浮", desc: "鼠标悬停时卡片轻微上浮" },
  { key: "ripple", label: "涟漪点击", desc: "点击时产生水波纹扩散" },
  { key: "shimmer", label: "微光扫过", desc: "加载时微光从左到右扫过" },
  { key: "neon-pulse", label: "霓虹脉动", desc: "霓虹色边框呼吸脉动" },
  { key: "blur-reveal", label: "模糊揭示", desc: "从模糊到清晰的揭示动画" },
  { key: "slide-in", label: "滑入", desc: "从侧边滑入的进入动画" },
  { key: "scale-pop", label: "缩放弹出", desc: "弹性缩放的弹出效果" },
] as const;

export const SPACING_OPTIONS = [
  { key: "compact", label: "紧凑", desc: "小间距，信息密度高" },
  { key: "normal", label: "标准", desc: "适中间距，平衡舒适" },
  { key: "loose", label: "宽松", desc: "大间距，呼吸感强" },
] as const;

export const STEPS = [
  { key: "platform", label: "平台", desc: "选择目标平台" },
  { key: "content", label: "内容", desc: "选择设计内容" },
  { key: "style", label: "风格", desc: "选择视觉风格" },
  { key: "params", label: "参数", desc: "配置详细参数" },
  { key: "preview", label: "预览", desc: "预览与提示词" },
] as const;
