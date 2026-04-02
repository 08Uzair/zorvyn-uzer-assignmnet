import { useState,useEffect } from "react";
import { CATEGORIES } from "../data";
import { useStore } from "../zustand";

export function Modal() {
  const {
    modal,
    closeModal,
    transactions,
    addTransaction,
    updateTransaction,
    addToast,
  } = useStore();
  const editTx = modal.editId
    ? transactions.find((t) => t.id === modal.editId)
    : null;
  const today = new Date().toISOString().split("T")[0];

  const [form, setForm] = useState({
    description: "",
    amount: "",
    type: "expense",
    category: "Food",
    date: today,
  });

  useEffect(() => {
    if (modal.open) {
      if (editTx)
        setForm({
          description: editTx.description,
          amount: String(editTx.amount),
          type: editTx.type,
          category: editTx.category,
          date: editTx.date,
        });
      else
        setForm({
          description: "",
          amount: "",
          type: "expense",
          category: "Food",
          date: today,
        });
    }
  }, [modal.open, modal.editId]);

  if (!modal.open) return null;

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const save = () => {
    if (!form.description.trim()) {
      addToast("Please enter a description", "error");
      return;
    }
    const amount = parseFloat(form.amount);
    if (!amount || amount <= 0) {
      addToast("Please enter a valid amount", "error");
      return;
    }
    if (!form.date) {
      addToast("Please select a date", "error");
      return;
    }
    const tx = {
      description: form.description.trim(),
      amount,
      type: form.type,
      category: form.category,
      date: form.date,
    };
    if (modal.editId) {
      updateTransaction(modal.editId, tx);
      addToast("Transaction updated ✓", "success");
    } else {
      addTransaction(tx);
      addToast("Transaction added ✓", "success");
    }
    closeModal();
  };

  const inputCls =
    "w-full text-sm px-3 py-2.5 rounded-lg border outline-none transition";
  const inputStyle = {
    background: "#1a2235",
    borderColor: "#1f2d45",
    color: "#e8edf5",
    fontFamily: "'DM Sans',sans-serif",
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,.75)" }}
      onClick={(e) => e.target === e.currentTarget && closeModal()}
    >
      <div
        className="w-full max-w-md rounded-2xl border p-7 modal-in"
        style={{
          background: "#111827",
          borderColor: "#1f2d45",
          boxShadow: "0 24px 60px rgba(0,0,0,.6)",
        }}
      >
        <div className="flex items-center justify-between mb-6">
          <p className="font-playfair text-xl">
            {modal.editId ? "Edit Transaction" : "Add Transaction"}
          </p>
          <button
            onClick={closeModal}
            className="w-8 h-8 rounded-lg border flex items-center justify-center text-sm transition hover:text-white"
            style={{
              background: "#1a2235",
              borderColor: "#1f2d45",
              color: "#7a8ba0",
            }}
          >
            ✕
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-3">
          <div>
            <label
              className="block text-xs mb-1.5"
              style={{ color: "#7a8ba0" }}
            >
              Description
            </label>
            <input
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
              placeholder="e.g. Grocery run"
              className={inputCls}
              style={inputStyle}
              onFocus={(e) => (e.target.style.borderColor = "#8a6c2a")}
              onBlur={(e) => (e.target.style.borderColor = "#1f2d45")}
            />
          </div>
          <div>
            <label
              className="block text-xs mb-1.5"
              style={{ color: "#7a8ba0" }}
            >
              Amount (₹)
            </label>
            <input
              type="number"
              value={form.amount}
              onChange={(e) => set("amount", e.target.value)}
              placeholder="0"
              min="1"
              className={inputCls}
              style={inputStyle}
              onFocus={(e) => (e.target.style.borderColor = "#8a6c2a")}
              onBlur={(e) => (e.target.style.borderColor = "#1f2d45")}
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 mb-3">
          <div>
            <label
              className="block text-xs mb-1.5"
              style={{ color: "#7a8ba0" }}
            >
              Type
            </label>
            <select
              value={form.type}
              onChange={(e) => set("type", e.target.value)}
              className={inputCls}
              style={inputStyle}
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </div>
          <div>
            <label
              className="block text-xs mb-1.5"
              style={{ color: "#7a8ba0" }}
            >
              Category
            </label>
            <select
              value={form.category}
              onChange={(e) => set("category", e.target.value)}
              className={inputCls}
              style={inputStyle}
            >
              {CATEGORIES.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="mb-6">
          <label className="block text-xs mb-1.5" style={{ color: "#7a8ba0" }}>
            Date
          </label>
          <input
            type="date"
            value={form.date}
            onChange={(e) => set("date", e.target.value)}
            className={inputCls}
            style={{ ...inputStyle, colorScheme: "dark" }}
            onFocus={(e) => (e.target.style.borderColor = "#8a6c2a")}
            onBlur={(e) => (e.target.style.borderColor = "#1f2d45")}
          />
        </div>

        <div className="flex justify-end gap-2">
          <button
            onClick={closeModal}
            className="text-sm px-4 py-2 rounded-lg border transition hover:text-white"
            style={{
              background: "#1a2235",
              borderColor: "#1f2d45",
              color: "#7a8ba0",
            }}
          >
            Cancel
          </button>
          <button
            onClick={save}
            className="text-sm font-medium px-5 py-2 rounded-lg transition hover:-translate-y-px"
            style={{ background: "#c9a84c", color: "#0b0f1a" }}
          >
            Save Transaction
          </button>
        </div>
      </div>
    </div>
  );
}
