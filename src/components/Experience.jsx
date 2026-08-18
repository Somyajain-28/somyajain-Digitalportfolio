import { useState } from 'react'
import Reveal from './Reveal'
import Lightbox from './Lightbox'
import './Experience.css'

const ROLES = [
  {
    date: 'Jun 2026 — Present',
    role: 'Business Analyst Intern',
    org: 'RKS Wealth India Pvt Ltd · Gwalior',
    logo: '/assets/logos/rkswealth-logo.png',
    current: true,
    bullets: [
      'Analyze 2,000+ mutual fund schemes using Sharpe Ratio, Alpha, Beta, Standard Deviation, Volatility, CAGR, and Expense Ratio to evaluate risk-return performance.',
      'Design investor risk-profiling frameworks and recommendation logic mapping risk appetite, financial objectives, and investment horizon to suitable fund categories.',
      'Build 8 analytics modules — including SIP Analytics, SWP Analytics, Recommendation Centre, and Investor Risk Profiling — for a live wealth-management platform.',
      'Automate Excel-based analysis and manual data workflows using Python and SQL, cutting processing time by ~60%.',
    ],
  },
  {
    date: 'Dec 2025 — Mar 2026',
    role: 'Public Policy Intern · PGRS, IT Department',
    org: 'Deputy Commissioner Office (IT Department), Jalandhar',
    logo: '/assets/logos/lpu-logo.jpg',
    bullets: [
      'Reviewed the Punjab Grievance Redressal System and identified 3 major workflow bottlenecks affecting grievance processing.',
      'Built an Excel-based tracking system for 500+ daily cases, reducing manual effort by 25% and improving case-level record management.',
      'Identified the 3 points responsible for 48-hour processing delays and built a dashboard to monitor case status and resolution timelines.',
      'Reduced average grievance resolution time by 15% through structured case tracking and dashboard reporting.',
    ],
    achievement: {
      lor: { src: '/assets/dc/dc-lor.jpeg', alt: 'Letter of Recommendation from the Deputy Commissioner, Jalandhar' },
      photo: { src: '/assets/dc/dc-certificate-handover.jpeg', alt: 'Receiving the internship completion certificate from the Deputy Director, DBEE' },
      title: 'Letter of Recommendation — Deputy Commissioner, Jalandhar',
      text: 'Recommended directly by Dr. Himanshu Aggarwal IAS, Deputy Commissioner of Jalandhar, for producing "impressive results across a wide variety of areas" and proposing considerable, actionable improvements to the department during the internship.',
    },
    gallery: [
      { src: '/assets/dc/dc-team-photo.jpeg', alt: 'Team photo at the CM Window office', caption: 'With the CM Window team, Jalandhar' },
      { src: '/assets/dc/dc-jalandhar-signage.jpg', alt: 'Deputy Commissioner Jalandhar office signage', caption: 'Office of the Deputy Commissioner, Jalandhar' },
    ],
  },
  {
    date: 'May 2022 — Jun 2022',
    role: 'Sales & Marketing Intern',
    org: 'TechEra',
    logo: '/assets/logos/techera-logo.png',
    bullets: [
      'Generated leads and converted prospects for an ed-tech platform selling online courses.',
      'Managed the full follow-up cycle with prospective students, contributing to ₹10,000 in generated revenue.',
      'Led a team of 5 members over the course of the internship.',
      'Completed all assigned tasks and was ranked among the top interns of the cohort.',
    ],
    achievement: {
      lor: { src: '/assets/techera/techera-lor.png', alt: 'Letter of Recommendation from TechEra Knowledge and Careers Pvt Ltd' },
      title: 'Letter of Recommendation — TechEra Knowledge and Careers Pvt Ltd',
      text: 'Endorsed by Ravindra Singh Rajawat, HR Manager at TechEra — an ed-tech startup recognized by India\u2019s Ministry of Corporate Affairs as one of the top 50 youth-led solutions worldwide — for completing every task assignment and ranking among the top interns of the program.',
    },
  },
]

export default function Experience() {
  const [active, setActive] = useState(null)

  return (
    <section id="experience" className="section experience">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Experience</p>
          <h2 className="section-title">Internship Timeline</h2>
        </Reveal>

        <div className="timeline">
          {ROLES.map((r, i) => (
            <Reveal as="div" delay={i * 90} key={r.org} className="timeline__row">
              <div className="timeline__marker">
                <span className="timeline__dot" />
                {i < ROLES.length - 1 && <span className="timeline__line" />}
              </div>
              <div className="timeline__content card">
                <div className="timeline__head">
                  <img src={r.logo} alt="" className="timeline__logo" />
                  <div>
                    <p className="mono-tag">{r.date}</p>
                    <h3 className="timeline__role">{r.role}</h3>
                    <p className="timeline__org">{r.org}</p>
                  </div>
                  {r.current && <span className="timeline__badge">Present</span>}
                </div>

                <ul className="timeline__bullets">
                  {r.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>

                {r.achievement && (
                  <div className="achievement">
                    <p className="mono-tag achievement__tag">Achievement</p>
                    <div className="achievement__grid">
                      <button
                        className="achievement__lor"
                        onClick={() =>
                          setActive({ ...r.achievement.lor, caption: r.achievement.title })
                        }
                        aria-label={`View: ${r.achievement.title}`}
                      >
                        <img src={r.achievement.lor.src} alt={r.achievement.lor.alt} />
                      </button>
                      <div className="achievement__side">
                        <h4>{r.achievement.title}</h4>
                        <p>{r.achievement.text}</p>
                        {r.achievement.photo && (
                          <button
                            className="achievement__photo"
                            onClick={() =>
                              setActive({ ...r.achievement.photo, caption: 'Receiving the certificate of completion' })
                            }
                            aria-label="View certificate handover photo"
                          >
                            <img src={r.achievement.photo.src} alt={r.achievement.photo.alt} />
                            <span className="achievement__photo-label">Certificate handover</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {r.gallery && (
                  <div className="timeline__gallery">
                    {r.gallery.map((img) => (
                      <button
                        key={img.src}
                        className="timeline__gallery-item"
                        onClick={() => setActive(img)}
                        aria-label={`View: ${img.caption}`}
                      >
                        <img src={img.src} alt={img.alt} />
                        <span className="timeline__gallery-caption">{img.caption}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {active && (
        <Lightbox src={active.src} alt={active.alt} caption={active.caption} onClose={() => setActive(null)} />
      )}
    </section>
  )
}
