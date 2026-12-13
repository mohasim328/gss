import { useEffect, useState } from 'react'
import { FaWhatsapp, FaArrowUp } from 'react-icons/fa'
import { CONTACT } from '../data.js'

export default function Floaters() {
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
