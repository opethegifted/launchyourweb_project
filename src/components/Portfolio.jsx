// src/components/Portfolio.jsx
import React, { useEffect, useRef } from 'react';
import './Portfolio.css';
import { FaExternalLinkAlt } from 'react-icons/fa';

// Dummy portfolio items
const portfolioItems = [
  { title: "Cosmic Blog", img: "/images/portfolio1.jpg", link: "#" },
  { title: "LaunchYourShop", img: "/images/portfolio2.jpg", link: "#" },
  { title: "Star Dashboard", img: "/images/portfolio3.jpg", link: "#" },
  { title: "Galaxy Portfolio", img: "/images/portfolio4.jpg", link: "#" },
  { title: "Nebula Landing", img: "/images/portfolio5.jpg", link: "#" }
];

export default function Portfolio() {
  const carouselRef = useRef(null);

  useEffect(() => {
    const carousel = carouselRef.current;
    const speed = 0.5; // pixels per frame, adjust for slower/faster
    let raf;

    // Duplicate the items for seamless loop
    const cloneItems = () => {
      const children = Array.from(carousel.children);
      children.forEach(child => {
        const clone = child.cloneNode(true);
        carousel.appendChild(clone);
      });
    };
    cloneItems();

    let scrollPos = 0;
    const slide = () => {
      scrollPos += speed;
      if (scrollPos >= carousel.scrollWidth / 2) scrollPos = 0;
      carousel.scrollLeft = scrollPos;
      raf = requestAnimationFrame(slide);
    };
    slide();

    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <section className="portfolio-section">
      <div className="portfolio-sparkles">
        {[...Array(20)].map((_, i) => <div key={i} className="sparkle"></div>)}
      </div>
      <h2>Our Portfolio</h2>
      <div className="carousel-container" ref={carouselRef}>
        {portfolioItems.map((item, i) => (
          <div key={i} className="portfolio-card">
            <div className="card-image" style={{ backgroundImage: `url(${item.img})` }}></div>
            <div className="card-overlay">
              <h3>{item.title}</h3>
              <a href={item.link} className="portfolio-btn">
                <FaExternalLinkAlt /> View
              </a>
            </div>
          </div>
        ))}
      </div>
      <div className="comets">
        {[...Array(4)].map((_, i) => <div key={i} className="comet"></div>)}
      </div>
    </section>
  );
}
