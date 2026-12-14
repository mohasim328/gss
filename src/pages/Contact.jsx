import { useState } from 'react'
import Banner from '../components/Banner.jsx'
import { services, images, CONTACT } from '../data.js'

const enc = encodeURIComponent
const isMobile = () => /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)

function buildMessage(d) {
  const subject = `Website enquiry from ${d.name}`
  const body = `Name: ${d.name}\nEmail: ${d.email}\nPhone: ${d.phone || 'Not provided'}\nService: ${d.service || 'Not selected'}\n\nMessage:\n${d.message}`
  return {
    mailto: `mailto:${CONTACT.email}?subject=${enc(subject)}&body=${enc(body)}`,
    gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${enc(CONTACT.email)}&su=${enc(subject)}&body=${enc(body)}`,
  }
}

export default function Contact() {
  const [links, setLinks] = useState(null)

  // On click: open the email with every detail already filled in.
  // Desktop opens Gmail compose in a new tab; phones open the default email app.
  const submit = (e) => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.target))
    const l = buildMessage(data)
    setLinks(l)
    if (isMobile()) window.location.href = l.mailto
    else window.open(l.gmail, '_blank', 'noopener')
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
          <button className="btn">Send via email</button>
          {links && (
            <p className="ok">
              Your email is ready with all details filled in. Just press Send there.
              Didn&rsquo;t open? <a href={links.gmail} target="_blank" rel="noreferrer">Open Gmail</a> or <a href={links.mailto}>use your email app</a>.
            </p>
          )}
        </form>
      </section>
    </>
  )
}
