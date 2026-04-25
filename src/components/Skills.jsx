import './Skills.css'

const SKILL_GROUPS = [
  {
    category: 'Programming',
    icon: '💻',
    color: '#7c6bff',
    skills: ['Java (Basic)', 'Python (Basic)'],
  },
  {
    category: 'Tools',
    icon: '🛠',
    color: '#ff6b9d',
    skills: ['VS Code', 'Git', 'GitHub', 'MIT App Inventor'],
  },
  {
    category: 'Software',
    icon: '📱',
    color: '#4ade80',
    skills: ['MS Office', 'Canva', 'Google Workspace'],
  },
  {
    category: 'Technologies',
    icon: '🤖',
    color: '#fbbf24',
    skills: ['AI Tools (ChatGPT, Claude, Copilot)'],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <p className="section-tag">Skills</p>
        <h2 className="section-title">Technical Skills</h2>
        <p className="section-subtitle">
          Tools and technologies I've worked with in my projects and learning journey.
        </p>

        <div className="skills-grid">
          {SKILL_GROUPS.map(({ category, icon, color, skills }) => (
            <div key={category} className="skill-card card">
              <div className="skill-card-header">
                <span className="skill-icon" style={{ background: `${color}18`, border: `1px solid ${color}30` }}>
                  {icon}
                </span>
                <h3 className="skill-category" style={{ color }}>{category}</h3>
              </div>
              <div className="skill-tags">
                {skills.map((s) => (
                  <span key={s} className="skill-tag" style={{ '--tag-color': color }}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
