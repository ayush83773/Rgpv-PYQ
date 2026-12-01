import { BadgeCheck, Download, Layers3, Search, Smartphone, WandSparkles } from 'lucide-react'

const features = [
  [Layers3, 'Organized Resources', 'Semester-wise and subject-wise content that stays easy to explore.'],
  [Search, 'Subject-Based Search', 'Find content quickly using subjects, codes, keywords or years.'],
  [Download, 'Easy Downloads', 'Every demo resource provides a real view and download action.'],
  [BadgeCheck, 'Clear Demo Labels', 'Sample resources are clearly marked and never presented as official.'],
  [WandSparkles, 'Simple Preparation', 'Focused filters reduce the time spent finding study material.'],
  [Smartphone, 'Responsive Design', 'A readable, polished experience across desktop and mobile.'],
]

export default function AboutFeatures() {
  return (
    <>
      <section className="section about-section" id="about">
        <div className="container about-grid">
          <div className="about-copy">
            <span className="kicker">About the portal</span>
            <h2>Built to make exam preparation simpler.</h2>
            <p>RGPV PYQ Portal is a student-focused initiative designed to simplify access to previous-year question papers and academic resources.</p>
            <p>The goal is to reduce time spent searching scattered websites by organizing demo and future verified resources in one accessible interface.</p>
            <div className="vision-block">
              <span>Future vision</span>
              <p>Expanding the platform to include more engineering branches, departments, subjects, and verified academic resources.</p>
            </div>
          </div>
          <div className="about-panel">
            <span className="panel-label">THE PROJECT</span>
            <div className="project-stat"><strong>01</strong><span>Clear purpose</span></div>
            <div className="project-stat"><strong>02</strong><span>Organized resources</span></div>
            <div className="project-stat"><strong>03</strong><span>Expandable structure</span></div>
          </div>
        </div>
      </section>

      <section className="section features-section">
        <div className="container">
          <div className="section-heading">
            <div><span className="kicker">Why this portal</span><h2>Designed for focused study</h2></div>
          </div>
          <div className="features-grid">
            {features.map(([Icon, title, text]) => (
              <article className="feature-card" key={title}>
                <span><Icon size={21} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
