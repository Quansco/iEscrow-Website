"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { addDeal } from "@/lib/demo-store";
import { getCurrencyOptions } from "@/lib/currencies";
import { currencyFractionDigits } from "@/lib/types";
import type { Deal } from "@/lib/types";

function normalizeGhanaPhone(phone: string) {
  const compact = phone.trim().replace(/[\s()-]/g, "");
  if (compact.startsWith("0")) return `+233${compact.slice(1)}`;
  return compact;
}

export default function NewDealPage() {
  const router = useRouter();
  const currencies = getCurrencyOptions();
  const [currency, setCurrency] = useState("GHS");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const form = new FormData(event.currentTarget);
    const title = String(form.get("title") ?? "").trim();
    const description = String(form.get("description") ?? "").trim();
    const buyerName = String(form.get("buyerName") ?? "").trim();
    const sellerName = String(form.get("sellerName") ?? "").trim();
    const sellerEmail = String(form.get("sellerEmail") ?? "").trim();
    const sellerPhone = normalizeGhanaPhone(String(form.get("sellerPhone") ?? ""));
    const amount = Number(form.get("amount"));
    const supportedCodes = new Set(currencies.map((item) => item.code));

    if (!title || !description || !buyerName || !sellerName || !sellerEmail || !sellerPhone || !Number.isFinite(amount) || amount <= 0) {
      setError("Complete all fields and enter a valid amount greater than zero.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sellerEmail)) {
      setError("Enter a valid seller email address.");
      return;
    }
    if (!/^\+233\d{9}$/.test(sellerPhone)) {
      setError("Enter a valid Ghana phone number, such as 024 123 4567 or +233 24 123 4567.");
      return;
    }
    if (!supportedCodes.has(currency)) {
      setError("Choose a supported currency from the list.");
      return;
    }

    setBusy(true);
    const digits = currencyFractionDigits(currency);
    const deal: Deal = {
      id: `demo-${Date.now()}`,
      title,
      description,
      buyerName,
      sellerName,
      sellerEmail,
      sellerPhone,
      amountMinor: Math.round(amount * 10 ** digits),
      currency,
      status: "AWAITING_SELLER",
      createdAt: new Date().toISOString()
    };
    addDeal(deal);
    router.push(`/deals/${deal.id}`);
  }

  return <div className="container page-wrap">
    <div style={{ marginBottom: 26 }}><Link className="text-link" href="/dashboard">← Back to dashboard</Link><span className="eyebrow" style={{ display: "block", marginTop: 22 }}>New agreement</span><h1 className="page-title">Create a deal</h1><p className="page-subtitle">Write down the essentials so both sides know what to expect.</p></div>
    <div className="form-layout"><form className="form-card" onSubmit={handleSubmit}>
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="field"><label htmlFor="title">Agreement title</label><input id="title" name="title" required maxLength={100} placeholder="e.g. Website redesign" /></div>
      <div className="field"><label htmlFor="description">Scope and terms</label><textarea id="description" name="description" required maxLength={2000} placeholder="Describe the work or item, deliverables, and any important expectations." /><div className="field-help">Be specific about what counts as complete.</div></div>
      <div className="form-grid"><div className="field"><label htmlFor="buyerName">Buyer name</label><input id="buyerName" name="buyerName" required maxLength={100} placeholder="Name or business" /></div><div className="field"><label htmlFor="sellerName">Seller name</label><input id="sellerName" name="sellerName" required maxLength={100} placeholder="Name or business" /></div></div>
      <div className="form-grid"><div className="field"><label htmlFor="sellerEmail">Seller email</label><input id="sellerEmail" name="sellerEmail" type="email" autoComplete="email" required maxLength={254} placeholder="seller@example.com" /></div><div className="field"><label htmlFor="sellerPhone">Seller phone number</label><input id="sellerPhone" name="sellerPhone" type="tel" autoComplete="tel" required maxLength={20} placeholder="024 123 4567" /><div className="field-help">Ghana number for now, e.g. 024 123 4567 or +233 24 123 4567.</div></div></div>
      <div className="form-grid"><div className="field"><label htmlFor="amount">Agreed amount</label><input id="amount" name="amount" type="number" min="0.01" max="100000000" step="any" required placeholder="0.00" /><div className="field-help">For agreement display only; no money is collected.</div></div><div className="field"><label htmlFor="currency">Deal currency</label><select id="currency" name="currency" value={currency} onChange={(event) => setCurrency(event.target.value)}>{currencies.map((item) => <option key={item.code} value={item.code}>{item.code} — {item.name}</option>)}</select><div className="field-help">Ghana cedi (GHS) is selected by default.</div></div></div>
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}><button className="button" disabled={busy} type="submit">{busy ? "Creating…" : "Create agreement →"}</button><Link className="button button-secondary" href="/dashboard">Cancel</Link></div>
    </form><aside className="info-card"><h3>What happens next?</h3><ul><li>The agreement is saved in this browser for now.</li><li>You can review the details and use the status controls.</li><li>No invitation is sent to the seller.</li><li>Nothing here collects or holds funds.</li></ul></aside></div>
  </div>;
}
