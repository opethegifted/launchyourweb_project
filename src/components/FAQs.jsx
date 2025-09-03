import { useState } from 'react';
import './FAQs.css';

export default function FAQs() {
  const faqs = [
    {q:'What services do you offer?', a:'We offer web design, development, branding, and SEO.'},
    {q:'How long does a project take?', a:'It depends on the project, usually 2-6 weeks.'},
    {q:'Do you offer support?', a:'Yes, we provide post-launch support and maintenance.'},
  ];
  const [active, setActive] = useState(null);

  return (
    <section id="faqs" className="faqs-section">
      {/* Sparkles */}
      <div className="faqs-sparkles">
        {[...Array(10)].map((_, i) => <span key={i} className="sparkle"></span>)}
      </div>

      <div className="container">
        <h2 className="faq-title">Frequently Asked Questions</h2>
        <div className="faq-list">
          {faqs.map((f, i) => (
            <div
              key={i}
              className={`faq-item ${active===i ? 'active' : ''}`}
              onClick={() => setActive(active===i ? null : i)}
            >
              <h4>{f.q}</h4>
              <p className="faq-answer">{f.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
