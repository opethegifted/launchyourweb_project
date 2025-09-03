export default function Services() {
  const services = ['Web Design','Web Development','SEO Optimization','Branding'];
  return (
    <section id="services" className="services reveal">
      <h2>Our Services</h2>
      <div className="services-grid">
        {services.map(s => (
          <div key={s} className="service-card">{s}</div>
        ))}
      </div>
    </section>
  );
}
