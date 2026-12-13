import { Navigate, useParams } from 'react-router-dom'
import Banner from '../components/Banner.jsx'
import CTA from '../components/CTA.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
import { services } from '../data.js'

export default function ServicePage() {
  const { slug } = useParams()
  const s = services.find((x) => x.slug === slug)
  if (!s) return <Navigate to="/services" replace />
  const others = services.filter((x) => x.slug !== slug)
  return (
    <>
      <Banner title={s.title} image={s.image} crumbs={[['Our Services', '/services']]} />
      <section className="section intro">
        <div data-reveal>
          <p className="tagline">{s.tagline}</p>
          {s.overview.map((p) => <p key={p}>{p}</p>)}
        </div>
        <img data-reveal style={{ '--d': '.15s' }} src={s.image} alt="" />
      </section>

      <div className="section svc-layout">
        <aside className="toc">
          <h4>On this page</h4>
          <ul>{s.sections.map((x) => <li key={x.id}><a href={`#${x.id}`}>{x.name}</a></li>)}</ul>
        </aside>
        <div className="svc-main">
          {s.sections.map((x) => (
            <article key={x.id} id={x.id} className="sub-sec" data-reveal>
              <h3>{x.name}</h3>
              <p>{x.text}</p>
              {x.points && (<>
                {x.pointsTitle && <h4>{x.pointsTitle}</h4>}
                <ul className="ticks">{x.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </>)}
              {x.steps && (<>
                <h4>{x.stepsTitle}</h4>
                <ol className="steps">{x.steps.map((p) => <li key={p}>{p}</li>)}</ol>
              </>)}
              {x.note && <p className="note">{x.note}</p>}
            </article>
          ))}
        </div>
      </div>

      <section className="section tint-top">
        <h2 data-reveal>Other services</h2>
        <div className="cards">{others.map((o, i) => <ServiceCard key={o.slug} s={o} i={i} />)}</div>
      </section>
      <CTA />
    </>
  )
}
