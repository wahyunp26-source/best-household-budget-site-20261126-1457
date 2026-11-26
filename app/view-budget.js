// view-budget.js — the monthly budget planner: every category with an
// editable limit, live progress, over-budget warnings and the 50/30/20
// split of the plan against the rule's targets.

import { money, moneyShort, percent } from './format.js';
import { state, categoryRows, totalBudget, totalIncome, planSplit, actualSplit, setBudget } from './state.js';
import { budgetBar } from './charts.js';

function splitBar(label, needs, wants, savings, total) {
  const n = total ? (needs / total) * 100 : 0;
  const w = total ? (wants / total) * 100 : 0;
  const s = Math.max(0, 100 - n - w);
  return `
  <div class="split-row">
    <span class="split-label">${label}</span>
    <span class="split-bar">
      <span style="width:${n}%;background:#0e7c66">Needs ${Math.round(n)}%</span>
      <span style="width:${w}%;background:#e8a13a">Wants ${Math.round(w)}%</span>
      <span style="width:${s}%;background:#4a7fb5">Save ${Math.round(s)}%</span>
    </span>
    <span class="split-nums">${moneyShort(needs)} · ${moneyShort(wants)} · ${moneyShort(savings)}</span>
  </div>`;
}

export function renderBudget() {
  const rows = categoryRows();
  const income = totalIncome();
  const plan = planSplit();
  const actual = actualSplit();
  const over = rows.filter((r) => r.ratio > 1);

  const tableRows = rows.map((r) => `
    <tr class="${r.ratio > 1 ? 'over' : ''}">
      <td><span class="cat-dot" style="background:${r.color}"></span> <strong>${r.name}</strong> <span class="tag">${r.kind}</span></td>
      <td class="num"><label class="sr" for="bud-${r.id}">Budget for ${r.name}</label>
        <span class="budget-edit">$<input id="bud-${r.id}" data-budget="${r.id}" type="number" min="0" step="5" value="${r.budget}"></span></td>
      <td class="num">${money(r.spent)}</td>
      <td class="bar-cell">${budgetBar(r.ratio, r.color)}<small>${percent(r.spent, r.budget)}</small></td>
      <td class="num ${r.remaining < 0 ? 'bad' : 'good'}">${r.remaining < 0 ? '−' + money(-r.remaining) + ' over' : money(r.remaining) + ' left'}</td>
    </tr>`).join('');

  const warnings = over.length ? `
    <div class="alert">
      <strong>⚠ ${over.length} categor${over.length === 1 ? 'y' : 'ies'} over budget:</strong>
      ${over.map((r) => `${r.name} is ${money(-r.remaining)} past its ${moneyShort(r.budget)} limit`).join('; ')}.
      Raise the limit, or move money from a category with room to spare — the totals below update as you type.
    </div>` : '';

  return `
  <section class="page-head">
    <h2>Budget planner — November 2026</h2>
    <p>Eleven categories, one limit each. Type a new limit and the progress bars, the totals and the 50/30/20 split all recalculate immediately. Spending comes straight from the ledger, so this page can never disagree with the Transactions page.</p>
  </section>
  ${warnings}
  <div class="card">
    <div class="card-head"><h3>Categories</h3><span class="muted">Total planned: <strong id="budget-total">${money(totalBudget())}</strong> of ${money(income)} income</span></div>
    <div class="table-wrap">
    <table class="table">
      <thead><tr><th>Category</th><th class="num">Monthly limit</th><th class="num">Spent</th><th>Progress</th><th class="num">Remaining</th></tr></thead>
      <tbody>${tableRows}</tbody>
    </table>
    </div>
  </div>
  <div class="card">
    <div class="card-head"><h3>The 50/30/20 check</h3><span class="muted">Needs 50% · Wants 30% · Savings 20% of take-home pay</span></div>
    ${splitBar('The rule', 50, 30, 20, 100)}
    ${splitBar('Your plan', plan.needs, plan.wants, plan.savings, income)}
    ${splitBar('Actual so far', actual.needs, actual.wants, actual.savings, income)}
    <p class="card-note">The Riveras run lean on wants (12% planned against a 30% allowance) and put the difference into savings — the plan saves ${percent(plan.savings, income)} of income against the rule's 20%. Rent is what pushes needs above 50%; the usual fix is growing income or trimming the fixed bills, not skipping the fun money entirely.</p>
  </div>`;
}

export function mountBudget(root, rerender) {
  root.querySelectorAll('[data-budget]').forEach((input) => {
    input.addEventListener('input', () => {
      setBudget(input.getAttribute('data-budget'), Number(input.value));
      const totalEl = root.querySelector('#budget-total');
      if (totalEl) totalEl.textContent = money(totalBudget());
    });
    input.addEventListener('change', rerender);
  });
}
