import { Download, ExternalLink, SlidersHorizontal } from 'lucide-react'

export default function Library({
  papers,
  filteredPapers,
  semesterFilter,
  setSemesterFilter,
  subjectFilter,
  setSubjectFilter,
  yearFilter,
  setYearFilter,
  sortOrder,
  setSortOrder,
  clearFilters,
}) {
  const subjects = ['All', ...new Set(papers.map((paper) => paper.subject))]
  const years = ['All', ...new Set(papers.map((paper) => String(paper.year)))].sort((a, b) => b === 'All' ? -1 : b - a)

  return (
    <section className="section library-section" id="library">
      <div className="container">
        <div className="section-heading library-heading">
          <div><span className="kicker">Question paper library</span><h2>Browse resources</h2></div>
          <span className="result-count">{filteredPapers.length} {filteredPapers.length === 1 ? 'resource' : 'resources'} found</span>
        </div>

        <div className="filter-bar">
          <label>
            <span>Semester</span>
            <select value={semesterFilter} onChange={(event) => setSemesterFilter(event.target.value)}>
              <option value="All">All semesters</option>
              {[1,2,3,4,5,6,7,8].map((number) => <option key={number} value={number}>Semester {number}</option>)}
            </select>
          </label>
          <label>
            <span>Subject</span>
            <select value={subjectFilter} onChange={(event) => setSubjectFilter(event.target.value)}>
              {subjects.map((subject) => <option key={subject} value={subject}>{subject === 'All' ? 'All subjects' : subject}</option>)}
            </select>
          </label>
          <label>
            <span>Year</span>
            <select value={yearFilter} onChange={(event) => setYearFilter(event.target.value)}>
              {years.map((year) => <option key={year} value={year}>{year === 'All' ? 'All years' : year}</option>)}
            </select>
          </label>
          <label>
            <span>Sort</span>
            <select value={sortOrder} onChange={(event) => setSortOrder(event.target.value)}>
              <option value="Newest">Newest first</option>
              <option value="Oldest">Oldest first</option>
            </select>
          </label>
          <button className="clear-button" type="button" onClick={clearFilters}><SlidersHorizontal size={15} /> Clear filters</button>
        </div>

        {filteredPapers.length ? (
          <div className="paper-table">
            <div className="paper-table-head">
              <span>Subject</span><span>Semester</span><span>Year</span><span>Format</span><span>Resource</span>
            </div>
            {filteredPapers.map((paper) => (
              <article className="paper-row" key={paper.id}>
                <div className="paper-subject">
                  <span className="paper-file-icon">PDF</span>
                  <div><h3>{paper.subject}</h3><p><span className="sample-dot" /> Demo resource · {paper.type}</p></div>
                </div>
                <div className="paper-cell" data-label="Semester">Semester {paper.semester}</div>
                <div className="paper-cell" data-label="Year">{paper.year}</div>
                <div className="paper-cell" data-label="Format"><span className="format-tag">{paper.format}</span></div>
                <div className="paper-actions">
                  <a href={paper.file} target="_blank" rel="noopener noreferrer" aria-label={`View ${paper.subject} demo resource`}>
                    <ExternalLink size={16} /><span>View</span>
                  </a>
                  <a className="download-action" href={paper.file} download aria-label={`Download ${paper.subject} demo resource`}>
                    <Download size={16} /><span>Download</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state search-empty">
            <div className="empty-icon"><SearchIcon /></div>
            <h3>No matching resources</h3>
            <p>Try another keyword or clear your filters.</p>
            <button type="button" onClick={clearFilters}>Clear search and filters</button>
          </div>
        )}
      </div>
    </section>
  )
}

function SearchIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>
    </svg>
  )
}
