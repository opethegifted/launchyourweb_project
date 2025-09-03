import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer id="contact" className="footer-section">
      {/* Comets */}
      {[...Array(4)].map((_, i) => <span key={i} className="comet-footer"></span>)}

      <div className="footer-content">
        <h2 className="footer-title">LaunchYourWeb365</h2>
        <p className="footer-desc">Reach out and let's launch your cosmic website today!</p>

        <div className="footer-links">
          <a href="#hero">Home</a>
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#contact">Contact</a>
        </div>

        <p className="copyright">&copy; 2025 LaunchYourWeb365. All rights reserved.</p>
      </div>
    </footer>
  );
}
