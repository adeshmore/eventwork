import { NavLink } from 'react-router-dom'
import { useState, useEffect } from 'react'
import './Navbar.scss'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  return (
    <nav className={`navbarmain ${isScrolled ? 'scrolled' : ''}`} aria-label="Main navigation">
      <div className="navbar">
        <div className="brand">
          {/* <div className="brand-logo">
            <div className="logo-icon">A</div>
            <span className="brand-text">Adesh</span>
          </div> */}
        </div>
        
        {/* Desktop Navigation */}
        <div className="desktop-links">
          <NavLink 
            to="/" 
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            <span className="link-text">Home</span>
            <div className="link-underline"></div>
          </NavLink>
          <NavLink 
            to="/about" 
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            <span className="link-text">About</span>
            <div className="link-underline"></div>
          </NavLink>
          <NavLink 
            to="/projects" 
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            <span className="link-text">Projects</span>
            <div className="link-underline"></div>
          </NavLink>
          <NavLink 
            to="/contact" 
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            <span className="link-text">Contact</span>
            <div className="link-underline"></div>
          </NavLink>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className={`mobile-menu-btn ${isMobileMenuOpen ? 'open' : ''}`}
          onClick={toggleMobileMenu}
          aria-label="Toggle mobile menu"
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>
      </div>

      {/* Mobile Navigation Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="mobile-overlay"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Mobile Navigation */}
      <div className={`mobile-links ${isMobileMenuOpen ? 'open' : ''}`}>
        <NavLink 
          to="/" 
          className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <span className="mobile-link-text">Home</span>
        </NavLink>
        <NavLink 
          to="/about" 
          className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <span className="mobile-link-text">About</span>
        </NavLink>
        <NavLink 
          to="/projects" 
          className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <span className="mobile-link-text">Projects</span>
        </NavLink>
        <NavLink 
          to="/contact" 
          className={({ isActive }) => `mobile-nav-link ${isActive ? 'active' : ''}`}
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <span className="mobile-link-text">Contact</span>
        </NavLink>
      </div>
    </nav>
  )
}


