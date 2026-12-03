import type { Deal, DealStatus } from "@/lib/types";

const STORAGE_KEY = "iescrow-deals-v4";

export const starterDeals: Deal[] = [];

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
