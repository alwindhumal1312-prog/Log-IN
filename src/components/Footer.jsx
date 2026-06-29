import React from 'react';
import { ShoppingBag } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="main-footer glass-effect">
      <div className="footer-container">
        
        {/* Footer Brand Info */}
        <div className="footer-brand-section">
          <div className="footer-logo">
            <ShoppingBag className="footer-logo-icon" />
            <span className="footer-logo-text">
              Nex<span className="text-gradient">Cart</span>
            </span>
          </div>
          <p className="footer-description">
            Experience premium curated shopping collections. NexCart delivers high-quality goods, lightning-fast logistics, and a fully interactive dashboard designed around you.
          </p>
        </div>

        {/* Footer Menu Columns */}
        <div className="footer-links-section">
          <div className="footer-column">
            <h4 className="footer-heading">Company</h4>
            <a href="#about" className="footer-link">About Us</a>
            <a href="#careers" className="footer-link">Careers</a>
            <a href="#press" className="footer-link">Press Kit</a>
          </div>

          <div className="footer-column">
            <h4 className="footer-heading">Resources</h4>
            <a href="#help" className="footer-link" id="footer-help-link">Help Center</a>
            <a href="#contact" className="footer-link" id="footer-contact-link">Contact Us</a>
            <a href="#faq" className="footer-link">FAQs</a>
          </div>

          <div className="footer-column">
            <h4 className="footer-heading">Legal</h4>
            <a href="#privacy" className="footer-link" id="footer-privacy-link">Privacy Policy</a>
            <a href="#terms" className="footer-link" id="footer-terms-link">Terms & Conditions</a>
            <a href="#security" className="footer-link">Security Policies</a>
          </div>
        </div>

        {/* Social Accounts Column */}
        <div className="footer-social-section">
          <h4 className="footer-heading">Follow Us</h4>
          <p className="social-sub">Stay connected with exclusive seasonal drops.</p>
          <div className="social-icons-wrapper">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn facebook"
              aria-label="Follow NexCart on Facebook"
              id="footer-social-fb"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn instagram"
              aria-label="Follow NexCart on Instagram"
              id="footer-social-ig"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn twitter"
              aria-label="Follow NexCart on X (Twitter)"
              id="footer-social-x"
            >
              {/* Custom SVG path for X Logo */}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn linkedin"
              aria-label="Follow NexCart on LinkedIn"
              id="footer-social-li"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
          </div>
        </div>
      </div>

      <hr className="footer-divider" />

      {/* Copyright Bar */}
      <div className="footer-bottom-bar">
        <p className="copyright-text">
          &copy; {currentYear} NexCart Inc. All rights reserved. Designed for excellence.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
