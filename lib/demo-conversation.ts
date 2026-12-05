export type DemoMessage = {
  id: string;
  dealId: string;
  sender: "Buyer" | "Seller";
  text: string;
  createdAt: string;
};

export type DemoConcern = {
  id: string;
  dealId: string;
  dealTitle: string;
  raisedBy: "Buyer" | "Seller";
  details: string;
  status: "OPEN" | "REVIEWED";
  createdAt: string;
};

const MESSAGES_KEY = "iescrow-demo-messages-v1";
const CONCERNS_KEY = "iescrow-demo-concerns-v1";

function readJson<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const value = window.localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function readMessages(dealId: string): DemoMessage[] {
  return readJson<DemoMessage[]>(MESSAGES_KEY, []).filter((message) => message.dealId === dealId);
}

export function addMessage(message: DemoMessage): DemoMessage[] {
  const messages = readJson<DemoMessage[]>(MESSAGES_KEY, []);
  const updated = [...messages, message];
  if (typeof window !== "undefined") window.localStorage.setItem(MESSAGES_KEY, JSON.stringify(updated));
  return updated.filter((item) => item.dealId === message.dealId);
}

export function readConcerns(): DemoConcern[] {
  return readJson<DemoConcern[]>(CONCERNS_KEY, []);
}

export function addConcern(concern: DemoConcern): DemoConcern[] {
  const concerns = [concern, ...readConcerns()];
  if (typeof window !== "undefined") window.localStorage.setItem(CONCERNS_KEY, JSON.stringify(concerns));
  return concerns;
}

export function markConcernReviewed(id: string): DemoConcern[] {
  const concerns = readConcerns().map((concern) => concern.id === id ? { ...concern, status: "REVIEWED" as const } : concern);
  if (typeof window !== "undefined") window.localStorage.setItem(CONCERNS_KEY, JSON.stringify(concerns));
  return concerns;
}
