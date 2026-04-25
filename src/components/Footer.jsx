import './Footer.css'

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

const NAV = ['about', 'skills', 'projects', 'experience', 'contact']

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <button className="footer-logo" onClick={() => scrollTo('hero')}>
          <span className="logo-bracket">&lt;</span>Dev<span className="logo-bracket">/&gt;</span>
        </button>

        <nav className="footer-nav">
          {NAV.map((id) => (
            <button key={id} className="footer-link" onClick={() => scrollTo(id)}>
              {id.charAt(0).toUpperCase() + id.slice(1)}
            </button>
          ))}
        </nav>

        <p className="footer-copy">
          © {new Date().getFullYear()} Alex Kumar. Built with React &amp; ❤️
        </p>
      </div>
    </footer>
  )
}
