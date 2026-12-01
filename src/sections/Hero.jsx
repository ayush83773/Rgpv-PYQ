import { ArrowRight, Search } from 'lucide-react'

export default function Hero({ query, setQuery }) {
  return (
    <section className="hero-section" id="home">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="eyebrow"><span /> Student academic resource</div>
          <h1>Your Exam Preparation.<br /><em>One Place.</em></h1>
          <p>Find previous-year question papers, organize your preparation, and get exam-ready without wasting time searching across multiple websites.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#library">Browse Papers <ArrowRight size={17} /></a>
            <a className="button button-secondary" href="#subjects">Explore Subjects</a>
          </div>
          <div className="trust-row">
            <span><strong>8</strong> semesters</span>
            <span><strong>16</strong> demo resources</span>
            <span><strong>100%</strong> ad-free</span>
          </div>
        </div>

        <div className="hero-art" aria-label="Question paper resource preview">
          <div className="art-glow" />
          <div className="paper-card paper-back">
            <div className="paper-lines"><span /><span /><span /></div>
          </div>
          <div className="paper-card paper-main">
            <div className="paper-header">
              <div className="paper-logo">DS</div>
              <div><strong>Data Science</strong><span>Semester resource</span></div>
            </div>
            <div className="paper-title">Previous Year Question Paper</div>
            <div className="paper-meta"><span>DEMO</span><span>2025</span></div>
            <div className="paper-lines">
              <span /><span /><span /><span />
            </div>
          </div>
          <div className="floating-chip chip-one">Verified structure</div>
          <div className="floating-chip chip-two"><span /> Ready to study</div>
        </div>
      </div>
      <div className="container search-panel">
        <Search size={20} />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search subject, code, semester, year..."
          aria-label="Search resources"
        />
        {query && <button type="button" onClick={() => setQuery('')} aria-label="Clear search">Clear</button>}
      </div>
    </section>
  )
}
