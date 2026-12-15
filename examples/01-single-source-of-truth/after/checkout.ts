import { priceWithVat } from "./shared/pricing";

export function checkoutTotal(price: number): number {
  return priceWithVat(price);
}
