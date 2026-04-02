export function ChartCard({ title, sub, children, className = "" }) {
  return (
    <div
      className={`rounded-xl border p-6 ${className}`}
      style={{ background: "#111827", borderColor: "#1f2d45" }}
    >
      <div className="mb-5">
        <p className="font-semibold text-sm">{title}</p>
        {sub && (
          <p className="text-xs mt-1" style={{ color: "#7a8ba0" }}>
            {sub}
          </p>
        )}
      </div>
      {children}
    </div>
  );
}
