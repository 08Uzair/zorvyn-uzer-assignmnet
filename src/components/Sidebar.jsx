import { NAV } from "../data";
import { useStore } from "../zustand";

export function Sidebar() {
  const {
    activeSection,
    setSection,
    role,
    setRole,
    sidebarOpen,
    closeSidebar,
  } = useStore();
  return (
    <>
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
          onClick={closeSidebar}
        />
      )}
      <aside
        className={`fixed top-0 left-0 bottom-0 z-50 w-56 flex flex-col border-r transition-transform duration-300
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
      `}
        style={{ background: "#111827", borderColor: "#1f2d45" }}
      >
        {/* Brand */}
        <div
          className="flex items-center gap-3 px-6 py-7 border-b"
          style={{ borderColor: "#1f2d45" }}
        >
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center font-playfair text-lg font-bold"
            style={{
              background: "linear-gradient(135deg,#c9a84c,#8a6c2a)",
              color: "#0b0f1a",
            }}
          >
            F
          </div>
          <span className="font-playfair text-xl text-white">Finvue</span>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 pt-5">
          <p
            className="px-3 mb-2 text-xs tracking-widest uppercase"
            style={{ color: "#7a8ba0" }}
          >
            Menu
          </p>
          {NAV.map((n) => (
            <button
              key={n.key}
              onClick={() => setSection(n.key)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg mb-0.5 text-sm font-medium transition-all duration-200
                ${activeSection === n.key ? "border" : "hover:bg-white/5"}`}
              style={
                activeSection === n.key
                  ? {
                      background:
                        "linear-gradient(135deg,rgba(201,168,76,.15),rgba(201,168,76,.05))",
                      color: "#c9a84c",
                      borderColor: "rgba(201,168,76,.25)",
                    }
                  : { color: "#7a8ba0" }
              }
            >
              {n.icon}
              {n.label}
            </button>
          ))}
        </nav>

        {/* Footer */}
        <div className="px-6 py-5 border-t" style={{ borderColor: "#1f2d45" }}>
          <p
            className="text-xs mb-2 tracking-wide"
            style={{ color: "#7a8ba0" }}
          >
            Active Role
          </p>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full text-sm px-3 py-2 rounded-lg border outline-none cursor-pointer"
            style={{
              background: "#1a2235",
              borderColor: "#1f2d45",
              color: "#e8edf5",
              fontFamily: "'DM Sans',sans-serif",
            }}
          >
            <option value="viewer">👁 Viewer</option>
            <option value="admin">⚡ Admin</option>
          </select>
        </div>
      </aside>
    </>
  );
}
