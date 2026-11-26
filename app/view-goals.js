// view-goals.js — savings goals with progress rings, monthly pace and a
// working add-a-contribution control on every goal.

import { money, moneyShort, percent } from './format.js';
import { state, goalProgress, goalEtaMonths, addToGoal } from './state.js';
import { progressRing } from './charts.js';

const MONTH_NAMES = ['December 2026', 'January 2027', 'February 2027', 'March 2027', 'April 2027', 'May 2027', 'June 2027', 'July 2027', 'August 2027', 'September 2027', 'October 2027', 'November 2027', 'December 2027', 'January 2028', 'February 2028', 'March 2028', 'April 2028', 'May 2028', 'June 2028', 'July 2028', 'August 2028', 'September 2028', 'October 2028', 'November 2028', 'December 2028', 'January 2029', 'February 2029', 'March 2029', 'April 2029', 'May 2029', 'June 2029'];

function etaLabel(goal) {
  const months = goalEtaMonths(goal);
  if (months === 0) return 'Fully funded 🎉';
  if (!Number.isFinite(months)) return 'No monthly contribution set';
  const name = MONTH_NAMES[Math.min(months - 1, MONTH_NAMES.length - 1)];
  return `Funded by ${name} at ${moneyShort(goal.monthly)}/month`;
}

export function renderGoals() {
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);
  const totalMonthly = state.goals.reduce((s, g) => s + g.monthly, 0);
  const christmas = state.goals.find((g) => g.id === 'christmas');
  const emergency = state.goals.find((g) => g.id === 'emergency');

  const cards = state.goals.map((g) => `
    <div class="card goal-card">
      <div class="goal-top">
        ${progressRing(goalProgress(g), g.color, 96, percent(g.saved, g.target))}
        <div>
          <h3>${g.icon} ${g.name}</h3>
          <p class="muted">${g.detail}</p>
          <p class="goal-figures"><strong>${money(g.saved)}</strong> saved of ${money(g.target)} · ${money(g.target - g.saved)} to go</p>
          <p class="muted">${etaLabel(g)}</p>
        </div>
      </div>
      <div class="goal-actions">
        <span class="muted">Add a contribution:</span>
        <button class="btn small" data-goal-add="${g.id}" data-amt="25">+$25</button>
        <button class="btn small" data-goal-add="${g.id}" data-amt="50">+$50</button>
        <button class="btn small" data-goal-add="${g.id}" data-amt="100">+$100</button>
      </div>
    </div>`).join('');

  return `
  <section class="page-head">
    <h2>Savings goals</h2>
    <p>Four pots, one habit: ${money(totalMonthly)} a month moves into these goals before anything discretionary gets spent. Add a contribution with the buttons on any goal — the ring, the totals and the “funded by” date all move.</p>
  </section>
  <div class="stats">
    <div class="stat"><span class="stat-label">Saved across goals</span><strong>${money(totalSaved)}</strong><small>${percent(totalSaved, totalTarget)} of ${moneyShort(totalTarget)} total target</small></div>
    <div class="stat"><span class="stat-label">Monthly pace</span><strong>${money(totalMonthly)}</strong><small>Across ${state.goals.length} goals</small></div>
    <div class="stat"><span class="stat-label">Closest goal</span><strong>Christmas Gifts</strong><small>${percent(christmas.saved, christmas.target)} funded — done by mid-December</small></div>
    <div class="stat"><span class="stat-label">Safety net</span><strong>Emergency Fund</strong><small>${percent(emergency.saved, emergency.target)} of a six-month cushion</small></div>
  </div>
  <div class="grid-2">${cards}</div>`;
}

export function mountGoals(root, rerender) {
  root.querySelectorAll('[data-goal-add]').forEach((btn) => {
    btn.addEventListener('click', () => {
      addToGoal(btn.getAttribute('data-goal-add'), Number(btn.getAttribute('data-amt')));
      rerender();
    });
  });
}
