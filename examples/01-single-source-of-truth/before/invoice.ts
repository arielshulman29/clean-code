// Printed on the invoice the user gets by email.
// ...and nobody remembered this one.
export function invoiceTotal(price: number): number {
  const vat = price * 0.17;
  return Math.round((price + vat) * 100) / 100;
}
