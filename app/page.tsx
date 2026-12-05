import Link from "next/link";

const walkthrough = [
  { number: "01", title: "Agree before starting", description: "The buyer and seller write down the work or item, amount, timeline, and what counts as completion." },
  { number: "02", title: "Keep progress visible", description: "Both sides can refer to the same agreement and keep milestone updates and delivery notes together." },
  { number: "03", title: "Review and resolve", description: "The buyer reviews the delivery against the agreed terms. If there is a concern, document it and discuss the next step." }
];

export default function HomePage() {
  return (
    <div className="home-page">
      <section className="welcome-hero">
        <div className="welcome-copy">
          <span className="eyebrow">A warm welcome to iEscrow</span>
          <h1>Better deals begin with <em>clear agreements.</em></h1>
          <p className="welcome-lede">iEscrow is a simple workspace for buyers and sellers to write down what they agreed, follow progress, and keep important updates in one place.</p>
          <div className="welcome-actions">
            <Link className="button" href="/deals/new">Create an agreement <span aria-hidden="true">→</span></Link>
            <Link className="button button-secondary" href="#how-it-works">See how it works</Link>
          </div>
          <p className="prototype-note"><strong>Prototype notice:</strong> iEscrow currently helps organize agreement details only. It does not collect, hold, protect, or transfer money.</p>
        </div>
        <div className="welcome-visual" aria-label="Illustration of two people planning a project together">
          <img className="welcome-photo" src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85" alt="Small business team collaborating around a table" />
          <div className="visual-caption"><span className="caption-icon" aria-hidden="true">✓</span><div><strong>One shared understanding</strong><span>Terms · progress · delivery notes</span></div></div>
          <div className="visual-tag">Buyer + seller, working together</div>
        </div>
      </section>

      <section className="trust-strip" aria-label="What iEscrow helps with">
        <span><b>01</b> Agree on the details</span><span><b>02</b> Track the progress</span><span><b>03</b> Keep a clear record</span>
      </section>

      <section className="section section-tint" id="how-it-works">
        <div className="container">
          <div className="section-heading home-section-heading"><span className="eyebrow">A clearer way to work together</span><h2>From first conversation to finished work</h2><p>iEscrow gives both sides a simple place to record the plan and stay aligned through the work.</p></div>
          <div className="walkthrough-grid">{walkthrough.map((item) => <article className="walkthrough-card" key={item.number}><span className="walkthrough-number">{item.number}</span><h3>{item.title}</h3><p>{item.description}</p></article>)}</div>
        </div>
      </section>

      <section className="section">
        <div className="container purpose-layout">
          <div className="purpose-image-wrap"><img src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1000&q=85" alt="Business partners discussing a project plan" /><span className="image-label">Clear expectations make collaboration easier</span></div>
          <div className="purpose-copy"><span className="eyebrow">Why iEscrow?</span><h2>Less confusion. More confidence in the conversation.</h2><p>When expectations are written down, buyers and sellers have a shared reference for scope, timing, agreed amount, and delivery. iEscrow is being built to make that process easier to follow.</p><ul className="benefit-list"><li><span aria-hidden="true">✓</span> Set expectations before work begins</li><li><span aria-hidden="true">✓</span> Keep milestone updates connected to the agreement</li><li><span aria-hidden="true">✓</span> Make it easier to discuss questions using the same record</li></ul><Link className="text-link" href="/learn">Try the iEscrow learning game →</Link></div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container learn-panel"><div><span className="eyebrow">Learn the idea</span><h2>New to escrow?</h2><p>Read a general introduction to escrow, then try a short interactive game about clear agreements and project progress. The game is educational—not a real transaction or legal advice.</p><a className="text-link" href="https://en.wikipedia.org/wiki/Escrow" target="_blank" rel="noreferrer">Read the Wikipedia overview of escrow ↗</a></div><Link className="button" href="/learn">Play the 1-minute game <span aria-hidden="true">→</span></Link></div>
      </section>

      <section className="section sponsors-section">
        <div className="container sponsor-content"><div><span className="eyebrow">With thanks</span><h2>Supported by our sponsors</h2><p>We’re grateful to the organizations supporting the iEscrow project.</p></div><ul className="sponsor-list" aria-label="iEscrow sponsors"><li>Elnux Solutions</li><li>MyBigMove</li><li>Quansco Limited</li></ul></div>
      </section>

      <section className="container closing-cta"><div><span className="eyebrow">Ready to get started?</span><h2>Put the plan in writing.</h2><p>Create a sample agreement and see how iEscrow organizes the details.</p></div><Link className="button" href="/deals/new">Create an agreement <span aria-hidden="true">→</span></Link></section>
    </div>
  );
}
