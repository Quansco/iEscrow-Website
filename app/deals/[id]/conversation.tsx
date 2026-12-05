"use client";

import { FormEvent, useEffect, useState } from "react";
import { addConcern, addMessage, readMessages } from "@/lib/demo-conversation";
import type { Deal } from "@/lib/types";
import type { DemoConcern, DemoMessage } from "@/lib/demo-conversation";

export default function DealConversation({ deal }: { deal: Deal }) {
  const [sender, setSender] = useState<"Buyer" | "Seller">("Buyer");
  const [messages, setMessages] = useState<DemoMessage[]>([]);
  const [notice, setNotice] = useState("");
  const [concern, setConcern] = useState("");
  const [showConcernForm, setShowConcernForm] = useState(false);

  useEffect(() => setMessages(readMessages(deal.id)), [deal.id]);

  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const text = String(new FormData(form).get("message") ?? "").trim();
    if (!text) return;
    setMessages(addMessage({ id: crypto.randomUUID(), dealId: deal.id, sender, text, createdAt: new Date().toISOString() }));
    form.reset();
    setNotice("Demo message saved in this browser only.");
  }

  function submitConcern(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const details = concern.trim();
    if (!details) return;
    const item: DemoConcern = { id: crypto.randomUUID(), dealId: deal.id, dealTitle: deal.title, raisedBy: sender, details, status: "OPEN", createdAt: new Date().toISOString() };
    addConcern(item);
    setConcern("");
    setShowConcernForm(false);
    setNotice("Demo concern added to the local moderator queue on this browser.");
  }

  return <section className="card conversation-card" aria-labelledby="conversation-title">
    <div className="conversation-heading"><div><span className="eyebrow">Agreement workspace</span><h2 id="conversation-title">Buyer &amp; seller conversation</h2><p>Keep project updates and questions with this agreement.</p></div><label className="role-picker">Demo view<select value={sender} onChange={(event) => setSender(event.target.value as "Buyer" | "Seller")}><option>Buyer</option><option>Seller</option></select></label></div>
    <div className="conversation-warning">Demo only: messages are stored in this browser and are not private, synchronized, or sent to the other party.</div>
    <div className="message-list" aria-live="polite">{messages.length === 0 ? <p className="message-empty">No demo messages yet. Start with a project update or question.</p> : messages.map((message) => <article className={`message-bubble ${message.sender === sender ? "message-own" : ""}`} key={message.id}><div className="message-meta"><strong>{message.sender}</strong><time>{new Date(message.createdAt).toLocaleString()}</time></div><p>{message.text}</p></article>)}</div>
    <form className="message-form" onSubmit={sendMessage}><label className="sr-only" htmlFor={`message-${deal.id}`}>Write a message</label><textarea id={`message-${deal.id}`} name="message" required maxLength={1000} placeholder={`Write a project update as the ${sender.toLowerCase()}…`} /><button className="button" type="submit">Send demo message</button></form>
    <div className="concern-actions"><button className="button button-secondary" type="button" onClick={() => setShowConcernForm((value) => !value)}>Raise a concern</button>{notice && <span role="status">{notice}</span>}</div>
    {showConcernForm && <form className="concern-form" onSubmit={submitConcern}><label htmlFor={`concern-${deal.id}`}>Describe the concern for the demo moderator</label><textarea id={`concern-${deal.id}`} value={concern} onChange={(event) => setConcern(event.target.value)} required maxLength={1000} placeholder="Briefly describe what needs attention…" /><button className="button" type="submit">Submit demo concern</button></form>}
    <p className="game-disclaimer">The role selector and moderator queue are simulations, not identity verification or a secure dispute-resolution service.</p>
  </section>;
}
