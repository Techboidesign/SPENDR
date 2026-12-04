/** Run: node scripts/test-format-currency.mjs (Node 22+ strips TS types). */
import assert from 'node:assert/strict';
import { formatCurrency, splitCurrencyForDisplay } from '../src/app/utils/formatCurrency.ts';

const cases = [
  [2017.81, 'EUR', '€2,017.81'],
  [0, 'EUR', '€0.00'],
  [1000, 'JPY', '¥1,000'],
  [1234567.5, 'USD', '$1,234,567.50'],
  [-5, 'GBP', '-£5.00'],
  [-0.001, 'EUR', '€0.00'],
  [1500, 'CHF', 'CHF 1,500.00'],
  [12.5, 'CAD', 'C$12.50'],
];
for (const [amount, cur, want] of cases) assert.equal(formatCurrency(amount, cur), want);

// splitCurrencyForDisplay round-trip
for (const [amount, cur] of cases) {
  const s = formatCurrency(amount, cur);
  const { main, decimals } = splitCurrencyForDisplay(s);
  assert.equal(main + (decimals ?? ''), s);
}
assert.deepEqual(splitCurrencyForDisplay('€2,017.81'), { main: '€2,017', decimals: '.81' });
assert.deepEqual(splitCurrencyForDisplay('¥1,000'), { main: '¥1,000', decimals: null });
console.log('format-currency OK');
