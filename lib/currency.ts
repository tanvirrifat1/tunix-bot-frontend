/** Formats an amount in Bangladeshi Taka, e.g. 125000 -> "৳1,25,000". */
export function formatPrice(amount: number): string {
  return `৳${amount.toLocaleString('en-IN')}`;
}
