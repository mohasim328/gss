import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { FaChevronDown, FaTimes, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa'
import SocialLinks from './SocialLinks.jsx'
import logo from '../assets/logo.png'
import { menu, CONTACT } from '../data.js'

const navClass = ({ isActive }) => (isActive ? 'on' : '')

export default function Header() {
  const [open, setOpen] = useState(false)
  const [sub, setSub] = useState(false)
  const { pathname } = useLocation()
  const close = () => setOpen(false)

  useEffect(close, [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && close()
    const onResize = () => window.innerWidth >= 992 && close()
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
      document.body.style.overflow = ''
    }
  }, [open])

  const drawer = (
    <>
      <div className={open ? 'scrim show' : 'scrim'} onClick={close} />
      <aside className={open ? 'drawer open' : 'drawer'} role="dialog" aria-modal="true" aria-label="Menu">
        <div className="drawer-top">
          <Link to="/" onClick={close} aria-label="Home"><img src={logo} alt="Green Sphere Synergy" /></Link>
          <button className="drawer-close" aria-label="Close menu" onClick={close}><FaTimes /></button>
        </div>

        <nav className="drawer-nav" aria-label="Mobile">
          <ul>
            {menu.map((m, i) => (
              <li key={m.label} style={{ '--i': i }}>
                {m.children ? (
                  <>
                    <button className={sub ? 'sub-btn on' : 'sub-btn'} aria-expanded={sub} onClick={() => setSub(!sub)}>
                      {m.label}<FaChevronDown className="chev" />
                    </button>
                    <ul className={sub ? 'sub open' : 'sub'}>
                      <li><NavLink to={m.to} end onClick={close} className={navClass}>All Services</NavLink></li>
                      {m.children.map((c) => <li key={c.to}><NavLink to={c.to} onClick={close} className={navClass}>{c.label}</NavLink></li>)}
                    </ul>
                  </>
                ) : (
                  <NavLink to={m.to} end={m.to === '/'} onClick={close} className={navClass}>{m.label}</NavLink>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="drawer-info">
          <p><FaPhoneAlt /><a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}>{CONTACT.phone}</a></p>
          <p><FaEnvelope /><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></p>
          <p><FaMapMarkerAlt /><span>{CONTACT.address}</span></p>
          <SocialLinks className="social" />
        </div>
      </aside>
    </>
  )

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

      <button className={open ? 'burger open' : 'burger'} aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span /><span /><span />
      </button>

      {createPortal(drawer, document.body)}
    </header>
  )
}
