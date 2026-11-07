const CURRENCY_CODES: Record<string, string> = {
  $: "USD",
  "S/": "PEN",
  "€": "EUR",
};

export function formatPrice(price: number, currency?: string): string {
  const symbol = currency ?? "$";
  const formatted = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: Number.isInteger(price) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(price);

  return `${symbol}${formatted}`;
}

export function priceCode(currency?: string): string {
  const symbol = currency ?? "$";
  return CURRENCY_CODES[symbol] ?? symbol;
}
