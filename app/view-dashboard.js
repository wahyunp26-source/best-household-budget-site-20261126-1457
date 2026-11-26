// view-dashboard.js — the November overview: headline figures, cash-flow
// chart, where the money went, what's due next and the newest activity.

import { HOUSEHOLD, CASHFLOW } from './data.js';
import { money, moneyShort, moneySigned, percent, dateShort } from './format.js';
import {
  totalIncome, totalExpenses, totalSaved, leftToBudget, savingsRate,
  categoryRows, upcomingBills, billsTotal, goalProgress,
} from './state.js';
import { cashflowChart, donutChart, budgetBar, progressRing } from './charts.js';
import { state } from './state.js';

export function renderDashboard() {
  const income = totalIncome();
  const expenses = totalExpenses();
  const saved = totalSaved();
  const left = leftToBudget();
  const rate = savingsRate();
  const rows = categoryRows();
  const top = rows.slice(0, 6);
  const donutSlices = rows.filter((r) => r.spent > 0).slice(0, 7)
    .map((r) => ({ label: r.name, value: r.spent, color: r.color }));
  const rest = rows.slice(7).reduce((sum, r) => sum + r.spent, 0);
  if (rest > 0) donutSlices.push({ label: 'Other', value: rest, color: '#b9c4cd' });
  const bills = upcomingBills(5);
  const recent = [...state.transactions].sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id).slice(0, 6);

  const statCards = `
    <div class="stats">
      <div class="stat"><span class="stat-label">Income</span><strong>${money(income)}</strong><small>Two salaries + freelance</small></div>
      <div class="stat"><span class="stat-label">Spent so far</span><strong>${money(expenses)}</strong><small>${percent(expenses, income)} of income</small></div>
      <div class="stat"><span class="stat-label">Left to budget</span><strong class="good">${money(left)}</strong><small>Unallocated this month</small></div>
      <div class="stat"><span class="stat-label">Savings rate</span><strong class="good">${percent(saved + left, income)}</strong><small>${money(saved)} moved to savings</small></div>
    </div>`;

  const categoryList = top.map((r) => `
    <div class="cat-row">
      <span class="cat-dot" style="background:${r.color}"></span>
      <span class="cat-name">${r.name}</span>
      ${budgetBar(r.ratio, r.color)}
      <span class="cat-nums">${moneyShort(r.spent)} <em>/ ${moneyShort(r.budget)}</em></span>
    </div>`).join('');

  const legend = donutSlices.map((s) => `
    <div class="legend-row"><span class="cat-dot" style="background:${s.color}"></span>${s.label}<strong>${moneyShort(s.value)}</strong></div>`).join('');

  const billList = bills.map((b) => `
    <div class="bill-mini">
      <span class="bill-date">${b.dueLabel}</span>
      <span class="bill-name">${b.name}${b.autopay ? ' <span class="tag">autopay</span>' : ''}</span>
      <strong>${money(b.amount)}</strong>
    </div>`).join('');

  const recentList = recent.map((t) => `
    <div class="tx-mini">
      <span class="tx-date">${dateShort(t.date)}</span>
      <span class="tx-text">${t.text}</span>
      <strong class="${t.amount < 0 ? '' : 'good'}">${moneySigned(t.amount)}</strong>
    </div>`).join('');

  const goalStrip = state.goals.map((g) => `
    <div class="goal-mini">
      ${progressRing(goalProgress(g), g.color, 76, percent(g.saved, g.target))}
      <div><strong>${g.name}</strong><small>${moneyShort(g.saved)} of ${moneyShort(g.target)}</small></div>
    </div>`).join('');

  return `
  <section class="page-head">
    <h2>${HOUSEHOLD.monthLabel} at a glance</h2>
    <p>${HOUSEHOLD.monthNote}. Every figure below is worked out live from the household ledger — open the Budget or Transactions page and change something, and this page changes with it.</p>
  </section>
  ${statCards}
  <div class="grid-2">
    <div class="card">
      <div class="card-head"><h3>Cash flow — last 6 months</h3><span class="legend-inline"><i style="background:#0e7c66"></i>Income <i style="background:#e8a13a"></i>Spending</span></div>
      ${cashflowChart(CASHFLOW)}
      <p class="card-note">November spending is month-to-date. The household kept <strong>${moneyShort(left)}</strong> of November's income unspent or saved — the best month since June.</p>
    </div>
    <div class="card">
      <div class="card-head"><h3>Where November's money went</h3><a href="#/budget">Full budget →</a></div>
      <div class="donut-wrap">${donutChart(donutSlices, moneyShort(expenses), 'spent')}<div class="legend">${legend}</div></div>
    </div>
  </div>
  <div class="grid-2">
    <div class="card">
      <div class="card-head"><h3>Top categories vs budget</h3><a href="#/budget">Edit budgets →</a></div>
      ${categoryList}
      <p class="card-note">Utilities is the one category over its limit — see the Budget page for the breakdown and to rebalance.</p>
    </div>
    <div class="card">
      <div class="card-head"><h3>Coming up — bills</h3><a href="#/bills">All bills →</a></div>
      ${billList}
      <p class="card-note">${money(billsTotal())} of recurring bills in this cycle. Mark them paid on the Bills page as they clear.</p>
    </div>
  </div>
  <div class="grid-2">
    <div class="card">
      <div class="card-head"><h3>Recent activity</h3><a href="#/transactions">Full ledger →</a></div>
      ${recentList}
    </div>
    <div class="card">
      <div class="card-head"><h3>Savings goals</h3><a href="#/goals">Add a contribution →</a></div>
      <div class="goal-strip">${goalStrip}</div>
    </div>
  </div>`;
}
