import './Projects.css'

const PROJECTS = [
  {
    title: 'MIT App Inventor | Hackathon Project',
    description:
      'Developed a mobile app with emergency alert features for women\'s safety. Integrated quick-access alert system for real-time assistance.',
    tech: ['MIT App Inventor'],
    github: 'https://github.com/hxrixi',
    accent: '#7c6bff',
    size: 'large', // for bento grid
  },
  {
    title: 'Incubation Cell Website Development',
    description:
      'Built a responsive website as part of incubation training using AI. Focused on user-friendly design and modern web practices.',
    tech: ['HTML', 'CSS', 'JavaScript', 'AI Tools'],
    github: 'https://github.com/hxrixi',
    accent: '#ff6b9d',
    size: 'medium',
  },
  {
    title: 'Traffic Congestion Solution Prototype',
    description:
      'Designed an AI-based conceptual solution for urban traffic management.',
    tech: ['AI Tools', 'Prototyping'],
    github: 'https://github.com/hxrixi',
    accent: '#4ade80',
    size: 'small',
  },
]

function ProjectCard({ project }) {
  return (
    <div className={`project-card card ${project.size}`} style={{ '--project-accent': project.accent }}>
      <div className="project-top">
        <div className="project-icon" style={{ background: `${project.accent}15`, border: `1px solid ${project.accent}25` }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={project.accent} strokeWidth="2">
            <path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18"/>
          </svg>
        </div>
        <div className="project-links">
          <a href={project.github} target="_blank" rel="noreferrer" className="btn btn-ghost" aria-label="GitHub">
            GitHub →
          </a>
        </div>
      </div>

      <h3 className="project-title">{project.title}</h3>
      <p className="project-desc">{project.description}</p>

      <div className="project-tech">
        {project.tech.map((t) => (
          <span key={t} className="tech-tag">{t}</span>
        ))}
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <p className="section-tag">Portfolio</p>
        <h2 className="section-title">Projects</h2>
        <p className="section-subtitle">
          A showcase of my work in hackathons, incubation, and prototyping.
        </p>

        <div className="projects-grid">
          {PROJECTS.map((p) => <ProjectCard key={p.title} project={p} />)}
        </div>
      </div>
    </section>
  )
}
