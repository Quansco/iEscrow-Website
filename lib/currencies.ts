// List of currency codes supported by the browser's Intl implementation (ISO 4217).
// GHS is explicitly included as the business's home currency.
const FALLBACK_CURRENCIES = ["GHS", "USD", "EUR", "GBP", "NGN", "ZAR", "KES", "CAD", "AUD", "JPY", "INR", "CNY"];

export function getCurrencyOptions() {
  const displayNames = new Intl.DisplayNames(["en"], { type: "currency" });
  const codes = typeof Intl.supportedValuesOf === "function"
    ? [...new Set(["GHS", ...Intl.supportedValuesOf("currency")])]
    : FALLBACK_CURRENCIES;

  return codes
    .map((code) => ({ code, name: displayNames.of(code) ?? code }))
    .sort((a, b) => a.code === "GHS" ? -1 : b.code === "GHS" ? 1 : a.code.localeCompare(b.code));
}
