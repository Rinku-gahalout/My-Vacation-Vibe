import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { site } from '../data/site';

// Edit this list to add or remove navbar tabs
const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/blog', label: 'Blog' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <nav className="navbar navbar-expand-lg sticky-top main-nav">
      <div className="container">
        <Link className="navbar-brand brand" to="/" onClick={close}>
          <span className="brand-icon"><i className="bi bi-airplane-engines-fill"></i></span>
          <span>
            <b>My Vacation <em>Vibes</em></b>
            <small>{site.tagline}</small>
          </span>
        </Link>

        <button className="navbar-toggler" type="button" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>
          <i className={`bi ${open ? 'bi-x-lg' : 'bi-list'} fs-2`}></i>
        </button>

        <div className={`collapse navbar-collapse ${open ? 'show' : ''}`}>
          <ul className="navbar-nav ms-auto align-items-lg-center">
            {links.map((l) => (
              <li className="nav-item" key={l.to}>
                <NavLink
                  end={l.end}
                  to={l.to}
                  onClick={close}
                  className={({ isActive }) => `nav-link ${isActive ? 'active-link' : ''}`}
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <Link to="/contact" onClick={close} className="btn btn-orange ms-lg-3 mt-3 mt-lg-0">
            <i className="bi bi-send-fill me-2"></i>Enquire Now
          </Link>
        </div>
      </div>
    </nav>
  );
}
