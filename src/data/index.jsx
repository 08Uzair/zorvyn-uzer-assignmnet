const SEED = [
  {
    id: 1,
    date: "2025-01-05",
    description: "January Salary",
    amount: 85000,
    type: "income",
    category: "Salary",
  },
  {
    id: 2,
    date: "2025-01-08",
    description: "Grocery Store",
    amount: 3200,
    type: "expense",
    category: "Food",
  },
  {
    id: 3,
    date: "2025-01-12",
    description: "Electricity Bill",
    amount: 1800,
    type: "expense",
    category: "Utilities",
  },
  {
    id: 4,
    date: "2025-01-15",
    description: "Freelance Project",
    amount: 22000,
    type: "income",
    category: "Freelance",
  },
  {
    id: 5,
    date: "2025-01-18",
    description: "Metro Pass",
    amount: 900,
    type: "expense",
    category: "Transport",
  },
  {
    id: 6,
    date: "2025-01-22",
    description: "Online Shopping",
    amount: 4500,
    type: "expense",
    category: "Shopping",
  },
  {
    id: 7,
    date: "2025-01-28",
    description: "Doctor Visit",
    amount: 1200,
    type: "expense",
    category: "Health",
  },
  {
    id: 8,
    date: "2025-02-05",
    description: "February Salary",
    amount: 85000,
    type: "income",
    category: "Salary",
  },
  {
    id: 9,
    date: "2025-02-09",
    description: "Restaurant",
    amount: 2800,
    type: "expense",
    category: "Food",
  },
  {
    id: 10,
    date: "2025-02-14",
    description: "Valentine Gifts",
    amount: 3500,
    type: "expense",
    category: "Shopping",
  },
  {
    id: 11,
    date: "2025-02-18",
    description: "SIP Investment",
    amount: 10000,
    type: "expense",
    category: "Investment",
  },
  {
    id: 12,
    date: "2025-02-22",
    description: "Cab Rides",
    amount: 1500,
    type: "expense",
    category: "Transport",
  },
  {
    id: 13,
    date: "2025-02-26",
    description: "Netflix+Hotstar",
    amount: 950,
    type: "expense",
    category: "Entertainment",
  },
  {
    id: 14,
    date: "2025-03-05",
    description: "March Salary",
    amount: 85000,
    type: "income",
    category: "Salary",
  },
  {
    id: 15,
    date: "2025-03-08",
    description: "Supermarket",
    amount: 4100,
    type: "expense",
    category: "Food",
  },
  {
    id: 16,
    date: "2025-03-12",
    description: "Mobile Bill",
    amount: 599,
    type: "expense",
    category: "Utilities",
  },
  {
    id: 17,
    date: "2025-03-15",
    description: "Freelance Design",
    amount: 18000,
    type: "income",
    category: "Freelance",
  },
  {
    id: 18,
    date: "2025-03-20",
    description: "Gym Membership",
    amount: 2000,
    type: "expense",
    category: "Health",
  },
  {
    id: 19,
    date: "2025-03-25",
    description: "Flipkart Order",
    amount: 6200,
    type: "expense",
    category: "Shopping",
  },
  {
    id: 20,
    date: "2025-04-05",
    description: "April Salary",
    amount: 85000,
    type: "income",
    category: "Salary",
  },
  {
    id: 21,
    date: "2025-04-08",
    description: "Food Delivery",
    amount: 1800,
    type: "expense",
    category: "Food",
  },
  {
    id: 22,
    date: "2025-04-12",
    description: "Internet Bill",
    amount: 699,
    type: "expense",
    category: "Utilities",
  },
  {
    id: 23,
    date: "2025-04-18",
    description: "Movie Tickets",
    amount: 1100,
    type: "expense",
    category: "Entertainment",
  },
  {
    id: 24,
    date: "2025-04-22",
    description: "Auto Rides",
    amount: 1200,
    type: "expense",
    category: "Transport",
  },
  {
    id: 25,
    date: "2025-04-28",
    description: "Pharma Bills",
    amount: 850,
    type: "expense",
    category: "Health",
  },
  {
    id: 26,
    date: "2025-05-05",
    description: "May Salary",
    amount: 85000,
    type: "income",
    category: "Salary",
  },
  {
    id: 27,
    date: "2025-05-08",
    description: "Groceries",
    amount: 3600,
    type: "expense",
    category: "Food",
  },
  {
    id: 28,
    date: "2025-05-12",
    description: "Electricity",
    amount: 2100,
    type: "expense",
    category: "Utilities",
  },
  {
    id: 29,
    date: "2025-05-18",
    description: "Consulting Income",
    amount: 30000,
    type: "income",
    category: "Freelance",
  },
  {
    id: 30,
    date: "2025-05-22",
    description: "New Shoes",
    amount: 4800,
    type: "expense",
    category: "Shopping",
  },
  {
    id: 31,
    date: "2025-05-26",
    description: "SIP Investment",
    amount: 10000,
    type: "expense",
    category: "Investment",
  },
  {
    id: 32,
    date: "2025-06-05",
    description: "June Salary",
    amount: 85000,
    type: "income",
    category: "Salary",
  },
  {
    id: 33,
    date: "2025-06-09",
    description: "Fine Dining",
    amount: 5500,
    type: "expense",
    category: "Food",
  },
  {
    id: 34,
    date: "2025-06-14",
    description: "Flight Tickets",
    amount: 12000,
    type: "expense",
    category: "Transport",
  },
  {
    id: 35,
    date: "2025-06-18",
    description: "Freelance App Dev",
    amount: 45000,
    type: "income",
    category: "Freelance",
  },
  {
    id: 36,
    date: "2025-06-22",
    description: "Amazon Order",
    amount: 7500,
    type: "expense",
    category: "Shopping",
  },
  {
    id: 37,
    date: "2025-06-26",
    description: "Health Insurance",
    amount: 5000,
    type: "expense",
    category: "Health",
  },
  {
    id: 38,
    date: "2025-06-28",
    description: "OTT Subscriptions",
    amount: 1200,
    type: "expense",
    category: "Entertainment",
  },
];

export const STORAGE_KEY = "finvue_transactions";

export function loadTx() {
  try {
    const s = localStorage.getItem(STORAGE_KEY);
    return s ? JSON.parse(s) : SEED;
  } catch {
    return SEED;
  }
}

/* ─── CONSTANTS ─────────────────────────────────────────────── */
export const CAT_COLORS = {
  Food: "#fb923c",
  Transport: "#60a5fa",
  Shopping: "#f472b6",
  Health: "#34d399",
  Utilities: "#a78bfa",
  Entertainment: "#e879f9",
  Salary: "#c9a84c",
  Freelance: "#2dd4bf",
  Investment: "#38bdf8",
  Other: "#94a3b8",
};
export const CATEGORIES = [
  "Food",
  "Transport",
  "Shopping",
  "Health",
  "Utilities",
  "Entertainment",
  "Salary",
  "Freelance",
  "Investment",
  "Other",
];
export const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap');
  * { box-sizing: border-box; }
  body { font-family: 'DM Sans', sans-serif; background: #0b0f1a; color: #e8edf5; }
  .font-playfair { font-family: 'Playfair Display', serif; }
  .font-mono-dm { font-family: 'DM Mono', monospace; }
  ::-webkit-scrollbar { width: 5px; height: 5px; }
  ::-webkit-scrollbar-track { background: #0b0f1a; }
  ::-webkit-scrollbar-thumb { background: #1f2d45; border-radius: 4px; }
  @keyframes fadeUp { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:none; } }
  @keyframes slideIn { from { opacity:0; transform:translateX(40px); } to { opacity:1; transform:none; } }
  @keyframes modalIn { from { opacity:0; transform:translateY(20px) scale(.97); } to { opacity:1; transform:none; } }
  .fade-up { animation: fadeUp .35s ease both; }
  .slide-in { animation: slideIn .3s ease both; }
  .modal-in { animation: modalIn .25s ease both; }
  .card-top::before { content:''; position:absolute; top:0; left:0; right:0; height:2px; border-radius:12px 12px 0 0; }
  .card-balance::before { background: linear-gradient(90deg,#c9a84c,transparent); }
  .card-income::before { background: linear-gradient(90deg,#34d399,transparent); }
  .card-expense::before { background: linear-gradient(90deg,#f87171,transparent); }
  .card-savings::before { background: linear-gradient(90deg,#60a5fa,transparent); }
  .recharts-cartesian-grid-horizontal line,
  .recharts-cartesian-grid-vertical line { stroke: rgba(31,45,69,.6) !important; }
  .recharts-text { fill: #e8edf5 !important; font-family: 'DM Sans', sans-serif; font-size: 11px; }
  .recharts-tooltip-wrapper .custom-tooltip {
    background: #111827; border: 1px solid #1f2d45; border-radius: 8px; padding: 10px 14px;
    font-family: 'DM Sans', sans-serif; font-size: 13px; color: #e8edf5;
    box-shadow: 0 8px 24px rgba(0,0,0,.5);
  }
  select option { background: #111827; }
`;

export const NAV = [
  {
    key: "dashboard",
    label: "Overview",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        width="17"
        height="17"
      >
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  {
    key: "transactions",
    label: "Transactions",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        width="17"
        height="17"
      >
        <path d="M3 6h18M3 12h18M3 18h18" />
      </svg>
    ),
  },
  {
    key: "insights",
    label: "Insights",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        width="17"
        height="17"
      >
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
];
