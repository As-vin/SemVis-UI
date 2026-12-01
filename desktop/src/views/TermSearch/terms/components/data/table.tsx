import { useState } from "react";
import { registerTermComponent } from "../../registry-core";

function TablePreview({ interactive = false }: { interactive?: boolean }) {
  const [sort, setSort] = useState<{ key: string; asc: boolean } | null>(null);

  const data = [
    { name: "张三", age: 28, dept: "技术部", status: "在职" },
    { name: "李四", age: 32, dept: "产品部", status: "在职" },
    { name: "王五", age: 24, dept: "设计部", status: "试用期" },
    { name: "赵六", age: 35, dept: "技术部", status: "离职" },
  ];

  const sorted = sort
    ? [...data].sort((a, b) => {
        const av = (a as any)[sort.key];
        const bv = (b as any)[sort.key];
        return sort.asc ? (av > bv ? 1 : -1) : av > bv ? -1 : 1;
      })
    : data;

  const cols = [
    { key: "name", label: "姓名" },
    { key: "age", label: "年龄" },
    { key: "dept", label: "部门" },
    { key: "status", label: "状态" },
  ];

  const statusColor: Record<string, string> = {
    在职: "bg-green-500/10 text-green-400",
    试用期: "bg-yellow-500/10 text-yellow-400",
    离职: "bg-red-500/10 text-red-400",
  };

  return (
    <div className="w-full overflow-hidden rounded-lg bg-bg-card ring-1 ring-bg-overlay">
      <table className="w-full text-[9px]">
        <thead>
          <tr className="border-b border-bg-overlay text-text-tertiary">
            {cols.map((c) => (
              <th
                key={c.key}
                onClick={() => interactive && setSort({ key: c.key, asc: sort?.key === c.key ? !sort.asc : true })}
                className={`px-2 py-1 text-left font-medium ${interactive ? "cursor-pointer hover:text-text-secondary" : ""}`}
              >
                {c.label} {sort?.key === c.key ? (sort.asc ? "▲" : "▼") : ""}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.map((row, i) => (
            <tr key={i} className="border-b border-bg-overlay/50 last:border-0">
              <td className="px-2 py-1 text-text-primary">{row.name}</td>
              <td className="px-2 py-1 text-text-secondary">{row.age}</td>
              <td className="px-2 py-1 text-text-secondary">{row.dept}</td>
              <td className="px-2 py-1">
                <span className={`rounded px-1 py-0.5 text-[8px] ${statusColor[row.status]}`}>{row.status}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const html = `<table class="data-table">
  <thead>
    <tr><th>姓名</th><th>年龄</th><th>部门</th><th>状态</th></tr>
  </thead>
  <tbody>
    <tr><td>张三</td><td>28</td><td>技术部</td><td><span class="tag active">在职</span></td></tr>
    <tr><td>李四</td><td>32</td><td>产品部</td><td><span class="tag active">在职</span></td></tr>
    <tr><td>王五</td><td>24</td><td>设计部</td><td><span class="tag trial">试用期</span></td></tr>
  </tbody>
</table>`;

const css = `.data-table {
  width: 100%;
  font-size: 0.5625rem;
  background: #1f2937;
  border-radius: 0.5rem;
  border: 1px solid #374151;
  border-collapse: collapse;
}
.data-table th, .data-table td {
  padding: 0.25rem 0.5rem;
  text-align: left;
  border-bottom: 1px solid #374151;
}
.data-table th {
  color: #6b7280;
  font-weight: 500;
}
.data-table td { color: #9ca3af; }
.data-table tr:last-child td { border-bottom: none; }
.tag {
  padding: 0.0625rem 0.25rem;
  border-radius: 0.125rem;
  font-size: 0.5rem;
}
.tag.active { background: rgba(34, 197, 94, 0.1); color: #4ade80; }
.tag.trial { background: rgba(234, 179, 8, 0.1); color: #facc15; }`;

const js = `document.querySelectorAll('.data-table th').forEach(th => {
  th.addEventListener('click', () => {
    const table = th.closest('table');
    const tbody = table.querySelector('tbody');
    const rows = Array.from(tbody.querySelectorAll('tr'));
    const idx = Array.from(th.parentNode.children).indexOf(th);
    rows.sort((a, b) => a.children[idx].textContent.localeCompare(b.children[idx].textContent));
    tbody.append(...rows);
  });
});`;

registerTermComponent({
  id: "table",
  component: TablePreview,
  code: { full: `${html}\n\n<style>\n${css}\n</style>\n\n<script>\n${js}\n</script>`, html, css, js },
});
