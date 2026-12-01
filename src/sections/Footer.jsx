import { BookOpen } from 'lucide-react'

export default function Footer() {
  return (
    <footer>
      <div className="container footer-grid">
        <div className="footer-brand">
          <a className="brand" href="#home">
            <span className="brand-mark"><BookOpen size={20} /></span>
            <span><strong>RGPV</strong> PYQ</span>
          </a>
          <p>An independent student resource for organizing academic study material, currently focused on Data Science.</p>
        </div>
        <div className="footer-links">
          <h3>Explore</h3>
          <a href="#home">Home</a>
          <a href="#semesters">Semesters</a>
          <a href="#subjects">Subjects</a>
          <a href="#library">Question Papers</a>
        </div>
        <div className="footer-project">
          <h3>Project focus</h3>
          <p>Data Science</p>
          <p>Demo resources</p>
          <p>Future expansion</p>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© 2026 RGPV PYQ Portal. All rights reserved.</p>
        <p className="disclaimer">This is an independent student-developed educational demonstration project. It is not an official website of Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV). Sample resources are provided for demonstration purposes only.</p>
      </div>
    </footer>
  )
}
