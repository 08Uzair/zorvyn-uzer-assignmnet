import "./App.css";
import { useState, useEffect, useRef, useCallback } from "react";
import { Dashboard } from "./components/Dashboard";
import { styles } from "./data";
import { Insights } from "./components/Insights";
import { Transactions } from "./components/Transactions";
import { useStore } from "./zustand";
import { Sidebar } from "./components/Sidebar";
import { Topbar } from "./components/Topbar";
import { Modal } from "./components/Modal";
import { Toasts } from "./components/Toasts";
function App() {
  const { activeSection } = useStore();
  return (
    <>
      <style>{styles}</style>
      <div
        className="flex min-h-screen"
        style={{ background: "#0b0f1a", color: "#e8edf5" }}
      >
        <Sidebar />
        <div className="flex-1 lg:ml-56 min-h-screen flex flex-col">
          <Topbar/>
          <main className="flex-1 p-6 max-w-screen-xl">
            {activeSection === "dashboard" && <Dashboard />}
            {activeSection === "transactions" && <Transactions />}
            {activeSection === "insights" && <Insights />}
          </main>
        </div>
      </div>
      <Modal />
      <Toasts />
    </>
  );
}

export default App;
