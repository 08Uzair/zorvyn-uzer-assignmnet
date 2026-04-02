export function SummaryCard({
  cls,
  label,
  value,
  sub,
  subUp,
  icon,
  delay = 0,
}) {
  return (
    <div
      className={`card-top card-${cls} relative rounded-xl p-6 border overflow-hidden transition-all duration-200 hover:-translate-y-0.5 fade-up`}
      style={{
        background: "#111827",
        borderColor: "#1f2d45",
        animationDelay: `${delay}ms`,
      }}
    >
      <p
        className="text-xs tracking-widest uppercase mb-3"
        style={{ color: "#7a8ba0" }}
      >
        {label}
      </p>
      <p className="font-playfair text-3xl mb-1.5">{value}</p>
      <p className="text-xs" style={{ color: subUp ? "#34d399" : "#f87171" }}>
        {sub}
      </p>
      <span className="absolute top-4 right-4 text-3xl opacity-10">{icon}</span>
    </div>
  );
}
