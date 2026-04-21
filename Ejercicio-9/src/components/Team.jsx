import './Team.css';

const team = [
  { name: 'John Doe', position: 'CEO & Founder', image: 'https://via.placeholder.com/300x300/667eea/white?text=JD', social: { linkedin: '#', twitter: '#', github: '#' } },
  { name: 'Jane Smith', position: 'Creative Director', image: 'https://via.placeholder.com/300x300/764ba2/white?text=JS', social: { linkedin: '#', twitter: '#', github: '#' } },
  { name: 'Mike Johnson', position: 'Lead Developer', image: 'https://via.placeholder.com/300x300/667eea/white?text=MJ', social: { linkedin: '#', twitter: '#', github: '#' } },
  { name: 'Sarah Williams', position: 'UI/UX Designer', image: 'https://via.placeholder.com/300x300/764ba2/white?text=SW', social: { linkedin: '#', twitter: '#', github: '#' } },
];

function Team() {
  return (
    <section id="team" className="team">
      <div className="container">
        <h2 className="section-title">Our Team</h2>
        <p className="section-subtitle">Meet our creative professionals</p>
        <div className="team-grid">
          {team.map((member, index) => (
            <div key={index} className="team-card">
              <div className="team-image">
                <img src={member.image} alt={member.name} />
              </div>
              <h3>{member.name}</h3>
              <p>{member.position}</p>
              <div className="team-social">
                <a href={member.social.linkedin} className="social-link">🔗</a>
                <a href={member.social.twitter} className="social-link">🐦</a>
                <a href={member.social.github} className="social-link">💻</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Team;