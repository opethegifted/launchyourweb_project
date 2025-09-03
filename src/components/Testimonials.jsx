import React, { useState, useEffect } from "react";
import "../components/Testimonials.css";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Business Owner",
    feedback:
      "LaunchYourWeb365 completely transformed my business website. The animations and design made my brand look so professional!",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
    rating: 5,
  },
  {
    name: "Michael Lee",
    role: "Freelancer",
    feedback:
      "The website they built for me is modern, sleek, and responsive. My clients love it. Highly recommend!",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    rating: 4,
  },
  {
    name: "Emily Carter",
    role: "Startup Founder",
    feedback:
      "The creativity behind the design is unmatched. They don’t just build websites; they create experiences.",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    rating: 5,
  },
];

export default function Testimonial() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-slide every 5s
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="testimonial-section">
      {/* Cosmic sparkles */}
      <div className="testimonials-sparkles">
        {[...Array(15)].map((_, i) => (
          <span key={i} className="sparkle"></span>
        ))}
      </div>

      {/* Comets */}
      {[...Array(3)].map((_, i) => (
        <span key={i} className="comet"></span>
      ))}

      <h2 className="testimonial-title">What Our Clients Say</h2>

      <div className="carousel">
        <div
          className="carousel-inner"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {testimonials.map(({ name, role, feedback, image, rating }, i) => (
            <div key={i} className="testimonial-card">
              <img src={image} alt={name} className="testimonial-img" />
              <p className="testimonial-feedback">“{feedback}”</p>
              <div className="testimonial-rating">
                {Array.from({ length: 5 }, (_, idx) => (
                  <span key={idx} className={idx < rating ? "star filled" : "star"}>
                    ★
                  </span>
                ))}
              </div>
              <h3 className="testimonial-name">{name}</h3>
              <p className="testimonial-role">{role}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Dots */}
      <div className="testimonial-dots">
        {testimonials.map((_, i) => (
          <span
            key={i}
            className={`dot ${i === currentIndex ? "active" : ""}`}
            onClick={() => setCurrentIndex(i)}
          ></span>
        ))}
      </div>
    </section>
  );
}
