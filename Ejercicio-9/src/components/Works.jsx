import './Works.css';

const works = [
  { title: 'Project Alpha', category: 'Web Development', image: 'https://via.placeholder.com/400x300/667eea/white?text=Project+Alpha' },
  { title: 'Project Beta', category: 'Mobile App', image: 'https://via.placeholder.com/400x300/764ba2/white?text=Project+Beta' },
  { title: 'Project Gamma', category: 'UI/UX Design', image: 'https://via.placeholder.com/400x300/667eea/white?text=Project+Gamma' },
  { title: 'Project Delta', category: 'Branding', image: 'https://via.placeholder.com/400x300/764ba2/white?text=Project+Delta' },
];

function Works() {
  return (
    <section id="works" className="works">
      <div className="container">
        <h2 className="section-title">Recent Works</h2>
        <p className="section-subtitle">Some of our amazing projects</p>
        <div className="works-grid">
          {works.map((work, index) => (
            <div key={index} className="work-card">
              <div className="work-image">
                <img src={work.image} alt={work.title} />
                <div className="work-overlay">
                  <h3>{work.title}</h3>
                  <p>{work.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Works;