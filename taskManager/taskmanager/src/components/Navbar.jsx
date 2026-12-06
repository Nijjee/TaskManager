import { NavLink } from 'react-router-dom';

const LINKS = [
  { to: '/', label: 'Задачи', end: true },
  { to: '/favorites', label: 'Избранное' },
  { to: '/stats', label: 'Статистика' },
];

function Navbar() {
  const today = new Date().toLocaleDateString('ru-RU', {
    weekday: 'short', day: 'numeric', month: 'long',
  });

  return (
    <header className="navbar">
      <div className="nav-inner">
        <NavLink to="/" className="brand">
          <span className="brand-box">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 12.5l5 5L20 6.5" />
            </svg>
          </span>
          <span>Задачник</span>
        </NavLink>
        <nav className="nav-links">
          {LINKS.map(({ to, label, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) => (isActive ? 'active' : '')}
            >
              {label}
            </NavLink>
          ))}
        </nav>
        <span className="nav-date">{today}</span>
      </div>
    </header>
  );
}

export default Navbar;