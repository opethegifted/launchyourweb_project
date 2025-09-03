import React from 'react';
import './Pricing.css';

export default function Pricing() {
  const plans = [
    { name: "Starter", price: 15000, features: ["Responsive Design", "Basic SEO", "1 Page Website"] },
    { name: "Pro", price: 35000, features: ["Up to 5 Pages", "SEO Optimization", "Email Support"] },
    { name: "Premium", price: 60000, features: ["Unlimited Pages", "Advanced SEO", "Priority Support", "Custom Features"] }
  ];

  return (
    <section id="pricing" className="pricing-section">
      {/* Sparkles */}
      <div className="pricing-sparkles">
        {[...Array(20)].map((_, i) => <span key={i} className="sparkle"></span>)}
      </div>

      {/* Comets */}
      <div className="pricing-comets">
        {[...Array(5)].map((_, i) => <span key={i} className="comet"></span>)}
      </div>

      <div className="container">
        <h2>Our Pricing</h2>
        <div className="pricing-grid">
          {plans.map((plan, i) => (
            <div key={i} className={`pricing-card ${plan.name.toLowerCase()}`}>
              <h3>{plan.name}</h3>
              <p className="price">₦{plan.price.toLocaleString()}</p>
              <ul>
                {plan.features.map((f, j) => <li key={j}>• {f}</li>)}
              </ul>
              <a href="#contact" className="btn">Choose Plan</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
