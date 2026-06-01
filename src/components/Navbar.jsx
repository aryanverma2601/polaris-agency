import React, { useState, useEffect } from 'react';
import './Navbar.css';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (window.location.pathname !== '/') {
      window.location.href = `/#${id}`;
      return;
    }

    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        <a href="#" className="logo-area" onClick={(e) => handleLinkClick(e, 'hero')}>
          <img src="/assets/polaris_logo.png" alt="Polaris Logo" className="nav-logo-img" />
          <span className="logo-text">POLARIS</span>
        </a>

        {/* Desktop Menu */}
        <div className="nav-links">
          <a href="#services" onClick={(e) => handleLinkClick(e, 'services')} className="nav-link">Services</a>
          <a href="#process" onClick={(e) => handleLinkClick(e, 'process')} className="nav-link">Process</a>
          <a href="/privacy" className="nav-link">Privacy</a>
          <a href="#inquire" className="btn btn-primary btn-sm-nav">Get Started</a>
        </div>

        {/* Mobile Hamburger */}
        <button className={`hamburger ${mobileMenuOpen ? 'active' : ''}`} onClick={toggleMobileMenu} aria-label="Toggle menu">
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>
      </div>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-drawer-links">
          <a href="#services" onClick={(e) => handleLinkClick(e, 'services')} className="mobile-link">Services</a>
          <a href="#process" onClick={(e) => handleLinkClick(e, 'process')} className="mobile-link">Process</a>
          <a href="/privacy" className="mobile-link">Privacy</a>
          <a href="#inquire" className="btn btn-primary mobile-cta">Get Started</a>
        </div>
      </div>
    </nav>
  );
}
