import Reveal from './Reveal'
import './Skills.css'

function IconCode() {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 5 3 12l5 7" />
      <path d="M16 5l5 7-5 7" />
    </svg>
  )
}

function IconStack() {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3 3 8l9 5 9-5-9-5Z" />
      <path d="M3 12l9 5 9-5" />
      <path d="M3 16l9 5 9-5" />
    </svg>
  )
}

function IconChart() {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 20V10" />
      <path d="M12 20V4" />
      <path d="M20 20v-7" />
      <path d="M3 20h18" />
    </svg>
  )
}

function IconFlow() {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="5" cy="6" r="2.4" />
      <circle cx="19" cy="6" r="2.4" />
      <circle cx="12" cy="18" r="2.4" />
      <path d="M6.9 7.7 10.5 16" />
      <path d="M17.1 7.7 13.5 16" />
      <path d="M7.4 6h9.2" />
    </svg>
  )
}

function IconClock() {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </svg>
  )
}

function IconAdapt() {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 12a8 8 0 0 1 13.6-5.7L20 8" />
      <path d="M20 4v4h-4" />
      <path d="M20 12a8 8 0 0 1-13.6 5.7L4 16" />
      <path d="M4 20v-4h4" />
    </svg>
  )
}

function IconLead() {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="7" r="3" />
      <path d="M5 20c0-3.5 3-6 7-6s7 2.5 7 6" />
      <path d="M4.5 10.5 2 9" />
      <path d="M19.5 10.5 22 9" />
    </svg>
  )
}

function IconPuzzle() {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 4h4a1.5 1.5 0 0 1 0 3 1.5 1.5 0 0 0 0 3h5v4a1.5 1.5 0 0 1-3 0 1.5 1.5 0 0 0-3 0v5H4v-5a1.5 1.5 0 0 1 3 0 1.5 1.5 0 0 0 0-3H4V7h5a1.5 1.5 0 0 0 0-3Z" />
    </svg>
  )
}

function IconChat() {
  return (
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 5h16v10H9l-4 4V5Z" />
      <path d="M8 9h8" />
      <path d="M8 12h5" />
    </svg>
  )
}

const GROUPS = [
  {
    label: 'Languages & Query',
    Icon: IconCode,
    items: ['Python', 'SQL (Advanced)', 'DAX basics'],
  },
  {
    label: 'Platforms & Data',
    Icon: IconStack,
    items: ['PostgreSQL', 'MS Excel', 'Tableau'],
  },
  {
    label: 'BI & Visualization',
    Icon: IconChart,
    items: ['Power BI', 'Cognos Dashboard Embedded'],
  },
  {
    label: 'Analytics Methods',
    Icon: IconFlow,
    items: ['Predictive Analytics (SPSS Modeler)', 'Rule-based segmentation', 'Machine Learning (Big Data Analytics)'],
  },
]

const POWER_SKILLS = [
  {
    label: 'Time Management',
    Icon: IconClock,
    text: 'Balancing coursework, certifications, and internship deliverables against fixed deadlines.',
  },
  {
    label: 'Adaptability',
    Icon: IconAdapt,
    text: 'Moving across internships in wealth management, public policy, and ed-tech without losing pace.',
  },
  {
    label: 'Leadership',
    Icon: IconLead,
    text: 'Led a 5-member team at TechEra through daily targets and follow-ups.',
  },
  {
    label: 'Problem-Solving',
    Icon: IconPuzzle,
    text: 'Diagnosing exactly where a workflow breaks down, then designing a fix around it.',
  },
  {
    label: 'Communication',
    Icon: IconChat,
    text: 'Translating analytical findings into decisions stakeholders can act on.',
  },
]

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Skills</p>
          <h2 className="section-title">Technical Skills</h2>
        </Reveal>

        <div className="skills__grid">
          {GROUPS.map((g, i) => (
            <Reveal as="div" delay={i * 80} key={g.label} className="skills__group card">
              <div className="skills__icon">
                <g.Icon />
              </div>
              <p className="mono-tag skills__group-label">{g.label}</p>
              <ul className="skills__list">
                {g.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal delay={320} className="power-skills-section">
          <p className="eyebrow">Power Skills</p>
          <h3 className="power-skills__heading">Beyond the Tools</h3>
        </Reveal>
        <div className="power-skills__grid">
          {POWER_SKILLS.map((s, i) => (
            <Reveal as="div" delay={320 + i * 70} key={s.label} className="power-skills__card card">
              <div className="skills__icon">
                <s.Icon />
              </div>
              <p className="power-skills__label">{s.label}</p>
              <p className="power-skills__text">{s.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
