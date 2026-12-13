import { Link } from 'react-router-dom'
import Banner from '../components/Banner.jsx'
import CTA from '../components/CTA.jsx'
import { about, areas, pillars, images } from '../data.js'

export default function About() {
  return (
    <>
      <Banner title="About Us" image={images.biogas} />
      <section className="section about">
        <div data-reveal>
          <h2>Who we are</h2>
          <p className="lead">{about.text}</p>
          <p>{about.commitment}</p>
        </div>
        <img data-reveal style={{ '--d': '.15s' }} className="about-img" src={images.plant} alt="" loading="lazy" />
      </section>

      <section className="section tint-top">
        <h2 data-reveal>What we protect</h2>
        <div className="four">
          {pillars.map(([name, text], i) => (
            <div key={name} className="pillar" data-reveal style={{ '--d': `${i * 0.08}s` }}>
              <h3>{name}</h3><p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2 data-reveal>Our areas of work</h2>
        <ul className="chips" data-reveal>{areas.map((a) => <li key={a}>{a}</li>)}</ul>
        <p data-reveal>Each area is delivered to international quality standards. <Link className="inline" to="/services">See our services</Link>.</p>
      </section>

      <section className="mv">
        <div data-reveal><h2>Mission</h2><p>{about.mission}</p></div>
        <div data-reveal style={{ '--d': '.15s' }}><h2>Vision</h2><p>{about.vision}</p></div>
      </section>
      <CTA />
    </>
  )
}
