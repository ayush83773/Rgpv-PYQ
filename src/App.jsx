import { useMemo, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './sections/Hero'
import Semesters from './sections/Semesters'
import Subjects from './sections/Subjects'
import Library from './sections/Library'
import AboutFeatures from './sections/AboutFeatures'
import Footer from './sections/Footer'
import { papers, subjects } from './data/resources'
import './App.css'

function App() {
  const [query, setQuery] = useState('')
  const [semesterFilter, setSemesterFilter] = useState('All')
  const [subjectFilter, setSubjectFilter] = useState('All')
  const [yearFilter, setYearFilter] = useState('All')
  const [sortOrder, setSortOrder] = useState('Newest')
  const [subjectSectionFilter, setSubjectSectionFilter] = useState('All')

  const filteredPapers = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()
    const result = papers.filter((paper) => {
      const haystack = [paper.subject, paper.code, paper.semester, paper.year, paper.type, paper.format].join(' ').toLowerCase()
      return (!normalizedQuery || haystack.includes(normalizedQuery))
        && (semesterFilter === 'All' || paper.semester === Number(semesterFilter))
        && (subjectFilter === 'All' || paper.subject === subjectFilter)
        && (yearFilter === 'All' || paper.year === Number(yearFilter))
    })
    return [...result].sort((a, b) => sortOrder === 'Newest' ? b.year - a.year : a.year - b.year)
  }, [query, semesterFilter, subjectFilter, yearFilter, sortOrder])

  const clearFilters = () => {
    setQuery('')
    setSemesterFilter('All')
    setSubjectFilter('All')
    setYearFilter('All')
    setSortOrder('Newest')
  }

  return (
    <>
      <Navbar />
      <main>
        <Hero query={query} setQuery={setQuery} />
        <Semesters setSemesterFilter={setSemesterFilter} setLibrarySubject={setSubjectFilter} />
        <Subjects
          subjects={subjects}
          subjectFilter={subjectSectionFilter}
          setSubjectFilter={setSubjectSectionFilter}
          setLibrarySubject={setSubjectFilter}
        />
        <Library
          papers={papers}
          filteredPapers={filteredPapers}
          semesterFilter={semesterFilter}
          setSemesterFilter={setSemesterFilter}
          subjectFilter={subjectFilter}
          setSubjectFilter={setSubjectFilter}
          yearFilter={yearFilter}
          setYearFilter={setYearFilter}
          sortOrder={sortOrder}
          setSortOrder={setSortOrder}
          clearFilters={clearFilters}
        />
        <AboutFeatures />
      </main>
      <Footer />
    </>
  )
}

export default App
