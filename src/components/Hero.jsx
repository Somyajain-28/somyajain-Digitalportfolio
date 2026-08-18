import './Hero.css'

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__ledger-lines" aria-hidden="true" />
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="eyebrow">Business Analyst · MBA Candidate, Business Analytics</p>
          <h1 className="hero__headline">
            Data doesn&rsquo;t lie.
            <br />
            <em>Neither do the numbers I show you.</em>
          </h1>
          <p className="hero__lede">
            MBA Candidate building production analytics for a live wealth-management
            platform &mdash; analyzing 2,000+ mutual fund schemes and shipping
            analytics modules straight to RKS&nbsp;Wealth&rsquo;s SuperApp, with
            recommendations adopted by the CEO.
          </p>
          <div className="hero__actions">
            <a href="#work" className="btn btn-fill">
              View my work <span aria-hidden="true">&#8599;</span>
            </a>
            <a href="#contact" className="btn btn-outline">
              Get in touch <span aria-hidden="true">&#9993;</span>
            </a>
          </div>
          <dl className="hero__stats">
            <div>
              <dt className="mono-tag">Modules shipped</dt>
              <dd>8</dd>
            </div>
            <div>
              <dt className="mono-tag">Fund schemes analyzed</dt>
              <dd>2,000+</dd>
            </div>
            <div>
              <dt className="mono-tag">Fabricated data used</dt>
              <dd>0</dd>
            </div>
          </dl>
        </div>
        <div className="hero__portrait">
          <img
            src="/assets/photos/photo-podium.png"
            alt="Somya Jain speaking at a podium, Mittal School of Business"
          />
        </div>
      </div>
    </section>
  )
}
