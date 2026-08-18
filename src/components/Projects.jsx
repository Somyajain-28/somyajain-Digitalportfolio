import { useState } from 'react'
import Reveal from './Reveal'
import Lightbox from './Lightbox'
import './Projects.css'

const RKS_FACTS = [
  ['Fund schemes analyzed', '2,000+, scored on Sharpe Ratio, Alpha, Beta, Volatility, CAGR & Expense Ratio'],
  ['Modules shipped', '8, incl. SIP, SWP, Investor Risk Profile, Recommendation Centre & Scheme Analysis'],
  ['Automation impact', '~60% cut in manual processing time via Python + SQL'],
  ['Outcome', 'Recommendations adopted by the CEO'],
]

const GHARWAAS_GALLERY = [
  { src: '/assets/gharwaas/gharwaas-potter-at-work.png', alt: 'A local potter at work on the wheel' },
  { src: '/assets/gharwaas/gharwaas-products.jpg', alt: 'Rows of handmade clay pots ready for firing' },
  { src: '/assets/gharwaas/gharwaas-poster.jpg', alt: 'Gharwaas Diwali promotional poster' },
  { src: '/assets/gharwaas/gharwaas-founder.jpg', alt: 'Somya at the pottery site' },
]

const GHARWAAS_FACTS = [
  ['Tagline', '"Sanskriti ki Sugandh" — the fragrance of culture'],
  ['Revenue generated', '₹15,000'],
  ['Promotion', 'Social media campaigns and in-person outreach'],
  ['Motive', 'Promote handmade, artisan-made pottery over mass-produced alternatives'],
]

const COURSEWORK = [
  {
    title: 'Predictive Analytics & Data Preparation',
    tool: 'LPU · Apr 2026',
    src: '/assets/coursework/predictive-actual-vs-predicted.png',
    text: 'Consolidated telecom data from multiple platforms into a centralized analytics system, then applied Logistic Regression and Decision Tree classification to strengthen forecasting accuracy.',
    learning: 'Learning: how classification model choice changes forecasting accuracy on the same dataset — the actual-vs-predicted plot shows where the model tracks well and where it doesn\u2019t.',
  },
  {
    title: 'Big Data Analytics',
    tool: 'LPU · Apr 2026',
    src: '/assets/coursework/bigdata-keyword-network.png',
    text: 'Ran parallel computation workflows on the Hadoop ecosystem, moved data between MySQL and HDFS via Sqoop, and used Apache Pig for ETL and structured data cleansing.',
    learning: 'Learning: how ETL pipelines and machine learning fundamentals apply at a scale beyond what Excel or plain SQL can handle.',
  },
]

const POWERBI = [
  {
    title: 'E-Commerce Insights Dashboard',
    tool: 'Power BI · Independent Project',
    src: '/assets/rks/practice-ecommerce-dashboard.png',
    text: 'Revenue, ratings, and delivery-status breakdowns across payment modes and product categories.',
    learning: 'Learning: how to design a single-view dashboard that answers revenue, quality, and fulfillment questions at once.',
  },
  {
    title: 'Big 4 Audit Risk & Performance Dashboard',
    tool: 'Power BI · Independent Project',
    src: '/assets/rks/practice-big4-dashboard.png',
    text: 'Fraud cases, audit engagement, and revenue-impact trends compared across the Big 4 firms.',
    learning: 'Learning: how to benchmark competitors side by side without the report turning into a wall of numbers.',
  },
]

export default function Projects() {
  const [active, setActive] = useState(null)

  return (
    <section id="work" className="section work">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Selected Work</p>
          <h2 className="section-title">Live Projects &amp; Independent Work</h2>
        </Reveal>

        {/* RKS Wealth — flagship: description first, then full-size images */}
        <Reveal className="project project--flagship card">
          <div className="project__body">
            <img src="/assets/logos/rkswealth-logo.png" alt="RKS Wealth" className="project__logo" />
            <h3 className="project__title">RKS Wealth SuperApp</h3>
            <p className="project__desc">
              A Django / PostgreSQL mutual-fund analytics platform. I built and
              shipped analytics modules &mdash; SIP Analytics, SWP Analytics,
              Investor Risk Profile, Recommendation Centre, and Scheme Analysis
              &mdash; deployed directly to production.
            </p>
            <dl className="project__facts">
              {RKS_FACTS.map(([k, v]) => (
                <div key={k}>
                  <dt className="mono-tag">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="project__images">
            <button
              className="project__hero-shot"
              onClick={() => setActive({ src: '/assets/rks/rks-ba-section.png', alt: 'RKS Wealth Business Analytics section', caption: 'Business Analytics section — SuperApp' })}
            >
              <img src="/assets/rks/rks-ba-section.png" alt="RKS Wealth Business Analytics section" />
            </button>
          </div>
        </Reveal>

        {/* Gharwaas */}
        <Reveal delay={80} className="project project--gharwaas card">
          <div className="project__body">
            <img src="/assets/logos/gharwaas-logo.jpg" alt="Gharwaas" className="project__logo project__logo--round" />
            <h3 className="project__title">Gharwaas — &ldquo;Brand the Unbrand&rdquo;</h3>
            <p className="project__desc">
              A personal branding venture built around handmade pottery, made in
              collaboration with local artisans &mdash; covering positioning,
              product photography, and Diwali campaign creative.
            </p>
            <dl className="project__facts project__facts--gharwaas">
              {GHARWAAS_FACTS.map(([k, v]) => (
                <div key={k}>
                  <dt className="mono-tag">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="project__gallery">
            {GHARWAAS_GALLERY.map((g) => (
              <button key={g.src} className="project__shot project__shot--square" onClick={() => setActive(g)}>
                <img src={g.src} alt={g.alt} />
              </button>
            ))}
          </div>
        </Reveal>

        {/* Independent Power BI projects */}
        <div className="practice">
          <Reveal>
            <p className="mono-tag practice__label">Independent Power BI Projects</p>
            <p className="practice__intro">
              Self-directed dashboards built to practice BI design outside of
              coursework and internship work.
            </p>
          </Reveal>
          <div className="practice__grid">
            {POWERBI.map((p, i) => (
              <Reveal as="div" delay={i * 90} key={p.title} className="practice__card card">
                <button className="project__shot" onClick={() => setActive({ src: p.src, alt: p.title, caption: p.title })}>
                  <img src={p.src} alt={p.title} />
                </button>
                <div className="practice__card-body">
                  <p className="mono-tag">{p.tool}</p>
                  <h4>{p.title}</h4>
                  <p className="practice__card-text">{p.text}</p>
                  <p className="practice__card-learning">{p.learning}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Coursework projects */}
        <div className="practice">
          <Reveal>
            <p className="mono-tag practice__label">Coursework Projects</p>
          </Reveal>
          <div className="practice__grid">
            {COURSEWORK.map((p, i) => (
              <Reveal as="div" delay={i * 90} key={p.title} className="practice__card card">
                {p.src && (
                  <button className="project__shot" onClick={() => setActive({ src: p.src, alt: p.title, caption: p.title })}>
                    <img src={p.src} alt={p.title} />
                  </button>
                )}
                <div className="practice__card-body">
                  <p className="mono-tag">{p.tool}</p>
                  <h4>{p.title}</h4>
                  <p className="practice__card-text">{p.text}</p>
                  <p className="practice__card-learning">{p.learning}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {active && <Lightbox src={active.src} alt={active.alt} caption={active.caption} onClose={() => setActive(null)} />}
    </section>
  )
}
