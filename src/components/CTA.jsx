import React from 'react';
import './CTA.css';

export default function CTA() {
  return (
    <section id="cta" className="cta-section">
      {/* Cosmic sparkles */}
      <div className="cta-sparkles">
        {[...Array(15)].map((_, i) => (
          <span key={i} className="sparkle"></span>
        ))}
      </div>

      {/* Comets */}
      {[...Array(2)].map((_, i) => (
        <span key={i} className="comet"></span>
      ))}

      <div className="cta-container">
        <h2>Ready to Launch Your Website?</h2>
        <p>
          Get your business online today with a professional, fast, and affordable website.  
          Let’s bring your ideas to life and make your brand stand out.
        </p>
        <a href="#contact" className="cta-button">Get Started Now</a>
      </div>
    </section>
  );
}
