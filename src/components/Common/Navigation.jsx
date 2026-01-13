import React, { useState, useEffect } from 'react';
import './Navigation.css';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    document.body.style.overflow = !isMobileMenuOpen ? 'hidden' : 'auto';
  };

  return (
    <nav className={`navigation ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <div className="nav-logo">
          <span className="logo-icon">🌸</span>
          <span className="logo-text">Serenity Spa</span>
        </div>

        <div className={`nav-menu ${isMobileMenuOpen ? 'active' : ''}`}>
          <a href="/home" className="nav-link">Home</a>
          <a href="/services" className="nav-link">Services</a>
          <a href="/gallery" className="nav-link">Gallery</a>
          <a href="/testimonials" className="nav-link">Reviews</a>
          <a href="/booking" className="nav-link">Book Now</a>
          <a href="/admin" className="nav-link admin-link">Admin</a>
        </div>

        <div className="nav-actions">
          <a href="tel:+15551234567" className="nav-phone">
            📞 (555) 123-4567
          </a>
          <button className="mobile-menu-btn" onClick={toggleMobileMenu}>
            <span className={`hamburger ${isMobileMenuOpen ? 'active' : ''}`}>
              <span></span>
              <span></span>
              <span></span>
            </span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;