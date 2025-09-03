import React from "react";
import { motion } from "framer-motion";
import "./Features.css";

export default function Features() {
  return (
    <section id="features" className="features-section">
      <motion.h2
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        Features That Launch You Forward
      </motion.h2>

      <div className="features-grid">
        <motion.div
          className="feature-card"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          🚀 Fast & Responsive
        </motion.div>

        <motion.div
          className="feature-card"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          🌌 Cosmic Designs
        </motion.div>

        <motion.div
          className="feature-card"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          💡 Smart Solutions
        </motion.div>
      </div>
    </section>
  );
}
