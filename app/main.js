// Hearth Ledger — router hash, state, dan semua interaksi.
import { loadState, saveState, resetState, groupTotals, totalIncome } from "./data.js";
import { renderPage, drawPageCharts } from "./views.js";

const ROUTES = {
  "": "dashboard",
  dashboard: "dashboard",
  planner: "planner",
  expenses: "expenses",
  goals: "goals",
  bills: "bills",
  guide: "guide",
};

let state = loadState();
const ui = { filter: "all", query: "" };
const root = document.getElementById("view");
const navLinks = Array.prototype.slice.call(document.querySelectorAll("[data-route]"));

function currentRoute() {
  const hash = window.location.hash.replace(/^#\/?/, "").split("?")[0];
  return ROUTES[hash] || "dashboard";
}

function markNav(route) {
  for (const link of navLinks) {
    if (link.getAttribute("data-route") === route) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
}

function uid(prefix) {
  return prefix + Date.now().toString(36) + Math.floor(Math.random() * 1000).toString(36);
}

function persist() {
  saveState(state);
}

function render() {
  const route = currentRoute();
  markNav(route);
  root.innerHTML = renderPage(route, state, ui);
  drawPageCharts(route, state);
  bindPage(route);
  window.scrollTo(0, 0);
}

function bindDashboard() {
  // Dashboard tidak punya kontrol sendiri selain tautan.
}

function bindPlanner() {
  const incomeInputs = root.querySelectorAll("[data-income-id]");
  incomeInputs.forEach((input) => {
    input.addEventListener("change", () => {
      const row = state.income.find((i) => i.id === input.getAttribute("data-income-id"));
      if (!row) return;
      row.amount = Math.max(0, Number(input.value) || 0);
      persist();
      render();
    });
  });
  const budgetInputs = root.querySelectorAll("[data-category-id]");
  budgetInputs.forEach((input) => {
    input.addEventListener("change", () => {
      const cat = state.categories.find((c) => c.id === input.getAttribute("data-category-id"));
      if (!cat) return;
      cat.budget = Math.max(0, Number(input.value) || 0);
      persist();
      render();
    });
  });
  const addForm = document.getElementById("addIncomeForm");
  if (addForm) {
    addForm.addEventListener("submit", (ev) => {
      ev.preventDefault();
      const label = addForm.label.value.trim();
      const amount = Math.max(0, Number(addForm.amount.value) || 0);
      if (!label || amount <= 0) return;
      state.income.push({ id: uid("inc"), label, amount });
      persist();
      render();
    });
  }
  const resetBtn = document.getElementById("resetBtn");
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      state = resetState();
      persist();
      render();
    });
  }
}

function bindExpenses() {
  const form = document.getElementById("addTxForm");
  if (form) {
    form.addEventListener("submit", (ev) => {
      ev.preventDefault();
      const desc = form.desc.value.trim();
      const amount = Math.max(0, Number(form.amount.value) || 0);
      const category = form.category.value;
      const date = form.date.value || "2026-11-26";
      if (!desc || amount <= 0) return;
      state.transactions.push({ id: uid("t"), date, desc, category, amount });
      const cat = state.categories.find((c) => c.id === category);
      if (cat) cat.spent += amount;
      persist();
      render();
    });
  }
  const filterForm = document.getElementById("filterForm");
  if (filterForm) {
    filterForm.addEventListener("submit", (ev) => {
      ev.preventDefault();
      ui.filter = filterForm.filter.value;
      ui.query = filterForm.query.value.trim();
      render();
    });
  }
  root.querySelectorAll("[data-delete-tx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-delete-tx");
      const idx = state.transactions.findIndex((t) => t.id === id);
      if (idx === -1) return;
      const tx = state.transactions[idx];
      const cat = state.categories.find((c) => c.id === tx.category);
      if (cat) cat.spent = Math.max(0, cat.spent - tx.amount);
      state.transactions.splice(idx, 1);
      persist();
      render();
    });
  });
}

function bindGoals() {
  root.querySelectorAll("[data-goal-form]").forEach((form) => {
    form.addEventListener("submit", (ev) => {
      ev.preventDefault();
      const goal = state.goals.find((g) => g.id === form.getAttribute("data-goal-form"));
      if (!goal) return;
      const amount = Math.max(0, Number(form.amount.value) || 0);
      if (amount <= 0) return;
      goal.saved = Math.min(goal.target, goal.saved + amount);
      persist();
      render();
    });
  });
  const addForm = document.getElementById("addGoalForm");
  if (addForm) {
    addForm.addEventListener("submit", (ev) => {
      ev.preventDefault();
      const label = addForm.label.value.trim();
      const target = Math.max(0, Number(addForm.target.value) || 0);
      const monthly = Math.max(0, Number(addForm.monthly.value) || 0);
      const saved = Math.max(0, Number(addForm.saved.value) || 0);
      if (!label || target <= 0) return;
      state.goals.push({ id: uid("g"), label, target, saved: Math.min(saved, target), monthly, note: "Tujuan baru keluarga" });
      persist();
      render();
    });
  }
  const calcTarget = document.getElementById("calcTarget");
  const calcSaved = document.getElementById("calcSaved");
  const calcMonths = document.getElementById("calcMonths");
  const calcResult = document.getElementById("calcResult");
  function updateCalc() {
    if (!calcTarget || !calcMonths || !calcResult) return;
    const target = Math.max(0, Number(calcTarget.value) || 0);
    const saved = Math.max(0, Number(calcSaved.value) || 0);
    const months = Math.max(1, Number(calcMonths.value) || 1);
    const need = Math.max(0, target - saved);
    const perMonth = Math.ceil(need / months);
    calcResult.innerHTML = "Setoran yang dibutuhkan: <strong>Rp " + perMonth.toLocaleString("id-ID") + "/bulan</strong>" +
      (need === 0 ? " — target sudah tercapai!" : " selama " + months + " bulan.");
  }
  [calcTarget, calcSaved, calcMonths].forEach((el) => {
    if (el) el.addEventListener("input", updateCalc);
  });
  updateCalc();
}

function bindBills() {
  root.querySelectorAll("[data-toggle-bill]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const bill = state.bills.find((b) => b.id === btn.getAttribute("data-toggle-bill"));
      if (!bill) return;
      bill.status = bill.status === "paid" ? "pending" : "paid";
      persist();
      render();
    });
  });
  const form = document.getElementById("addBillForm");
  if (form) {
    form.addEventListener("submit", (ev) => {
      ev.preventDefault();
      const label = form.label.value.trim();
      const amount = Math.max(0, Number(form.amount.value) || 0);
      const day = Math.min(31, Math.max(1, Number(form.day.value) || 1));
      if (!label || amount <= 0) return;
      state.bills.push({ id: uid("b"), label, amount, day, status: "pending", note: "Tagihan baru" });
      persist();
      render();
    });
  }
}

function bindPage(route) {
  if (route === "planner") bindPlanner();
  else if (route === "expenses") bindExpenses();
  else if (route === "goals") bindGoals();
  else if (route === "bills") bindBills();
  else bindDashboard();
}

window.addEventListener("hashchange", render);
window.addEventListener("resize", () => {
  drawPageCharts(currentRoute(), state);
});

render();
