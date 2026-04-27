import './Hero.css'

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export default function Hero() {
  return (
    <section id="hero" className="hero">
      {/* Background elements - Google style abstract shapes */}
      <div className="hero-bg">
        <div className="hero-shape shape-1" />
        <div className="hero-shape shape-2" />
        <div className="hero-shape shape-3" />
        <div className="hero-dots" />
      </div>

      <div className="container hero-content">
        <div className="hero-badge fade-up" style={{ animationDelay: '0s' }}>
          <span className="badge-dot" />
          Available for work
        </div>

        <h1 className="hero-name fade-up" style={{ animationDelay: '0.1s' }}>
          Hi, I'm <span className="name-highlight">Harini M</span>
        </h1>

        <p className="hero-title fade-up" style={{ animationDelay: '0.2s' }}>
          Computer Science Undergraduate | Merit Scholar | Vice Chairman, Technegen (CS Dept.)
        </p>

        <p className="hero-tagline fade-up" style={{ animationDelay: '0.3s' }}>
          Passionate about software development and innovation, with a focus on creating impactful solutions through technology.
        </p>

        <div className="hero-actions fade-up" style={{ animationDelay: '0.4s' }}>
          <button className="btn btn-primary" onClick={() => scrollTo('projects')}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/>
            </svg>
            View Projects
          </button>
          <button className="btn btn-outline" onClick={() => scrollTo('contact')}>
            Contact Me
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
        </div>

        <div className="hero-stats fade-up" style={{ animationDelay: '0.5s' }}>
          {[
            { value: '3+', label: 'Projects Completed' },
            { value: '1+',  label: 'Year Experience'  },
            { value: '5+',  label: 'Skills Acquired'   },
          ].map(({ value, label }) => (
            <div key={label} className="stat-item">
              <span className="stat-value">{value}</span>
              <span className="stat-label">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="scroll-hint">
        <div className="scroll-line" />
        <span>scroll</span>
      </div>
    </section>
  )
}
