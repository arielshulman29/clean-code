// Shown to the user on the checkout page.
// Israeli VAT went from 17% to 18% in January 2025. Someone updated this file...
export function checkoutTotal(price: number): number {
  return Math.round(price * 1.18 * 100) / 100;
}
