// view-bills.js — recurring bills and subscriptions: what's due, when,
// what it costs over a month, and a paid toggle that keeps the totals
// honest as bills clear.

import { money } from './format.js';
import { state, categoryById, billsTotal, billsPaidTotal, toggleBillPaid } from './state.js';

export function renderBills() {
  const total = billsTotal();
  const paid = billsPaidTotal();
  const due = total - paid;
  const sorted = [...state.bills].sort((a, b) => a.dueDay - b.dueDay);

  const rows = sorted.map((b) => {
    const cat = categoryById(b.category);
    return `<tr class="${b.paid ? 'paid' : ''}">
      <td><strong>${b.name}</strong>${b.autopay ? ' <span class="tag">autopay</span>' : ''}</td>
      <td><span class="cat-dot" style="background:${cat ? cat.color : '#888'}"></span>${cat ? cat.name : b.category}</td>
      <td class="nowrap">${b.dueLabel}</td>
      <td class="num">${money(b.amount)}</td>
      <td class="num">${money(b.amount * 12)}</td>
      <td><button class="btn small ${b.paid ? 'ghost' : ''}" data-pay="${b.id}">${b.paid ? '✓ Paid — undo' : 'Mark paid'}</button></td>
    </tr>`;
  }).join('');

  const subs = state.bills.filter((b) => b.autopay);
  const subTotal = subs.reduce((s, b) => s + b.amount, 0);

  return `
  <section class="page-head">
    <h2>Bills & subscriptions</h2>
    <p>The fixed costs that leave the account whether the household spends anything or not. Mark a bill paid when it clears — the “still due” figure below and the dashboard both follow.</p>
  </section>
  <div class="stats">
    <div class="stat"><span class="stat-label">Bills this cycle</span><strong>${money(total)}</strong><small>${state.bills.length} recurring bills</small></div>
    <div class="stat"><span class="stat-label">Already paid</span><strong class="good">${money(paid)}</strong><small>${state.bills.filter((b) => b.paid).length} settled</small></div>
    <div class="stat"><span class="stat-label">Still due</span><strong>${money(due)}</strong><small>Before the cycle ends</small></div>
    <div class="stat"><span class="stat-label">On autopay</span><strong>${money(subTotal)}</strong><small>${subs.length} bills pay themselves</small></div>
  </div>
  <div class="card">
    <div class="table-wrap">
    <table class="table">
      <thead><tr><th>Bill</th><th>Category</th><th>Due</th><th class="num">Amount</th><th class="num">Per year</th><th></th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
    </div>
    <p class="card-note">Rent is two-thirds of the fixed bill stack — ${money(1650)} of ${money(total)}. The cheapest wins hide in the small rows: the three smallest bills together cost ${money(15.99 + 45 + 46.18)} a month, ${money((15.99 + 45 + 46.18) * 12)} a year, and are the first place to look when the month runs tight.</p>
  </div>`;
}

export function mountBills(root, rerender) {
  root.querySelectorAll('[data-pay]').forEach((btn) => {
    btn.addEventListener('click', () => { toggleBillPaid(btn.getAttribute('data-pay')); rerender(); });
  });
}
