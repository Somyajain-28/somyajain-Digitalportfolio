import { useState } from 'react'
import Reveal from './Reveal'
import Lightbox from './Lightbox'
import './Workshop.css'

export default function Workshop() {
  const [open, setOpen] = useState(false)

  return (
    <section id="workshop" className="section workshop">
      <div className="container workshop__grid">
        <Reveal className="workshop__copy">
          <p className="eyebrow">Industry Workshop</p>
          <h2 className="section-title">
            Five days inside <em>institutional finance.</em>
          </h2>
          <p className="workshop__text">
            A 5-day industry workshop with <strong>BNY Mellon</strong>, covering
            how a global custodian bank operates: fund structuring and
            financing, how institutions use hedging to manage market risk, and
            the range of services and products a firm like BNY Mellon provides
            to asset managers, pension funds, and other institutional clients.
          </p>
          <p className="workshop__text">
            The session sits outside my internships, but it informs how I
            approach the analytics I build now — risk metrics and fund flows
            reflect decisions institutions are actively managing risk against.
          </p>
        </Reveal>
        <Reveal delay={100} className="workshop__media">
          <button className="workshop__shot" onClick={() => setOpen(true)} aria-label="View BNY Mellon workshop photo">
            <img src="/assets/workshops/bny-mellon-workshop.jpg" alt="Somya Jain receiving a certificate at a BNY Mellon industry workshop" />
          </button>
          <p className="mono-tag workshop__caption">BNY Mellon industry workshop — certificate presentation</p>
        </Reveal>
      </div>

      {open && (
        <Lightbox
          src="/assets/workshops/bny-mellon-workshop.jpg"
          alt="BNY Mellon workshop"
          caption="BNY Mellon industry workshop — 5-day session on funding, hedging, and institutional services"
          onClose={() => setOpen(false)}
        />
      )}
    </section>
  )
}
