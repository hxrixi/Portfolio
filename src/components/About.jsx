import './About.css'

export default function About() {
  return (
    <section id="about">
      <div className="container about-grid">
        {/* Text */}
        <div className="about-text">
          <p className="section-tag">About Me</p>
          <h2 className="section-title">
            Passionate about<br />
            <span className="title-accent">technology and innovation</span>
          </h2>
          <p className="about-bio">
            Motivated Computer Science undergraduate and merit scholar with strong academic performance and leadership experience. Actively involved in hackathons, technical events, and incubation initiatives, with a growing focus on software development and innovation.
          </p>

          <div className="about-chips">
            {['Java', 'Python', 'MIT App Inventor', 'VS Code', 'Git'].map((c) => (
              <span key={c} className="chip">{c}</span>
            ))}
          </div>
        </div>

        {/* Card - Google style */}
        <div className="about-card card">
          <div className="about-card-header">
            <div className="card-avatar">HM</div>
            <div>
              <p className="card-name">Harini M</p>
              <p className="card-role">Computer Science Undergraduate</p>
            </div>
          </div>
          <div className="about-meta-grid">
            {[
              { icon: '🎓', label: 'Education', value: 'B.Sc. Computer Science' },
              { icon: '📍', label: 'Location',  value: 'India' },
              { icon: '💼', label: 'Status',    value: 'Open to Opportunities' },
              { icon: '🌐', label: 'Languages', value: 'English, Tamil' },
            ].map(({ icon, label, value }) => (
              <div key={label} className="meta-item">
                <span className="meta-icon">{icon}</span>
                <div>
                  <p className="meta-label">{label}</p>
                  <p className="meta-value">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
