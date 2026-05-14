import { NavLink } from 'react-router-dom'
import './Nav.css'

const links = [
  { to: '/colors',         label: 'Colors' },
  { to: '/typography',     label: 'Typography' },
  { to: '/voice',          label: 'Voice' },
  { to: '/components',     label: 'Components' },
  { to: '/unstated-rules', label: 'Unstated Rules' },
]

export default function Nav() {
  return (
    <header className="nav">
      <div className="nav__inner">
        <NavLink to="/" className="nav__wordmark">
          Northwestern<br />
          <span>Brand Skills</span>
        </NavLink>
        <nav className="nav__links">
          {links.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => `nav__link${isActive ? ' nav__link--active' : ''}`}
            >
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
