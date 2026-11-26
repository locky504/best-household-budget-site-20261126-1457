// Views: one renderer per page, plus the event binding that makes every
// control do what it says. All figures come from the store, so a change
// anywhere (add, delete, budget edit, goal funding) updates every page.
import {
  HOUSEHOLD, CATEGORIES, monthLabel, money, monthTransactions, monthTotals,
  categoryTotals, categoryLabel, categoryColor, budgetStatus,
  addTransaction, deleteTransaction, setBudget, addToGoal, addGoal, resetState,
} from './store.js';
import { donut, monthBars } from './charts.js';

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function typePill(t) {
  return t.type === 'income' ? '<span class="pill inc">Income</span>' : '<span class="pill exp">Expense</span>';
}

function txRow(t) {
  return `<tr>
    <td>${t.date}</td>
    <td>${esc(t.desc)}</td>
    <td><span class="pill" style="background:${categoryColor(t.category)}22;color:${categoryColor(t.category)}">${esc(categoryLabel(t.category))}</span></td>
    <td>${typePill(t)}</td>
    <td class="num ${t.type === 'income' ? 'pos' : 'neg'}">${t.type === 'income' ? '+' : '−'}${money(t.amount)}</td>
    <td><button class="btn-danger" data-delete="${t.id}">Delete</button></td>
  </tr>`;
}

function categoryOptions(selected) {
  return CATEGORIES.filter((c) => c.id !== 'income')
    .map((c) => `<option value="${c.id}" ${c.id === selected ? 'selected' : ''}>${esc(c.label)}</option>`).join('');
}

function addTxForm(compact) {
  return `<form data-form="add-tx" class="card">
    <h2>${compact ? 'Quick add' : 'Add a transaction'}</h2>
    <div class="form-row">
      <div class="field"><label for="tx-date">Date</label><input id="tx-date" name="date" type="date" value="2026-11-26" required></div>
      <div class="field"><label for="tx-type">Type</label><select id="tx-type" name="type"><option value="expense">Expense</option><option value="income">Income</option></select></div>
    </div>
    <div class="field"><label for="tx-desc">Description</label><input id="tx-desc" name="desc" type="text" maxlength="80" placeholder="e.g. GreenMart — weekly shop" required></div>
    <div class="form-row">
      <div class="field"><label for="tx-cat">Category</label><select id="tx-cat" name="category">${categoryOptions('groceries')}</select></div>
      <div class="field"><label for="tx-amount">Amount ($)</label><input id="tx-amount" name="amount" type="number" min="0.01" step="0.01" placeholder="0.00" required></div>
    </div>
    <button class="btn-primary" type="submit">Add transaction</button>
  </form>`;
}

// ---------------- Dashboard ----------------
export function renderDashboard(state) {
  const month = HOUSEHOLD.currentMonth;
  const totals = monthTotals(state, month);
  const cats = categoryTotals(state, month);
  const top = cats.slice(0, 6);
  const budgets = budgetStatus(state, month);
  const over = budgets.filter((b) => b.pct > 1);
  const near = budgets.filter((b) => b.pct > 0.85 && b.pct <= 1);
  const recent = monthTransactions(state, month).slice(0, 5);
  const donutRows = cats.map((c) => ({
    label: categoryLabel(c.category), amount: c.amount, color: categoryColor(c.category),
  }));

  return `
  <div class="page-head">
    <div><h1>November at a glance</h1>
    <p>Income, spending and what is left for the Alvarez family — every number below is computed live from the transaction list.</p></div>
    <a class="btn btn-amber" href="#/transactions">Add a transaction</a>
  </div>
  ${over.length ? `<div class="callout bad"><strong>Over budget:</strong> ${over.map((b) => `${esc(categoryLabel(b.category))} (${money(b.used)} of ${money(b.limit)})`).join(', ')}. Consider moving money between categories on the <a href="#/budgets">Budgets</a> page.</div>` : ''}
  ${!over.length && near.length ? `<div class="callout"><strong>Nearly there:</strong> ${near.map((b) => esc(categoryLabel(b.category))).join(', ')} ${near.length === 1 ? 'is' : 'are'} past 85% of the monthly budget.</div>` : ''}
  ${!over.length && !near.length ? `<div class="callout good"><strong>On track:</strong> no category is over budget and none is past 85% yet.</div>` : ''}
  <div class="grid cols-4">
    <div class="card"><div class="stat-label">Income · Nov</div><div class="big pos">${money(totals.income)}</div><div class="muted">3 paychecks &amp; jobs</div></div>
    <div class="card"><div class="stat-label">Spending · Nov</div><div class="big neg">${money(totals.spending)}</div><div class="muted">${monthTransactions(state, month).filter((t) => t.type === 'expense').length} expenses</div></div>
    <div class="card"><div class="stat-label">Left over</div><div class="big">${money(totals.left)}</div><div class="muted">before savings transfers</div></div>
    <div class="card"><div class="stat-label">Savings rate</div><div class="big">${Math.round(totals.rate * 100)}<small>%</small></div><div class="muted">of income kept this month</div></div>
  </div>
  <div class="grid cols-2" style="margin-top:1rem">
    <section class="card">
      <h2>Where the money went</h2>
      <div class="donut-wrap">
        ${donut(donutRows)}
        <ul class="donut-legend">
          ${donutRows.map((r) => `<li><span class="dot" style="background:${r.color}"></span>${esc(r.label)}<span class="amt">${money(r.amount)}</span></li>`).join('')}
        </ul>
      </div>
    </section>
    <section class="card">
      <h2>Biggest categories</h2>
      ${top.map((c) => {
        const max = top[0].amount;
        return `<div class="bar-row"><span>${esc(categoryLabel(c.category))}</span>
          <span class="bar-track"><span class="bar-fill" style="display:block;width:${Math.round((c.amount / max) * 100)}%"></span></span>
          <span class="bar-val">${money(c.amount)}</span></div>`;
      }).join('')}
      <p class="muted" style="margin-top:.6rem">Housing is the largest single cost, as usual — rent is fixed at ${money(1850)} a month.</p>
    </section>
  </div>
  <div class="grid cols-2" style="margin-top:1rem">
    <section class="card">
      <h2>Recent transactions</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Date</th><th>What</th><th class="num">Amount</th></tr></thead>
        <tbody>${recent.map((t) => `<tr><td>${t.date}</td><td>${esc(t.desc)}</td><td class="num ${t.type === 'income' ? 'pos' : 'neg'}">${t.type === 'income' ? '+' : '−'}${money(t.amount)}</td></tr>`).join('')}</tbody>
      </table></div>
      <p style="margin-top:.7rem"><a href="#/transactions">See all ${monthTransactions(state, month).length} November transactions →</a></p>
    </section>
    ${addTxForm(true)}
  </div>`;
}

// ---------------- Transactions ----------------
let txFilter = { category: 'all', query: '' };

export function renderTransactions(state) {
  const month = HOUSEHOLD.currentMonth;
  let rows = monthTransactions(state, month);
  const all = rows.length;
  if (txFilter.category !== 'all') rows = rows.filter((t) => t.category === txFilter.category || (txFilter.category === 'income' && t.type === 'income'));
  if (txFilter.query) {
    const q = txFilter.query.toLowerCase();
    rows = rows.filter((t) => t.desc.toLowerCase().includes(q));
  }
  const spent = rows.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const earned = rows.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0);

  return `
  <div class="page-head">
    <div><h1>Transactions — ${monthLabel(month)}</h1>
    <p>Every dollar in and out. Add, filter or delete — the dashboard, budgets and reports update at once.</p></div>
    <button class="btn-ghost" data-action="reset-demo">Reset demo data</button>
  </div>
  <div class="card" style="margin-bottom:1rem">
    <div class="toolbar">
      <label style="margin:0">Category
        <select data-filter="category">
          <option value="all">All categories</option>
          <option value="income" ${txFilter.category === 'income' ? 'selected' : ''}>Income</option>
          ${CATEGORIES.filter((c) => c.id !== 'income').map((c) => `<option value="${c.id}" ${txFilter.category === c.id ? 'selected' : ''}>${esc(c.label)}</option>`).join('')}
        </select>
      </label>
      <label style="margin:0">Search
        <input data-filter="query" type="search" placeholder="e.g. GreenMart" value="${esc(txFilter.query)}">
      </label>
      <span class="muted">Showing ${rows.length} of ${all} · in ${money(earned)} · out ${money(spent)}</span>
    </div>
  </div>
  <div class="grid cols-2" style="align-items:start">
    <section class="card">
      <h2>November ledger</h2>
      ${rows.length ? `<div class="table-wrap"><table>
        <thead><tr><th>Date</th><th>Description</th><th>Category</th><th>Type</th><th class="num">Amount</th><th></th></tr></thead>
        <tbody>${rows.map(txRow).join('')}</tbody>
      </table></div>` : '<p class="empty">Nothing matches those filters — try clearing the search.</p>'}
    </section>
    ${addTxForm(false)}
  </div>`;
}

// ---------------- Budgets ----------------
export function renderBudgets(state) {
  const month = HOUSEHOLD.currentMonth;
  const rows = budgetStatus(state, month);
  const totalLimit = rows.reduce((s, r) => s + r.limit, 0);
  const totalUsed = rows.reduce((s, r) => s + r.used, 0);

  return `
  <div class="page-head">
    <div><h1>Budgets — ${monthLabel(month)}</h1>
    <p>One limit per category. Change any amount and press Save — the bars and the dashboard react immediately.</p></div>
  </div>
  <div class="grid cols-3">
    <div class="card"><div class="stat-label">Total budgeted</div><div class="big">${money(totalLimit)}</div></div>
    <div class="card"><div class="stat-label">Spent so far</div><div class="big">${money(totalUsed)}</div></div>
    <div class="card"><div class="stat-label">Budget remaining</div><div class="big ${totalLimit - totalUsed < 0 ? 'neg' : ''}">${money(totalLimit - totalUsed)}</div></div>
  </div>
  <section class="card" style="margin-top:1rem">
    <h2>Category budgets</h2>
    ${rows.map((r) => {
      const cls = r.pct > 1 ? 'over' : r.pct > 0.85 ? 'warn' : '';
      const note = r.pct > 1
        ? `<span class="pill warn">Over by ${money(r.used - r.limit)}</span>`
        : r.pct > 0.85 ? '<span class="pill warn">Almost full</span>' : `<span class="muted">${money(r.left)} left</span>`;
      return `<div style="border-bottom:1px solid var(--line);padding:.7rem 0">
        <div style="display:flex;justify-content:space-between;gap:.8rem;flex-wrap:wrap;align-items:center">
          <strong>${esc(categoryLabel(r.category))}</strong>
          <span>${money(r.used)} of ${money(r.limit)} · ${Math.round(r.pct * 100)}% ${note}</span>
        </div>
        <div class="bar-track" style="margin:.45rem 0"><span class="bar-fill ${cls}" style="display:block;width:${Math.min(100, Math.round(r.pct * 100))}%"></span></div>
        <form data-form="budget" data-category="${r.category}" style="display:flex;gap:.5rem;align-items:center;flex-wrap:wrap">
          <label style="margin:0">Monthly limit <input name="limit" type="number" min="0" step="5" value="${r.limit}" style="width:7rem;display:inline-block"> </label>
          <button class="btn-small btn-primary" type="submit">Save</button>
        </form>
      </div>`;
    }).join('')}
  </section>`;
}

// ---------------- Reports ----------------
let reportMonth = HOUSEHOLD.currentMonth;

export function renderReports(state) {
  const months = HOUSEHOLD.months;
  const totals = monthTotals(state, reportMonth);
  const cats = categoryTotals(state, reportMonth);
  const bars = months.map((m) => {
    const t = monthTotals(state, m);
    return { label: monthLabel(m).split(' ')[0].slice(0, 3), income: t.income, spending: t.spending };
  });
  const biggest = monthTransactions(state, reportMonth)
    .filter((t) => t.type === 'expense' && t.category !== 'housing')
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 5);
  const prev = months[months.indexOf(reportMonth) - 1];
  const prevTotals = prev ? monthTotals(state, prev) : null;

  return `
  <div class="page-head">
    <div><h1>Reports — ${monthLabel(reportMonth)}</h1>
    <p>Month against month, and where the money actually went. Pick a month to compare.</p></div>
    <label>Month
      <select data-report-month>
        ${months.map((m) => `<option value="${m}" ${m === reportMonth ? 'selected' : ''}>${monthLabel(m)}</option>`).join('')}
      </select>
    </label>
  </div>
  <div class="grid cols-4">
    <div class="card"><div class="stat-label">Income</div><div class="big pos">${money(totals.income)}</div>
      ${prevTotals ? `<div class="muted">Oct: ${money(prevTotals.income)} · <span class="${totals.income >= prevTotals.income ? 'delta-up' : 'delta-down'}">${totals.income >= prevTotals.income ? '▲' : '▼'} ${money(Math.abs(totals.income - prevTotals.income))}</span></div>` : ''}</div>
    <div class="card"><div class="stat-label">Spending</div><div class="big neg">${money(totals.spending)}</div>
      ${prevTotals ? `<div class="muted">Oct: ${money(prevTotals.spending)} · <span class="${totals.spending <= prevTotals.spending ? 'delta-up' : 'delta-down'}">${totals.spending <= prevTotals.spending ? '▼' : '▲'} ${money(Math.abs(totals.spending - prevTotals.spending))}</span></div>` : ''}</div>
    <div class="card"><div class="stat-label">Left over</div><div class="big">${money(totals.left)}</div></div>
    <div class="card"><div class="stat-label">Savings rate</div><div class="big">${Math.round(totals.rate * 100)}<small>%</small></div></div>
  </div>
  <div class="grid cols-2" style="margin-top:1rem">
    <section class="card">
      <h2>Income vs spending</h2>
      ${monthBars(bars)}
      <p class="muted">November income rose on Maya’s tutoring weekend; spending rose too, mostly the Thanksgiving shop and the kids’ winter coats.</p>
    </section>
    <section class="card">
      <h2>Biggest single expenses</h2>
      <div class="table-wrap"><table>
        <thead><tr><th>Date</th><th>What</th><th class="num">Amount</th></tr></thead>
        <tbody>${biggest.map((t) => `<tr><td>${t.date}</td><td>${esc(t.desc)}</td><td class="num neg">${money(t.amount)}</td></tr>`).join('')}</tbody>
      </table></div>
      <p class="muted" style="margin-top:.6rem">Rent is excluded here — it is fixed, so the interesting costs are the variable ones.</p>
    </section>
  </div>
  <section class="card" style="margin-top:1rem">
    <h2>Spending by category — ${monthLabel(reportMonth)}</h2>
    <div class="table-wrap"><table>
      <thead><tr><th>Category</th><th class="num">Spent</th><th class="num">Share</th><th>Budget</th></tr></thead>
      <tbody>${cats.map((c) => {
        const limit = (state.budgets[reportMonth] || {})[c.category];
        return `<tr><td><span class="dot" style="background:${categoryColor(c.category)}"></span> ${esc(categoryLabel(c.category))}</td>
        <td class="num">${money(c.amount)}</td>
        <td class="num">${Math.round((c.amount / totals.spending) * 100)}%</td>
        <td>${limit ? `${money(limit)} · ${c.amount > limit ? `<span class="neg">over by ${money(c.amount - limit)}</span>` : `${money(limit - c.amount)} left`}` : '—'}</td></tr>`;
      }).join('')}</tbody>
    </table></div>
  </section>`;
}

// ---------------- Goals ----------------
export function renderGoals(state) {
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);

  return `
  <div class="page-head">
    <div><h1>Savings goals</h1>
    <p>What the family is saving toward, and how close each goal is. Add money to a goal or start a new one.</p></div>
  </div>
  <div class="grid cols-3">
    <div class="card"><div class="stat-label">Saved across goals</div><div class="big">${money(totalSaved)}</div></div>
    <div class="card"><div class="stat-label">Combined targets</div><div class="big">${money(totalTarget)}</div></div>
    <div class="card"><div class="stat-label">Overall progress</div><div class="big">${Math.round((totalSaved / totalTarget) * 100)}<small>%</small></div></div>
  </div>
  <div class="grid cols-2" style="margin-top:1rem;align-items:start">
    <div class="grid" style="gap:1rem">
      ${state.goals.map((g) => {
        const pct = Math.min(100, Math.round((g.saved / g.target) * 100));
        return `<section class="card">
          <h2>${esc(g.name)}</h2>
          <p class="muted">${esc(g.note || '')}</p>
          <div style="display:flex;justify-content:space-between"><strong>${money(g.saved)}</strong><span class="muted">of ${money(g.target)} · ${pct}%</span></div>
          <div class="bar-track" style="margin:.45rem 0 .8rem"><span class="bar-fill" style="display:block;width:${pct}%"></span></div>
          <form data-form="goal" data-goal="${g.id}" style="display:flex;gap:.5rem;align-items:center;flex-wrap:wrap">
            <label style="margin:0">Add funds <input name="amount" type="number" min="1" step="1" placeholder="100" style="width:6.5rem;display:inline-block" required> </label>
            <button class="btn-small btn-primary" type="submit">Add to goal</button>
          </form>
        </section>`;
      }).join('')}
    </div>
    <form data-form="new-goal" class="card">
      <h2>Start a new goal</h2>
      <div class="field"><label for="goal-name">Goal name</label><input id="goal-name" name="name" type="text" maxlength="60" placeholder="e.g. New bikes for the kids" required></div>
      <div class="form-row">
        <div class="field"><label for="goal-target">Target ($)</label><input id="goal-target" name="target" type="number" min="1" step="1" placeholder="500" required></div>
        <div class="field"><label for="goal-saved">Already saved ($)</label><input id="goal-saved" name="saved" type="number" min="0" step="1" value="0"></div>
      </div>
      <div class="field"><label for="goal-note">Note</label><input id="goal-note" name="note" type="text" maxlength="120" placeholder="Why this goal matters"></div>
      <button class="btn-primary" type="submit">Create goal</button>
    </form>
  </div>`;
}

// ---------------- binding ----------------
export function bindView(root, state, rerender) {
  root.querySelectorAll('form[data-form="add-tx"]').forEach((form) => {
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const data = new FormData(form);
      addTransaction(state, {
        date: data.get('date'),
        desc: data.get('desc'),
        category: data.get('category'),
        amount: data.get('amount'),
        type: data.get('type'),
      });
      rerender();
    });
  });
  root.querySelectorAll('form[data-form="budget"]').forEach((form) => {
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      setBudget(state, HOUSEHOLD.currentMonth, form.dataset.category, new FormData(form).get('limit'));
      rerender();
    });
  });
  root.querySelectorAll('form[data-form="goal"]').forEach((form) => {
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      addToGoal(state, form.dataset.goal, new FormData(form).get('amount'));
      rerender();
    });
  });
  root.querySelectorAll('form[data-form="new-goal"]').forEach((form) => {
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const data = new FormData(form);
      addGoal(state, { name: data.get('name'), target: data.get('target'), saved: data.get('saved'), note: data.get('note') });
      rerender();
    });
  });
  root.querySelectorAll('[data-delete]').forEach((btn) => {
    btn.addEventListener('click', () => {
      deleteTransaction(state, btn.dataset.delete);
      rerender();
    });
  });
  root.querySelectorAll('[data-action="reset-demo"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const fresh = resetState();
      state.transactions = fresh.transactions;
      state.budgets = fresh.budgets;
      state.goals = fresh.goals;
      txFilter = { category: 'all', query: '' };
      rerender();
    });
  });
  root.querySelectorAll('[data-filter="category"]').forEach((sel) => {
    sel.addEventListener('change', () => {
      txFilter.category = sel.value;
      rerender();
    });
  });
  root.querySelectorAll('[data-filter="query"]').forEach((input) => {
    input.addEventListener('input', () => {
      txFilter.query = input.value;
      rerender();
    });
  });
  root.querySelectorAll('[data-report-month]').forEach((sel) => {
    sel.addEventListener('change', () => {
      reportMonth = sel.value;
      rerender();
    });
  });
}
