import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { FaFacebookF, FaYoutube, FaLinkedinIn, FaTwitter, FaWhatsapp, FaArrowUp, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaChevronDown, FaAngleRight } from 'react-icons/fa'
import logo from './assets/logo.png'
import footerBg from './assets/eco.jpeg'
import { CONTACT, SOCIAL, footerText, menu } from './data.js'

export function ScrollManager() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
    const els = document.querySelectorAll('[data-reveal]')
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } })
    }, { threshold: 0.12 })
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [pathname])
  return null
}

const navClass = ({ isActive }) => (isActive ? 'on' : '')

export function Header() {
  const [open, setOpen] = useState(false)
  const [sub, setSub] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="header">
      <Link to="/" className="brand" aria-label="Green Sphere Synergy home">
        <img src={logo} alt="Green Sphere Synergy" />
      </Link>

      <nav className="dnav" aria-label="Main">
        <ul>
          {menu.map((m) => (
            <li key={m.label} className={m.children ? 'has-sub' : ''}>
              <NavLink to={m.to} end={m.to === '/'} className={navClass}>
                {m.label}{m.children && <FaChevronDown className="chev" />}
              </NavLink>
              {m.children && (
                <ul className="dd">
                  {m.children.map((c) => <li key={c.to}><NavLink to={c.to} className={navClass}>{c.label}</NavLink></li>)}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </nav>

      <button className={open ? 'burger open' : 'burger'} aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span /><span /><span />
      </button>

      <div className={open ? 'scrim show' : 'scrim'} onClick={() => setOpen(false)} />
      <aside className={open ? 'drawer open' : 'drawer'} aria-hidden={!open}>
        <ul>
          {menu.map((m, i) => (
            <li key={m.label} style={{ '--i': i }}>
              {m.children ? (
                <>
                  <button className={sub ? 'sub-btn on' : 'sub-btn'} aria-expanded={sub} onClick={() => setSub(!sub)}>
                    {m.label}<FaChevronDown className="chev" />
                  </button>
                  <ul className={sub ? 'sub open' : 'sub'}>
                    <li><NavLink to={m.to} end tabIndex={open ? 0 : -1} className={navClass}>All Services</NavLink></li>
                    {m.children.map((c) => <li key={c.to}><NavLink to={c.to} tabIndex={open ? 0 : -1} className={navClass}>{c.label}</NavLink></li>)}
                  </ul>
                </>
              ) : (
                <NavLink to={m.to} end={m.to === '/'} tabIndex={open ? 0 : -1} className={navClass}>{m.label}</NavLink>
              )}
            </li>
          ))}
        </ul>
      </aside>
    </header>
  )
}

export function Banner({ title, image, crumbs = [] }) {
  return (
    <section className="banner" style={{ backgroundImage: `url(${image})` }}>
      <div className="banner-in">
        <h1>{title}</h1>
        <p className="crumbs">
          <Link to="/">Home</Link>
          {crumbs.map(([label, to]) => (<span key={label}><FaAngleRight />{to ? <Link to={to}>{label}</Link> : label}</span>))}
          <span><FaAngleRight />{title}</span>
        </p>
      </div>
    </section>
  )
}

export function CTA({ title = 'Need help with your facility?', text = 'Tell us what you need assessed and we will get back to you.' }) {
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

export function Footer() {
  const social = [[FaTwitter, SOCIAL.twitter, 'Twitter'], [FaFacebookF, SOCIAL.facebook, 'Facebook'], [FaYoutube, SOCIAL.youtube, 'YouTube'], [FaLinkedinIn, SOCIAL.linkedin, 'LinkedIn']]
  return (
    <footer className="footer" style={{ backgroundImage: `url(${footerBg})` }}>
      <div className="footer-in">
        <div data-reveal>
          <img className="flogo" src={logo} alt="Green Sphere Synergy" />
          <p>{footerText}</p>
          <div className="social">
            {social.map(([Icon, href, label]) => <a key={label} href={href} aria-label={label} target="_blank" rel="noreferrer"><Icon /></a>)}
          </div>
        </div>
        <div data-reveal style={{ '--d': '.1s' }}>
          <h4>Address</h4>
          <p className="ic"><FaMapMarkerAlt /><span>{CONTACT.address}</span></p>
          <p className="ic"><FaPhoneAlt /><a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}>{CONTACT.phone}</a></p>
          <p className="ic"><FaEnvelope /><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p>
        </div>
        <div data-reveal style={{ '--d': '.2s' }}>
          <h4>Quick Links</h4>
          <ul className="ql">
            {menu.map((m) => <li key={m.label}><Link to={m.to}><FaAngleRight />{m.label}</Link></li>)}
          </ul>
        </div>
      </div>
      <p className="copy">&copy; {new Date().getFullYear()} Green Sphere Synergy Pvt. Ltd. All rights reserved.</p>
    </footer>
  )
}

export function Floaters() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => setShow(window.scrollY > 400)
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <>
      <a className="wa" href={`https://wa.me/${CONTACT.whatsapp}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><FaWhatsapp /></a>
      <button className={show ? 'totop show' : 'totop'} aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><FaArrowUp /></button>
    </>
  )
}
