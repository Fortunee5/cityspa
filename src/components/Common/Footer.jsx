import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Serenity Spa</h3>
            <p>
              Your journey to wellness begins here. Experience the perfect blend of 
              ancient healing traditions and modern luxury in the heart of the city.
            </p>
            <div className="social-links">
              <a href="#" aria-label="Facebook">📘</a>
              <a href="#" aria-label="Instagram">📷</a>
              <a href="#" aria-label="Twitter">🐦</a>
              <a href="#" aria-label="LinkedIn">💼</a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#services">Our Services</a></li>
              <li><a href="#gallery">Gallery</a></li>
              <li><a href="#testimonials">Client Reviews</a></li>
              <li><a href="#booking">Book Appointment</a></li>
              <li><a href="/admin">Admin Portal</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Business Hours</h4>
            <ul className="hours">
              <li>Monday - Friday: 9:00 AM - 7:00 PM</li>
              <li>Saturday: 9:00 AM - 6:00 PM</li>
              <li>Sunday: 10:00 AM - 5:00 PM</li>
            </ul>
            <div className="certifications">
              <span>✓ Licensed & Insured</span>
              <span>✓ Award Winning Spa</span>
              <span>✓ 100% Organic Products</span>
            </div>
          </div>

          <div className="footer-section">
            <h4>Find Us</h4>
            <address>
              123 Serenity Lane<br />
              Wellness City, WC 12345<br />
              <a href="tel:+15551234567">📞 (555) 123-4567</a><br />
              <a href="mailto:info@serenityspa.com">✉️ info@serenityspa.com</a>
            </address>
            <div className="google-business">
              <a 
                href="https://www.google.com/maps" 
                target="_blank" 
                rel="noopener noreferrer"
                className="google-btn"
              >
                📍 View on Google Maps
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Serenity Spa. All rights reserved.</p>
          <div className="footer-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cancellation Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;