"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { readDeals, updateDealStatus } from "@/lib/demo-store";
import type { Deal, DealStatus } from "@/lib/types";
import { formatMoney, statusLabels } from "@/lib/types";
import DealConversation from "./conversation";

export default function DealDetailsPage() {
  const params = useParams<{ id: string }>();
  const [deal, setDeal] = useState<Deal | null>(null);

  useEffect(() => setDeal(readDeals().find((item) => item.id === params.id) ?? null), [params.id]);

  function changeStatus(status: DealStatus) {
    const updated = updateDealStatus(params.id, status).find((item) => item.id === params.id);
    if (updated) setDeal(updated);
  }

  if (!deal) return <div className="container page-wrap"><Link className="text-link" href="/dashboard">← Dashboard</Link><div className="empty-state"><h3>Agreement not found</h3><p>This demo agreement may not exist in this browser. Create one to try the local prototype.</p><Link className="button" href="/deals/new">Create a demo agreement</Link></div></div>;

  return <div className="container page-wrap">
    <div style={{ marginBottom: 25 }}><Link className="text-link" href="/dashboard">← Back to dashboard</Link><div className="deal-heading" style={{ marginTop: 20 }}><div><span className="eyebrow">Agreement · demo only</span><h1 className="page-title">{deal.title}</h1><p className="page-subtitle">{deal.buyerName} and {deal.sellerName}</p></div><span className={`pill status-${deal.status}`}>{statusLabels[deal.status]}</span></div></div>
    <div className="detail-grid"><div>
      <section className="card"><div className="eyebrow">Agreed amount · demo only</div><div className="deal-amount" style={{ marginTop: 7 }}>{formatMoney(deal.amountMinor, deal.currency)}</div><p className="muted">This amount is displayed for agreement context only. iEscrow does not collect or hold funds.</p></section>
      <section className="card detail-card"><h2>Scope and terms</h2><p>{deal.description}</p></section>
      <section className="card detail-card"><h2>Activity</h2><div className="timeline"><div className="timeline-item"><span className="timeline-dot">✓</span><div><strong>Agreement created</strong><p>Created in this browser demo on {new Date(deal.createdAt).toLocaleDateString()}.</p></div></div><div className="timeline-item"><span className="timeline-dot">2</span><div><strong>{statusLabels[deal.status]}</strong><p>Current demo status. No invitation or payment was sent.</p></div></div></div></section>
      <DealConversation deal={deal} />
    </div><aside><section className="info-card"><h3>Demo controls</h3><p>These controls only update sample data in your browser. They do not send messages or move funds.</p><div className="action-list">{(["AWAITING_SELLER", "IN_PROGRESS", "DELIVERED", "DISPUTED", "COMPLETED"] as DealStatus[]).map((status) => <button key={status} className="button button-quiet" type="button" onClick={() => changeStatus(status)}>{status === "DISPUTED" ? "Flag agreement as disputed" : `Set: ${statusLabels[status]}`}</button>)}</div><Link className="text-link" href="/disputes" style={{ display: "inline-block", marginTop: 15 }}>Open demo moderator queue →</Link></section></aside></div>
  </div>;
}
