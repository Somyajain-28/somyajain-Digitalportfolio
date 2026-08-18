import Reveal from './Reveal'
import './About.css'

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container about__grid">
        <Reveal className="about__portrait">
          <img src="/assets/photos/photo-standing.png" alt="Somya Jain standing beside the Mittal School of Business signage at LPU" />
        </Reveal>
        <Reveal delay={80} className="about__copy">
          <p className="eyebrow">About Me</p>
          <h2 className="section-title">
            Business analysis, grounded in real data.
          </h2>
          <p className="about__text">
            I&rsquo;m an MBA candidate in Business Analytics at Mittal School of
            Business, Lovely Professional University, with a strong CGPA and a
            course load built around applied analytical work &mdash; SQL,
            Python, predictive modeling, and BI dashboarding &mdash; each backed
            by an IBM or HackerRank certification.
          </p>
          <p className="about__text">
            My focus is business analysis: turning operational and financial
            data into frameworks people can act on &mdash; risk-return
            evaluation across 2,000+ mutual fund schemes, rule-based investor
            risk profiling, and workflow diagnostics that identify where a
            process breaks down and by how much.
          </p>
          <p className="about__text">
            Right now that shows up most directly at <strong>RKS Wealth Pvt.
            Ltd.</strong>, where I&rsquo;m a Business Analyst Intern shipping
            analytics modules to a live production platform.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
