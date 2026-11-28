import type { Deal, DealStatus } from "@/lib/types";

// v3 starts fresh demo data for seller email + phone and multi-currency support.
const STORAGE_KEY = "iescrow-demo-deals-v3";

export const starterDeals: Deal[] = [
  {
    id: "demo-1001",
    title: "Brand identity design",
    description: "Logo, color palette, and a one-page brand guide for a small business.",
    buyerName: "Jordan Lee",
    sellerName: "Avery Studio",
    sellerEmail: "avery@example.test",
    sellerPhone: "+233 20 000 0001",
    amountMinor: 85000,
    currency: "GHS",
    status: "IN_PROGRESS",
    createdAt: "2026-11-12T10:00:00.000Z"
  },
  {
    id: "demo-1002",
    title: "Laptop sale",
    description: "Used laptop, inspected and shipped with tracking.",
    buyerName: "Jordan Lee",
    sellerName: "Morgan Reed",
    sellerEmail: "morgan@example.test",
    sellerPhone: "+233 24 000 0002",
    amountMinor: 120000,
    currency: "GHS",
    status: "DELIVERED",
    createdAt: "2026-11-10T10:00:00.000Z"
  },
  {
    id: "demo-1003",
    title: "Website copywriting",
    description: "Homepage and three product descriptions.",
    buyerName: "Jordan Lee",
    sellerName: "Taylor Writes",
    sellerEmail: "taylor@example.test",
    sellerPhone: "+233 55 000 0003",
    amountMinor: 32000,
    currency: "GHS",
    status: "AWAITING_SELLER",
    createdAt: "2026-11-08T10:00:00.000Z"
  }
];

export function readDeals(): Deal[] {
  if (typeof window === "undefined") return starterDeals;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved ? (JSON.parse(saved) as Deal[]) : starterDeals;
  } catch {
    return starterDeals;
  }
}

export function saveDeals(deals: Deal[]) {
  if (typeof window !== "undefined") window.localStorage.setItem(STORAGE_KEY, JSON.stringify(deals));
}

export function addDeal(deal: Deal) {
  const deals = [deal, ...readDeals()];
  saveDeals(deals);
  return deals;
}

export function updateDealStatus(id: string, status: DealStatus) {
  const deals = readDeals().map((deal) => (deal.id === id ? { ...deal, status } : deal));
  saveDeals(deals);
  return deals;
}
