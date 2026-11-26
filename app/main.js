// Hearth Ledger — app entrypoint.
// Owns the household state (sample data plus the user's edits, kept in
// localStorage), the hash router, and the render loop. Views live in views.js.

import { BILLS, CATEGORIES, GOALS, INCOME_SOURCES, TRANSACTIONS } from "./data.js";
import {
  bindBills, bindDashboard, bindExpenses, bindGoals, bindGuide, bindPlanner,
  renderBills, renderDashboard, renderExpenses, renderGoals, renderGuide, renderPlanner,
} from "./views.js";

const STORAGE_KEY = "hearth-ledger-v1";

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function defaultState() {
  return {
    income: clone(INCOME_SOURCES),
    categories: clone(CATEGORIES),
    transactions: clone(TRANSACTIONS),
    bills: clone(BILLS),
    goals: clone(GOALS),
    monthIndex: 5, // November 2026, the latest month in the data
    expenseFilter: "all",
    expenseSearch: "",
  };
}

// Load the household's edits from local storage, falling back to the sample
// data when nothing was saved yet or the saved copy is damaged.
function loadState() {
  const state = defaultState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return state;
    const saved = JSON.parse(raw);
    if (Array.isArray(saved.transactions)) state.transactions = saved.transactions;
    if (Array.isArray(saved.bills)) state.bills = saved.bills;
    if (Array.isArray(saved.goals)) state.goals = saved.goals;
    if (Array.isArray(saved.categories)) state.categories = saved.categories;
    if (Array.isArray(saved.income)) state.income = saved.income;
  } catch {
    // A damaged save is ignored: the sample data stands in.
  }
  return state;
}

const state = loadState();

state.save = function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      income: state.income,
      categories: state.categories,
      transactions: state.transactions,
      bills: state.bills,
      goals: state.goals,
    }));
  } catch {
    // Storage full or unavailable: the page still works for this visit.
  }
};

state.resetPlan = function resetPlan() {
  state.categories = clone(CATEGORIES);
  state.income = clone(INCOME_SOURCES);
  state.save();
};

state.resetAll = function resetAll() {
  const fresh = defaultState();
  state.income = fresh.income;
  state.categories = fresh.categories;
  state.transactions = fresh.transactions;
  state.bills = fresh.bills;
  state.goals = fresh.goals;
  state.monthIndex = fresh.monthIndex;
  state.expenseFilter = "all";
  state.expenseSearch = "";
  try { localStorage.removeItem(STORAGE_KEY); } catch { /* ignore */ }
};

const PAGES = {
  dashboard: { render: renderDashboard, bind: bindDashboard },
  planner: { render: renderPlanner, bind: bindPlanner },
  expenses: { render: renderExpenses, bind: bindExpenses },
  goals: { render: renderGoals, bind: bindGoals },
  bills: { render: renderBills, bind: bindBills },
  guide: { render: renderGuide, bind: bindGuide },
};

function currentRoute() {
  const hash = window.location.hash.replace(/^#\/?/, "");
  return PAGES[hash] ? hash : "dashboard";
}

function render() {
  const route = currentRoute();
  const app = document.getElementById("app");
  app.innerHTML = PAGES[route].render(state);
  document.querySelectorAll("[data-nav]").forEach((link) => {
    link.classList.toggle("active", link.dataset.nav === route);
  });
  window.scrollTo(0, 0);
  PAGES[route].bind(state, render);
}

window.addEventListener("hashchange", render);
render();
