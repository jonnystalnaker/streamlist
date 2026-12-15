import { NavLink } from 'react-router-dom';
import Icon from './Icon.jsx';
import './NavBar.css';

const links = [
  { to: '/', label: 'Watchlist', icon: 'playlist_play', end: true },
  { to: '/movies', label: 'Movies', icon: 'movie' },
  { to: '/cart', label: 'Cart', icon: 'shopping_cart' },
  { to: '/about', label: 'About', icon: 'info' },
];

function NavBar() {
  return (
    <header className="navbar">
      <NavLink to="/" className="brand" aria-label="StreamList home">
        <img src="/favicon.svg" alt="" width="42" height="36" />
        StreamList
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
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default NavBar;
