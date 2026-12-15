// The one place that knows what VAT is and how a total is calculated.
export const VAT_RATE = 0.18;

export function priceWithVat(price: number): number {
  return Math.round(price * (1 + VAT_RATE) * 100) / 100;
}
