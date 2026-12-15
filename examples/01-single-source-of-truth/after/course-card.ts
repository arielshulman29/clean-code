// Course cards on the catalog page show the full price, VAT included.
const VAT = 0.18;

export type CourseCardProps = {
  title: string;
  price: number;
};

export function coursePriceLabel(price: number): string {
  return `₪${(price * (1 + VAT)).toFixed(2)}`;
}
