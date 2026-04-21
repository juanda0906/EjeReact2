import './Services.css';

const services = [
  { icon: '🚀', title: 'Fast Development', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
  { icon: '🎨', title: 'Creative Design', description: 'Sed feugiat arcu ut orci porta, eget porttitor felis.' },
  { icon: '📱', title: 'Responsive Layout', description: 'Duis et turpis eros. Sed a nisl ullamcorper.' },
  { icon: '🔒', title: 'Secure Solutions', description: 'Tempus augue at, rutrum lacus consectetur.' },
];

function Services() {
  return (
    <section id="services" className="services">
      <div className="container">
        <h2 className="section-title">Our Services</h2>
        <p className="section-subtitle">What we offer to our clients</p>
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className="service-card" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;