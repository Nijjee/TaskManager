import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="brand">Task Manager</h2>
      <div className="nav-links">
        <NavLink to="/" end>Главная</NavLink>
        <NavLink to="/favorites">Избранное</NavLink>
        <NavLink to="/stats">Статистика</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;