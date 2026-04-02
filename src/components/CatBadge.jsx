import { CAT_COLORS } from "../data";

export function CatBadge({ cat }) {
  const color = CAT_COLORS[cat] || "#94a3b8";
  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium"
      style={{ background: color + "22", color }}
    >
      ● {cat}
    </span>
  );
}
