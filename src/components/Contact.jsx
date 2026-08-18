import Reveal from './Reveal'
import './Contact.css'

const METHODS = [
  {
    label: 'Email',
    value: 'jainsomya109@gmail.com',
    href: 'mailto:jainsomya109@gmail.com',
    note: 'Best way to reach me — I reply within a day.',
  },
  {
    label: 'Phone',
    value: '+91 96911 49506',
    href: 'tel:+919691149506',
    note: 'Available for calls on request.',
  },
  {
    label: 'LinkedIn',
    value: 'in/somya-jain29',
    href: 'https://www.linkedin.com/in/somya-jain29',
    note: 'Connect for updates on RKS Wealth & new certifications.',
    external: true,
  },
]

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <Reveal className="contact__intro">
          <p className="eyebrow">Let&rsquo;s Connect</p>
          <h2 className="section-title contact__title">
            Open to Business Analyst &amp; <em>Data Analyst roles.</em>
          </h2>
          <p className="lede contact__lede">
            Currently completing a Business Analyst internship at RKS Wealth
            as part of my MBA in Business Analytics, and open to Business
            Analyst and Data Analyst roles. Reach out using any of the methods
            below.
          </p>
        </Reveal>

        <div className="contact__grid">
          {METHODS.map((m, i) => (
            <Reveal as="a" delay={i * 80} key={m.label} href={m.href} target={m.external ? '_blank' : undefined} rel={m.external ? 'noopener noreferrer' : undefined} className="contact__card card">
              <p className="mono-tag">{m.label}</p>
              <p className="contact__card-value">{m.value}</p>
              <p className="contact__card-note">{m.note}</p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={220} className="contact__cv">
          <div>
            <p className="contact__cv-label">Prefer a document?</p>
            <p className="contact__cv-sub">Full CV — internships, projects, certifications, and education, all in one page.</p>
          </div>
          <a href="/assets/Somya_Jain_CV.pdf" download className="btn btn-fill">
            Download CV
          </a>
        </Reveal>
      </div>
    </section>
  )
}
