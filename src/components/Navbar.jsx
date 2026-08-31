import { NavLink } from 'react-router-dom'
import { NICKNAME } from '../data/content'
import './Navbar.css'

const LINKS = [
  { to: '/', label: 'Home', icon: '🏠' },
  { to: '/gallery', label: 'Memories', icon: '🖼️' },
  { to: '/messages', label: 'Notes', icon: '💌' },
  { to: '/finale', label: 'Celebrate', icon: '🎂' },
]

function Navbar() {
  return (
    <>
      <header className="topbar glass-panel">
        <NavLink to="/" className="brand" aria-label={`${NICKNAME}'s birthday home`}>
          <span className="brand-dot" />
          <span className="script">{NICKNAME}'s Day</span>
        </NavLink>
        <nav className="topnav" aria-label="Primary">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) => 'topnav-link' + (isActive ? ' is-active' : '')}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </header>

      <nav className="bottomnav glass-panel" aria-label="Primary mobile">
        {LINKS.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            className={({ isActive }) => 'bottomnav-link' + (isActive ? ' is-active' : '')}
          >
            <span className="bottomnav-icon" aria-hidden="true">{link.icon}</span>
            <span className="bottomnav-label">{link.label}</span>
          </NavLink>
        ))}
      </nav>
    </>
  )
}

export default Navbar
