import { Link } from 'react-router-dom'

export default function CTA({ title = 'Need help with your facility?', text = 'Tell us what you need assessed and we will get back to you.' }) {
  return (
    <section className="cta-band">
      <div data-reveal>
        <h2>{title}</h2>
        <p>{text}</p>
        <Link className="btn" to="/contact">Contact us</Link>
      </div>
    </section>
  )
}
