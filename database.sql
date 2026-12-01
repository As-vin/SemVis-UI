-- ============================================================================
-- SemVis UI — 统一数据库脚本文件
-- ============================================================================
-- 文件规则（强制遵守）：
-- 1. 本文件为唯一数据库脚本维护入口，所有数据库变更只能在此文件操作
-- 2. 不可更改已有脚本，只能做增量更新
-- 3. 所有新脚本必须写在已有脚本下方
-- 4. 每条脚本必须标注：生成时间、编写人、变更说明
-- 5. 表必须有表注释，字段必须有字段注释
-- ============================================================================

-- ============================================================================
-- 第一部分：SQLite 本地数据库脚本（桌面端）
-- ============================================================================

-- ============================================
-- 生成时间: 2026-07-06 10:00:00
-- 编写人: 架构组
-- 说明: 创建本地用户缓存表
-- ============================================
CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  username TEXT NOT NULL,
  avatar TEXT,
  balance INTEGER DEFAULT 0 COMMENT '积分余额',
  streak_days INTEGER DEFAULT 0 COMMENT '连续签到天数',
  last_checkin DATE COMMENT '最后签到日期',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间'
);

-- ============================================
-- 生成时间: 2026-07-06 10:00:00
-- 编写人: 架构组
-- 说明: 创建私有模版表
-- ============================================
CREATE TABLE IF NOT EXISTS private_templates (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL COMMENT '模版名称',
  category TEXT NOT NULL COMMENT '模版分类',
  components TEXT NOT NULL COMMENT 'JSON 格式组件树',
  theme TEXT NOT NULL COMMENT 'JSON 格式主题配置',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '更新时间'
);

-- ============================================
-- 生成时间: 2026-07-06 10:00:00
-- 编写人: 架构组
-- 说明: 创建本地术语缓存表
-- ============================================
CREATE TABLE IF NOT EXISTS cached_terms (
  id TEXT PRIMARY KEY,
  name_cn TEXT NOT NULL COMMENT '中文名称',
  name_en TEXT NOT NULL COMMENT '英文名称',
  category TEXT NOT NULL COMMENT '术语分类',
  data TEXT NOT NULL COMMENT 'JSON 格式完整数据',
  synced_at DATETIME COMMENT '最后同步时间'
);

-- ============================================
-- 生成时间: 2026-07-06 10:00:00
-- 编写人: 架构组
-- 说明: 创建下载记录表（用于判断重复下载）
-- ============================================
CREATE TABLE IF NOT EXISTS download_records (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  template_id TEXT NOT NULL COMMENT '模版ID',
  cost INTEGER NOT NULL COMMENT '消耗积分',
  downloaded_at DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '下载时间'
);

-- ============================================
-- 生成时间: 2026-07-06 10:00:00
-- 编写人: 架构组
-- 说明: 创建应用配置表
-- ============================================
CREATE TABLE IF NOT EXISTS app_config (
  key TEXT PRIMARY KEY COMMENT '配置键',
  value TEXT NOT NULL COMMENT '配置值'
);

-- ============================================================================
-- 第二部分：PostgreSQL 云端数据库脚本
-- ============================================================================

-- ============================================
-- 生成时间: 2026-07-06 10:00:00
-- 编写人: 架构组
-- 说明: 创建云端用户表
-- ============================================
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  username VARCHAR(50) UNIQUE NOT NULL COMMENT '用户名',
  email VARCHAR(100) UNIQUE COMMENT '邮箱',
  avatar TEXT COMMENT '头像URL',
  balance INTEGER DEFAULT 0 COMMENT '积分余额',
  streak_days INTEGER DEFAULT 0 COMMENT '连续签到天数',
  last_checkin DATE COMMENT '最后签到日期',
  invited_by UUID REFERENCES users(id) COMMENT '邀请人ID',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间'
);

COMMENT ON TABLE users IS '用户账户信息表';

-- ============================================
-- 生成时间: 2026-07-06 10:00:00
-- 编写人: 架构组
-- 说明: 创建模版表
-- ============================================
CREATE TABLE IF NOT EXISTS templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(100) NOT NULL COMMENT '模版名称',
  description TEXT COMMENT '模版描述',
  category VARCHAR(50) NOT NULL COMMENT '模版分类',
  cover_image TEXT NOT NULL COMMENT '封面图URL',
  preview_images TEXT[] COMMENT '预览图URL数组',
  contributor_id UUID NOT NULL REFERENCES users(id) COMMENT '贡献者ID',
  price INTEGER DEFAULT 0 COMMENT '积分价格，0表示免费',
  tags TEXT[] COMMENT '标签数组',
  components JSONB NOT NULL COMMENT '组件树JSON',
  theme JSONB NOT NULL COMMENT '主题配置JSON',
  stats_views INTEGER DEFAULT 0 COMMENT '阅览量',
  stats_downloads INTEGER DEFAULT 0 COMMENT '下载量',
  stats_likes INTEGER DEFAULT 0 COMMENT '好评量',
  stats_favorites INTEGER DEFAULT 0 COMMENT '收藏量',
  stats_rating DECIMAL(2,1) DEFAULT 5.0 COMMENT '评分',
  is_published BOOLEAN DEFAULT true COMMENT '是否已发布',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '更新时间'
);

COMMENT ON TABLE templates IS '模版市场数据表';

-- ============================================
-- 生成时间: 2026-07-06 10:00:00
-- 编写人: 架构组
-- 说明: 创建下载记录表
-- ============================================
CREATE TABLE IF NOT EXISTS downloads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) COMMENT '用户ID',
  template_id UUID NOT NULL REFERENCES templates(id) COMMENT '模版ID',
  cost INTEGER NOT NULL COMMENT '消耗积分',
  downloaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '下载时间',
  UNIQUE(user_id, template_id) COMMENT '每个用户只记录一次下载'
);

COMMENT ON TABLE downloads IS '模版下载记录表';

-- ============================================
-- 生成时间: 2026-07-06 10:00:00
-- 编写人: 架构组
-- 说明: 创建收藏表
-- ============================================
CREATE TABLE IF NOT EXISTS favorites (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) COMMENT '用户ID',
  template_id UUID NOT NULL REFERENCES templates(id) COMMENT '模版ID',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  UNIQUE(user_id, template_id) COMMENT '每个用户只收藏一次'
);

COMMENT ON TABLE favorites IS '用户收藏关系表';

-- ============================================
-- 生成时间: 2026-07-06 10:00:00
-- 编写人: 架构组
-- 说明: 创建积分流水表
-- ============================================
CREATE TABLE IF NOT EXISTS transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) COMMENT '用户ID',
  type VARCHAR(20) NOT NULL COMMENT '交易类型: daily/streak/earn/spend/recharge/invite',
  amount INTEGER NOT NULL COMMENT '变动金额',
  description TEXT COMMENT '交易说明',
  related_template_id UUID REFERENCES templates(id) COMMENT '关联模版ID',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间'
);

COMMENT ON TABLE transactions IS '积分流水记录表';

-- ============================================
-- 生成时间: 2026-07-06 10:00:00
-- 编写人: 架构组
-- 说明: 创建术语表
-- ============================================
CREATE TABLE IF NOT EXISTS terms (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name_cn VARCHAR(100) NOT NULL COMMENT '中文名称',
  name_en VARCHAR(100) NOT NULL COMMENT '英文名称',
  aliases TEXT[] COMMENT '别名数组',
  category VARCHAR(50) NOT NULL COMMENT '分类: layout/color/component/motion/interaction/font/icon',
  tags TEXT[] COMMENT '标签数组',
  description TEXT NOT NULL COMMENT '中文描述说明',
  preview_image TEXT COMMENT '效果图URL',
  preview_demo TEXT COMMENT '可交互Demo代码',
  usage_tips TEXT[] COMMENT '用法提示词数组',
  related_terms UUID[] COMMENT '关联术语ID数组',
  search_keywords TEXT[] COMMENT '搜索分词索引',
  view_count INTEGER DEFAULT 0 COMMENT '浏览次数',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间'
);

COMMENT ON TABLE terms IS '专业术语库数据表';

-- ============================================================================
-- 增量更新区域：所有新脚本必须写在此注释下方
-- ============================================================================
-- 规则提醒：
-- 1. 不可修改上方任何已有脚本
-- 2. 新脚本必须标注生成时间、编写人、变更说明
-- 3. 变更后必须同步更新 数据模型.md
-- ============================================================================

-- ============================================
-- 生成时间: 2026-07-06 14:00:00
-- 编写人: 架构组
-- 说明: SQLite 新增设计项目表
-- ============================================
CREATE TABLE IF NOT EXISTS projects (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL COMMENT '项目名称',
  description TEXT COMMENT '项目描述',
  category TEXT NOT NULL COMMENT '项目分类',
  platform TEXT NOT NULL COMMENT '目标平台',
  theme_id TEXT COMMENT '关联主题ID',
  components_tree TEXT NOT NULL COMMENT 'JSON格式完整组件树',
  status TEXT DEFAULT 'draft' COMMENT '项目状态',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP COMMENT '更新时间'
);

-- ============================================
-- 生成时间: 2026-07-06 14:00:00
-- 编写人: 架构组
-- 说明: SQLite 新增菜单结构表
-- ============================================
CREATE TABLE IF NOT EXISTS menus (
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL REFERENCES projects(id) COMMENT '所属项目ID',
  parent_id TEXT REFERENCES menus(id) COMMENT '父菜单ID',
  name TEXT NOT NULL COMMENT '菜单名称',
  icon TEXT COMMENT '菜单图标',
  path TEXT COMMENT '路由路径',
  sort_order INTEGER DEFAULT 0 COMMENT '排序序号',
  level INTEGER DEFAULT 0 COMMENT '菜单层级',
  is_visible INTEGER DEFAULT 1 COMMENT '是否可见',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_menus_project_id ON menus(project_id);
CREATE INDEX IF NOT EXISTS idx_menus_parent_id ON menus(parent_id);

-- ============================================
-- 生成时间: 2026-07-06 14:00:00
-- 编写人: 架构组
-- 说明: SQLite 新增页面表
-- ============================================
CREATE TABLE IF NOT EXISTS pages (
  id TEXT PRIMARY KEY,
  menu_id TEXT NOT NULL REFERENCES menus(id) COMMENT '所属菜单ID',
  project_id TEXT NOT NULL REFERENCES projects(id) COMMENT '所属项目ID',
  name TEXT NOT NULL COMMENT '页面名称',
  layout_type TEXT DEFAULT 'default' COMMENT '布局类型',
  elements_tree TEXT NOT NULL COMMENT 'JSON格式页面元素树',
  preview_image TEXT COMMENT '页面预览图',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_pages_menu_id ON pages(menu_id);
CREATE INDEX IF NOT EXISTS idx_pages_project_id ON pages(project_id);

-- ============================================
-- 生成时间: 2026-07-06 14:00:00
-- 编写人: 架构组
-- 说明: SQLite 新增页面元素实例表
-- ============================================
CREATE TABLE IF NOT EXISTS page_elements (
  id TEXT PRIMARY KEY,
  page_id TEXT NOT NULL REFERENCES pages(id) COMMENT '所属页面ID',
  project_id TEXT NOT NULL REFERENCES projects(id) COMMENT '所属项目ID',
  component_id TEXT NOT NULL COMMENT '组件定义ID',
  component_type TEXT NOT NULL COMMENT '组件类型',
  element_name TEXT COMMENT '元素实例名称',
  element_path TEXT NOT NULL COMMENT '元素在页面树中的路径',
  parent_element_id TEXT REFERENCES page_elements(id) COMMENT '父元素ID',
  styles TEXT DEFAULT '{}' COMMENT '当前样式配置JSON',
  props TEXT DEFAULT '{}' COMMENT '当前Props配置JSON',
  is_reusable INTEGER DEFAULT 1 COMMENT '是否可替换',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_page_elements_page_id ON page_elements(page_id);
CREATE INDEX IF NOT EXISTS idx_page_elements_component_type ON page_elements(component_type);
CREATE INDEX IF NOT EXISTS idx_page_elements_project_id ON page_elements(project_id);

-- ============================================
-- 生成时间: 2026-07-06 14:00:00
-- 编写人: 架构组
-- 说明: SQLite 新增本地组件注册表
-- ============================================
CREATE TABLE IF NOT EXISTS component_registry (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL COMMENT '组件名称',
  name_en TEXT COMMENT '组件英文名称',
  category TEXT NOT NULL COMMENT '组件分类',
  type TEXT NOT NULL COMMENT '组件类型',
  aliases TEXT COMMENT 'JSON格式别名数组',
  description TEXT COMMENT '组件描述',
  default_styles TEXT NOT NULL COMMENT '默认样式配置JSON',
  default_props TEXT NOT NULL COMMENT '默认Props配置JSON',
  render_code TEXT COMMENT '渲染代码或模板路径',
  is_official INTEGER DEFAULT 1 COMMENT '是否官方组件',
  version TEXT DEFAULT '1.0.0' COMMENT '组件版本',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_component_registry_type ON component_registry(type);
CREATE INDEX IF NOT EXISTS idx_component_registry_category ON component_registry(category);

-- ============================================
-- 生成时间: 2026-07-06 14:00:00
-- 编写人: 架构组
-- 说明: SQLite 新增替换历史表
-- ============================================
CREATE TABLE IF NOT EXISTS replacement_history (
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL REFERENCES projects(id) COMMENT '所属项目ID',
  user_input TEXT NOT NULL COMMENT '用户原始输入语句',
  parsed_term_id TEXT COMMENT '解析匹配到的术语ID',
  parsed_component_type TEXT COMMENT '解析匹配到的组件类型',
  target_element_ids TEXT NOT NULL COMMENT 'JSON格式被替换元素ID数组',
  before_styles TEXT NOT NULL COMMENT '替换前样式快照JSON',
  after_styles TEXT NOT NULL COMMENT '替换后样式快照JSON',
  is_undone INTEGER DEFAULT 0 COMMENT '是否已撤销',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_replacement_history_project_id ON replacement_history(project_id);

-- ============================================
-- 生成时间: 2026-07-06 14:00:00
-- 编写人: 架构组
-- 说明: SQLite 新增语义映射表
-- ============================================
CREATE TABLE IF NOT EXISTS semantic_mappings (
  id TEXT PRIMARY KEY,
  input_pattern TEXT NOT NULL COMMENT '输入描述关键词',
  match_type TEXT NOT NULL COMMENT '映射类型',
  target_id TEXT NOT NULL COMMENT '目标术语ID或组件ID',
  target_name TEXT NOT NULL COMMENT '目标名称',
  weight INTEGER DEFAULT 100 COMMENT '匹配权重',
  usage_count INTEGER DEFAULT 0 COMMENT '被匹配使用次数',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_semantic_mappings_pattern ON semantic_mappings(input_pattern);
CREATE INDEX IF NOT EXISTS idx_semantic_mappings_type ON semantic_mappings(match_type);

-- ============================================
-- 生成时间: 2026-07-06 14:00:00
-- 编写人: 架构组
-- 说明: PostgreSQL 新增云端项目表
-- ============================================
CREATE TABLE IF NOT EXISTS projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) COMMENT '所属用户ID',
  name VARCHAR(100) NOT NULL COMMENT '项目名称',
  description TEXT COMMENT '项目描述',
  category VARCHAR(50) NOT NULL COMMENT '项目分类',
  platform VARCHAR(50) NOT NULL COMMENT '目标平台',
  theme_id UUID COMMENT '关联主题ID',
  components_tree JSONB NOT NULL COMMENT '完整组件树JSON',
  status VARCHAR(20) DEFAULT 'draft' COMMENT '项目状态',
  is_synced BOOLEAN DEFAULT true COMMENT '是否已同步到本地',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON TABLE projects IS '用户设计工程的云端备份';
CREATE INDEX idx_projects_user_id ON projects(user_id);
CREATE INDEX idx_projects_status ON projects(status);

-- ============================================
-- 生成时间: 2026-07-06 14:00:00
-- 编写人: 架构组
-- 说明: PostgreSQL 新增官方组件库表
-- ============================================
CREATE TABLE IF NOT EXISTS component_library (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(100) NOT NULL COMMENT '组件名称',
  name_en VARCHAR(100) COMMENT '组件英文名称',
  category VARCHAR(50) NOT NULL COMMENT '组件分类',
  type VARCHAR(50) NOT NULL COMMENT '组件类型',
  aliases TEXT[] COMMENT '别名数组',
  description TEXT COMMENT '组件描述',
  default_styles JSONB NOT NULL COMMENT '默认样式配置',
  default_props JSONB NOT NULL COMMENT '默认Props配置',
  render_code TEXT COMMENT '渲染代码',
  preview_image TEXT COMMENT '组件预览图',
  usage_count INTEGER DEFAULT 0 COMMENT '被使用次数',
  version VARCHAR(20) DEFAULT '1.0.0' COMMENT '组件版本',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON TABLE component_library IS '官方组件定义库';
CREATE INDEX idx_component_library_type ON component_library(type);
CREATE INDEX idx_component_library_category ON component_library(category);

-- ============================================
-- 生成时间: 2026-07-06 14:00:00
-- 编写人: 架构组
-- 说明: PostgreSQL 新增语义映射表
-- ============================================
CREATE TABLE IF NOT EXISTS semantic_mappings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  input_pattern VARCHAR(200) NOT NULL COMMENT '输入描述关键词',
  match_type VARCHAR(20) NOT NULL COMMENT '映射类型',
  target_id UUID NOT NULL COMMENT '目标术语ID或组件ID',
  target_name VARCHAR(100) NOT NULL COMMENT '目标名称',
  weight INTEGER DEFAULT 100 COMMENT '匹配权重',
  usage_count INTEGER DEFAULT 0 COMMENT '被匹配使用次数',
  is_ai_generated BOOLEAN DEFAULT false COMMENT '是否AI自动生成',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

COMMENT ON TABLE semantic_mappings IS '自然语言到术语/组件的映射关系';
CREATE INDEX idx_semantic_mappings_pattern ON semantic_mappings(input_pattern);
CREATE INDEX idx_semantic_mappings_type ON semantic_mappings(match_type);

-- ============================================
-- 生成时间: 2026-07-06 14:00:00
-- 编写人: 架构组
-- 说明: PostgreSQL 术语表新增关联组件类型字段
-- ============================================
ALTER TABLE terms ADD COLUMN IF NOT EXISTS related_component_types TEXT[] COMMENT '关联组件类型数组';

-- ============================================================================
-- 增量更新区域：阶段1 — 主题系统与配置表
-- ============================================================================

-- ============================================
-- 生成时间: 2026-07-09
-- 编写人: 架构组
-- 说明: SQLite 新增主题风格配置表
-- ============================================
CREATE TABLE IF NOT EXISTS theme_styles (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL COMMENT '风格显示名称',
  style_id TEXT NOT NULL UNIQUE COMMENT '风格标识: glassmorphism|neumorphism|minimalism|brutalism|cyberpunk|pure-white|pure-black|gradient',
  css_vars TEXT NOT NULL COMMENT 'JSON格式CSS变量覆盖',
  description TEXT COMMENT '风格描述',
  is_builtin INTEGER DEFAULT 1 COMMENT '是否内置',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- 生成时间: 2026-07-09
-- 编写人: 架构组
-- 说明: SQLite 新增应用设置表
-- ============================================
CREATE TABLE IF NOT EXISTS app_settings (
  key TEXT PRIMARY KEY COMMENT '配置键',
  value TEXT NOT NULL COMMENT '配置值',
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- 生成时间: 2026-07-09
-- 编写人: 架构组
-- 说明: SQLite 新增设计向导配置表
-- ============================================
CREATE TABLE IF NOT EXISTS design_configs (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL COMMENT '配置名称',
  platform TEXT NOT NULL COMMENT '平台: web|mobile|tablet|desktop',
  content_type TEXT NOT NULL COMMENT '内容类型: dialog|form|list|layout|page|dashboard|card|...',
  style TEXT NOT NULL COMMENT '视觉风格',
  radius TEXT NOT NULL COMMENT '圆角类型',
  radius_px INTEGER COMMENT '圆角像素值',
  palette TEXT NOT NULL COMMENT '配色方案名称',
  typography TEXT NOT NULL COMMENT '字体组合名称',
  elements TEXT NOT NULL COMMENT 'JSON格式元素数组',
  motion TEXT NOT NULL COMMENT '动效类型',
  density TEXT NOT NULL COMMENT '密度: compact|standard|spacious',
  alignment TEXT NOT NULL COMMENT '对齐: left|center|right',
  prompt_text TEXT NOT NULL COMMENT '生成的提示词',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- 生成时间: 2026-07-09
-- 编写人: 架构组
-- 说明: SQLite 新增创意工坊组件表
-- ============================================
CREATE TABLE IF NOT EXISTS creative_components (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL COMMENT '组件名称',
  category TEXT NOT NULL COMMENT '分类: 卡片|面板|导航|数据|表单|反馈',
  description TEXT COMMENT '组件描述',
  elements_tree TEXT NOT NULL COMMENT 'JSON格式子元素配置',
  styles TEXT NOT NULL COMMENT 'JSON格式样式配置',
  preview_html TEXT COMMENT '预览HTML代码',
  tags TEXT COMMENT 'JSON格式标签数组',
  usage_count INTEGER DEFAULT 0 COMMENT '使用次数',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- 生成时间: 2026-07-09
-- 编写人: 架构组
-- 说明: SQLite 新增AI配置表（预留）
-- ============================================
CREATE TABLE IF NOT EXISTS ai_configs (
  id TEXT PRIMARY KEY,
  provider TEXT NOT NULL COMMENT '厂商: openai|claude|gemini|local',
  api_endpoint TEXT COMMENT 'API地址',
  api_key TEXT COMMENT 'API密钥（加密存储）',
  model TEXT COMMENT '模型名称',
  max_tokens INTEGER DEFAULT 2048,
  temperature REAL DEFAULT 0.7,
  is_default INTEGER DEFAULT 0 COMMENT '是否默认',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- ============================================
-- 生成时间: 2026-07-09
-- 编写人: 架构组
-- 说明: SQLite 新增术语别名/标签表（支持联想查询）
-- ============================================
CREATE TABLE IF NOT EXISTS term_aliases (
  id TEXT PRIMARY KEY,
  term_id TEXT NOT NULL COMMENT '关联术语ID',
  alias TEXT NOT NULL COMMENT '别名/标签文本',
  type TEXT DEFAULT 'alias' COMMENT '类型: alias|tag|keyword|synonym',
  weight INTEGER DEFAULT 100 COMMENT '匹配权重',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
CREATE INDEX IF NOT EXISTS idx_term_aliases_term ON term_aliases(term_id);
CREATE INDEX IF NOT EXISTS idx_term_aliases_alias ON term_aliases(alias);
