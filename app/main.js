// Boot + hash router. Routes: #/ dashboard, #/transactions, #/budgets,
// #/reports, #/goals. Unknown hashes fall back to the dashboard.
import { loadState, HOUSEHOLD } from './store.js';
import {
  renderDashboard, renderTransactions, renderBudgets, renderReports,
  renderGoals, bindView,
} from './views.js';

const state = loadState();
const view = document.getElementById('view');
const navLinks = [...document.querySelectorAll('[data-nav]')];

const ROUTES = {
  dashboard: renderDashboard,
  transactions: renderTransactions,
  budgets: renderBudgets,
  reports: renderReports,
  goals: renderGoals,
};

function currentRoute() {
  const hash = location.hash.replace(/^#\/?/, '').split('/')[0];
  return ROUTES[hash] ? hash : 'dashboard';
}

function render() {
  const route = currentRoute();
  view.innerHTML = ROUTES[route](state);
  bindView(view, state, render);
  for (const link of navLinks) {
    link.classList.toggle('active', link.dataset.nav === route);
  }
  const monthEl = document.getElementById('household-month');
  if (monthEl) monthEl.textContent = 'November 2026';
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
render();
