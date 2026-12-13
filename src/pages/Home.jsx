import { Link } from 'react-router-dom'
import CTA from '../components/CTA.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
import { about, pillars, services, product, images } from '../data.js'

export default function Home() {
  return (
    <>
      <section className="hero" style={{ backgroundImage: `url(${images.hero})` }}>
        <div className="hero-inner">
          <h1>Safer plants. Cleaner air. A future that holds up.</h1>
          <p>Process safety and risk, sustainability, electrical safety audits, environmental consultancy and trainings, delivered to international quality standards.</p>
          <div className="hero-cta">
            <Link className="btn" to="/services">Explore services</Link>
            <Link className="btn btn-ghost" to="/contact">Contact us</Link>
          </div>
        </div>
        <ul className="pillars" aria-label="What we protect">
          <li className="pillars-lead">We are committed to the safety of</li>
          {pillars.map(([p], i) => <li key={p} style={{ '--i': i }}>{p}</li>)}
        </ul>
      </section>

      <section className="section about">
        <div data-reveal>
          <h2>About Us</h2>
          <p className="lead">{about.text}</p>
          <p>{about.commitment}</p>
          <Link className="btn" to="/about">Read more</Link>
        </div>
        <img data-reveal style={{ '--d': '.15s' }} className="about-img" src={images.biogas} alt="Green industrial domes set in a grass field" loading="lazy" />
      </section>

      <section className="section tint-top">
        <h2 data-reveal>Our Services</h2>
        <div className="cards">{services.map((s, i) => <ServiceCard key={s.slug} s={s} i={i} />)}</div>
      </section>

      <section className="teaser">
        <div className="teaser-in" data-reveal>
          <h2>Product: {product.title}</h2>
          <p>{product.intro}</p>
          <Link className="btn" to="/product">View product</Link>
        </div>
      </section>
      <CTA />
    </>
  )
}
