import React, { useState } from "react";
import "./Navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="nav-container">
        <a href="#hero" className="nav-logo">LaunchYourWeb365</a>

        <nav className={`nav-links ${open ? "open" : ""}`}>
          <a href="#services" onClick={() => setOpen(false)}>Services</a>
          
          <a href="#pricing" onClick={() => setOpen(false)}>Pricing</a>
          <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
        </nav>

        <button 
          className="nav-toggle" 
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation menu"
        >
          ☰
        </button>
      </div>
    </header>
  );
}
