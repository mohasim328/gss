import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa'
import SocialLinks from './SocialLinks.jsx'
import { CONTACT } from '../data.js'

export default function TopBar() {
  return (
    <div className="topbar">
      <div className="topbar-in">
        <div className="tb-items">
          <a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}><FaPhoneAlt />{CONTACT.phone}</a>
          <a href={`mailto:${CONTACT.email}`}><FaEnvelope />{CONTACT.email}</a>
          <span className="tb-addr"><FaMapMarkerAlt />{CONTACT.address}</span>
        </div>
        <SocialLinks className="tb-social" />
      </div>
    </div>
  )
}
