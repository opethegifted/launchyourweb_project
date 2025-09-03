import React from 'react';
import './About.css';

export default function About() {
  return (
    <section id="about" className="about-section">
      {/* Cosmic sparkles */}
      <div className="about-sparkles">
        {[...Array(20)].map((_, i) => (
          <span key={i} className="sparkle"></span>
        ))}
      </div>

      <div className="container about-container">
        {/* Left side: Image */}
        <div className="about-image">
          <img 
            src="https://picsum.photos/500/400" 
            alt="About us"
          />
        </div>

        {/* Right side: Text */}
        <div className="about-text">
          <h2 className="animate-title">About LaunchYourWeb365</h2>
          <p className="animate-text">
            We’re passionate about helping businesses stand out online. 
            At <strong>LaunchYourWeb365</strong>, we build websites that are 
            fast, secure, and visually stunning. Whether you’re a small startup 
            or an established brand, we craft tailored digital experiences that 
            leave a lasting impression.
          </p>
          <ul className="about-list">
            <li>✅ Professional & modern designs</li>
            <li>✅ Mobile-first approach</li>
            <li>✅ Integrated payment systems</li>
            <li>✅ Ongoing support & growth</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
