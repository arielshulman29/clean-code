import { priceWithVat } from "./shared/pricing";

// Course cards on the catalog page show the full price, VAT included.
export type CourseCardProps = {
  title: string;
  price: number;
};

export function coursePriceLabel(price: number): string {
  return `₪${priceWithVat(price).toFixed(2)}`;
}
