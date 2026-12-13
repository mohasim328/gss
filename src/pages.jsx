import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { FaArrowRight } from 'react-icons/fa'
import { Banner, CTA } from './components.jsx'
import { about, areas, pillars, services, standards, certifications, product, images, CONTACT } from './data.js'

function ServiceCard({ s, i = 0 }) {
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

export function Home() {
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

export function About() {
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

export function ServicesIndex() {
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

export function ServicePage() {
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

export function Certification() {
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

export function Product() {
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

export function Contact() {
  const [status, setStatus] = useState('idle')
  const submit = async (e) => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.target))
    setStatus('sending')
    try {
      const res = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ 'form-name': 'contact', ...data }).toString() })
      if (!res.ok) throw new Error()
      setStatus('done'); e.target.reset()
    } catch { setStatus('error') }
  }
  return (
    <>
      <Banner title="Contact Us" image={images.eco} />
      <section className="section contact-grid">
        <div data-reveal>
          <h2>Let&rsquo;s talk</h2>
          <p>Tell us about your facility and what you need assessed. We&rsquo;ll get back to you.</p>
          <dl className="info">
            <div><dt>Address</dt><dd>{CONTACT.address}</dd></div>
            <div><dt>Phone</dt><dd><a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}>{CONTACT.phone}</a></dd></div>
            <div><dt>Email</dt><dd><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></dd></div>
          </dl>
          <a className="btn" href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noreferrer">Chat on WhatsApp</a>
        </div>
        <form className="form" onSubmit={submit} data-reveal style={{ '--d': '.15s' }}>
          <label>Name<input name="name" required /></label>
          <label>Email<input name="email" type="email" required /></label>
          <label>Phone<input name="phone" type="tel" /></label>
          <label>Service
            <select name="service" defaultValue="">
              <option value="" disabled>Select a service</option>
              {services.map((s) => <option key={s.slug}>{s.title}</option>)}
              <option>Residential Solar</option>
              <option>Other</option>
            </select>
          </label>
          <label>Message<textarea name="message" rows="5" required /></label>
          <button className="btn" disabled={status === 'sending'}>{status === 'sending' ? 'Sending...' : 'Send message'}</button>
          {status === 'done' && <p className="ok">Thanks, your message has been sent.</p>}
          {status === 'error' && <p className="err">Could not send. Please email us at {CONTACT.email}.</p>}
        </form>
      </section>
    </>
  )
}
