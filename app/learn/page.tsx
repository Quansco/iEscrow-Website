import Link from "next/link";
import EscrowGame from "./escrow-game";

export const metadata = {
  title: "Learn about escrow | iEscrow",
  description: "A short educational game about setting clear expectations in a buyer-seller agreement."
};

export default function LearnPage() {
  return <div className="learn-page container"><Link className="text-link learn-back" href="/">← Back to iEscrow home</Link><header className="learn-header"><span className="eyebrow">Learn by playing</span><h1>How can a clear agreement help?</h1><p>Try this quick scenario game. Choose the most helpful next step as a buyer and seller plan, complete, and review a project together.</p></header><EscrowGame /><aside className="learn-safety"><strong>Important:</strong> This is a general learning activity, not legal or financial advice. iEscrow is currently a prototype for documenting agreement details; no real escrow, payment processing, or fund protection is provided.</aside></div>;
}
