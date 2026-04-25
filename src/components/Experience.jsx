import './Experience.css'

const EXPERIENCES = [
  {
    role: 'Vice Chairman – Technegen (CS Dept.)',
    org: 'Sankara College of Science and Commerce',
    period: 'Present',
    type: 'Leadership',
    color: '#7c6bff',
    points: [
      'Leading the Computer Science department association',
      'Organizing technical events and workshops',
    ],
  },
  {
    role: 'Incubation Cell Member',
    org: 'Sankara College of Science and Commerce',
    period: 'Present',
    type: 'Community',
    color: '#4ade80',
    points: [
      'Contributed to development and maintenance of CIA website',
      'Performed outreach and tele-calling for client coordination',
    ],
  },
  {
    role: 'Seminar Facilitator',
    org: 'Dr. R.V Arts and Science College',
    period: '2023',
    type: 'Event',
    color: '#ff6b9d',
    points: [
      'Conducted Hackathon Awareness Program for 120+ students',
      'Promoted participation in technical competitions',
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="exp-section">
      <div className="container">
        <p className="section-tag">My Journey</p>
        <h2 className="section-title">Experience</h2>
        <p className="section-subtitle">
          Where I've contributed, learned, and shipped real work.
        </p>

        <div className="timeline">
          {EXPERIENCES.map((exp, i) => (
            <div key={i} className="timeline-item">
              <div className="timeline-dot" style={{ background: exp.color, boxShadow: `0 0 12px ${exp.color}60` }} />
              <div className="exp-card card">
                <div className="exp-header">
                  <div>
                    <h3 className="exp-role">{exp.role}</h3>
                    <p className="exp-org">{exp.org}</p>
                  </div>
                  <div className="exp-meta">
                    <span className="exp-type" style={{ color: exp.color, background: `${exp.color}12`, border: `1px solid ${exp.color}25` }}>
                      {exp.type}
                    </span>
                    <span className="exp-period">{exp.period}</span>
                  </div>
                </div>
                <ul className="exp-points">
                  {exp.points.map((p, j) => (
                    <li key={j} className="exp-point">
                      <span className="point-dot" style={{ background: exp.color }} />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
