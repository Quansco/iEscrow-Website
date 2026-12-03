export type DealStatus =
  | "AWAITING_SELLER"
  | "AWAITING_PAYMENT"
  | "IN_PROGRESS"
  | "DELIVERED"
  | "DISPUTED"
  | "COMPLETED"
  | "CANCELLED";

export type Deal = {
  id: string;
  title: string;
  description: string;
  buyerName: string;
  sellerName: string;
  sellerEmail: string;
  sellerPhone: string;
  amountMinor: number;
  currency: string;
  status: DealStatus;
  createdAt: string;
};

export const statusLabels: Record<DealStatus, string> = {
  AWAITING_SELLER: "Awaiting seller",
  AWAITING_PAYMENT: "Awaiting payment",
  IN_PROGRESS: "In progress",
  DELIVERED: "Delivered",
  DISPUTED: "Disputed",
  COMPLETED: "Completed",
  CANCELLED: "Cancelled"
};

export function currencyFractionDigits(currency: string): number {
  return new Intl.NumberFormat("en", { style: "currency", currency })
    .resolvedOptions()
    .maximumFractionDigits ?? 2;
}

export function formatMoney(amountMinor: number, currency = "GHS") {
  const digits = currencyFractionDigits(currency);
  return new Intl.NumberFormat("en-GH", {
    style: "currency",
    currency,
    maximumFractionDigits: digits
  }).format(amountMinor / 10 ** digits);
}
