import { Link } from 'react-router-dom'
import { FaAngleRight } from 'react-icons/fa'

export default function Banner({ title, image, crumbs = [] }) {
  return (
    <section className="banner" style={{ backgroundImage: `url(${image})` }}>
      <div className="banner-in">
        <h1>{title}</h1>
        <p className="crumbs">
          <Link to="/">Home</Link>
          {crumbs.map(([label, to]) => (<span key={label}><FaAngleRight />{to ? <Link to={to}>{label}</Link> : label}</span>))}
          <span><FaAngleRight />{title}</span>
        </p>
      </div>
    </section>
  )
}
