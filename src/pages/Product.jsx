import Banner from '../components/Banner.jsx'
import CTA from '../components/CTA.jsx'
import { product, images } from '../data.js'

export default function Product() {
  return (
    <>
      <Banner title="Our Product" image={images.eco} />
      <section className="section intro">
        <div data-reveal>
          <p className="tagline">{product.title}</p>
          <p>{product.intro}</p>
        </div>
        <img data-reveal style={{ '--d': '.15s' }} src={images.roof} alt="Rooftop solar panels over a city" />
      </section>

      <section className="section tint-top">
        <div className="types">
          {product.types.map((t, i) => (
            <article key={t.id} id={t.id} className="type" data-reveal style={{ '--d': `${i * 0.12}s` }}>
              <span className="tag">{t.tag}</span>
              <h3>{t.name}</h3>
              <p>{t.text}</p>
              <ul className="ticks">{t.points.map((p) => <li key={p}>{p}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <h2 data-reveal>On grid vs off grid</h2>
        <div className="tbl-wrap" data-reveal>
          <table className="tbl">
            <thead><tr><th></th><th>On Grid</th><th>Off Grid</th></tr></thead>
            <tbody>{product.compare.map(([k, a, b]) => <tr key={k}><th>{k}</th><td>{a}</td><td>{b}</td></tr>)}</tbody>
          </table>
        </div>
      </section>

      <section className="section tint-top">
        <h2 data-reveal>How power flows</h2>
        <ol className="flow" data-reveal>{product.flow.map((f) => <li key={f}>{f}</li>)}</ol>
      </section>

      <section className="section">
        <h2 data-reveal>Components of a solar PV system</h2>
        {product.groups.map(([group, items]) => (
          <div key={group} className="group" data-reveal>
            <h3>{group}</h3>
            <div className="comp-grid">
              {items.map(([n, t]) => <div key={n} className="comp"><strong>{n}</strong><span>{t}</span></div>)}
            </div>
          </div>
        ))}
      </section>
      <CTA title="Interested in solar?" text="Ask us which system suits your home." />
    </>
  )
}
