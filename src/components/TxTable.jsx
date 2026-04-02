import { useStore } from "../zustand";
import { CatBadge } from "./CatBadge";

export function TxTable({ rows, showActions, compact }) {
  const { openModal, deleteTransaction, addToast } = useStore();
  const handleDelete = (id) => {
    if (!window.confirm("Delete this transaction?")) return;
    deleteTransaction(id);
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
    <div
      className="rounded-xl border overflow-hidden"
      style={{ background: "#111827", borderColor: "#1f2d45" }}
    >
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b" style={{ borderColor: "#1f2d45" }}>
              {["Date", "Description", "Category", "Type", "Amount"].map(
                (h) => (
                  <th
                    key={h}
                    className="px-4 py-3 text-left text-xs tracking-widest uppercase"
                    style={{ color: "#7a8ba0", fontWeight: 500 }}
                  >
                    {h}
                  </th>
                ),
              )}
              {showActions && (
                <th
                  className="px-4 py-3 text-left text-xs tracking-widest uppercase"
                  style={{ color: "#7a8ba0", fontWeight: 500 }}
                >
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && (
              <tr>
                <td
                  colSpan={showActions ? 6 : 5}
                  className="px-4 py-12 text-center"
                  style={{ color: "#7a8ba0" }}
                >
                  <div className="text-4xl mb-3 opacity-50">📭</div>
                  <div>No transactions found</div>
                  <div className="text-xs mt-1">Try adjusting your filters</div>
                </td>
              </tr>
            )}
            {rows.map((t, i) => (
              <tr
                key={t.id}
                className="border-b transition-colors hover:bg-white/[0.02]"
                style={{
                  borderColor: "rgba(31,45,69,.4)",
                  animationDelay: `${i * 30}ms`,
                }}
              >
                <td
                  className="px-4 py-3 text-xs font-mono-dm"
                  style={{ color: "#7a8ba0" }}
                >
                  {fmtDate(t.date)}
                </td>
                <td className="px-4 py-3 text-sm font-medium">
                  {t.description}
                </td>
                <td className="px-4 py-3">
                  <CatBadge cat={t.category} />
                </td>
                <td className="px-4 py-3">
                  <span
                    className="text-xs font-semibold px-2 py-0.5 rounded tracking-wide"
                    style={
                      t.type === "income"
                        ? {
                            background: "rgba(52,211,153,.12)",
                            color: "#34d399",
                          }
                        : {
                            background: "rgba(248,113,113,.12)",
                            color: "#f87171",
                          }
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
                        onClick={() => handleDelete(t.id)}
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
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
