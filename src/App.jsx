import React from "react";

const WHOP_URL = "https://whop.com/lab-studio/the-ultimate-ai-prompt-pack-09/";
const PAYPAL_URL = "https://paypal.me/ziggybonga";

export default function App() {
  return (
    <main className="page">
      <header className="hero">
        <span className="badge">Lab Studio</span>
        <h1>The Ultimate AI Prompt Pack</h1>
        <p className="sub">
          1,000+ copy-paste prompts for marketing, productivity, and business.
          Stop writing prompts from scratch — paste, run, done.
        </p>
        <div className="cta-row">
          <a className="btn btn-primary" href={WHOP_URL} target="_blank" rel="noreferrer">
            Buy on Whop — $27
          </a>
          <a className="btn btn-secondary" href={PAYPAL_URL} target="_blank" rel="noreferrer">
            Buy via PayPal — $27
          </a>
        </div>
        <p className="note">Instant digital download. No account hoops. Two real causes funded with every sale.</p>
      </header>

      <section className="features">
        <div className="card">
          <h3>Marketing</h3>
          <p>Cold-email sequences, launch plans, ad angles, content calendars.</p>
        </div>
        <div className="card">
          <h3>Productivity</h3>
          <p>Meeting notes to action items, inbox triage, weekly planning.</p>
        </div>
        <div className="card">
          <h3>Business Ops</h3>
          <p>Client deliverables, proposals, research briefs, automation specs.</p>
        </div>
      </section>

      <footer className="foot">
        <p>
          Every purchase funds two real deadlines: Naledi's school trip (1,600 ZAR by mid-Aug)
          and Lesley's surgery accommodation (Oct 2). Thank you.
        </p>
      </footer>
    </main>
  );
}
