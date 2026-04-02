export const CustomTooltip = ({ active, payload, label, prefix = "₹" }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="custom-tooltip">
      <p style={{ color: "#7a8ba0", fontSize: 11, marginBottom: 6 }}>{label}</p>
      {payload.map((p, i) => (
        <p
          key={i}
          style={{
            color: p.color || "#c9a84c",
            fontFamily: "'DM Mono', monospace",
            fontSize: 13,
          }}
        >
          {p.name ? `${p.name}: ` : ""}
          {prefix}
          {Number(p.value).toLocaleString("en-IN")}
        </p>
      ))}
    </div>
  );
};
