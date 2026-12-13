import Banner from '../components/Banner.jsx'
import CTA from '../components/CTA.jsx'
import { certifications, standards, images } from '../data.js'

export default function Certification() {
  return (
    <>
      <Banner title="Certification" image={images.plant} />
      <section className="section">
        <h2 data-reveal>Our certificates</h2>
        {certifications.length ? (
          <div className="cards two">
            {certifications.map((c, i) => (
              <div key={c.name} className="pillar" data-reveal style={{ '--d': `${i * 0.08}s` }}><h3>{c.name}</h3><p>{c.note}</p></div>
            ))}
          </div>
        ) : <p data-reveal>Our certificates will be listed here.</p>}
      </section>
      <section className="section tint-top">
        <h2 data-reveal>Standards and regulations we work with</h2>
        <div className="four">
          {standards.map(([name, text], i) => (
            <div key={name} className="pillar" data-reveal style={{ '--d': `${i * 0.08}s` }}><h3>{name}</h3><p>{text}</p></div>
          ))}
        </div>
      </section>
      <CTA />
    </>
  )
}
