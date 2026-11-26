// state.js — the live state of the site and every figure derived from it.
// Views read through these helpers and mutate state only through the
// actions at the bottom, so an edit on one page shows up on all the others.

import { CATEGORIES, TRANSACTIONS, BILLS, GOALS } from './data.js';

export const state = {
  categories: CATEGORIES.map((c) => ({ ...c })),
  transactions: TRANSACTIONS.map((t) => ({ ...t })),
  bills: BILLS.map((b) => ({ ...b })),
  goals: GOALS.map((g) => ({ ...g })),
  nextTxId: TRANSACTIONS.length + 1,
};

export function categoryById(id) {
  return state.categories.find((c) => c.id === id) || null;
}

// Dollars spent in one category this month (expenses only, positive number).
export function spentInCategory(id) {
  let total = 0;
  for (const t of state.transactions) {
    if (t.type === 'expense' && t.category === id) total += -t.amount;
  }
  return Math.round(total * 100) / 100;
}

export function totalIncome() {
  let total = 0;
  for (const t of state.transactions) if (t.type === 'income') total += t.amount;
  return total;
}

export function totalExpenses() {
  let total = 0;
  for (const t of state.transactions) if (t.type === 'expense') total += -t.amount;
  return Math.round(total * 100) / 100;
}

export function totalSaved() {
  let total = 0;
  for (const t of state.transactions) if (t.type === 'savings') total += -t.amount;
  return total;
}

// Money still unallocated this month: income − expenses − savings transfers.
export function leftToBudget() {
  return Math.round((totalIncome() - totalExpenses() - totalSaved()) * 100) / 100;
}

// Share of income kept (transfers to savings plus what is still left).
export function savingsRate() {
  const income = totalIncome();
  if (!income) return 0;
  return (income - totalExpenses()) / income;
}

export function totalBudget() {
  return state.categories.reduce((sum, c) => sum + c.budget, 0);
}

// Planned split of the budget by kind, for the 50/30/20 visualiser.
export function planSplit() {
  let needs = 0;
  let wants = 0;
  for (const c of state.categories) {
    if (c.kind === 'need') needs += c.budget;
    else wants += c.budget;
  }
  const savings = Math.max(0, totalIncome() - needs - wants);
  return { needs, wants, savings };
}

// Actual split of spending so far, same shape as planSplit().
export function actualSplit() {
  let needs = 0;
  let wants = 0;
  for (const c of state.categories) {
    if (c.kind === 'need') needs += spentInCategory(c.id);
    else wants += spentInCategory(c.id);
  }
  return { needs, wants, savings: totalSaved() };
}

// Categories sorted by spend, biggest first, with their budget progress.
export function categoryRows() {
  return state.categories
    .map((c) => {
      const spent = spentInCategory(c.id);
      return { ...c, spent, remaining: Math.round((c.budget - spent) * 100) / 100, ratio: c.budget ? spent / c.budget : 0 };
    })
    .sort((a, b) => b.spent - a.spent);
}

export function billsTotal() {
  return state.bills.reduce((sum, b) => sum + b.amount, 0);
}

export function billsPaidTotal() {
  return state.bills.filter((b) => b.paid).reduce((sum, b) => sum + b.amount, 0);
}

// The next bills to fall due, soonest first.
export function upcomingBills(count) {
  return [...state.bills].sort((a, b) => a.dueDay - b.dueDay).slice(0, count);
}

export function goalProgress(goal) {
  return goal.target ? goal.saved / goal.target : 0;
}

// Whole months until a goal is funded at its current monthly contribution.
export function goalEtaMonths(goal) {
  const remaining = goal.target - goal.saved;
  if (remaining <= 0) return 0;
  if (!goal.monthly) return Infinity;
  return Math.ceil(remaining / goal.monthly);
}

// --- actions ---------------------------------------------------------------

export function setBudget(categoryId, dollars) {
  const c = categoryById(categoryId);
  if (c && Number.isFinite(dollars) && dollars >= 0) c.budget = Math.round(dollars);
}

export function addTransaction({ date, text, category, type, amount }) {
  state.transactions.push({ id: state.nextTxId++, date, text, category, type, amount });
}

export function deleteTransaction(id) {
  state.transactions = state.transactions.filter((t) => t.id !== id);
}

export function toggleBillPaid(id) {
  const bill = state.bills.find((b) => b.id === id);
  if (bill) bill.paid = !bill.paid;
}

export function addToGoal(id, dollars) {
  const goal = state.goals.find((g) => g.id === id);
  if (goal && dollars > 0) goal.saved = Math.min(goal.target, Math.round((goal.saved + dollars) * 100) / 100);
}
