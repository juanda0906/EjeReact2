import './Hero.css';

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-overlay"></div>
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            Professional <span className="gradient-text">Business</span> Template
          </h1>
          <p className="hero-description">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed feugiat arcu ut orci porta, 
            eget porttitor felis suscipit. Sed a nisl ullamcorper, tempus augue at, rutrum lacus. 
            Duis et turpis eros.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary">
              LEARN MORE
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M4 10H16M16 10L10 4M16 10L10 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
            <button className="btn-secondary">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M8 6L14 10L8 14V6Z" fill="currentColor"/>
              </svg>
              WATCH VIDEO
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;