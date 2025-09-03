import React, { useEffect, useRef, useState } from "react";
import "./Hero.css";

const phrases = [
  "LaunchYourWeb365",
  "Fast. Modern. Cosmic.",
  "Websites that Convert.",
];

export default function Hero() {
  const canvasRef = useRef(null);
  const [text, setText] = useState("");
  const [pIndex, setPIndex] = useState(0);
  const [tIndex, setTIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  // Typing effect
  useEffect(() => {
    const full = phrases[pIndex];
    const speed = deleting ? 35 : 70;

    const timer = setTimeout(() => {
      if (!deleting) {
        setText(full.slice(0, tIndex + 1));
        setTIndex((i) => i + 1);
        if (tIndex + 1 === full.length) {
          setDeleting(true);
          // pause at full word
          setTimeout(() => {}, 600);
        }
      } else {
        setText(full.slice(0, tIndex - 1));
        setTIndex((i) => i - 1);
        if (tIndex - 1 === 0) {
          setDeleting(false);
          setPIndex((i) => (i + 1) % phrases.length);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tIndex, deleting, pIndex]);

  // Starfield canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let raf;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const stars = Array.from({ length: Math.floor(width / 6) }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      z: Math.random() * 0.8 + 0.2,
      v: Math.random() * 0.35 + 0.15,
    }));

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    function draw() {
      ctx.clearRect(0, 0, width, height);
      // subtle nebula gradient
      const grad = ctx.createRadialGradient(
        width * 0.25,
        height * 0.35,
        0,
        width * 0.25,
        height * 0.35,
        Math.max(width, height) * 0.8
      );
      grad.addColorStop(0, "rgba(0, 255, 200, 0.12)");
      grad.addColorStop(0.35, "rgba(0, 110, 255, 0.08)");
      grad.addColorStop(1, "rgba(3, 5, 25, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // stars
      stars.forEach((s) => {
        s.x += s.v * s.z;
        s.y -= s.v * 0.2;
        if (s.x > width || s.y < 0) {
          s.x = -10;
          s.y = Math.random() * height;
        }
        const size = s.z * 1.5;
        ctx.globalAlpha = 0.5 + s.z * 0.5;
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(s.x, s.y, size, size);
      });

      // occasional shooting star
      if (Math.random() < 0.02) {
        const sx = Math.random() * (width * 0.2);
        const sy = Math.random() * (height * 0.6) + 40;
        const len = Math.random() * 140 + 80;
        ctx.globalAlpha = 0.9;
        const gradLine = ctx.createLinearGradient(sx, sy, sx + len, sy - len * 0.4);
        gradLine.addColorStop(0, "rgba(255,255,255,0.95)");
        gradLine.addColorStop(1, "rgba(255,255,255,0)");
        ctx.strokeStyle = gradLine;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx + len, sy - len * 0.4);
        ctx.stroke();
      }

      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    }
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <section id="hero" className="hero-section">
      <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />

      {/* Comets overlay */}
      {[...Array(3)].map((_, i) => (
        <span className="hero-comet" key={i} style={{ animationDelay: `${i * 2.2}s` }} />
      ))}

      <div className="hero-inner container">
        <div className="hero-left">
          <div className="brand-badge">
            <span className="dot dot-green" />
            <span className="dot dot-blue" />
            <span className="dot dot-dark" />
            <span className="brand-name">LaunchYourWeb365</span>
          </div>

          <h1 className="hero-title">
            Build, Launch & Grow —
            <span className="gradient"> in 365 style</span>
          </h1>

          <p className="hero-typing">
            <span className="caret">{text}</span>
            <span className="cursor" />
          </p>

          <p className="hero-sub">
            Lightning-fast, modern websites with cosmic polish. Design, dev, SEO — done right.
          </p>

          <div className="hero-actions">
            <a href="#pricing" className="btn btn-primary">See Plans</a>
            <a href="#contact" className="btn btn-ghost">Get a Free Quote</a>
          </div>

          <div className="trust-row">
            <span className="chip">⚡ Fast Delivery</span>
            <span className="chip">🛡️ Secure & SEO-ready</span>
            <span className="chip">📱 Fully Responsive</span>
          </div>
        </div>

        <div className="hero-right">
          <div className="hero-art">
            {/* Replace with your asset in /src/assets/hero.png */}
            <img
              src="/src/assets/logo.png"
              alt="Cosmic website launch illustration"
              onError={(e) => {
                // fallback placeholder
                e.currentTarget.src = "https://images.unsplash.com/photo-1520975922215-230d3e1b6e5e?q=80&w=1200&auto=format&fit=crop";
              }}
            />
            <div className="orb orb-green" />
            <div className="orb orb-blue" />
          </div>
        </div>
      </div>
    </section>
  );
}
