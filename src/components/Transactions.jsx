import { useState } from "react";
import { useStore } from "../zustand";
import { CatBadge } from "./CatBadge";

function TransactionRow({ t, showActions, delay }) {
  const { openModal, deleteTransaction, addToast } = useStore();
  const handleDelete = () => {
    if (!window.confirm("Delete this transaction?")) return;
    deleteTransaction(t.id);
    addToast("Transaction deleted", "info");
  };

    const fmt = (n) => "₹" + Number(n).toLocaleString("en-IN");
  const fmtDate = (d) =>
    new Date(d).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "2-digit",
    });
  return (
    <tr
      className="border-b transition-colors hover:bg-white/[0.02]"
      style={{ borderColor: "rgba(31,45,69,.4)" }}
    >
      <td
        className="px-4 py-3 text-xs font-mono-dm"
        style={{ color: "#7a8ba0" }}
      >
        {fmtDate(t.date)}
      </td>
      <td className="px-4 py-3 text-sm font-medium">{t.description}</td>
      <td className="px-4 py-3">
        <CatBadge cat={t.category} />
      </td>
      <td className="px-4 py-3">
        <span
          className="text-xs font-semibold px-2 py-0.5 rounded tracking-wide"
          style={
            t.type === "income"
              ? { background: "rgba(52,211,153,.12)", color: "#34d399" }
              : { background: "rgba(248,113,113,.12)", color: "#f87171" }
          }
        >
          {t.type.toUpperCase()}
        </span>
      </td>
      <td
        className="px-4 py-3 font-mono-dm text-sm font-medium"
        style={{ color: t.type === "income" ? "#34d399" : "#f87171" }}
      >
        {t.type === "income" ? "+" : "-"}
        {fmt(t.amount)}
      </td>
      {showActions && (
        <td className="px-4 py-3">
          <div className="flex gap-1.5">
            <button
              onClick={() => openModal(t.id)}
              className="w-7 h-7 rounded border flex items-center justify-center text-xs transition hover:text-white"
              style={{
                background: "#1a2235",
                borderColor: "#1f2d45",
                color: "#7a8ba0",
              }}
            >
              ✏️
            </button>
            <button
              onClick={handleDelete}
              className="w-7 h-7 rounded border flex items-center justify-center text-xs transition"
              style={{
                background: "#1a2235",
                borderColor: "rgba(248,113,113,.3)",
                color: "#f87171",
              }}
            >
              🗑
            </button>
          </div>
        </td>
      )}
    </tr>
  );
}
export function Transactions() {
  const { transactions, role, openModal, addToast } = useStore();
  const isAdmin = role === "admin";
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [catFilter, setCatFilter] = useState("");
  const [monthFilter, setMonthFilter] = useState("");
  const [sortKey, setSortKey] = useState("date");
  const [sortDir, setSortDir] = useState("desc");
  const [page, setPage] = useState(1);
  const PER_PAGE = 8;

  const cats = [...new Set(transactions.map((t) => t.category))].sort();
  const months = [
    ...new Set(
      transactions.map((t) => {
        const d = new Date(t.date);
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
      }),
    ),
  ]
    .sort()
    .reverse();

  const filtered = transactions
    .filter((t) => {
      const q = search.toLowerCase();
      if (
        q &&
        !t.description.toLowerCase().includes(q) &&
        !t.category.toLowerCase().includes(q)
      )
        return false;
      if (typeFilter && t.type !== typeFilter) return false;
      if (catFilter && t.category !== catFilter) return false;
      if (monthFilter) {
        const d = new Date(t.date);
        if (
          `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}` !==
          monthFilter
        )
          return false;
      }
      return true;
    })
    .sort((a, b) => {
      let va = a[sortKey],
        vb = b[sortKey];
      if (sortKey === "amount") {
        va = +va;
        vb = +vb;
      }
      if (va < vb) return sortDir === "asc" ? -1 : 1;
      if (va > vb) return sortDir === "asc" ? 1 : -1;
      return 0;
    });

  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const safePage = Math.min(page, pages);
  const slice = filtered.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  const handleSort = (k) => {
    if (sortKey === k) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(k);
      setSortDir("desc");
    }
    setPage(1);
  };

  const exportCSV = () => {
    const header = ["Date", "Description", "Category", "Type", "Amount"];
    const rows = filtered.map((t) => [
      t.date,
      `"${t.description}"`,
      t.category,
      t.type,
      t.amount,
    ]);
    const csv = [header, ...rows].map((r) => r.join(",")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = "finvue_transactions.csv";
    a.click();
    addToast("CSV exported", "success");
  };

  const selectCls =
    "text-sm px-3 py-2 rounded-lg border outline-none cursor-pointer";
  const selectStyle = {
    background: "#1a2235",
    borderColor: "#1f2d45",
    color: "#e8edf5",
    fontFamily: "'DM Sans',sans-serif",
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
        <p className="font-playfair text-xl">All Transactions</p>
        <div className="flex gap-2">
          <button
            onClick={exportCSV}
            className="flex items-center gap-2 text-sm px-4 py-2 rounded-lg border transition hover:text-white"
            style={{
              background: "#1a2235",
              borderColor: "#1f2d45",
              color: "#7a8ba0",
            }}
          >
            ⬇ Export CSV
          </button>
          {isAdmin && (
            <button
              onClick={() => openModal()}
              className="flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-lg transition hover:-translate-y-px"
              style={{ background: "#c9a84c", color: "#0b0f1a" }}
            >
              + Add
            </button>
          )}
        </div>
      </div>

      <div className="flex gap-2 flex-wrap mb-4">
        <input
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          placeholder="Search transactions…"
          className="flex-1 min-w-44 text-sm px-3.5 py-2 rounded-lg border outline-none transition"
          style={{ ...selectStyle, minWidth: 180 }}
          onFocus={(e) => (e.target.style.borderColor = "#8a6c2a")}
          onBlur={(e) => (e.target.style.borderColor = "#1f2d45")}
        />
        <select
          value={typeFilter}
          onChange={(e) => {
            setTypeFilter(e.target.value);
            setPage(1);
          }}
          className={selectCls}
          style={selectStyle}
        >
          <option value="">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select
          value={catFilter}
          onChange={(e) => {
            setCatFilter(e.target.value);
            setPage(1);
          }}
          className={selectCls}
          style={selectStyle}
        >
          <option value="">All Categories</option>
          {cats.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <select
          value={monthFilter}
          onChange={(e) => {
            setMonthFilter(e.target.value);
            setPage(1);
          }}
          className={selectCls}
          style={selectStyle}
        >
          <option value="">All Months</option>
          {months.map((m) => (
            <option key={m}>{m}</option>
          ))}
        </select>
      </div>

      <div
        className="rounded-xl border overflow-hidden"
        style={{ background: "#111827", borderColor: "#1f2d45" }}
      >
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b" style={{ borderColor: "#1f2d45" }}>
                {[
                  ["date", "Date"],
                  ["description", "Description"],
                  ["category", "Category"],
                  ["type", "Type"],
                  ["amount", "Amount"],
                ].map(([k, l]) => (
                  <th
                    key={k}
                    onClick={() => handleSort(k)}
                    className="px-4 py-3 text-left text-xs tracking-widest uppercase cursor-pointer select-none transition hover:text-white"
                    style={{
                      color: sortKey === k ? "#c9a84c" : "#7a8ba0",
                      fontWeight: 500,
                    }}
                  >
                    {l}{" "}
                    <span style={{ opacity: sortKey === k ? 1 : 0.3 }}>
                      {sortKey === k ? (sortDir === "asc" ? "↑" : "↓") : "↕"}
                    </span>
                  </th>
                ))}
                {isAdmin && (
                  <th
                    className="px-4 py-3 text-xs tracking-widest uppercase"
                    style={{ color: "#7a8ba0", fontWeight: 500 }}
                  >
                    Actions
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {slice.length === 0 && (
                <tr>
                  <td
                    colSpan={isAdmin ? 6 : 5}
                    className="px-4 py-12 text-center"
                    style={{ color: "#7a8ba0" }}
                  >
                    <div className="text-4xl mb-3 opacity-50">📭</div>
                    <div>No transactions found</div>
                    <div className="text-xs mt-1">
                      Try adjusting your filters
                    </div>
                  </td>
                </tr>
              )}
              {slice.map((t, i) => (
                <TransactionRow
                  key={t.id}
                  t={t}
                  showActions={isAdmin}
                  delay={i * 25}
                />
              ))}
            </tbody>
          </table>
        </div>
        <div
          className="flex items-center justify-between px-4 py-3 border-t text-sm flex-wrap gap-2"
          style={{ borderColor: "#1f2d45", color: "#7a8ba0" }}
        >
          <span>
            {filtered.length > 0
              ? `${(safePage - 1) * PER_PAGE + 1}–${Math.min(safePage * PER_PAGE, filtered.length)} of ${filtered.length}`
              : "0 results"}
          </span>
          <div className="flex gap-1.5">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={safePage <= 1}
              className="px-3 py-1 text-xs rounded border transition disabled:opacity-40"
              style={{ background: "#1a2235", borderColor: "#1f2d45" }}
            >
              ‹
            </button>
            {Array.from({ length: pages }, (_, i) => i + 1)
              .filter(
                (n) => n === 1 || n === pages || Math.abs(n - safePage) <= 1,
              )
              .map((n) => (
                <button
                  key={n}
                  onClick={() => setPage(n)}
                  className="px-3 py-1 text-xs rounded border transition font-medium"
                  style={
                    n === safePage
                      ? {
                          background: "#c9a84c",
                          borderColor: "#c9a84c",
                          color: "#0b0f1a",
                        }
                      : {
                          background: "#1a2235",
                          borderColor: "#1f2d45",
                          color: "#7a8ba0",
                        }
                  }
                >
                  {n}
                </button>
              ))}
            <button
              onClick={() => setPage((p) => Math.min(pages, p + 1))}
              disabled={safePage >= pages}
              className="px-3 py-1 text-xs rounded border transition disabled:opacity-40"
              style={{ background: "#1a2235", borderColor: "#1f2d45" }}
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
