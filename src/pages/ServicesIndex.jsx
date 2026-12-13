import Banner from '../components/Banner.jsx'
import CTA from '../components/CTA.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
import { about, services, images } from '../data.js'

export default function ServicesIndex() {
  return (
    <>
      <Banner title="Our Services" image={images.hero} />
      <section className="section">
        <p className="lead" data-reveal>{about.text}</p>
        <div className="cards">{services.map((s, i) => <ServiceCard key={s.slug} s={s} i={i} />)}</div>
      </section>
      <CTA />
    </>
  )
}
