// main.js — the router: maps the hash to a page, renders it into #view
// and runs that page's mount() so its controls work. Every page is one
// module with one job; this file only glues them together.

import { renderDashboard } from './view-dashboard.js';
import { renderBudget, mountBudget } from './view-budget.js';
import { renderTransactions, mountTransactions } from './view-transactions.js';
import { renderBills, mountBills } from './view-bills.js';
import { renderGoals, mountGoals } from './view-goals.js';
import { renderTools, mountTools } from './view-tools.js';

const ROUTES = {
  dashboard: { render: renderDashboard, mount: null },
  budget: { render: renderBudget, mount: mountBudget },
  transactions: { render: renderTransactions, mount: mountTransactions },
  bills: { render: renderBills, mount: mountBills },
  goals: { render: renderGoals, mount: mountGoals },
  tools: { render: renderTools, mount: mountTools },
};

function routeFromHash() {
  const key = window.location.hash.replace(/^#\/?/, '').split('/')[0];
  return ROUTES[key] ? key : 'dashboard';
}

function show() {
  const name = routeFromHash();
  const route = ROUTES[name];
  const view = document.getElementById('view');
  view.innerHTML = route.render();
  document.querySelectorAll('.site-nav a').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('data-route') === name);
  });
  if (route.mount) route.mount(view, show);
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', show);
show();
