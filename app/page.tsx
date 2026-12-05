import Link from "next/link";
import PricingEstimator from "./pricing-estimator";

const journey = [
  { number: "01", title: "Agree on the deal", description: "Set out the item or service, price, delivery timeline, and what successful completion means." },
  { number: "02", title: "Share a transaction link", description: "The seller can share a simple offer link through WhatsApp so the buyer can review the terms first." },
  { number: "03", title: "Follow progress", description: "Keep delivery updates and questions connected to the agreed terms." },
  { number: "04", title: "Review and resolve", description: "Confirm the outcome or record a concern and follow a clear resolution process." }
];

const audiences = [
  { title: "Students & young professionals", text: "A clearer way to agree on second-hand laptops, phones, and other peer-to-peer purchases." },
  { title: "Freelancers & service providers", text: "Document project scope, milestones, review expectations, and delivery notes before work begins." },
  { title: "Social-commerce sellers", text: "Give customers a clear offer to review when buying through WhatsApp, Instagram, or Facebook." }
];

export default function HomePage() {
  return (
    <div className="home-page">
      <section className="welcome-hero">
        <div className="welcome-copy">
          <span className="eyebrow">A clearer way to trade online in Ghana</span>
          <h1>Buy with confidence. <em>Sell with clarity.</em></h1>
          <p className="welcome-lede">iEscrow is being designed to make online transactions easier to understand: buyers and sellers agree on the terms, follow progress, and keep a shared record of the deal.</p>
          <div className="welcome-actions">
            <Link className="button" href="/deals/new">Create a demo transaction <span aria-hidden="true">→</span></Link>
            <Link className="button button-secondary" href="#how-it-works">Explore the idea</Link>
          </div>
          <p className="prototype-note"><strong>Prototype—not a live escrow service.</strong> This site does not collect, hold, safeguard, release, or transfer funds. Payment protection is a future concept that would require an appropriately authorised financial partner and legal review.</p>
        </div>
        <div className="welcome-visual" aria-label="People collaborating on a transaction">
          <img className="welcome-photo" src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=85" alt="Small business partners discussing an agreement together" />
          <div className="visual-caption"><span className="caption-icon" aria-hidden="true">✓</span><div><strong>One shared plan</strong><span>Terms · updates · delivery</span></div></div>
          <div className="visual-tag">Buyer + seller, on the same page</div>
        </div>
      </section>

      <section className="trust-strip" aria-label="iEscrow's proposed value">
        <span><b>01</b> Agree on the details</span><span><b>02</b> Keep progress visible</span><span><b>03</b> Document the outcome</span>
      </section>

      <section className="section section-tint" id="how-it-works">
        <div className="container">
          <div className="section-heading home-section-heading"><span className="eyebrow">The proposed experience</span><h2>From a shared link to a clearer deal</h2><p>Our goal is to make the transaction journey easy to follow for both sides. Payment protection is not currently available on this prototype.</p></div>
          <div className="walkthrough-grid transaction-journey">{journey.map((item) => <article className="walkthrough-card" key={item.number}><span className="walkthrough-number">{item.number}</span><h3>{item.title}</h3><p>{item.description}</p></article>)}</div>
          <div className="future-partner-note"><strong>Future payment flow:</strong> If launched, payment collection and safeguarded funds would be handled through a suitable authorised financial partner—not a personal bank account or wallet.</div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading home-section-heading"><span className="eyebrow">A focused place to start</span><h2>Built around everyday online transactions</h2><p>We plan to validate these use cases with Ghanaian buyers, sellers, and service providers before choosing a first pilot market.</p></div>
          <div className="audience-grid">{audiences.map((audience, index) => <article className="audience-card" key={audience.title}><span className="audience-icon" aria-hidden="true">{["◈", "✳", "↗"][index]}</span><h3>{audience.title}</h3><p>{audience.text}</p></article>)}</div>
        </div>
      </section>

      <section className="section section-tint">
        <div className="container purpose-layout">
          <div className="purpose-image-wrap"><img src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=85" alt="A team working together and reviewing project details" /><span className="image-label">Clear expectations help both sides</span></div>
          <div className="purpose-copy"><span className="eyebrow">Trust should work both ways</span><h2>Confidence for the buyer. Clarity for the seller.</h2><p>Buyers need to know what they are agreeing to. Sellers need clear requirements and a reliable process for confirming delivery. A shared record can help both parties start with the same expectations.</p><ul className="benefit-list"><li><span aria-hidden="true">✓</span> Agree scope, price, timing, and completion expectations</li><li><span aria-hidden="true">✓</span> Share an offer for review through familiar channels</li><li><span aria-hidden="true">✓</span> Keep questions and delivery updates in context</li></ul><Link className="text-link" href="/learn">Learn about the transaction concept →</Link></div>
        </div>
      </section>

      <section className="section">
        <div className="container pricing-layout"><div className="pricing-copy"><span className="eyebrow">Business model to validate</span><h2>Could a small, clear fee make sense?</h2><p>We are testing a transaction-fee model. The rates below are illustrative discussion assumptions from our early business concept—not current prices or an offer to process payments.</p><ul className="pricing-assumptions"><li>GH₵100–500: 3%</li><li>GH₵501–2,000: 2.5%</li><li>GH₵2,001–10,000: 2%</li><li>Above GH₵10,000: to be discussed</li></ul><p className="pricing-footnote">Actual pricing would depend on customer research, partner costs, support, refunds, and legal and regulatory review.</p></div><PricingEstimator /></div>
      </section>

      <section className="section section-tint">
        <div className="container validation-panel"><div><span className="eyebrow">First 30 days · validate before scaling</span><h2>Build with evidence, not guesses.</h2><p>Our proposed discovery sprint is to interview 30 students, 20 online sellers, and 10 freelancers; identify 10 potential pilot merchants; and seek commitments for 30 pilot transactions—only after a compliant payment and operating model is ready.</p></div><div className="validation-checks"><div><strong>60</strong><span>customer interviews</span></div><div><strong>10</strong><span>potential pilot merchants</span></div><div><strong>30</strong><span>target pilot commitments</span></div></div></div>
      </section>

      <section className="section">
        <div className="container future-roadmap"><div className="section-heading home-section-heading"><span className="eyebrow">A responsible path</span><h2>Start with trust. Earn the right to scale.</h2><p>Payments, verification, and dispute operations require more than a polished interface. They need trusted partners, sound policies, and careful execution.</p></div><div className="roadmap-grid"><article><span>Now</span><h3>Validate the need</h3><p>Interview target users, learn their current workarounds, and test willingness to pay.</p></article><article><span>Next</span><h3>Design a partner-led pilot</h3><p>Obtain Ghana-specific legal advice and work through payment, safeguarding, KYC, AML, privacy, and dispute responsibilities with qualified partners.</p></article><article><span>Later</span><h3>Grow the trust infrastructure</h3><p>Explore premium seller tools, business packages, and API integrations only after the core model works.</p></article></div></div>
      </section>

      <section className="section section-tint">
        <div className="container learn-panel"><div><span className="eyebrow">Learn the idea</span><h2>New to escrow?</h2><p>Read a general introduction to escrow, then try a short interactive game about clear agreements and project progress. This is general education—not financial or legal advice.</p><a className="text-link" href="https://en.wikipedia.org/wiki/Escrow" target="_blank" rel="noreferrer">Read the Wikipedia overview of escrow ↗</a></div><Link className="button" href="/learn">Play the 1-minute game <span aria-hidden="true">→</span></Link></div>
      </section>

      <section className="section sponsors-section"><div className="container sponsor-content"><div><span className="eyebrow">With thanks</span><h2>Supported by our sponsors</h2><p>We’re grateful to the organizations supporting the iEscrow project.</p></div><ul className="sponsor-list" aria-label="iEscrow sponsors"><li>Elnux Solutions</li><li>MyBigMove</li><li>Quansco Limited</li></ul></div></section>

      <section className="container closing-cta"><div><span className="eyebrow">Explore the prototype</span><h2>Start with a clear agreement.</h2><p>Create a sample transaction to explore how iEscrow could work. Demo only—no payment is made.</p></div><Link className="button" href="/deals/new">Create a demo transaction <span aria-hidden="true">→</span></Link></section>
    </div>
  );
}
