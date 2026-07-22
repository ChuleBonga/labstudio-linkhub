export default function App() {
  const WHOP_URL = 'https://whop.com/lab-studio/the-ultimate-ai-prompt-pack-09/'
  const PAYPAL_URL = 'https://paypal.me/ziggybonga'

  return (
    <main className="page">
      <header className="hero">
        <span className="badge">Lab Studio</span>
        <h1>The Ultimate AI Prompt Pack</h1>
        <p className="price">$27 · 1000+ prompts</p>
        <p className="lede">
          A practical, curated library of prompts for writing, coding, marketing,
          and everyday AI workflows. Built by Lab Studio for creators and builders
          who want results without the guesswork.
        </p>
      </header>

      <section className="card">
        <h2>What you get</h2>
        <ul>
          <li>1000+ ready-to-use prompts across writing, code, and business</li>
          <li>Copy-paste format — works with ChatGPT, Claude, and more</li>
          <li>One-time purchase, lifetime access</li>
        </ul>
        <div className="actions">
          <a className="btn btn-primary" href={WHOP_URL} target="_blank" rel="noopener noreferrer">
            Buy on Whop
          </a>
          <a className="btn btn-secondary" href={PAYPAL_URL} target="_blank" rel="noopener noreferrer">
            Buy via PayPal
          </a>
        </div>
        <p className="note">
          Two ways to pay — pick whichever you prefer. Questions? Reach out before buying.
        </p>
      </section>

      <footer className="footer">
        <p>Lab Studio · Pay once, use forever</p>
      </footer>
    </main>
  )
}
