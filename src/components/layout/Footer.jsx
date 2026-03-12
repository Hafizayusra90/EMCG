import React from 'react';
import { ShieldCheck, Mail, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="container footer-content">
        <div className="footer-brand">
          <div className="logo-link">
            <ShieldCheck className="logo-icon-footer" size={32} />
            <div className="logo-text">
              <span className="logo-title-footer">The Ethical Muslim</span>
              <span className="logo-subtitle-footer">Consumer Guide</span>
            </div>
          </div>
          <p className="footer-desc">
            Empowering the Muslim community with a trusted, modern, and comprehensive directory for certified Halal foods, ethical products, and an AI-powered ingredient scanner.
          </p>
        </div>
        
        <div className="footer-links">
          <h4>Navigation</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/directory">Product Directory</Link></li>
            <li><Link to="/scanner">AI Ingredient Scanner</Link></li>
            <li><Link to="/">About Us</Link></li>
          </ul>
        </div>
        
        <div className="footer-links">
          <h4>Legal & Support</h4>
          <ul>
            <li><Link to="/">Privacy Policy</Link></li>
            <li><Link to="/">Terms of Service</Link></li>
            <li><Link to="/">Submit a Product</Link></li>
            <li><Link to="/">Contact Support</Link></li>
          </ul>
        </div>
        
        <div className="footer-contact">
          <h4>Contact Us</h4>
          <div className="contact-item">
            <Mail size={18} />
            <span>salaam@ethicalmuslim.guide</span>
          </div>
          <div className="contact-item">
            <MapPin size={18} />
            <span>Islamic Hub, Global HQ</span>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} The Ethical Muslim Consumer Guide. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
