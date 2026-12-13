import { FaFacebookF, FaYoutube, FaLinkedinIn, FaTwitter } from 'react-icons/fa'
import { SOCIAL } from '../data.js'

const list = [[FaTwitter, 'twitter', 'Twitter'], [FaFacebookF, 'facebook', 'Facebook'], [FaYoutube, 'youtube', 'YouTube'], [FaLinkedinIn, 'linkedin', 'LinkedIn']]

export default function SocialLinks({ className = 'social' }) {
  return (
    <div className={className}>
      {list.map(([Icon, key, label]) => (
        <a key={key} href={SOCIAL[key]} aria-label={label} target="_blank" rel="noreferrer"><Icon /></a>
      ))}
    </div>
  )
}
