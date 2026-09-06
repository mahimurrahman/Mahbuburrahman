import { Link } from 'react-router-dom'
import { site } from '../content/site'

export default function AboutSummary() {
  return (
    <div className="about-summary">
      <p className="about-lede">{site.aboutIntro}</p>
      <p>
        Before the bank: design coordination at GraphicPeople, pharmaceutical design at Veritas
        Pharmaceuticals, and independent freelance work. Trained as a painter — BFA, Oriental Art,
        University of Dhaka.
      </p>
      <Link to="/about" className="text-link">
        Full background <span aria-hidden="true">→</span>
      </Link>
    </div>
  )
}
