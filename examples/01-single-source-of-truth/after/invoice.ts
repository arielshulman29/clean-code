import { priceWithVat } from "./shared/pricing";

export function invoiceTotal(price: number): number {
  return priceWithVat(price);
}
