export interface Widget {
  id: string;
  name: string;
  category: string;
  description: string;
  tags: string[];
  code: {
    html: string;
    css: string;
    react: string;
  };
}

export const WIDGET_CATEGORIES = [
  { key: "all", label: "全部" },
  { key: "card", label: "卡片" },
  { key: "form", label: "表单" },
  { key: "navigation", label: "导航" },
  { key: "feedback", label: "反馈" },
  { key: "data", label: "数据" },
] as const;

export const WIDGETS: Widget[] = [
  {
    id: "stat-card",
    name: "统计卡片",
    category: "card",
    description: "Dashboard 常用指标卡片，含标题、数值、趋势箭头和环比",
    tags: ["dashboard", "数据", "指标"],
    code: {
      html: `<div class="stat-card">
  <div class="stat-label">总销售额</div>
  <div class="stat-value">¥128,450</div>
  <div class="stat-trend up">
    <span>↑</span> 12.5% 较上月
  </div>
</div>`,
      css: `.stat-card {
  padding: 20px;
  border-radius: 12px;
  background: #fff;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
  min-width: 200px;
}
.stat-label {
  font-size: 14px;
  color: #888;
  margin-bottom: 8px;
}
.stat-value {
  font-size: 28px;
  font-weight: 700;
  color: #1a1a1a;
}
.stat-trend {
  margin-top: 8px;
  font-size: 13px;
}
.stat-trend.up { color: #22c55e; }
.stat-trend.down { color: #ef4444; }`,
      react: `export function StatCard({ label, value, trend, trendUp }: {
  label: string; value: string; trend: string; trendUp: boolean;
}) {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm min-w-[200px]">
      <div className="text-sm text-gray-500">{label}</div>
      <div className="text-2xl font-bold text-gray-900">{value}</div>
      <div className={\`mt-2 text-xs \${trendUp ? 'text-green-500' : 'text-red-500'}\`}>
        {trendUp ? '↑' : '↓'} {trend}
      </div>
    </div>
  );
}`,
    },
  },
  {
    id: "accordion",
    name: "折叠面板",
    category: "feedback",
    description: "手风琴式折叠面板，支持展开/收起动画，适合 FAQ 和设置分组",
    tags: ["折叠", "面板", "FAQ"],
    code: {
      html: `<details class="accordion">
  <summary class="accordion-header">
    <span>如何修改个人信息？</span>
    <span class="accordion-icon">▼</span>
  </summary>
  <div class="accordion-body">
    进入「设置」>「个人资料」，点击编辑即可修改。
  </div>
</details>`,
      css: `.accordion {
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  overflow: hidden;
}
.accordion-header {
  padding: 14px 16px;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #f9fafb;
  font-weight: 500;
}
.accordion-body {
  padding: 14px 16px;
  color: #6b7280;
  font-size: 14px;
}
.accordion-icon {
  transition: transform 0.2s;
}
.accordion[open] .accordion-icon {
  transform: rotate(180deg);
}`,
      react: `export function Accordion({ title, children }: { title: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="rounded-lg border border-gray-200 overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between px-4 py-3.5 bg-gray-50 font-medium"
      >
        <span>{title}</span>
        <span className={\`transition-transform \${open ? 'rotate-180' : ''}\`}>▼</span>
      </button>
      {open && <div className="px-4 py-3.5 text-sm text-gray-500">{children}</div>}
    </div>
  );
}`,
    },
  },
  {
    id: "user-profile-card",
    name: "用户资料卡",
    category: "card",
    description: "带头像、名称、角色标签和操作按钮的用户信息卡片",
    tags: ["用户", "卡片", "资料"],
    code: {
      html: `<div class="profile-card">
  <img class="profile-avatar" src="avatar.jpg" alt="头像">
  <div class="profile-name">张三</div>
  <div class="profile-role">产品经理</div>
  <div class="profile-actions">
    <button class="btn-primary">关注</button>
    <button class="btn-secondary">私信</button>
  </div>
</div>`,
      css: `.profile-card {
  text-align: center;
  padding: 24px;
  border-radius: 16px;
  background: #fff;
  box-shadow: 0 4px 20px rgba(0,0,0,0.08);
  width: 240px;
}
.profile-avatar {
  width: 72px; height: 72px;
  border-radius: 50%;
  object-fit: cover;
  margin: 0 auto 12px;
}
.profile-name { font-size: 18px; font-weight: 600; }
.profile-role { font-size: 13px; color: #888; margin-top: 4px; }
.profile-actions {
  display: flex; gap: 8px;
  justify-content: center;
  margin-top: 16px;
}
.btn-primary {
  padding: 8px 20px;
  border-radius: 8px;
  background: #3b82f6;
  color: #fff;
  border: none;
  font-size: 14px;
  cursor: pointer;
}
.btn-secondary {
  padding: 8px 20px;
  border-radius: 8px;
  background: #f3f4f6;
  color: #374151;
  border: none;
  font-size: 14px;
  cursor: pointer;
}`,
      react: `export function UserProfileCard({ name, role, avatar }: {
  name: string; role: string; avatar: string;
}) {
  return (
    <div className="w-[240px] rounded-2xl bg-white p-6 text-center shadow-lg">
      <img src={avatar} alt="" className="mx-auto h-[72px] w-[72px] rounded-full object-cover" />
      <div className="mt-3 text-lg font-semibold">{name}</div>
      <div className="text-xs text-gray-500">{role}</div>
      <div className="mt-4 flex justify-center gap-2">
        <button className="rounded-lg bg-blue-500 px-5 py-2 text-sm text-white">关注</button>
        <button className="rounded-lg bg-gray-100 px-5 py-2 text-sm text-gray-700">私信</button>
      </div>
    </div>
  );
}`,
    },
  },
  {
    id: "step-indicator",
    name: "步骤指示器",
    category: "navigation",
    description: "横向步骤条，展示当前进度，支持已完成/进行中/待办状态",
    tags: ["步骤", "进度", "流程"],
    code: {
      html: `<div class="steps">
  <div class="step done"><div class="step-num">✓</div><div class="step-label">填写信息</div></div>
  <div class="step-line done"></div>
  <div class="step active"><div class="step-num">2</div><div class="step-label">验证手机</div></div>
  <div class="step-line"></div>
  <div class="step"><div class="step-num">3</div><div class="step-label">完成注册</div></div>
</div>`,
      css: `.steps {
  display: flex;
  align-items: center;
  gap: 8px;
}
.step {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}
.step-num {
  width: 32px; height: 32px;
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  background: #e5e7eb;
  color: #9ca3af;
  font-size: 14px;
  font-weight: 600;
}
.step.done .step-num { background: #22c55e; color: #fff; }
.step.active .step-num { background: #3b82f6; color: #fff; }
.step-label { font-size: 12px; color: #6b7280; }
.step.done .step-label { color: #22c55e; }
.step.active .step-label { color: #3b82f6; font-weight: 500; }
.step-line {
  width: 40px; height: 2px;
  background: #e5e7eb;
}
.step-line.done { background: #22c55e; }`,
      react: `export function Steps({ steps, current }: { steps: string[]; current: number }) {
  return (
    <div className="flex items-center gap-2">
      {steps.map((s, i) => (
        <div key={s} className="flex items-center gap-2">
          <div className="flex flex-col items-center gap-1.5">
            <div className={\`flex h-8 w-8 items-center justify-center rounded-full text-sm font-semibold
              \${i < current ? 'bg-green-500 text-white' : i === current ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-400'}\`}>
              {i < current ? '✓' : i + 1}
            </div>
            <span className={\`text-xs \${i <= current ? 'text-blue-500 font-medium' : 'text-gray-500'}\`}>{s}</span>
          </div>
          {i < steps.length - 1 && (
            <div className={\`h-0.5 w-10 \${i < current ? 'bg-green-500' : 'bg-gray-200'}\`} />
          )}
        </div>
      ))}
    </div>
  );
}`,
    },
  },
  {
    id: "notification-item",
    name: "通知列表项",
    category: "feedback",
    description: "带图标、标题、描述、时间和未读标记的通知条目",
    tags: ["通知", "列表", "消息"],
    code: {
      html: `<div class="notif-item unread">
  <div class="notif-dot"></div>
  <div class="notif-content">
    <div class="notif-title">系统更新完成</div>
    <div class="notif-desc">新版本 v2.0 已成功安装，点击了解详情。</div>
    <div class="notif-time">10 分钟前</div>
  </div>
</div>`,
      css: `.notif-item {
  display: flex;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 10px;
  background: #fff;
  position: relative;
}
.notif-item.unread { background: #eff6ff; }
.notif-dot {
  width: 8px; height: 8px;
  border-radius: 50%;
  background: #3b82f6;
  flex-shrink: 0;
  margin-top: 6px;
}
.notif-title { font-size: 14px; font-weight: 500; color: #1f2937; }
.notif-desc { font-size: 13px; color: #6b7280; margin-top: 2px; }
.notif-time { font-size: 12px; color: #9ca3af; margin-top: 4px; }`,
      react: `export function NotificationItem({ title, desc, time, unread }: {
  title: string; desc: string; time: string; unread: boolean;
}) {
  return (
    <div className={\`flex gap-3 rounded-xl px-4 py-3.5 \${unread ? 'bg-blue-50' : 'bg-white'}\`}>
      {unread && <div className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-blue-500" />}
      <div>
        <div className="text-sm font-medium text-gray-800">{title}</div>
        <div className="text-xs text-gray-500">{desc}</div>
        <div className="mt-1 text-[11px] text-gray-400">{time}</div>
      </div>
    </div>
  );
}`,
    },
  },
  {
    id: "pricing-card",
    name: "价格卡片",
    category: "card",
    description: "带套餐名称、价格、功能列表和 CTA 按钮的定价卡片",
    tags: ["定价", "卡片", "营销"],
    code: {
      html: `<div class="pricing-card featured">
  <div class="pricing-badge">推荐</div>
  <div class="pricing-name">专业版</div>
  <div class="pricing-price">¥99<span>/月</span></div>
  <ul class="pricing-features">
    <li>✓ 无限项目</li>
    <li>✓ 团队协作</li>
    <li>✓ 优先支持</li>
  </ul>
  <button class="pricing-btn">立即升级</button>
</div>`,
      css: `.pricing-card {
  position: relative;
  padding: 28px;
  border-radius: 16px;
  background: #fff;
  border: 1px solid #e5e7eb;
  width: 260px;
  text-align: center;
}
.pricing-card.featured {
  border-color: #3b82f6;
  box-shadow: 0 8px 30px rgba(59,130,246,0.15);
}
.pricing-badge {
  position: absolute;
  top: -10px; left: 50%;
  transform: translateX(-50%);
  background: #3b82f6;
  color: #fff;
  font-size: 12px;
  padding: 4px 14px;
  border-radius: 20px;
}
.pricing-name { font-size: 18px; font-weight: 600; margin-bottom: 8px; }
.pricing-price { font-size: 36px; font-weight: 700; color: #1f2937; }
.pricing-price span { font-size: 14px; font-weight: 400; color: #9ca3af; }
.pricing-features {
  list-style: none;
  padding: 0;
  margin: 20px 0;
  text-align: left;
}
.pricing-features li {
  padding: 6px 0;
  font-size: 14px;
  color: #4b5563;
}
.pricing-btn {
  width: 100%;
  padding: 12px;
  border-radius: 10px;
  background: #3b82f6;
  color: #fff;
  border: none;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
}`,
      react: `export function PricingCard({ name, price, features, featured }: {
  name: string; price: string; features: string[]; featured?: boolean;
}) {
  return (
    <div className={\`relative w-[260px] rounded-2xl p-7 text-center \${featured ? 'border-2 border-blue-500 shadow-lg shadow-blue-500/15' : 'border border-gray-200'}\`}>
      {featured && <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 rounded-full bg-blue-500 px-3.5 py-1 text-xs text-white">推荐</span>}
      <div className="text-lg font-semibold">{name}</div>
      <div className="mt-2 text-4xl font-bold text-gray-800">{price}<span className="text-sm font-normal text-gray-400">/月</span></div>
      <ul className="my-5 space-y-1.5 text-left text-sm text-gray-600">
        {features.map(f => <li key={f}>✓ {f}</li>)}
      </ul>
      <button className="w-full rounded-xl bg-blue-500 py-3 text-sm font-medium text-white">立即升级</button>
    </div>
  );
}`,
    },
  },
  {
    id: "upload-zone",
    name: "文件上传区",
    category: "form",
    description: "拖拽上传区域，带图标、提示文字和格式说明",
    tags: ["上传", "表单", "拖拽"],
    code: {
      html: `<div class="upload-zone">
  <div class="upload-icon">☁</div>
  <div class="upload-title">点击或拖拽文件至此</div>
  <div class="upload-hint">支持 JPG、PNG、PDF，单个文件不超过 10MB</div>
</div>`,
      css: `.upload-zone {
  border: 2px dashed #d1d5db;
  border-radius: 12px;
  padding: 40px 24px;
  text-align: center;
  transition: all 0.2s;
  cursor: pointer;
}
.upload-zone:hover {
  border-color: #3b82f6;
  background: #eff6ff;
}
.upload-icon { font-size: 36px; margin-bottom: 12px; }
.upload-title { font-size: 15px; font-weight: 500; color: #374151; }
.upload-hint { font-size: 12px; color: #9ca3af; margin-top: 6px; }`,
      react: `export function UploadZone() {
  return (
    <div className="cursor-pointer rounded-xl border-2 border-dashed border-gray-300 p-10 text-center transition-colors hover:border-blue-500 hover:bg-blue-50">
      <div className="mb-3 text-4xl">☁</div>
      <div className="text-[15px] font-medium text-gray-700">点击或拖拽文件至此</div>
      <div className="mt-1.5 text-xs text-gray-400">支持 JPG、PNG、PDF，单个文件不超过 10MB</div>
    </div>
  );
}`,
    },
  },
  {
    id: "tag-input",
    name: "标签输入框",
    category: "form",
    description: "可输入多个标签，支持回车添加、点击删除",
    tags: ["标签", "输入", "多选"],
    code: {
      html: `<div class="tag-input">
  <span class="tag">React <button>×</button></span>
  <span class="tag">TypeScript <button>×</button></span>
  <input type="text" placeholder="输入标签按回车" />
</div>`,
      css: `.tag-input {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 10px;
  background: #fff;
  min-height: 44px;
  align-items: center;
}
.tag {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 10px;
  border-radius: 6px;
  background: #eff6ff;
  color: #3b82f6;
  font-size: 13px;
}
.tag button {
  border: none;
  background: none;
  color: #3b82f6;
  cursor: pointer;
  font-size: 14px;
}
.tag-input input {
  border: none;
  outline: none;
  font-size: 14px;
  flex: 1;
  min-width: 100px;
  background: transparent;
}`,
      react: `export function TagInput({ tags, onChange }: { tags: string[]; onChange: (tags: string[]) => void }) {
  const [input, setInput] = useState('');
  const add = () => { if (input.trim()) { onChange([...tags, input.trim()]); setInput(''); } };
  const remove = (i: number) => onChange(tags.filter((_, idx) => idx !== i));
  return (
    <div className="flex min-h-[44px] flex-wrap items-center gap-2 rounded-xl border border-gray-300 bg-white px-3 py-2">
      {tags.map((t, i) => (
        <span key={i} className="inline-flex items-center gap-1 rounded-md bg-blue-50 px-2.5 py-1 text-xs text-blue-500">
          {t}
          <button onClick={() => remove(i)} className="text-blue-500">×</button>
        </span>
      ))}
      <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && add()}
        placeholder="输入标签按回车" className="min-w-[100px] flex-1 border-0 bg-transparent text-sm outline-none" />
    </div>
  );
}`,
    },
  },
  {
    id: "timeline-item",
    name: "时间线项",
    category: "data",
    description: "纵向时间线节点，含时间、标题、描述和状态标记",
    tags: ["时间线", "历史", "节点"],
    code: {
      html: `<div class="timeline-item">
  <div class="timeline-dot"></div>
  <div class="timeline-content">
    <div class="timeline-time">2024-01-15 14:30</div>
    <div class="timeline-title">订单已发货</div>
    <div class="timeline-desc">顺丰速运，运单号 SF1234567890</div>
  </div>
</div>`,
      css: `.timeline-item {
  display: flex;
  gap: 14px;
  position: relative;
  padding-bottom: 20px;
}
.timeline-item::before {
  content: '';
  position: absolute;
  left: 5px; top: 14px; bottom: 0;
  width: 2px;
  background: #e5e7eb;
}
.timeline-dot {
  width: 12px; height: 12px;
  border-radius: 50%;
  background: #3b82f6;
  border: 2px solid #fff;
  box-shadow: 0 0 0 2px #bfdbfe;
  flex-shrink: 0;
  z-index: 1;
}
.timeline-time { font-size: 12px; color: #9ca3af; }
.timeline-title { font-size: 14px; font-weight: 500; color: #1f2937; margin-top: 2px; }
.timeline-desc { font-size: 13px; color: #6b7280; margin-top: 2px; }`,
      react: `export function TimelineItem({ time, title, desc, active }: {
  time: string; title: string; desc: string; active?: boolean;
}) {
  return (
    <div className="relative flex gap-3.5 pb-5">
      <div className={\`relative z-10 h-3 w-3 shrink-0 rounded-full border-2 border-white \${active ? 'bg-blue-500 shadow-[0_0_0_2px_#bfdbfe]' : 'bg-gray-300'}\`} />
      <div className="absolute bottom-0 left-[5px] top-3 w-0.5 bg-gray-200" />
      <div>
        <div className="text-xs text-gray-400">{time}</div>
        <div className="text-sm font-medium text-gray-800">{title}</div>
        <div className="text-xs text-gray-500">{desc}</div>
      </div>
    </div>
  );
}`,
    },
  },
  {
    id: "org-tree-node",
    name: "组织树节点",
    category: "data",
    description: "可展开的组织架构树节点，带头像、名称和角色",
    tags: ["树形", "组织", "层级"],
    code: {
      html: `<div class="org-node">
  <div class="org-row">
    <span class="org-toggle">▼</span>
    <img class="org-avatar" src="avatar.jpg">
    <span class="org-name">技术部</span>
    <span class="org-count">12人</span>
  </div>
</div>`,
      css: `.org-node {
  padding-left: 16px;
}
.org-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-radius: 8px;
  cursor: pointer;
}
.org-row:hover { background: #f3f4f6; }
.org-toggle { font-size: 10px; color: #9ca3af; }
.org-avatar {
  width: 28px; height: 28px;
  border-radius: 50%;
  object-fit: cover;
}
.org-name { font-size: 14px; font-weight: 500; color: #1f2937; }
.org-count {
  margin-left: auto;
  font-size: 12px;
  color: #9ca3af;
  background: #f3f4f6;
  padding: 2px 8px;
  border-radius: 10px;
}`,
      react: `export function OrgTreeNode({ name, count, avatar, children }: {
  name: string; count: number; avatar: string; children?: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="pl-4">
      <button onClick={() => setOpen(!open)} className="flex w-full items-center gap-2 rounded-lg px-3 py-2 hover:bg-gray-100">
        <span className="text-[10px] text-gray-400">{open ? '▼' : '▶'}</span>
        <img src={avatar} className="h-7 w-7 rounded-full object-cover" />
        <span className="text-sm font-medium text-gray-800">{name}</span>
        <span className="ml-auto rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-400">{count}人</span>
      </button>
      {open && children && <div className="mt-1">{children}</div>}
    </div>
  );
}`,
    },
  },
];
