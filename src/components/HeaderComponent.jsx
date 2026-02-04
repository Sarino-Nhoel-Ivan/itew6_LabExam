import { NavLink } from 'react-router-dom'

export default function HeaderComponent({ title = 'Student Info App', subtitle }) {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <div className="site-header__brand">
          <div className="site-header__logo" aria-hidden="true">S</div>
          <div>
            <h1 className="site-header__title">{title}</h1>
            {subtitle && <p className="site-header__subtitle">{subtitle}</p>}
          </div>
        </div>
        <nav className="site-nav" aria-label="Main">
          <NavLink
            to="/"
            className={({ isActive }) => `site-nav__link ${isActive ? 'site-nav__link--active' : ''}`}
            end
          >
            Home
          </NavLink>
          <NavLink
            to="/students"
            className={({ isActive }) => `site-nav__link ${isActive ? 'site-nav__link--active' : ''}`}
          >
            Students
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
