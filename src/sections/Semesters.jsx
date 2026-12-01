import { ArrowUpRight } from 'lucide-react'
import { semesters } from '../data/resources'

export default function Semesters({ setSemesterFilter, setLibrarySubject }) {
  const selectSemester = (number) => {
    setSemesterFilter(String(number))
    setLibrarySubject('All')
    document.getElementById('library')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="section" id="semesters">
      <div className="container">
        <div className="section-heading">
          <div><span className="kicker">Browse by semester</span><h2>Find your semester</h2></div>
          <p>Choose a semester to explore the available demo resources.</p>
        </div>
        <div className="semester-grid">
          {semesters.map((semester) => (
            <button className="semester-card" type="button" key={semester.number} onClick={() => selectSemester(semester.number)}>
              <span className="semester-number">{String(semester.number).padStart(2, '0')}</span>
              <div>
                <h3>{semester.title}</h3>
                <p>{semester.resources} resources</p>
              </div>
              <span className="card-arrow"><ArrowUpRight size={17} /></span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
