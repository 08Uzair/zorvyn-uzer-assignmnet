import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";
import { CustomTooltip } from "../utility/customTooltip.jsx";
import { useStore } from "../zustand/index.js";
import { CAT_COLORS } from "../data/index.jsx";
import { useMonthlyData } from "../hooks/useMonthlyData.js";
import { ChartCard } from "./ChartCard.jsx";

export function Insights() {
  const { transactions } = useStore();
  const monthly = useMonthlyData(transactions);

  const expenses = transactions.filter((t) => t.type === "expense");
  const incomes = transactions.filter((t) => t.type === "income");
  const catTotals = {};
  expenses.forEach((t) => {
    catTotals[t.category] = (catTotals[t.category] || 0) + t.amount;
  });
  const totalExp = expenses.reduce((s, t) => s + t.amount, 0);
  const totalInc = incomes.reduce((s, t) => s + t.amount, 0);
  const topCat =
    Object.keys(catTotals).sort((a, b) => catTotals[b] - catTotals[a])[0] ||
    "N/A";
  const avgMonthlyExp = (totalExp / 6).toFixed(0);
  const savingsRate =
    totalInc > 0 ? (((totalInc - totalExp) / totalInc) * 100).toFixed(1) : 0;
  const largestTx = [...transactions].sort((a, b) => b.amount - a.amount)[0];
  const fmt = (n) => "₹" + Number(n).toLocaleString("en-IN");
  const fmtDate = (d) =>
    new Date(d).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "2-digit",
    });
  const insightCards = [
    {
      icon: "🏆",
      bg: "rgba(201,168,76,.15)",
      title: "Top Spending Category",
      val: topCat,
      desc: `${fmt(catTotals[topCat] || 0)} total · ${(((catTotals[topCat] || 0) / totalExp) * 100).toFixed(1)}% of expenses`,
    },
    {
      icon: "📊",
      bg: "rgba(96,165,250,.15)",
      title: "Avg Monthly Expense",
      val: fmt(avgMonthlyExp),
      desc: "Average over the tracked period",
    },
    {
      icon: "💹",
      bg: "rgba(52,211,153,.15)",
      title: "Overall Savings Rate",
      val: `${savingsRate}%`,
      desc: `${fmt(totalInc - totalExp)} total saved`,
    },
    {
      icon: "⚡",
      bg: "rgba(248,113,113,.15)",
      title: "Largest Transaction",
      val: fmt(largestTx?.amount || 0),
      desc: `${largestTx?.description || "N/A"}`,
    },
  ];

  const catBarData = Object.entries(catTotals)
    .sort((a, b) => b[1] - a[1])
    .map(([name, value]) => ({ name, value }));
  const savingsData = monthly.map((m) => ({
    month: m.month,
    rate:
      m.income > 0
        ? Math.max(0, ((m.income - m.expense) / m.income) * 100).toFixed(1)
        : 0,
  }));

  return (
    <div>
      <p className="font-playfair text-xl mb-5">Financial Insights</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {insightCards.map((c, i) => (
          <div
            key={i}
            className="flex items-start gap-4 p-5 rounded-xl border fade-up"
            style={{
              background: "#111827",
              borderColor: "#1f2d45",
              animationDelay: `${i * 60}ms`,
            }}
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
              style={{ background: c.bg }}
            >
              {c.icon}
            </div>
            <div>
              <p className="text-sm font-semibold mb-1">{c.title}</p>
              <p className="font-mono-dm text-lg font-medium mb-1">{c.val}</p>
              <p
                className="text-xs leading-relaxed"
                style={{ color: "#7a8ba0" }}
              >
                {c.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <ChartCard title="Monthly Spending" sub="Expense totals by month">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={monthly}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" tick={{ fill: "#7a8ba0", fontSize: 11 }} />
              <YAxis
                tick={{ fill: "#7a8ba0", fontSize: 11 }}
                tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar
                dataKey="expense"
                name="Expense"
                fill="#f87171aa"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
        <ChartCard title="Category Breakdown" sub="Total spending per category">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={catBarData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                type="number"
                tick={{ fill: "#7a8ba0", fontSize: 11 }}
                tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
              />
              <YAxis
                dataKey="name"
                type="category"
                tick={{ fill: "#7a8ba0", fontSize: 11 }}
                width={80}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                {catBarData.map((d, i) => (
                  <Cell
                    key={i}
                    fill={(CAT_COLORS[d.name] || "#94a3b8") + "aa"}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <ChartCard title="Savings Rate" sub="Monthly savings as % of income">
        <ResponsiveContainer width="100%" height={180}>
          <AreaChart data={savingsData}>
            <defs>
              <linearGradient id="savGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#34d399" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#34d399" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" tick={{ fill: "#7a8ba0", fontSize: 11 }} />
            <YAxis
              domain={[0, 100]}
              tick={{ fill: "#7a8ba0", fontSize: 11 }}
              tickFormatter={(v) => `${v}%`}
            />
            <Tooltip
              content={<CustomTooltip prefix="" />}
              formatter={(v) => `${v}%`}
            />
            <Area
              dataKey="rate"
              stroke="#34d399"
              fill="url(#savGrad)"
              strokeWidth={2.5}
              dot={{ fill: "#34d399", r: 4 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
}
