import { Link } from 'react-router-dom'
import { FaFacebookF, FaYoutube, FaLinkedinIn, FaTwitter, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaAngleRight } from 'react-icons/fa'
import logo from '../assets/logo.png'
import footerBg from '../assets/eco.jpeg'
import { CONTACT, SOCIAL, footerText, menu } from '../data.js'

export default function Footer() {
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
