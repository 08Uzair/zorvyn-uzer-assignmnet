import { useStore } from "../zustand";

export function Topbar() {
  const { activeSection, toggleSidebar, role, openModal } = useStore();
  const titles = {
    dashboard: "Overview",
    transactions: "Transactions",
    insights: "Insights",
  };
  const isAdmin = role === "admin";
  return (
    <header
      className="sticky top-0 z-30 flex items-center justify-between h-16 px-6 border-b"
      style={{
        background: "rgba(11,15,26,.85)",
        backdropFilter: "blur(16px)",
        borderColor: "#1f2d45",
      }}
    >
      <div className="flex items-center gap-4">
        <button
          onClick={toggleSidebar}
          className="lg:hidden p-1"
          style={{ color: "#e8edf5" }}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
        <span className="font-playfair text-2xl">{titles[activeSection]}</span>
      </div>
      <div className="flex items-center gap-3">
        <div
          className="flex items-center gap-2 text-sm px-3 py-1.5 rounded-full border"
          style={{ background: "#1a2235", borderColor: "#1f2d45" }}
        >
          <span
            className="w-2 h-2 rounded-full"
            style={{ background: isAdmin ? "#c9a84c" : "#34d399" }}
          />
          <span style={{ color: "#e8edf5" }}>
            {isAdmin ? "Admin" : "Viewer"}
          </span>
        </div>
        {isAdmin && (
          <button
            onClick={() => openModal()}
            className="flex items-center gap-2 text-sm font-medium px-4 py-2 rounded-lg transition-all hover:-translate-y-px"
            style={{ background: "#c9a84c", color: "#0b0f1a" }}
          >
            <svg
              width="13"
              height="13"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Add Transaction
          </button>
        )}
      </div>
    </header>
  );
}
