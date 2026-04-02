import { create } from "zustand";
import { loadTx } from "../data";
import { useState, useEffect, useRef, useCallback } from "react";
const STORAGE_KEY = "finvue_transactions";
export const useStore = create((set, get) => ({
  transactions: loadTx(),
  nextId: Math.max(...loadTx().map((t) => t.id)) + 1,
  role: "viewer",
  activeSection: "dashboard",
  sidebarOpen: false,
  modal: { open: false, editId: null },
  toasts: [],

  setRole: (role) => set({ role }),
  setSection: (s) => set({ activeSection: s, sidebarOpen: false }),
  toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
  closeSidebar: () => set({ sidebarOpen: false }),

  openModal: (editId = null) => set({ modal: { open: true, editId } }),
  closeModal: () => set({ modal: { open: false, editId: null } }),

  addTransaction: (tx) =>
    set((s) => {
      const newTxs = [{ ...tx, id: s.nextId }, ...s.transactions];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newTxs));
      } catch {}
      return { transactions: newTxs, nextId: s.nextId + 1 };
    }),
  updateTransaction: (id, tx) =>
    set((s) => {
      const updated = s.transactions.map((t) =>
        t.id === id ? { ...t, ...tx } : t,
      );
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch {}
      return { transactions: updated };
    }),
  deleteTransaction: (id) =>
    set((s) => {
      const filtered = s.transactions.filter((t) => t.id !== id);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
      } catch {}
      return { transactions: filtered };
    }),

  addToast: (msg, type = "info") => {
    const id = Date.now();
    set((s) => ({ toasts: [...s.toasts, { id, msg, type }] }));
    setTimeout(
      () => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),
      3000,
    );
  },
}));
