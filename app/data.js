// data.js — the seed data for HomeLedger: one household, one month of real
// figures. Every number the site shows is computed from these records by
// state.js, so the dashboard, budget, bills and tools pages always agree.

export const HOUSEHOLD = {
  name: 'The Rivera Household',
  members: 'Maya, Daniel, Leo (9) and Sofia (6)',
  monthLabel: 'November 2026',
  monthNote: 'Month to date, through 26 November 2026',
  currency: 'USD',
};

// kind: 'need' | 'want' — drives the 50/30/20 split on the budget page.
// budget is the monthly limit in dollars; icon is a plain text glyph.
export const CATEGORIES = [
  { id: 'housing',     name: 'Housing',       kind: 'need', budget: 1750, color: '#0e7c66', icon: '⌂' },
  { id: 'groceries',   name: 'Groceries',     kind: 'need', budget: 780,  color: '#3d9970', icon: '🛒' },
  { id: 'utilities',   name: 'Utilities',     kind: 'need', budget: 300,  color: '#e8a13a', icon: '💡' },
  { id: 'transport',   name: 'Transport',     kind: 'need', budget: 360,  color: '#4a7fb5', icon: '🚌' },
  { id: 'health',      name: 'Health',        kind: 'need', budget: 220,  color: '#c0564f', icon: '✚' },
  { id: 'kids',        name: 'Kids & School', kind: 'need', budget: 340,  color: '#7a6fc0', icon: '🎒' },
  { id: 'dining',      name: 'Dining Out',    kind: 'want', budget: 240,  color: '#d97742', icon: '🍕' },
  { id: 'entertainment', name: 'Entertainment', kind: 'want', budget: 180, color: '#b5527f', icon: '🎬' },
  { id: 'shopping',    name: 'Shopping',      kind: 'want', budget: 260,  color: '#5b8c5a', icon: '🛍' },
  { id: 'personal',    name: 'Personal Care', kind: 'want', budget: 110,  color: '#8a7f5c', icon: '✂' },
  { id: 'subscriptions', name: 'Subscriptions', kind: 'want', budget: 75, color: '#54707e', icon: '↻' },
];

// type: 'income' | 'expense' | 'savings'. amount is signed dollars:
// money in is positive, money out is negative.
export const TRANSACTIONS = [
  { id: 1,  date: '2026-11-01', text: 'Rent — Maple Street apartment', category: 'housing', type: 'expense', amount: -1650.00 },
  { id: 2,  date: '2026-11-01', text: 'Renters insurance', category: 'housing', type: 'expense', amount: -23.00 },
  { id: 3,  date: '2026-11-02', text: 'Salary — Maya, Northwind Studio', category: 'income', type: 'income', amount: 4120.00 },
  { id: 4,  date: '2026-11-02', text: 'Greenmart Supermarket', category: 'groceries', type: 'expense', amount: -142.60 },
  { id: 5,  date: '2026-11-02', text: 'Gym — FitHub membership', category: 'health', type: 'expense', amount: -45.00 },
  { id: 6,  date: '2026-11-03', text: 'Fuel — Shell station', category: 'transport', type: 'expense', amount: -52.30 },
  { id: 7,  date: '2026-11-03', text: 'StreamBox subscription', category: 'subscriptions', type: 'expense', amount: -15.99 },
  { id: 8,  date: '2026-11-04', text: 'School lunch account — Leo & Sofia', category: 'kids', type: 'expense', amount: -92.00 },
  { id: 9,  date: '2026-11-05', text: 'Electric bill — CityPower', category: 'utilities', type: 'expense', amount: -118.42 },
  { id: 10, date: '2026-11-05', text: 'Transfer to savings account', category: 'savings', type: 'savings', amount: -900.00 },
  { id: 11, date: '2026-11-06', text: 'Fresh Fields Market', category: 'groceries', type: 'expense', amount: -96.35 },
  { id: 12, date: '2026-11-06', text: 'Pharmacy — MedPlus', category: 'health', type: 'expense', amount: -38.75 },
  { id: 13, date: '2026-11-06', text: 'Music — TuneWave', category: 'subscriptions', type: 'expense', amount: -10.99 },
  { id: 14, date: '2026-11-07', text: 'Luna Pizzeria — family dinner', category: 'dining', type: 'expense', amount: -58.40 },
  { id: 15, date: '2026-11-08', text: 'Metro card top-up', category: 'transport', type: 'expense', amount: -66.00 },
  { id: 16, date: '2026-11-08', text: 'Cinema — Starplex, 4 tickets', category: 'entertainment', type: 'expense', amount: -36.00 },
  { id: 17, date: '2026-11-09', text: 'Greenmart Supermarket', category: 'groceries', type: 'expense', amount: -121.48 },
  { id: 18, date: '2026-11-09', text: 'Clothing — winter jackets for the kids', category: 'shopping', type: 'expense', amount: -89.99 },
  { id: 19, date: '2026-11-10', text: 'Water & sewer bill', category: 'utilities', type: 'expense', amount: -46.18 },
  { id: 20, date: '2026-11-10', text: 'Cloud storage plan', category: 'subscriptions', type: 'expense', amount: -2.99 },
  { id: 21, date: '2026-11-11', text: 'School books & supplies', category: 'kids', type: 'expense', amount: -47.50 },
  { id: 22, date: '2026-11-11', text: 'Coffee — Daily Grind', category: 'dining', type: 'expense', amount: -18.60 },
  { id: 23, date: '2026-11-12', text: 'Freelance illustration — Maya', category: 'income', type: 'income', amount: 240.00 },
  { id: 24, date: '2026-11-12', text: 'Haircut — Maya', category: 'personal', type: 'expense', amount: -42.00 },
  { id: 25, date: '2026-11-13', text: 'Bakery & Dairy Co.', category: 'groceries', type: 'expense', amount: -38.20 },
  { id: 26, date: '2026-11-13', text: 'Dentist copay — Daniel', category: 'health', type: 'expense', amount: -60.00 },
  { id: 27, date: '2026-11-14', text: 'Fuel — Shell station', category: 'transport', type: 'expense', amount: -48.90 },
  { id: 28, date: '2026-11-14', text: 'Soccer club — Leo', category: 'kids', type: 'expense', amount: -75.00 },
  { id: 29, date: '2026-11-15', text: 'Internet — FiberLink', category: 'utilities', type: 'expense', amount: -69.99 },
  { id: 30, date: '2026-11-15', text: 'Sushi Hana — date night', category: 'dining', type: 'expense', amount: -72.85 },
  { id: 31, date: '2026-11-16', text: 'Salary — Daniel, City Clinic', category: 'income', type: 'income', amount: 2820.00 },
  { id: 32, date: '2026-11-16', text: 'Greenmart Supermarket', category: 'groceries', type: 'expense', amount: -154.75 },
  { id: 33, date: '2026-11-17', text: 'Concert tickets — Riverbank Hall', category: 'entertainment', type: 'expense', amount: -88.00 },
  { id: 34, date: '2026-11-18', text: 'Mobile phones — two lines', category: 'utilities', type: 'expense', amount: -84.00 },
  { id: 35, date: '2026-11-18', text: 'Home goods — storage boxes', category: 'shopping', type: 'expense', amount: -54.30 },
  { id: 36, date: '2026-11-19', text: 'Parking — City Center', category: 'transport', type: 'expense', amount: -18.00 },
  { id: 37, date: '2026-11-19', text: 'Toiletries & household basics', category: 'personal', type: 'expense', amount: -28.65 },
  { id: 38, date: '2026-11-20', text: 'Fresh Fields Market', category: 'groceries', type: 'expense', amount: -88.24 },
  { id: 39, date: '2026-11-20', text: 'Board game — Settlers of the Valley', category: 'entertainment', type: 'expense', amount: -24.99 },
  { id: 40, date: '2026-11-21', text: 'Taco Truck Sol', category: 'dining', type: 'expense', amount: -34.20 },
  { id: 41, date: '2026-11-21', text: 'News — The Daily Ledger', category: 'subscriptions', type: 'expense', amount: -8.00 },
  { id: 42, date: '2026-11-22', text: 'Rideshare — airport run', category: 'transport', type: 'expense', amount: -24.60 },
  { id: 43, date: '2026-11-23', text: 'Greenmart Supermarket', category: 'groceries', type: 'expense', amount: -63.90 },
  { id: 44, date: '2026-11-23', text: 'Shoes — Sofia', category: 'shopping', type: 'expense', amount: -72.00 },
  { id: 45, date: '2026-11-24', text: 'Coffee — Daily Grind', category: 'dining', type: 'expense', amount: -12.40 },
];

// Recurring bills for the current cycle. dueDay is the day of the month the
// bill falls due; paid marks the ones already settled this cycle.
export const BILLS = [
  { id: 'rent',     name: 'Rent — Maple Street',        amount: 1650.00, dueDay: 1,  dueLabel: '1 Dec',  category: 'housing',   autopay: true,  paid: false },
  { id: 'electric', name: 'Electric — CityPower',       amount: 118.42,  dueDay: 28, dueLabel: '28 Nov', category: 'utilities', autopay: false, paid: false },
  { id: 'phones',   name: 'Mobile phones — two lines',  amount: 84.00,   dueDay: 30, dueLabel: '30 Nov', category: 'utilities', autopay: false, paid: false },
  { id: 'gym',      name: 'Gym — FitHub',               amount: 45.00,   dueDay: 2,  dueLabel: '2 Dec',  category: 'health',    autopay: false, paid: false },
  { id: 'internet', name: 'Internet — FiberLink',       amount: 69.99,   dueDay: 3,  dueLabel: '3 Dec',  category: 'utilities', autopay: true,  paid: false },
  { id: 'stream',   name: 'StreamBox',                  amount: 15.99,   dueDay: 3,  dueLabel: '3 Dec',  category: 'subscriptions', autopay: true, paid: false },
  { id: 'lunch',    name: 'School lunch top-up',        amount: 92.00,   dueDay: 4,  dueLabel: '4 Dec',  category: 'kids',      autopay: false, paid: false },
  { id: 'carins',   name: 'Car insurance — SafeRoad',   amount: 142.50,  dueDay: 5,  dueLabel: '5 Dec',  category: 'transport', autopay: true,  paid: false },
  { id: 'water',    name: 'Water & sewer',              amount: 46.18,   dueDay: 8,  dueLabel: '8 Dec',  category: 'utilities', autopay: false, paid: false },
];

export const GOALS = [
  { id: 'emergency', name: 'Emergency Fund', detail: 'A cushion for a job loss or a big repair, kept in a high-yield savings account.', target: 15000, saved: 9640, monthly: 400, color: '#0e7c66', icon: '🛟' },
  { id: 'lisbon',    name: 'Lisbon Family Trip', detail: 'Flights and a week in Lisbon for four, June 2027.', target: 3200, saved: 1875, monthly: 150, color: '#4a7fb5', icon: '✈' },
  { id: 'car',       name: 'New Car Fund', detail: 'Replacing the 2016 hatchback before the next big repair bill lands.', target: 8500, saved: 2340, monthly: 250, color: '#e8a13a', icon: '🚗' },
  { id: 'christmas', name: 'Christmas Gifts', detail: 'Presents for the kids, grandparents and the school exchange.', target: 900, saved: 615, monthly: 100, color: '#c0564f', icon: '🎁' },
];

// Six months of household cash flow for the dashboard chart.
export const CASHFLOW = [
  { month: 'Jun', income: 6940, expenses: 5120 },
  { month: 'Jul', income: 6940, expenses: 5485 },
  { month: 'Aug', income: 7180, expenses: 5730 },
  { month: 'Sep', income: 6940, expenses: 5265 },
  { month: 'Oct', income: 7180, expenses: 5540 },
  { month: 'Nov', income: 7180, expenses: 3936 },
];
