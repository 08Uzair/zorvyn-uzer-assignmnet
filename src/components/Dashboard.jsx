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
import { useStore } from "../zustand";
import { useMonthlyData } from "../hooks/useMonthlyData";
import { SummaryCard } from "./SummaryCard";
import { ChartCard } from "./ChartCard";
import { TxTable } from "./TxTable";
import { CustomTooltip } from "../utility/customTooltip.jsx";
import { CAT_COLORS } from "../data/index.jsx";

export function Dashboard() {
  const { transactions, setSection } = useStore();
  const monthly = useMonthlyData(transactions);

  const fmt = (n) => "₹" + Number(n).toLocaleString("en-IN");
  const fmtDate = (d) =>
    new Date(d).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "2-digit",
    });

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((s, t) => s + t.amount, 0);
  const totalExpense = transactions
    .filter((t) => t.type === "expense")
    .reduce((s, t) => s + t.amount, 0);
  const balance = totalIncome - totalExpense;
  const savingsRate =
    totalIncome > 0 ? ((balance / totalIncome) * 100).toFixed(1) : 0;

  let runningBal = 0;
  const balanceTrend = monthly.map((m) => {
    runningBal += m.balance;
    return { month: m.month, balance: runningBal };
  });

  const catTotals = {};
  transactions
    .filter((t) => t.type === "expense")
    .forEach((t) => {
      catTotals[t.category] = (catTotals[t.category] || 0) + t.amount;
    });
  const donutData = Object.entries(catTotals).map(([name, value]) => ({
    name,
    value,
  }));

  const recent = [...transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 6);

  const cards = [
    {
      cls: "balance",
      label: "Total Balance",
      value: fmt(balance),
      sub: `${savingsRate}% savings rate`,
      subUp: balance > 0,
      icon: "💰",
    },
    {
      cls: "income",
      label: "Total Income",
      value: fmt(totalIncome),
      sub: `${transactions.filter((t) => t.type === "income").length} transactions`,
      subUp: true,
      icon: "📈",
    },
    {
      cls: "expense",
      label: "Total Expenses",
      value: fmt(totalExpense),
      sub: `${transactions.filter((t) => t.type === "expense").length} transactions`,
      subUp: false,
      icon: "📉",
    },
    {
      cls: "savings",
      label: "Savings Rate",
      value: `${savingsRate}%`,
      sub: `${fmt(balance)} saved`,
      subUp: balance > 0,
      icon: "🎯",
    },
  ];

  return (
    <div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {cards.map((c, i) => (
          <SummaryCard key={c.cls} {...c} delay={i * 60} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <ChartCard
          title="Balance Trend"
          sub="Monthly running balance — last 6 months"
          className="lg:col-span-2"
        >
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={balanceTrend}>
              <defs>
                <linearGradient id="balGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#c9a84c" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#c9a84c" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" tick={{ fill: "#7a8ba0", fontSize: 11 }} />
              <YAxis
                tick={{ fill: "#7a8ba0", fontSize: 11 }}
                tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                dataKey="balance"
                stroke="#c9a84c"
                fill="url(#balGrad)"
                strokeWidth={2.5}
                dot={{ fill: "#c9a84c", r: 4 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Spending Breakdown" sub="By category">
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={donutData}
                cx="50%"
                cy="45%"
                innerRadius={55}
                outerRadius={80}
                dataKey="value"
                paddingAngle={2}
              >
                {donutData.map((d, i) => (
                  <Cell key={i} fill={CAT_COLORS[d.name] || "#94a3b8"} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend
                iconSize={10}
                wrapperStyle={{ fontSize: 11, color: "#7a8ba0" }}
              />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <ChartCard
        title="Income vs Expenses"
        sub="Monthly comparison — last 6 months"
        className="mb-6"
      >
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={monthly}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" tick={{ fill: "#7a8ba0", fontSize: 11 }} />
            <YAxis
              tick={{ fill: "#7a8ba0", fontSize: 11 }}
              tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: 11, color: "#7a8ba0" }} />
            <Bar
              dataKey="income"
              name="Income"
              fill="#34d399cc"
              radius={[4, 4, 0, 0]}
            />
            <Bar
              dataKey="expense"
              name="Expense"
              fill="#f87171cc"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <div className="flex items-center justify-between mb-4">
        <p className="font-playfair text-xl">Recent Transactions</p>
        <button
          onClick={() => setSection("transactions")}
          className="text-sm px-4 py-2 rounded-lg border transition hover:text-white"
          style={{
            background: "#1a2235",
            borderColor: "#1f2d45",
            color: "#7a8ba0",
          }}
        >
          View All →
        </button>
      </div>
      <TxTable rows={recent} showActions={false} compact />
    </div>
  );
}
