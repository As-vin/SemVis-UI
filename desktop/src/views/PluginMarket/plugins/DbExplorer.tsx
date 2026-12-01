import { useState, useEffect } from "react";
import { Database, Table, Play, Loader2 } from "lucide-react";
import { dbQuery } from "../../../services/desktop-api";

export default function DbExplorer() {
  const [tables, setTables] = useState<string[]>([]);
  const [selected, setSelected] = useState("");
  const [rows, setRows] = useState<Record<string, any>[]>([]);
  const [columns, setColumns] = useState<string[]>([]);
  const [sql, setSql] = useState("SELECT * FROM sqlite_master WHERE type='table'");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    dbQuery("SELECT name FROM sqlite_master WHERE type='table'")
      .then((res: any) => {
        const names = (res || []).map((r: any) => r.name).filter((n: string) => !n.startsWith("sqlite_"));
        setTables(names);
      })
      .catch(() => setTables([]));
  }, []);

  const runSql = async () => {
    setLoading(true);
    setError("");
    try {
      const res: any = await dbQuery(sql);
      if (Array.isArray(res) && res.length > 0) {
        setColumns(Object.keys(res[0]));
        setRows(res);
      } else {
        setColumns([]);
        setRows([]);
      }
    } catch (e: any) {
      setError(e?.message || "查询失败");
      setRows([]);
      setColumns([]);
    }
    setLoading(false);
  };

  const loadTable = (name: string) => {
    setSelected(name);
    setSql(`SELECT * FROM ${name} LIMIT 50`);
    setTimeout(() => runSql(), 0);
  };

  return (
    <div className="flex h-full flex-col rounded-xl bg-bg-card ring-1 ring-bg-overlay">
      <div className="flex items-center gap-2 border-b border-bg-overlay px-4 py-2.5">
        <Database className="h-4 w-4 text-brand-400" />
        <span className="text-sm font-medium text-text-primary">数据库浏览器</span>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar tables */}
        <div className="w-44 shrink-0 border-r border-bg-overlay p-2">
          <div className="mb-2 text-[11px] font-medium text-text-tertiary">数据表</div>
          <div className="space-y-1">
            {tables.map((t) => (
              <button
                key={t}
                onClick={() => loadTable(t)}
                className={`flex w-full items-center gap-1.5 rounded-md px-2 py-1 text-xs transition-colors ${
                  selected === t ? "bg-brand-500/10 text-brand-400" : "text-text-secondary hover:bg-bg-hover"
                }`}
              >
                <Table className="h-3 w-3 shrink-0" />
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Main area */}
        <div className="flex flex-1 flex-col gap-2 p-3">
          <div className="flex gap-2">
            <input
              value={sql}
              onChange={(e) => setSql(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && runSql()}
              className="flex-1 rounded-lg bg-bg-deepest px-3 py-1.5 font-mono text-xs text-text-primary outline-none ring-1 ring-bg-overlay focus:ring-brand-500/30"
            />
            <button
              onClick={runSql}
              disabled={loading}
              className="flex items-center gap-1 rounded-lg bg-brand-500 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-brand-600 disabled:opacity-50"
            >
              {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Play className="h-3.5 w-3.5" />}
              执行
            </button>
          </div>

          {error && <div className="rounded-lg bg-danger-500/10 px-3 py-2 text-xs text-danger-400">{error}</div>}

          <div className="flex-1 overflow-auto rounded-lg bg-bg-deepest ring-1 ring-bg-overlay">
            {columns.length > 0 ? (
              <table className="w-full text-left text-[11px]">
                <thead className="sticky top-0 bg-bg-card text-text-tertiary">
                  <tr>
                    {columns.map((c) => (
                      <th key={c} className="border-b border-bg-overlay px-3 py-2 font-medium">{c}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, i) => (
                    <tr key={i} className="border-b border-bg-overlay/50 text-text-secondary">
                      {columns.map((c) => (
                        <td key={c} className="px-3 py-1.5">{String(row[c] ?? "")}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="flex h-full items-center justify-center text-xs text-text-tertiary">
                {loading ? "查询中..." : "选择数据表或输入 SQL 执行查询"}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
