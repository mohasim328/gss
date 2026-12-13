import { Link } from 'react-router-dom'
import { FaArrowRight } from 'react-icons/fa'

export default function ServiceCard({ s, i = 0 }) {
  return (
    <Link to={`/services/${s.slug}`} className="card" data-reveal style={{ '--d': `${i * 0.08}s` }}>
      <img src={s.image} alt="" loading="lazy" />
      <div>
        <h3>{s.title}</h3>
        <p>{s.short}</p>
        <span className="more">Learn more <FaArrowRight /></span>
      </div>
    </Link>
  )
}
