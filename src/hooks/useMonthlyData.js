import { MONTHS } from "../data";

export function useMonthlyData(transactions) {
  return MONTHS.slice(0, 6).map((m, i) => {
    const inc = transactions
      .filter((t) => t.type === "income" && new Date(t.date).getMonth() === i)
      .reduce((s, t) => s + t.amount, 0);
    const exp = transactions
      .filter((t) => t.type === "expense" && new Date(t.date).getMonth() === i)
      .reduce((s, t) => s + t.amount, 0);
    return { month: m, income: inc, expense: exp, balance: inc - exp };
  });
}
