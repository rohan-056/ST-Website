import React from 'react'
import './Navbar.css'

const Navbar = () => {
  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className="navbar">
      <div className="nav-logo">STRANGER THINGS</div>

      <ul className="nav-links">
        <li onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Home</li>
        <li onClick={() => scrollTo('characters')}>Characters</li>
        <li onClick={() => scrollTo('episodes')}>Episodes</li>
        <li onClick={() => scrollTo('upside-down')}>Upside Down</li>
      </ul>
    </nav>
  )
}

export default Navbar
