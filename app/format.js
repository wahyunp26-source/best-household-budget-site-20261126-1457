// format.js — money, date and percent formatting used by every view.

const moneyFmt = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const moneyShortFmt = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

// $1,234.56 — full precision, for tables and totals.
export function money(value) {
  return moneyFmt.format(value);
}

// $1,235 — rounded, for cards and chart labels.
export function moneyShort(value) {
  return moneyShortFmt.format(Math.round(value));
}

// +$240.00 / −$58.40 — signed, for the transaction ledger.
export function moneySigned(value) {
  const sign = value < 0 ? '−' : '+';
  return sign + moneyFmt.format(Math.abs(value));
}

// 45.2% — one decimal place.
export function percent(part, whole) {
  if (!whole) return '0%';
  return (Math.round((part / whole) * 1000) / 10).toFixed(1).replace(/\.0$/, '') + '%';
}

// '2026-11-05' -> '5 Nov'
export function dateShort(iso) {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const parts = iso.split('-');
  return Number(parts[2]) + ' ' + months[Number(parts[1]) - 1];
}
