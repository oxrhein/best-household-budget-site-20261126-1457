// Hearth Ledger — the six pages of the site.
// Each render function takes the live state and returns an HTML string.
// Each bind function wires that page's controls after it is placed in the DOM.
// Nothing here fetches anything: all numbers come from data.js and the
// household's own edits, kept in the browser.

import { CATEGORIES, GOALS, HOUSEHOLD, MONTHS, TIPS } from "./data.js";
import { barChart, donutChart, meter, money, moneyShort, pct } from "./charts.js";

export function categoryById(id) {
  return CATEGORIES.find((c) => c.id === id) || { name: id, color: "#8a8a7a", group: "other", planned: 0 };
}

export function totalIncome(state) {
  return state.income.reduce((sum, s) => sum + s.amount, 0);
}

export function spentByCategory(state) {
  const spent = {};
  for (const t of state.transactions) spent[t.category] = (spent[t.category] || 0) + t.amount;
  return spent;
}

export function totalSpent(state) {
  return state.transactions.reduce((sum, t) => sum + t.amount, 0);
}

function monthLabel(state) {
  return MONTHS[state.monthIndex].label;
}

function esc(text) {
  return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/* ---------------- Dashboard ---------------- */

export function renderDashboard(state) {
  const month = MONTHS[state.monthIndex];
  const income = totalIncome(state);
  const spent = state.monthIndex === MONTHS.length - 1 ? totalSpent(state) : month.spent;
  const saved = income - spent;
  const spentMap = spentByCategory(state);
  const plannedTotal = state.categories.reduce((s, c) => s + c.planned, 0);
  const slices = state.categories
    .filter((c) => (spentMap[c.id] || 0) > 0)
    .map((c) => ({ label: c.name, value: spentMap[c.id], color: c.color }))
    .sort((a, b) => b.value - a.value);
  const topCats = [...state.categories]
    .map((c) => ({ ...c, spent: spentMap[c.id] || 0 }))
    .sort((a, b) => b.spent - a.spent)
    .slice(0, 5);
  const trend = MONTHS.map((m, i) => ({
    label: m.label.split(" ")[0].slice(0, 3),
    value: i === MONTHS.length - 1 ? totalSpent(state) : m.spent,
    color: i === state.monthIndex ? "#c77f1a" : "#14532d",
  }));
  const upcoming = state.bills.filter((b) => !b.paid).sort((a, b) => a.dueDay - b.dueDay).slice(0, 3);
  const recent = [...state.transactions].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);
  const left = plannedTotal - spent;

  return `
  <div class="page-head">
    <h1>November, at a glance</h1>
    <p class="lede">The Alvarez household brought home <strong>${money(income)}</strong> and has spent
    <strong>${money(spent)}</strong> so far this month. Here is where it went, what is still due,
    and how the savings goals are doing.</p>
  </div>

  <div class="month-switch card" style="margin-bottom:16px">
    <button class="secondary small" id="month-prev" ${state.monthIndex === 0 ? "disabled" : ""}>← Earlier</button>
    <span class="month-name">${monthLabel(state)}</span>
    <button class="secondary small" id="month-next" ${state.monthIndex === MONTHS.length - 1 ? "disabled" : ""}>Later →</button>
    <span class="hint">Six months of history. The breakdown below is November's own spending.</span>
  </div>

  <div class="kpi-row">
    <div class="kpi"><div class="label">Income</div><div class="value money">${money(income)}</div><div class="sub">Maya $3,900 · Daniel $2,950</div></div>
    <div class="kpi"><div class="label">Spent in ${month.label.split(" ")[0]}</div><div class="value money">${money(spent)}</div><div class="sub">of ${money(plannedTotal)} planned</div></div>
    <div class="kpi ${saved >= 0 ? "good" : "warn"}"><div class="label">Saved so far</div><div class="value money">${money(saved)}</div><div class="sub">${pct(saved, income)}% of income</div></div>
    <div class="kpi accent"><div class="label">Left in the plan</div><div class="value money">${money(left)}</div><div class="sub">${left >= 0 ? "of " + money(plannedTotal) + " planned · " + money(income - plannedTotal) + " unassigned" : "over the month's plan"}</div></div>
  </div>

  <div class="grid grid-main">
    <section class="card">
      <div class="card-head"><h2>Where November's money went</h2><span class="tag">live from your expenses</span></div>
      <div class="chart-wrap">
        ${donutChart(slices, spent)}
        <div class="donut-legend">
          ${slices.map((s) => `<div class="legend-row"><span><span class="dot" style="background:${s.color}"></span>${esc(s.label)}</span><strong class="money">${money(s.value)}</strong></div>`).join("")}
        </div>
      </div>
    </section>

    <section class="card">
      <h2>Six-month trend</h2>
      <p class="hint">Spending by month. Amber marks the month you are viewing.</p>
      ${barChart(trend)}
      <div class="bar-legend"><span><span class="dot" style="background:#14532d"></span>Other months</span><span><span class="dot" style="background:#c77f1a"></span>Viewing now</span></div>
      <p style="margin-top:14px">August was the dearest month — <strong class="money">$6,180</strong>, school
      supplies and new shoes for both kids. November is the lightest so far at <strong class="money">$5,226</strong>,
      with five days of the month still to run.</p>
    </section>
  </div>

  <div class="grid grid-2" style="margin-top:16px">
    <section class="card">
      <div class="card-head"><h2>Biggest categories</h2><a href="#/planner">Open the planner →</a></div>
      ${topCats.map((c) => `
        <div class="cat-row">
          <span class="cat-name"><span class="dot" style="background:${c.color}"></span>${esc(c.name)}</span>
          <span class="cat-amounts"><strong class="money">${money(c.spent)}</strong> <small>of ${money(c.planned)} planned</small></span>
          ${meter(pct(c.spent, c.planned), c.spent > c.planned ? "rose" : "")}
        </div>`).join("")}
    </section>

    <section class="card">
      <div class="card-head"><h2>Still to pay in November</h2><a href="#/bills">All bills →</a></div>
      ${upcoming.length ? upcoming.map((b) => `
        <div class="bill-row">
          <input type="checkbox" data-bill="${b.id}" aria-label="Mark ${esc(b.name)} paid">
          <span class="bill-name">${esc(b.name)}<small>Due the ${b.dueDay}th · ${esc(b.detail)}</small></span>
          <span class="bill-amount money">${money(b.amount)}</span>
        </div>`).join("") : `<p class="empty">Everything is paid for November. Nicely done.</p>`}
      <h3 style="margin-top:18px">Latest spending</h3>
      <table>
        <tbody>
        ${recent.map((t) => `<tr><td>${t.date.slice(5)}</td><td>${esc(t.note)}</td><td class="num money">${money(t.amount)}</td></tr>`).join("")}
        </tbody>
      </table>
      <p style="margin-top:12px"><a href="#/expenses">See all ${state.transactions.length} November expenses →</a></p>
    </section>
  </div>

  <section class="card" style="margin-top:16px">
    <div class="card-head"><h2>Add an expense</h2><span class="hint">It updates every total on this page at once.</span></div>
    <form id="quick-add">
      <div class="field-row-3">
        <div class="field"><label for="qa-note">What was it?</label><input type="text" id="qa-note" placeholder="e.g. Weekly shop — H-E-B" required maxlength="80"></div>
        <div class="field"><label for="qa-category">Category</label><select id="qa-category">${state.categories.map((c) => `<option value="${c.id}">${esc(c.name)}</option>`).join("")}</select></div>
        <div class="field"><label for="qa-amount">Amount ($)</label><input type="number" id="qa-amount" min="0.01" step="0.01" placeholder="0.00" required></div>
      </div>
      <div class="btn-row"><button type="submit">Add expense</button><span class="hint" id="qa-msg"></span></div>
    </form>
  </section>`;
}

export function bindDashboard(state, rerender) {
  const prev = document.getElementById("month-prev");
  const next = document.getElementById("month-next");
  if (prev) prev.addEventListener("click", () => { state.monthIndex = Math.max(0, state.monthIndex - 1); rerender(); });
  if (next) next.addEventListener("click", () => { state.monthIndex = Math.min(MONTHS.length - 1, state.monthIndex + 1); rerender(); });
  document.querySelectorAll("[data-bill]").forEach((box) => {
    box.addEventListener("change", () => {
      const bill = state.bills.find((b) => b.id === box.dataset.bill);
      if (bill) { bill.paid = box.checked; state.save(); rerender(); }
    });
  });
  const form = document.getElementById("quick-add");
  if (form) form.addEventListener("submit", (e) => {
    e.preventDefault();
    addExpenseFromForm(state, "qa");
    document.getElementById("qa-msg").textContent = "Added — totals updated.";
    rerender();
  });
}

export function addExpenseFromForm(state, prefix) {
  const note = document.getElementById(prefix + "-note").value.trim();
  const category = document.getElementById(prefix + "-category").value;
  const amount = Number(document.getElementById(prefix + "-amount").value);
  if (!note || !(amount > 0)) return false;
  state.transactions.unshift({
    id: "u" + Date.now().toString(36),
    date: "2026-11-26",
    note,
    category,
    amount: Math.round(amount * 100) / 100,
  });
  state.save();
  return true;
}

/* ---------------- Planner (50/30/20) ---------------- */

export function renderPlanner(state) {
  const income = totalIncome(state);
  const groups = { needs: 0, wants: 0, savings: 0 };
  for (const c of state.categories) groups[c.group] += c.planned;
  const plannedTotal = groups.needs + groups.wants + groups.savings;
  const left = income - plannedTotal;
  const rule = { needs: income * 0.5, wants: income * 0.3, savings: income * 0.2 };
  const verdict = verdictFor(groups, income);
  const catRows = state.categories.map((c) => `
    <div class="plan-row">
      <span class="plan-name">${esc(c.name)}<small>${groupLabel(c.group)} · ${c.group === "savings" ? "to savings" : "planned"}</small></span>
      <span><label class="hint" for="plan-${c.id}" style="display:inline">$ per month</label>
      <input type="number" id="plan-${c.id}" data-plan="${c.id}" min="0" step="1" value="${c.planned}"></span>
    </div>`).join("");

  return `
  <div class="page-head">
    <h1>The monthly planner</h1>
    <p class="lede">Plan November before it happens. Set what each category gets, watch the
    50/30/20 split move, and keep a little unassigned for the surprises every household meets.</p>
  </div>

  <div class="grid grid-wide">
    <section class="card">
      <h2>Income</h2>
      ${state.income.map((s) => `
        <div class="plan-row">
          <span class="plan-name">${esc(s.label)}</span>
          <span><label class="hint" for="inc-${s.id}" style="display:inline">$ per month</label>
          <input type="number" id="inc-${s.id}" data-income="${s.id}" min="0" step="1" value="${s.amount}"></span>
        </div>`).join("")}
      <p style="margin-top:12px">Total take-home pay: <strong class="money">${money(income)}</strong></p>

      <h2 style="margin-top:22px">Planned spending by category</h2>
      ${catRows}
      <div class="btn-row" style="margin-top:16px">
        <button id="apply-503020" class="amber">Apply the 50/30/20 split</button>
        <button id="reset-plan" class="secondary">Reset to the sample plan</button>
      </div>
    </section>

    <div>
      <section class="card">
        <h2>Your 50 / 30 / 20 split</h2>
        <p class="hint">Needs, wants and savings as shares of ${money(income)} take-home pay.</p>
        <div class="split-bar" role="img" aria-label="Needs ${pct(groups.needs, income)} percent, wants ${pct(groups.wants, income)} percent, savings ${pct(groups.savings, income)} percent">
          <span style="width:${pct(groups.needs, income)}%;background:#14532d"></span>
          <span style="width:${pct(groups.wants, income)}%;background:#c77f1a"></span>
          <span style="width:${pct(groups.savings, income)}%;background:#2f6f8f"></span>
        </div>
        <div class="split-legend">
          <span><span class="dot" style="background:#14532d"></span>Needs ${money(groups.needs)} (${pct(groups.needs, income)}% · rule ${money(rule.needs)})</span>
          <span><span class="dot" style="background:#c77f1a"></span>Wants ${money(groups.wants)} (${pct(groups.wants, income)}% · rule ${money(rule.wants)})</span>
          <span><span class="dot" style="background:#2f6f8f"></span>Savings ${money(groups.savings)} (${pct(groups.savings, income)}% · rule ${money(rule.savings)})</span>
        </div>
        <div class="verdict ${verdict.tone}">${verdict.text}</div>
        <div class="table-wrap">
        <table style="margin-top:16px">
          <thead><tr><th></th><th class="num">Planned</th><th class="num">50/30/20 target</th><th class="num">Gap</th></tr></thead>
          <tbody>
            <tr><td class="cat-cell">Needs</td><td class="num money">${money(groups.needs)}</td><td class="num money">${money(rule.needs)}</td><td class="num money ${groups.needs - rule.needs > 0 ? "neg" : "pos"}">${groups.needs - rule.needs > 0 ? "+" : ""}${money(groups.needs - rule.needs)}</td></tr>
            <tr><td class="cat-cell">Wants</td><td class="num money">${money(groups.wants)}</td><td class="num money">${money(rule.wants)}</td><td class="num money ${groups.wants - rule.wants > 0 ? "neg" : "pos"}">${groups.wants - rule.wants > 0 ? "+" : ""}${money(groups.wants - rule.wants)}</td></tr>
            <tr><td class="cat-cell">Savings</td><td class="num money">${money(groups.savings)}</td><td class="num money">${money(rule.savings)}</td><td class="num money ${groups.savings - rule.savings >= 0 ? "pos" : "neg"}">${groups.savings - rule.savings >= 0 ? "+" : ""}${money(groups.savings - rule.savings)}</td></tr>
            <tr><td class="cat-cell">Unassigned cushion</td><td class="num money">${money(left)}</td><td class="num money">$0.00</td><td class="num money">${money(left)}</td></tr>
          </tbody>
        </table>
        </div>
      </section>

      <section class="card" style="margin-top:16px">
        <h2>How the rule works</h2>
        <div class="rule-503020">
          <div class="rule needs"><b>50%</b>Needs — rent, food, transport, bills</div>
          <div class="rule wants"><b>30%</b>Wants — eating out, fun, clothes</div>
          <div class="rule save"><b>20%</b>Savings — goals and emergencies</div>
        </div>
        <p style="margin-top:12px">On ${money(income)} a month that means about <strong class="money">${money(rule.needs)}</strong> for needs,
        <strong class="money">${money(rule.wants)}</strong> for wants and <strong class="money">${money(rule.savings)}</strong> for savings.
        The Alvarez plan runs needs a little high — rent in Austin does that — and makes it up by keeping wants lean.</p>
        <p><a href="#/guide">Read the full guide →</a></p>
      </section>
    </div>
  </div>`;
}

function groupLabel(group) {
  return group === "needs" ? "Need" : group === "wants" ? "Want" : "Saving";
}

function verdictFor(groups, income) {
  const needsPct = pct(groups.needs, income);
  const savePct = pct(groups.savings, income);
  if (savePct >= 20 && needsPct <= 55) {
    return { tone: "good", text: `Strong plan: savings at ${savePct}% clears the 20% bar and needs sit at ${needsPct}%. Keep the cushion unassigned — it is what absorbs the surprises.` };
  }
  if (savePct < 10) {
    return { tone: "bad", text: `Savings at ${savePct}% is thin. Even $100 more a month to the emergency fund changes the year. Try the 50/30/20 button, then trim a want or two.` };
  }
  if (needsPct > 60) {
    return { tone: "warn", text: `Needs at ${needsPct}% squeeze everything else — usually rent doing the squeezing. Savings at ${savePct}% still holds, so protect it and trim wants first.` };
  }
  return { tone: "warn", text: `A workable plan: needs ${needsPct}%, savings ${savePct}%. Nudge savings toward 20% when a bill drops off or pay rises.` };
}

export function bindPlanner(state, rerender) {
  document.querySelectorAll("[data-income]").forEach((input) => {
    input.addEventListener("change", () => {
      const src = state.income.find((s) => s.id === input.dataset.income);
      if (src) { src.amount = Math.max(0, Number(input.value) || 0); state.save(); rerender(); }
    });
  });
  document.querySelectorAll("[data-plan]").forEach((input) => {
    input.addEventListener("change", () => {
      const cat = state.categories.find((c) => c.id === input.dataset.plan);
      if (cat) { cat.planned = Math.max(0, Number(input.value) || 0); state.save(); rerender(); }
    });
  });
  const apply = document.getElementById("apply-503020");
  if (apply) apply.addEventListener("click", () => {
    const income = totalIncome(state);
    const targets = { needs: income * 0.5, wants: income * 0.3, savings: income * 0.2 };
    for (const group of ["needs", "wants", "savings"]) {
      const cats = state.categories.filter((c) => c.group === group);
      const current = cats.reduce((s, c) => s + c.planned, 0) || 1;
      for (const c of cats) c.planned = Math.round((c.planned / current) * targets[group]);
    }
    state.save();
    rerender();
  });
  const reset = document.getElementById("reset-plan");
  if (reset) reset.addEventListener("click", () => { state.resetPlan(); rerender(); });
}

/* ---------------- Expenses ---------------- */

export function renderExpenses(state) {
  const spentMap = spentByCategory(state);
  const total = totalSpent(state);
  const filter = state.expenseFilter;
  const q = state.expenseSearch.trim().toLowerCase();
  const shown = state.transactions.filter((t) => {
    if (filter !== "all" && t.category !== filter) return false;
    if (q && !t.note.toLowerCase().includes(q) && !categoryById(t.category).name.toLowerCase().includes(q)) return false;
    return true;
  });
  const chips = [{ id: "all", name: "All" }, ...state.categories.filter((c) => (spentMap[c.id] || 0) > 0)]
    .map((c) => `<button class="chip ${filter === c.id ? "active" : ""}" data-filter="${c.id}">${esc(c.name)}${c.id === "all" ? "" : " · " + moneyShort(spentMap[c.id] || 0)}</button>`).join("");

  return `
  <div class="page-head">
    <h1>November expenses</h1>
    <p class="lede">${state.transactions.length} expenses totalling <strong class="money">${money(total)}</strong> so far in November.
    Filter by category, search for a shop or a note, or add what you spent today.</p>
  </div>

  <div class="grid grid-wide">
    <section class="card">
      <div class="chips">${chips}</div>
      <div class="field"><label for="exp-search">Search expenses</label>
      <input type="text" id="exp-search" placeholder="Try “H-E-B”, “rent” or “zoo”…" value="${esc(state.expenseSearch)}"></div>
      <div class="table-wrap">
      <table>
        <thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead>
        <tbody>
        ${shown.length ? shown.map((t) => `
          <tr><td>${t.date.slice(5)}</td><td>${esc(t.note)}</td><td><span class="dot" style="background:${categoryById(t.category).color}"></span>${esc(categoryById(t.category).name)}</td><td class="num money">${money(t.amount)}</td><td><button class="secondary small" data-delete="${t.id}" aria-label="Delete ${esc(t.note)}">✕</button></td></tr>`).join("")
        : `<tr><td colspan="5" class="empty">Nothing matches that filter. Try another category or clear the search.</td></tr>`}
        </tbody>
        <tfoot><tr><td colspan="3"><strong>Showing ${shown.length} of ${state.transactions.length}</strong></td><td class="num money"><strong>${money(shown.reduce((s, t) => s + t.amount, 0))}</strong></td><td></td></tr></tfoot>
      </table>
      </div>
    </section>

    <div>
      <section class="card">
        <h2>Add an expense</h2>
        <form id="exp-add">
          <div class="field"><label for="ex-note">What was it?</label><input type="text" id="ex-note" placeholder="e.g. Weekly shop — H-E-B" required maxlength="80"></div>
          <div class="field"><label for="ex-category">Category</label><select id="ex-category">${state.categories.map((c) => `<option value="${c.id}">${esc(c.name)}</option>`).join("")}</select></div>
          <div class="field"><label for="ex-amount">Amount ($)</label><input type="number" id="ex-amount" min="0.01" step="0.01" placeholder="0.00" required></div>
          <div class="btn-row"><button type="submit">Add expense</button><span class="hint" id="ex-msg"></span></div>
        </form>
      </section>
      <section class="card" style="margin-top:16px">
        <h2>Spending vs plan</h2>
        ${state.categories.map((c) => {
          const spent = spentMap[c.id] || 0;
          return `<div class="cat-row"><span class="cat-name"><span class="dot" style="background:${c.color}"></span>${esc(c.name)}</span>
          <span class="cat-amounts"><strong class="money">${money(spent)}</strong> <small>of ${money(c.planned)}</small></span>
          ${meter(pct(spent, c.planned), spent > c.planned ? "rose" : "")}</div>`;
        }).join("")}
      </section>
    </div>
  </div>`;
}

export function bindExpenses(state, rerender) {
  document.querySelectorAll("[data-filter]").forEach((chip) => {
    chip.addEventListener("click", () => { state.expenseFilter = chip.dataset.filter; rerender(); });
  });
  const search = document.getElementById("exp-search");
  if (search) search.addEventListener("input", () => { state.expenseSearch = search.value; rerenderKeepFocus(); });
  function rerenderKeepFocus() {
    const pos = search.selectionStart;
    rerender();
    const again = document.getElementById("exp-search");
    if (again) { again.focus(); again.setSelectionRange(pos, pos); }
  }
  document.querySelectorAll("[data-delete]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.transactions = state.transactions.filter((t) => t.id !== btn.dataset.delete);
      state.save();
      rerender();
    });
  });
  const form = document.getElementById("exp-add");
  if (form) form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (addExpenseFromForm(state, "ex")) {
      document.getElementById("ex-msg").textContent = "Added.";
      rerender();
    }
  });
}

/* ---------------- Goals ---------------- */

export function renderGoals(state) {
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);
  const cards = state.goals.map((g) => {
    const remaining = Math.max(0, g.target - g.saved);
    const months = remaining > 0 ? Math.ceil(remaining / g.monthly) : 0;
    return `
    <section class="card goal">
      <div class="goal-top"><span class="goal-name">${esc(g.name)}</span><span class="tag">${pct(g.saved, g.target)}% funded</span></div>
      <p class="hint">${esc(g.detail)}</p>
      ${meter(pct(g.saved, g.target), pct(g.saved, g.target) >= 100 ? "sky" : "amber")}
      <div class="goal-meta">
        <span><strong class="money">${money(g.saved)}</strong> saved of ${money(g.target)}</span>
        <span>${remaining > 0 ? `${money(remaining)} to go · about ${months} month${months === 1 ? "" : "s"} at ${money(g.monthly)}/mo` : "Fully funded — well done."}</span>
      </div>
      <div class="goal-actions">
        <button class="small" data-contribute="${g.id}" data-amount="50">+ $50</button>
        <button class="small" data-contribute="${g.id}" data-amount="100">+ $100</button>
        <input type="number" id="custom-${g.id}" min="1" step="1" placeholder="Other $" aria-label="Custom amount for ${esc(g.name)}">
        <button class="small amber" data-contribute-custom="${g.id}">Add amount</button>
      </div>
    </section>`;
  }).join("");

  return `
  <div class="page-head">
    <h1>Savings goals</h1>
    <p class="lede">Four things the Alvarez family is saving for, worth <strong class="money">${money(totalTarget)}</strong> together.
    They have <strong class="money">${money(totalSaved)}</strong> put aside — ${pct(totalSaved, totalTarget)}% of the way there.</p>
  </div>
  <div class="kpi-row">
    <div class="kpi"><div class="label">Saved across goals</div><div class="value money">${money(totalSaved)}</div><div class="sub">${pct(totalSaved, totalTarget)}% of ${money(totalTarget)}</div></div>
    <div class="kpi"><div class="label">Still to save</div><div class="value money">${money(totalTarget - totalSaved)}</div><div class="sub">across ${state.goals.length} goals</div></div>
    <div class="kpi"><div class="label">Monthly to goals</div><div class="value money">${money(state.goals.reduce((s, g) => s + g.monthly, 0))}</div><div class="sub">automatic transfers</div></div>
    <div class="kpi good"><div class="label">Emergency fund</div><div class="value money">${money(state.goals[0].saved)}</div><div class="sub">${pct(state.goals[0].saved, state.goals[0].target)}% of ${money(state.goals[0].target)}</div></div>
  </div>
  <div class="grid grid-2">${cards}</div>
  <div class="callout"><p><strong>Why four goals, not one pot?</strong> Separate pots stop the vacation eating the
  emergency fund. When a goal is fully funded, its monthly amount rolls into the next one — the car fund
  inherits the vacation's $200 a month the day the trip is paid for.</p></div>`;
}

export function bindGoals(state, rerender) {
  document.querySelectorAll("[data-contribute]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const goal = state.goals.find((g) => g.id === btn.dataset.contribute);
      if (goal) { goal.saved = Math.min(goal.target, goal.saved + Number(btn.dataset.amount)); state.save(); rerender(); }
    });
  });
  document.querySelectorAll("[data-contribute-custom]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const goal = state.goals.find((g) => g.id === btn.dataset.contributeCustom);
      const input = document.getElementById("custom-" + btn.dataset.contributeCustom);
      const amount = Number(input && input.value);
      if (goal && amount > 0) { goal.saved = Math.min(goal.target, goal.saved + amount); state.save(); rerender(); }
    });
  });
}

/* ---------------- Bills ---------------- */

export function renderBills(state) {
  const total = state.bills.reduce((s, b) => s + b.amount, 0);
  const paidTotal = state.bills.filter((b) => b.paid).reduce((s, b) => s + b.amount, 0);
  const unpaid = state.bills.filter((b) => !b.paid);
  const paidCount = state.bills.length - unpaid.length;
  const today = 26; // the household checks bills on the 26th of November
  const rows = [...state.bills].sort((a, b) => a.dueDay - b.dueDay).map((b) => {
    const status = b.paid ? `<span class="pill paid">Paid</span>`
      : b.dueDay < today ? `<span class="pill overdue">Overdue</span>`
      : `<span class="pill due">Due the ${b.dueDay}th</span>`;
    return `
    <div class="bill-row ${b.paid ? "paid" : ""}">
      <input type="checkbox" data-bill="${b.id}" ${b.paid ? "checked" : ""} aria-label="Mark ${esc(b.name)} paid">
      <span class="bill-name">${esc(b.name)}<small>${esc(b.detail)}${b.autopay ? " · autopay on" : ""}</small></span>
      ${status}
      <span class="bill-amount money">${money(b.amount)}</span>
    </div>`;
  }).join("");

  return `
  <div class="page-head">
    <h1>Bills & subscriptions</h1>
    <p class="lede">Every recurring bill for November, in due-date order. Tick one off when it is paid
    and the totals move with it. <strong>${paidCount} of ${state.bills.length} paid</strong>, ${money(paidTotal)} of ${money(total)}.</p>
  </div>
  <div class="kpi-row">
    <div class="kpi"><div class="label">Bills this month</div><div class="value money">${money(total)}</div><div class="sub">${state.bills.length} recurring bills</div></div>
    <div class="kpi good"><div class="label">Paid</div><div class="value money">${money(paidTotal)}</div><div class="sub">${paidCount} of ${state.bills.length} bills</div></div>
    <div class="kpi ${unpaid.length ? "warn" : "good"}"><div class="label">Still to pay</div><div class="value money">${money(total - paidTotal)}</div><div class="sub">${unpaid.length} bill${unpaid.length === 1 ? "" : "s"} left</div></div>
    <div class="kpi accent"><div class="label">Next due</div><div class="value">${unpaid.length ? "Nov " + Math.min(...unpaid.map((b) => b.dueDay)) : "All paid"}</div><div class="sub">${unpaid.length ? esc(unpaid.sort((a, b) => a.dueDay - b.dueDay)[0].name) + " · " + money(unpaid.sort((a, b) => a.dueDay - b.dueDay)[0].amount) : "nothing outstanding"}</div></div>
  </div>
  <section class="card">
    <div class="card-head"><h2>November bills</h2><span class="hint">Checked on 26 November 2026</span></div>
    ${meter(pct(paidTotal, total))}
    <div style="height:14px"></div>
    ${rows}
  </section>
  <section class="card" style="margin-top:16px">
    <h2>Add a bill</h2>
    <form id="bill-add">
      <div class="field-row-3">
        <div class="field"><label for="bl-name">Bill name</label><input type="text" id="bl-name" placeholder="e.g. Water filter service" required maxlength="60"></div>
        <div class="field"><label for="bl-amount">Amount ($)</label><input type="number" id="bl-amount" min="0.01" step="0.01" placeholder="0.00" required></div>
        <div class="field"><label for="bl-day">Due day of month</label><input type="number" id="bl-day" min="1" max="28" value="15" required></div>
      </div>
      <div class="btn-row"><button type="submit">Add bill</button><span class="hint" id="bl-msg"></span></div>
    </form>
  </section>`;
}

export function bindBills(state, rerender) {
  document.querySelectorAll("[data-bill]").forEach((box) => {
    box.addEventListener("change", () => {
      const bill = state.bills.find((b) => b.id === box.dataset.bill);
      if (bill) { bill.paid = box.checked; state.save(); rerender(); }
    });
  });
  const form = document.getElementById("bill-add");
  if (form) form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("bl-name").value.trim();
    const amount = Number(document.getElementById("bl-amount").value);
    const day = Math.min(28, Math.max(1, Number(document.getElementById("bl-day").value) || 15));
    if (!name || !(amount > 0)) return;
    state.bills.push({ id: "u" + Date.now().toString(36), name, detail: `Due the ${day}th · added by you`, amount: Math.round(amount * 100) / 100, dueDay: day, autopay: false, paid: false });
    state.save();
    document.getElementById("bl-msg").textContent = "Bill added.";
    rerender();
  });
}

/* ---------------- Guide ---------------- */

export function renderGuide(state) {
  const income = totalIncome(state);
  const rows = MONTHS.map((m) => {
    const saved = m.income - m.spent;
    return `<tr><td>${m.label}</td><td class="num money">${money(m.income)}</td><td class="num money">${money(m.spent)}</td><td class="num money ${saved >= 0 ? "pos" : "neg"}">${money(saved)}</td><td class="num">${pct(saved, m.income)}%</td></tr>`;
  }).join("");
  const avgSpent = Math.round(MONTHS.reduce((s, m) => s + m.spent, 0) / MONTHS.length);
  const avgSaved = Math.round(MONTHS.reduce((s, m) => s + (m.income - m.spent), 0) / MONTHS.length);

  return `
  <div class="page-head">
    <h1>The household money guide</h1>
    <p class="lede">How the Alvarez family runs its budget — the rule, the routine, and six months
    of honest numbers. Written for a household, not a finance degree.</p>
  </div>

  <div class="grid grid-2">
    <section class="card">
      <h2>The 50/30/20 rule, in plain words</h2>
      <div class="rule-503020">
        <div class="rule needs"><b>50%</b>Needs</div>
        <div class="rule wants"><b>30%</b>Wants</div>
        <div class="rule save"><b>20%</b>Savings</div>
      </div>
      <p style="margin-top:12px">Split take-home pay three ways. On the Alvarez income of <strong class="money">${money(income)}</strong>
      that is <strong class="money">${money(income * 0.5)}</strong> for needs, <strong class="money">${money(income * 0.3)}</strong> for wants
      and <strong class="money">${money(income * 0.2)}</strong> for savings. Their plan runs needs at about 56% because rent is high,
      so wants run lean at 12% and savings hold at 18% — close enough, and honest about the trade-off.</p>
      <div class="callout"><p>New to budgeting? Start with <strong>one month of tracking only</strong> — no limits, no guilt.
      Then set the plan from what you actually spent, not what you wish you spent.</p></div>
    </section>

    <section class="card">
      <h2>Six habits that keep it working</h2>
      <ol class="tip-list">
        ${TIPS.map((t) => `<li><strong>${esc(t.title)}.</strong> ${esc(t.text)}</li>`).join("")}
      </ol>
    </section>
  </div>

  <section class="card" style="margin-top:16px">
    <div class="card-head"><h2>2026 so far — the honest table</h2><span class="hint">June to November</span></div>
    <div class="table-wrap">
    <table>
      <thead><tr><th>Month</th><th class="num">Income</th><th class="num">Spent</th><th class="num">Saved</th><th class="num">Saved %</th></tr></thead>
      <tbody>${rows}</tbody>
      <tfoot><tr><td><strong>Monthly average</strong></td><td class="num money"><strong>${money(6850)}</strong></td><td class="num money"><strong>${money(avgSpent)}</strong></td><td class="num money"><strong>${money(avgSaved)}</strong></td><td class="num"><strong>${pct(avgSaved, 6850)}%</strong></td></tr></tfoot>
    </table>
    </div>
    <p style="margin-top:12px">Across six months the household saved <strong class="money">${money(avgSaved * 6)}</strong> —
    about <strong>${pct(avgSaved, 6850)}%</strong> of income. The emergency fund, the vacation, the next car and the
    college fund are all paid from that stream, a little every month, on the <a href="#/goals">Goals page</a>.</p>
  </section>

  <section class="card" style="margin-top:16px">
    <h2>Where to start on this site</h2>
    <p><a href="#/">Dashboard</a> for the month at a glance · <a href="#/planner">Planner</a> to set the plan and test the 50/30/20 split ·
    <a href="#/expenses">Expenses</a> to see and add every purchase · <a href="#/goals">Goals</a> to fund what matters ·
    <a href="#/bills">Bills</a> so nothing is ever late.</p>
    <p class="hint">Everything you change here stays in this browser. The button below restores the original sample data at any time.</p>
    <div class="btn-row"><button id="reset-all" class="secondary">Reset all sample data</button><span class="hint" id="reset-msg"></span></div>
  </section>`;
}

export function bindGuide(state, rerender) {
  const btn = document.getElementById("reset-all");
  if (btn) btn.addEventListener("click", () => {
    state.resetAll();
    document.getElementById("reset-msg").textContent = "Sample data restored.";
    rerender();
  });
}
