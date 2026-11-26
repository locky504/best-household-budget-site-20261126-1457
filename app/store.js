// Store: loads the seed records, keeps edits in localStorage, and derives
// every figure the pages show (totals, category sums, budget health).
import { HOUSEHOLD, CATEGORIES, BUDGETS, GOALS, TRANSACTIONS } from './data.js';

const KEY = 'hearth-ledger-v1';

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function defaultState() {
  return {
    transactions: clone(TRANSACTIONS),
    budgets: clone(BUDGETS),
    goals: clone(GOALS),
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaultState();
    const saved = JSON.parse(raw);
    if (!Array.isArray(saved.transactions) || typeof saved.budgets !== 'object') return defaultState();
    return saved;
  } catch {
    return defaultState();
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // Private mode or full storage: the site still works for the session.
  }
}

export function resetState() {
  localStorage.removeItem(KEY);
  return defaultState();
}

export const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export function monthLabel(yyyymm) {
  const [y, m] = yyyymm.split('-').map(Number);
  return `${MONTH_NAMES[m - 1]} ${y}`;
}

export function money(n) {
  const sign = n < 0 ? '−' : '';
  return `${sign}$${Math.abs(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function monthOf(date) {
  return date.slice(0, 7);
}

export function monthTransactions(state, yyyymm) {
  return state.transactions.filter((t) => monthOf(t.date) === yyyymm);
}

export function monthTotals(state, yyyymm) {
  let income = 0;
  let spending = 0;
  for (const t of monthTransactions(state, yyyymm)) {
    if (t.type === 'income') income += t.amount;
    else spending += t.amount;
  }
  return { income, spending, left: income - spending, rate: income > 0 ? (income - spending) / income : 0 };
}

export function categoryTotals(state, yyyymm) {
  const out = new Map();
  for (const t of monthTransactions(state, yyyymm)) {
    if (t.type !== 'expense') continue;
    out.set(t.category, (out.get(t.category) || 0) + t.amount);
  }
  return [...out.entries()]
    .map(([category, amount]) => ({ category, amount }))
    .sort((a, b) => b.amount - a.amount);
}

export function categoryLabel(id) {
  return (CATEGORIES.find((c) => c.id === id) || { label: id }).label;
}

export function categoryColor(id) {
  return (CATEGORIES.find((c) => c.id === id) || { color: '#6b7c8c' }).color;
}

export function budgetStatus(state, yyyymm) {
  const budgets = state.budgets[yyyymm] || {};
  const spent = new Map(categoryTotals(state, yyyymm).map((row) => [row.category, row.amount]));
  return Object.keys(budgets)
    .map((category) => {
      const limit = budgets[category];
      const used = spent.get(category) || 0;
      return { category, limit, used, left: limit - used, pct: limit > 0 ? used / limit : 0 };
    })
    .sort((a, b) => b.pct - a.pct);
}

export function addTransaction(state, fields) {
  const id = `u${Date.now().toString(36)}${Math.floor(Math.random() * 1e4).toString(36)}`;
  const tx = {
    id,
    date: fields.date,
    desc: fields.desc.trim(),
    category: fields.category,
    amount: Math.round(Math.abs(Number(fields.amount)) * 100) / 100,
    type: fields.type,
  };
  state.transactions.push(tx);
  state.transactions.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  saveState(state);
  return tx;
}

export function deleteTransaction(state, id) {
  state.transactions = state.transactions.filter((t) => t.id !== id);
  saveState(state);
}

export function setBudget(state, yyyymm, category, limit) {
  if (!state.budgets[yyyymm]) state.budgets[yyyymm] = {};
  state.budgets[yyyymm][category] = Math.max(0, Math.round(Number(limit) * 100) / 100);
  saveState(state);
}

export function addToGoal(state, goalId, amount) {
  const goal = state.goals.find((g) => g.id === goalId);
  if (!goal) return;
  goal.saved = Math.round((goal.saved + Math.max(0, Number(amount))) * 100) / 100;
  saveState(state);
}

export function addGoal(state, fields) {
  const id = `g${Date.now().toString(36)}`;
  state.goals.push({
    id,
    name: fields.name.trim(),
    target: Math.round(Math.abs(Number(fields.target)) * 100) / 100,
    saved: Math.round(Math.abs(Number(fields.saved || 0)) * 100) / 100,
    note: (fields.note || '').trim(),
  });
  saveState(state);
  return id;
}

export { HOUSEHOLD, CATEGORIES };
