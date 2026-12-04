import { getCurrencySymbol } from './currencySymbol.ts';

/** Display-only money string: `€2,017.81`, `¥1,000`, `-$5.00`. Always en-US grouping so the `.` split in CurrencyFigureAmount holds. */
export function formatCurrency(amount: number, currency: string, fractionDigits?: number): string {
  let digits = 2;
  try {
    digits = new Intl.NumberFormat('en-US', { style: 'currency', currency }).resolvedOptions().maximumFractionDigits ?? 2;
  } catch {
    // unknown currency code: keep 2 decimals
  }
  digits = fractionDigits ?? digits;
  const num = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(Math.abs(amount));
  const sign = amount < 0 && /[1-9]/.test(num) ? '-' : '';
  return `${sign}${getCurrencySymbol(currency)}${num}`;
}

/** Split `€1,234.56` → main `€1,234` + decimals `.56` for typographic hierarchy. */
export function splitCurrencyForDisplay(formatted: string): {
  main: string;
  decimals: string | null;
} {
  const dot = formatted.lastIndexOf('.');
  if (dot === -1) return { main: formatted, decimals: null };
  return {
    main: formatted.slice(0, dot),
    decimals: formatted.slice(dot),
  };
}
