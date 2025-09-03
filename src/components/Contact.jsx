import React, { useRef, useState } from 'react';
import emailjs from 'emailjs-com';
import './Contact.css';

export default function Contact() {
  const form = useRef();
  const [messageSent, setMessageSent] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
  'service_ddocsxh',     // ✅ Service ID
  'template_es7xl1b',    // ✅ Template ID
  form.current,          
  'qW1zbOIpXZGSKyPuf'      // ✅ Public Key (NOT template id)
).then(
  (result) => {
    setMessageSent(true);
    form.current.reset();
    setTimeout(() => setMessageSent(false), 4000);
  },
  (error) => {
    alert('Failed to send the message, please try again.');
    console.error(error.text);
  }
);

  };

  return (
    <section id="contact" className="contact-section">
      {/* Cosmic sparkles */}
      <div className="contact-sparkles">
        {[...Array(20)].map((_, i) => <span key={i} className="sparkle"></span>)}
      </div>

      {/* Comets */}
      <div className="contact-comets">
        {[...Array(4)].map((_, i) => <span key={i} className="comet"></span>)}
      </div>

      <div className="container contact-container">
        <h2>Get in Touch</h2>
        <p className="contact-desc">
          Ready to launch your website? Send us a message and we’ll guide you on your cosmic journey.
        </p>

        <form ref={form} className="contact-form" onSubmit={sendEmail}>
          <input type="text" name="user_name" placeholder="Your Name" required />
          <input type="email" name="user_email" placeholder="Your Email" required />
          <textarea name="message" placeholder="Your Message" rows="5" required></textarea>
          <button type="submit" className="btn">Send Message</button>
        </form>

        {messageSent && (
          <div className="cosmic-message">
            🚀 Your message has been sent! We’ll contact you soon.
            <div className="message-stars">
              {[...Array(8)].map((_, i) => <span key={i} className="msg-star"></span>)}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
