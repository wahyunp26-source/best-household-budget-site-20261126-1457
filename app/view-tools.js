// view-tools.js — three working calculators that read the household's
// real figures: the emergency-fund planner, the "can we afford this?"
// check, and the month-end spending pace projection.

import { money, moneyShort } from './format.js';
import { state, actualSplit, totalIncome, totalBudget, totalExpenses, leftToBudget } from './state.js';

function essentialsMonthly() {
  // What the household cannot stop paying: the needs categories' actuals.
  return Math.round(actualSplit().needs);
}

export function renderTools() {
  const essentials = essentialsMonthly();
  const emergency = state.goals.find((g) => g.id === 'emergency');
  const savedNow = emergency ? emergency.saved : 0;
  const spareDefault = Math.max(0, Math.round(totalIncome() - totalBudget() - 900));
  const daysElapsed = 26;
  const perDay = totalExpenses() / daysElapsed;
  const projected = perDay * 30;
  const budget = totalBudget();
  const paceVerdict = projected <= budget
    ? `At this pace November lands at <strong>${money(projected)}</strong> — inside the ${money(budget)} plan, with ${money(budget - projected)} to spare.`
    : `At this pace November lands at <strong>${money(projected)}</strong> — ${money(projected - budget)} over the ${money(budget)} plan. The overspend is concentrated in Utilities; see the Budget page.`;

  return `
  <section class="page-head">
    <h2>Money tools</h2>
    <p>Small calculators, honest inputs: each one starts from this household's real numbers — change any figure and the answer updates as you type.</p>
  </section>
  <div class="grid-2">
    <div class="card">
      <div class="card-head"><h3>🛟 Emergency fund planner</h3></div>
      <div class="form-grid">
        <label>Essential spending per month $
          <input id="ef-essentials" type="number" min="0" step="10" value="${essentials}"></label>
        <label>Months of cover wanted
          <input id="ef-months" type="range" min="3" max="12" step="1" value="6">
          <span class="range-val" id="ef-months-val">6 months</span></label>
        <label>Already saved $
          <input id="ef-saved" type="number" min="0" step="10" value="${savedNow}"></label>
        <label>Monthly contribution $
          <input id="ef-monthly" type="number" min="0" step="10" value="400"></label>
      </div>
      <div class="result" id="ef-result"></div>
      <p class="card-note">Essentials means the bills that continue in a crisis: rent, utilities, groceries, transport, health and school — the site's needs categories, currently ${money(essentials)} a month. Financial advisers suggest three months of cover for two earners, six for one.</p>
    </div>
    <div class="card">
      <div class="card-head"><h3>🧮 Can we afford this?</h3></div>
      <div class="form-grid">
        <label>What is it?
          <input id="af-name" type="text" value="A cargo bike for the school run" maxlength="50"></label>
        <label>Price $
          <input id="af-price" type="number" min="0" step="1" value="649"></label>
        <label>Spare cash per month $
          <input id="af-spare" type="number" min="0" step="10" value="${spareDefault}"></label>
        <label>Cash left unallocated this month $
          <input id="af-left" type="number" min="0" step="10" value="${Math.round(leftToBudget())}"></label>
      </div>
      <div class="result" id="af-result"></div>
      <p class="card-note">The rule this tool applies: a want is affordable when it costs less than one month of spare cash, or can be saved for within three months without touching the emergency fund or a goal's monthly pace.</p>
    </div>
  </div>
  <div class="card">
    <div class="card-head"><h3>📈 November spending pace</h3><span class="muted">Day ${daysElapsed} of 30</span></div>
    <div class="stats in-card">
      <div class="stat"><span class="stat-label">Spent per day</span><strong>${money(perDay)}</strong><small>Across all categories</small></div>
      <div class="stat"><span class="stat-label">Projected month-end</span><strong>${money(projected)}</strong><small>If the pace holds</small></div>
      <div class="stat"><span class="stat-label">Planned budget</span><strong>${money(budget)}</strong><small>All eleven categories</small></div>
      <div class="stat"><span class="stat-label">Daily allowance left</span><strong>${money(Math.max(0, (budget - totalExpenses()) / 4))}</strong><small>For the last 4 days</small></div>
    </div>
    <p class="card-note">${paceVerdict} Rent and the big fixed bills land on the 1st, so a front-loaded month is normal for this household — the pace matters most for groceries, dining and shopping.</p>
  </div>`;
}

function runCalculators(root) {
  const num = (id) => {
    const el = root.querySelector(id);
    return el ? Math.max(0, Number(el.value) || 0) : 0;
  };

  // Emergency fund
  const essentials = num('#ef-essentials');
  const months = num('#ef-months') || 6;
  const saved = num('#ef-saved');
  const monthly = num('#ef-monthly');
  const target = essentials * months;
  const gap = Math.max(0, target - saved);
  const monthsToGo = monthly > 0 ? Math.ceil(gap / monthly) : Infinity;
  const efResult = root.querySelector('#ef-result');
  const monthsVal = root.querySelector('#ef-months-val');
  if (monthsVal) monthsVal.textContent = months + ' months';
  if (efResult) {
    efResult.innerHTML = gap <= 0
      ? `<strong>Fully covered.</strong> ${money(saved)} covers ${months} months of essentials (${money(target)}) with room to spare.`
      : `<strong>Target: ${money(target)}</strong> for ${months} months of cover. You have ${money(saved)}, so the gap is <strong>${money(gap)}</strong> — at ${money(monthly)} a month that closes in <strong>${monthsToGo} month${monthsToGo === 1 ? '' : 's'}</strong>.`;
  }

  // Affordability
  const name = (root.querySelector('#af-name') || {}).value || 'That purchase';
  const price = num('#af-price');
  const spare = num('#af-spare');
  const left = num('#af-left');
  const afResult = root.querySelector('#af-result');
  if (afResult) {
    if (price <= 0) {
      afResult.innerHTML = 'Enter a price to see the verdict.';
    } else if (price <= left && price <= spare) {
      afResult.innerHTML = `<strong>Yes — comfortably.</strong> ${name} at ${money(price)} fits inside this month's unallocated ${money(left)} and one month of spare cash (${money(spare)}). The goals keep their pace.`;
    } else if (spare > 0 && price / spare <= 3) {
      const wait = Math.ceil(price / spare);
      afResult.innerHTML = `<strong>Yes — with a short save-up.</strong> ${name} at ${money(price)} is ${Math.round((price / spare) * 10) / 10}× one month of spare cash. Setting the spare cash aside covers it in <strong>${wait} month${wait === 1 ? '' : 's'}</strong> without touching savings.`;
    } else {
      afResult.innerHTML = `<strong>Not yet.</strong> ${name} at ${money(price)} would take ${spare > 0 ? Math.ceil(price / spare) : '∞'} months of spare cash, or eat into the emergency fund. Wait, find it cheaper, or free up spare cash on the Budget page first.`;
    }
  }
}

export function mountTools(root) {
  const ids = ['#ef-essentials', '#ef-months', '#ef-saved', '#ef-monthly', '#af-name', '#af-price', '#af-spare', '#af-left'];
  ids.forEach((id) => {
    const el = root.querySelector(id);
    if (el) el.addEventListener('input', () => runCalculators(root));
  });
  runCalculators(root);
}
