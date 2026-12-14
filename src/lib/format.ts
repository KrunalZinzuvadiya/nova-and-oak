import { brand, type CurrencyConfig } from "@/config/brand";

const formatters = new Map<string, Intl.NumberFormat>();

function getFormatter(currency: CurrencyConfig, compact: boolean) {
  const key = `${currency.code}-${currency.locale}-${compact}`;
  let f = formatters.get(key);
  if (!f) {
    f = new Intl.NumberFormat(currency.locale, {
      style: "currency",
      currency: currency.code,
      maximumFractionDigits: compact ? 1 : currency.rate === 1 ? 0 : 2,
      minimumFractionDigits: 0,
      notation: compact ? "compact" : "standard",
    });
    formatters.set(key, f);
  }
  return f;
}

/** Convert a catalogue amount (stored in INR) into the active currency. */
export function convert(amount: number, currency: CurrencyConfig = brand.currency) {
  return amount * currency.rate;
}

/** The single money formatter used across the site. */
export function formatPrice(
  amount: number,
  { compact = false, currency = brand.currency }: { compact?: boolean; currency?: CurrencyConfig } = {},
) {
  return getFormatter(currency, compact).format(convert(amount, currency));
}

export function discountPercent(price: number, compareAt?: number) {
  if (!compareAt || compareAt <= price) return 0;
  return Math.round(((compareAt - price) / compareAt) * 100);
}

export function formatDate(date: string | Date, opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "short", year: "numeric" }) {
  return new Intl.DateTimeFormat("en-IN", opts).format(typeof date === "string" ? new Date(date) : date);
}
