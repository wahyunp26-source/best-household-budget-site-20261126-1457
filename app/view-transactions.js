// view-transactions.js — the household ledger: a full month of entries
// with search, a category filter, running totals, and working add and
// delete. New entries flow into every total on the site.

import { money, moneySigned, dateShort } from './format.js';
import { state, categoryById, addTransaction, deleteTransaction } from './state.js';

let filterCategory = 'all';
let filterText = '';
let filterType = 'all';

function visibleTransactions() {
  return [...state.transactions]
    .sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id)
    .filter((t) => filterCategory === 'all' || t.category === filterCategory)
    .filter((t) => filterType === 'all' || t.type === filterType)
    .filter((t) => !filterText || t.text.toLowerCase().includes(filterText));
}

export function renderTransactions() {
  const rows = visibleTransactions();
  const shownIn = rows.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0);
  const shownOut = rows.filter((t) => t.amount < 0).reduce((s, t) => s - t.amount, 0);

  const categoryOptions = state.categories
    .map((c) => `<option value="${c.id}" ${filterCategory === c.id ? 'selected' : ''}>${c.name}</option>`).join('');
  const formCategoryOptions = state.categories
    .map((c) => `<option value="${c.id}">${c.name}</option>`).join('');

  const body = rows.map((t) => {
    const cat = categoryById(t.category);
    const label = t.type === 'income' ? 'Income' : t.type === 'savings' ? 'Savings' : cat ? cat.name : t.category;
    const color = t.type === 'income' ? '#0e7c66' : t.type === 'savings' ? '#4a7fb5' : cat ? cat.color : '#888';
    return `<tr>
      <td class="nowrap">${dateShort(t.date)}</td>
      <td>${t.text}</td>
      <td><span class="cat-dot" style="background:${color}"></span>${label}</td>
      <td class="num ${t.amount < 0 ? '' : 'good'}">${moneySigned(t.amount)}</td>
      <td><button class="icon-btn" data-delete="${t.id}" title="Delete this entry" aria-label="Delete ${t.text}">✕</button></td>
    </tr>`;
  }).join('');

  return `
  <section class="page-head">
    <h2>Transactions — the November ledger</h2>
    <p>Every dollar in and out, newest first. Add an entry at the bottom and it lands in the budget, the dashboard and the tools pages at once. Amounts are in US dollars.</p>
  </section>
  <div class="card">
    <div class="toolbar">
      <label>Category <select id="tx-filter-cat"><option value="all">All categories</option>${categoryOptions}</select></label>
      <label>Type <select id="tx-filter-type">
        <option value="all" ${filterType === 'all' ? 'selected' : ''}>All types</option>
        <option value="expense" ${filterType === 'expense' ? 'selected' : ''}>Expenses</option>
        <option value="income" ${filterType === 'income' ? 'selected' : ''}>Income</option>
        <option value="savings" ${filterType === 'savings' ? 'selected' : ''}>Savings</option>
      </select></label>
      <label class="grow">Search <input id="tx-filter-text" type="search" placeholder="Try “Greenmart” or “salary”" value="${filterText}"></label>
    </div>
    <div class="table-wrap">
    <table class="table">
      <thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead>
      <tbody>${body || '<tr><td colspan="5" class="muted">No entries match that filter — clear the search to see the whole ledger.</td></tr>'}</tbody>
      <tfoot><tr><td colspan="3">Showing ${rows.length} of ${state.transactions.length} entries</td>
      <td class="num">In ${money(shownIn)}<br>Out ${money(shownOut)}</td><td></td></tr></tfoot>
    </table>
    </div>
  </div>
  <div class="card">
    <div class="card-head"><h3>Add an entry</h3><span class="muted">It is added to the ledger and every total updates</span></div>
    <form id="tx-add" class="tx-form">
      <label>Date <input type="date" name="date" value="2026-11-26" required></label>
      <label class="grow">Description <input type="text" name="text" placeholder="e.g. Farmers market" required maxlength="60"></label>
      <label>Category <select name="category">${formCategoryOptions}<option value="income">Income</option><option value="savings">Savings transfer</option></select></label>
      <label>Amount $ <input type="number" name="amount" min="0.01" step="0.01" placeholder="0.00" required></label>
      <button type="submit" class="btn">Add entry</button>
    </form>
    <p class="card-note">Pick “Income” or “Savings transfer” in the category list for money in or money moved aside; every other category is recorded as spending.</p>
  </div>`;
}

export function mountTransactions(root, rerender) {
  const catSel = root.querySelector('#tx-filter-cat');
  const typeSel = root.querySelector('#tx-filter-type');
  const textIn = root.querySelector('#tx-filter-text');
  if (catSel) catSel.addEventListener('change', () => { filterCategory = catSel.value; rerender(); });
  if (typeSel) typeSel.addEventListener('change', () => { filterType = typeSel.value; rerender(); });
  if (textIn) textIn.addEventListener('input', () => {
    filterText = textIn.value.toLowerCase();
    const pos = textIn.selectionStart;
    rerender();
    const again = root.querySelector('#tx-filter-text');
    if (again) { again.focus(); again.setSelectionRange(pos, pos); }
  });
  root.querySelectorAll('[data-delete]').forEach((btn) => {
    btn.addEventListener('click', () => { deleteTransaction(Number(btn.getAttribute('data-delete'))); rerender(); });
  });
  const form = root.querySelector('#tx-add');
  if (form) form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const picked = String(data.get('category'));
    const amount = Math.abs(Number(data.get('amount')));
    if (!amount) return;
    const type = picked === 'income' ? 'income' : picked === 'savings' ? 'savings' : 'expense';
    addTransaction({
      date: String(data.get('date')),
      text: String(data.get('text')),
      category: picked,
      type,
      amount: type === 'income' ? amount : -amount,
    });
    rerender();
  });
}
