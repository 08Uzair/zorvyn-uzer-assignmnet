import { useStore } from "../zustand";

export function Toasts() {
  const { toasts } = useStore();
  const icons = { success: "✅", error: "❌", info: "ℹ️" };
  const borders = { success: "#34d399", error: "#f87171", info: "#60a5fa" };
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2">
      {toasts.map((t) => (
        <div
          key={t.id}
          className="flex items-center gap-3 px-4 py-3 rounded-xl border text-sm slide-in"
          style={{
            background: "#1a2235",
            borderColor: "#1f2d45",
            borderLeft: `3px solid ${borders[t.type]}`,
            boxShadow: "0 8px 24px rgba(0,0,0,.5)",
            maxWidth: 300,
          }}
        >
          <span>{icons[t.type]}</span>
          <span>{t.msg}</span>
        </div>
      ))}
    </div>
  );
}
