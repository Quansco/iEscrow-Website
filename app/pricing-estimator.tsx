"use client";

import { useState } from "react";

function estimateFee(amount: number): { fee: number | null; rate: string } {
  if (amount < 100) return { fee: null, rate: "Below illustrative range" };
  if (amount <= 500) return { fee: amount * 0.03, rate: "3% illustrative example" };
  if (amount <= 2000) return { fee: amount * 0.025, rate: "2.5% illustrative example" };
  if (amount <= 10000) return { fee: amount * 0.02, rate: "2% illustrative example" };
  return { fee: null, rate: "Above GH₵10,000: to be discussed" };
}

export default function PricingEstimator() {
  const [amount, setAmount] = useState("500");
  const numericAmount = Number(amount);
  const estimate = estimateFee(Number.isFinite(numericAmount) ? numericAmount : 0);
  const formattedFee = estimate.fee === null ? null : new Intl.NumberFormat("en-GH", { style: "currency", currency: "GHS", minimumFractionDigits: 2 }).format(estimate.fee);

  return <section className="estimator-card" aria-labelledby="estimator-title"><span className="eyebrow">Illustrative only · not a live fee</span><h3 id="estimator-title">Explore a sample fee</h3><label htmlFor="sample-amount">Example transaction value (GH₵)</label><input id="sample-amount" type="number" min="0" step="1" inputMode="decimal" value={amount} onChange={(event) => setAmount(event.target.value)} /><div className="estimator-result" aria-live="polite"><span>{estimate.rate}</span><strong>{formattedFee ?? "Not estimated"}</strong></div><p>This calculator shows a discussion example only. iEscrow does not currently accept transactions or charge fees.</p></section>;
}
