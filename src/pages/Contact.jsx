import { useState } from 'react'
import Banner from '../components/Banner.jsx'
import { services, images, CONTACT } from '../data.js'

export default function Contact() {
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
