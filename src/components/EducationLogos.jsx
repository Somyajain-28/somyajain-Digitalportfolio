import Reveal from './Reveal'
import './EducationLogos.css'

const SCHOOLS = [
  {
    logo: '/assets/logos/lpu-logo.jpg',
    name: 'Lovely Professional University',
    program: 'Master of Business Administration — Business Analytics and Marketing',
    meta: 'CGPA 9.03',
    period: 'Aug 2025 — Ongoing',
    place: 'Phagwara, Punjab',
  },
  {
    logo: '/assets/logos/jiwaji-logo.jpg',
    name: 'Jiwaji University',
    program: 'Bachelor of Commerce',
    meta: '70.4%',
    period: 'Jul 2021 — Apr 2024',
    place: 'Gwalior, Madhya Pradesh',
  },
]

export default function EducationLogos() {
  return (
    <section id="education" className="section edu">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Education</p>
          <h2 className="section-title">Academic Background</h2>
        </Reveal>

        <div className="edu__grid">
          {SCHOOLS.map((s, i) => (
            <Reveal as="div" delay={i * 90} key={s.name} className="edu__card card">
              <img src={s.logo} alt={s.name} className="edu__logo" />
              <p className="mono-tag edu__period">{s.period}</p>
              <h3 className="edu__name">{s.name}</h3>
              <p className="edu__program">{s.program}</p>
              <div className="edu__foot">
                <span>{s.place}</span>
                <span className="edu__meta">{s.meta}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
