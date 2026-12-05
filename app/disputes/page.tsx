"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { readDeals } from "@/lib/demo-store";
import { markConcernReviewed, readConcerns } from "@/lib/demo-conversation";
import type { DemoConcern } from "@/lib/demo-conversation";
import type { Deal } from "@/lib/types";
import { formatMoney, statusLabels } from "@/lib/types";

export default function DisputesPage() {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [concerns, setConcerns] = useState<DemoConcern[]>([]);
  useEffect(() => {
    setDeals(readDeals());
    setConcerns(readConcerns());
  }, []);

  function reviewConcern(id: string) {
    setConcerns(markConcernReviewed(id));
  }

  return <div className="container page-wrap"><span className="eyebrow">Moderator demo</span><h1 className="page-title">Disputes and concerns</h1><p className="page-subtitle">Review demo reports and keep the conversation focused on the written agreement.</p>
    <div className="notice">Front-end simulation only. This queue is stored in this browser, is not shared with real users, and does not provide legal mediation or decide who is entitled to money.</div>
    <section className="card moderator-card"><div className="moderator-heading"><div><h2>Concern reports</h2><p className="muted">Demo moderator view · no identity or owner access controls</p></div><span className="pill">{concerns.filter((item) => item.status === "OPEN").length} open</span></div>
      {concerns.length ? <div className="moderator-list">{concerns.map((item) => <article className="moderator-item" key={item.id}><div className="moderator-item-top"><div><strong>{item.dealTitle}</strong><span>Raised by demo {item.raisedBy} · {new Date(item.createdAt).toLocaleString()}</span></div><span className={`pill ${item.status === "OPEN" ? "status-DISPUTED" : "status-COMPLETED"}`}>{item.status === "OPEN" ? "Needs review" : "Reviewed"}</span></div><p>{item.details}</p><div className="moderator-actions"><Link className="text-link" href={`/deals/${item.dealId}`}>Open agreement conversation →</Link>{item.status === "OPEN" && <button className="button button-quiet" type="button" onClick={() => reviewConcern(item.id)}>Mark reviewed</button>}</div></article>)}</div> : <div className="empty-state"><h3>No demo concerns yet</h3><p>Open a locally saved agreement, choose “Raise a concern,” and submit a sample report to see it here.</p><Link className="text-link" href="/dashboard">Go to the demo dashboard →</Link></div>}
    </section>
    <section className="card moderator-card"><div className="moderator-heading"><div><h2>Agreements flagged for discussion</h2><p className="muted">Local demo agreements currently marked disputed</p></div></div>
      {deals.filter((deal) => deal.status === "DISPUTED").length ? <div className="dispute-grid">{deals.filter((deal) => deal.status === "DISPUTED").map((deal) => <article className="case-card" key={deal.id}><span className={`pill status-${deal.status}`}>{statusLabels[deal.status]}</span><h3>{deal.title}</h3><p>{deal.buyerName} and {deal.sellerName} · {formatMoney(deal.amountMinor, deal.currency)}</p><Link className="text-link" href={`/deals/${deal.id}`}>Review demo agreement →</Link></article>)}</div> : <p className="muted">No agreements have been flagged using the demo status controls.</p>}
    </section>
    <section className="card moderator-card"><h2>What this prototype does not do</h2><p className="muted">There is no real-time chat, cross-device message delivery, moderator authentication, secure case management, or payment/fund handling. Do not enter sensitive information or use this as a real dispute service.</p></section>
  </div>;
}
