/** Number and money formatting helpers. Locale defaults to the browser's. */

export function formatCurrency(amount: number, currency = "TRY", locale?: string, maximumFractionDigits = 0) {
  return new Intl.NumberFormat(locale ?? (currency === "TRY" ? "tr-TR" : undefined), {
    style: "currency",
    currency,
    maximumFractionDigits,
  }).format(amount);
}

export function formatNumber(value: number, locale?: string) {
  return new Intl.NumberFormat(locale).format(value);
}

/** 12.345 -> "+12.3%" */
export function formatPercentage(rate: number, digits = 1) {
  return `${rate > 0 ? "+" : ""}${rate.toFixed(digits)}%`;
}

export function formatCompact(value: number, locale?: string) {
  return new Intl.NumberFormat(locale, { notation: "compact", maximumFractionDigits: 1 }).format(value);
}
