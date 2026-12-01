import { ArrowRight, BookOpen } from 'lucide-react'

export default function Subjects({ subjects, subjectFilter, setSubjectFilter, setLibrarySubject }) {
  const filtered = subjectFilter === 'All'
    ? subjects
    : subjects.filter((subject) => subject.semester === Number(subjectFilter))

  const browseSubject = (subject) => {
    setLibrarySubject(subject.name)
    document.getElementById('library')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="section subject-section" id="subjects">
      <div className="container">
        <div className="section-heading subject-heading">
          <div><span className="kicker">Data Science subjects</span><h2>Explore subjects</h2></div>
          <div className="filter-tabs" role="group" aria-label="Filter subjects by semester">
            <button type="button" className={subjectFilter === 'All' ? 'active' : ''} onClick={() => setSubjectFilter('All')}>All</button>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((number) => (
              <button type="button" key={number} className={subjectFilter === String(number) ? 'active' : ''} onClick={() => setSubjectFilter(String(number))}>Sem {number}</button>
            ))}
          </div>
        </div>
        {filtered.length ? (
          <div className="subject-grid">
            {filtered.slice(0, 8).map((subject) => (
              <article className="subject-card" key={subject.id}>
                <div className="subject-top">
                  <span className="subject-icon"><BookOpen size={19} /></span>
                  <span className="demo-badge">Illustrative</span>
                </div>
                <p className="subject-category">{subject.category}</p>
                <h3>{subject.name}</h3>
                <div className="subject-footer">
                  <span>Semester {subject.semester} · {subject.papers} {subject.papers === 1 ? 'paper' : 'papers'}</span>
                  <button type="button" onClick={() => browseSubject(subject)} aria-label={`View papers for ${subject.name}`}>
                    <ArrowRight size={18} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">No subjects found for this semester.</div>
        )}
      </div>
    </section>
  )
}
