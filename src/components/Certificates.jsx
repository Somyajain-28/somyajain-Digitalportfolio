import { useState } from 'react'
import Reveal from './Reveal'
import Lightbox from './Lightbox'
import './Certificates.css'

const GROUPS = [
  {
    label: 'IBM · Lovely Professional University',
    items: [
      { title: 'Big Data 101', date: 'Apr 2026', img: 'cert-big-data-101-1.png', pdf: 'cert-big-data-101.pdf' },
      { title: 'Data Analysis with Python', date: 'Jul 2025', img: 'cert-data-analysis-python-1.png', pdf: 'cert-data-analysis-python.pdf' },
      { title: 'Data Visualization with Cognos Dashboard Embedded', date: 'Apr 2026', img: 'cert-data-visualization-1.png', pdf: 'cert-data-visualization.pdf' },
      { title: 'Predictive Analytics using SPSS Modeler — Advanced', date: 'Apr 2026', img: 'cert-spss-modeler-1.png', pdf: 'cert-spss-modeler.pdf' },
    ],
  },
  {
    label: 'HackerRank',
    items: [
      { title: 'SQL (Basic)', date: 'Jul 2025', img: 'cert-sql-basic-1.png', pdf: 'cert-sql-basic.pdf' },
      { title: 'SQL (Intermediate)', date: 'Jul 2025', img: 'cert-sql-intermediate-1.png', pdf: 'cert-sql-intermediate.pdf' },
      { title: 'SQL (Advanced)', date: 'Jul 2025', img: 'cert-sql-advanced-1.png', pdf: 'cert-sql-advanced.pdf' },
    ],
  },
  {
    label: 'Internship Completion',
    items: [
      { title: 'TechEra — Sales & Marketing', date: '2022', img: 'cert-techera-1.png', pdf: 'cert-techera.pdf' },
      { title: 'District Administration, Jalandhar — Public Policy', date: '2026', img: 'cert-dc-jalandhar-1.png', pdf: 'cert-dc-jalandhar.pdf' },
      { title: 'RKS Wealth — Business Analyst', date: '2026', img: 'cert-rks-wealth-1.png', pdf: 'cert-rks-wealth.pdf' },
    ],
  },
]

function RibbonIcon() {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.4">
      <circle cx="12" cy="8" r="5.4" />
      <path d="M8.2 12.6 6.5 20.5 12 17.2l5.5 3.3-1.7-7.9" />
    </svg>
  )
}

export default function Certificates() {
  const [active, setActive] = useState(null)

  return (
    <section id="certificates" className="section certificates">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Certificates</p>
          <h2 className="section-title">Certifications Earned</h2>
        </Reveal>

        {GROUPS.map((group, gi) => (
          <div className="cert-group" key={group.label}>
            <Reveal delay={gi * 60}>
              <p className="mono-tag cert-group__label">{group.label}</p>
            </Reveal>
            <div className="cert-grid">
              {group.items.map((c, i) => (
                <Reveal as="div" delay={i * 60} key={c.title} className="cert-card card">
                  <div className="cert-card__icon">
                    <RibbonIcon />
                  </div>
                  <p className="cert-card__title">{c.title}</p>
                  <p className="mono-tag cert-card__date">{c.date}</p>
                  <div className="cert-card__actions">
                    <button
                      className="btn btn-outline cert-card__view"
                      onClick={() => setActive({ src: `/assets/certs/${c.img}`, alt: c.title, caption: c.title })}
                    >
                      View Certificate
                    </button>
                    <a href={`/assets/certs_pdf/${c.pdf}`} download className="cert-card__download">
                      Download PDF
                    </a>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        ))}
      </div>

      {active && <Lightbox src={active.src} alt={active.alt} caption={active.caption} onClose={() => setActive(null)} />}
    </section>
  )
}
