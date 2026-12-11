import { NavLink } from 'react-router-dom';
import Icon from './Icon.jsx';

// One entry per route. NavLink adds the "active" class to the current page.
const links = [
  { to: '/', label: 'StreamList', icon: 'playlist_play', end: true },
  { to: '/movies', label: 'Movies', icon: 'movie' },
  { to: '/cart', label: 'Cart', icon: 'shopping_cart' },
  { to: '/about', label: 'About', icon: 'info' },
];

function NavBar() {
  return (
    <header className="navbar">
      <NavLink to="/" className="brand" aria-label="StreamList home">
        <Icon name="live_tv" filled className="brand-icon" />
        <span>
          EZTech<strong>Movie</strong>
        </span>
      </NavLink>
      <nav aria-label="Main navigation">
        <ul className="nav-links">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                end={link.end}
                className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
              >
                <Icon name={link.icon} />
                <span className="nav-label">{link.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default NavBar;
