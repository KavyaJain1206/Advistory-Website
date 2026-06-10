import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { serviceMenuItems } from '../data/siteContent';

function BrandMark() {
  return (
    <span className="brand-mark" aria-hidden="true">
      <svg viewBox="0 0 96 96" focusable="false">
        <rect x="8" y="8" width="80" height="80" rx="18" fill="#1E1B18"></rect>
        <path d="M25 66V39H34V66H25Z" fill="#E8DDCC"></path>
        <path d="M43.5 66V29H52.5V66H43.5Z" fill="#B08A45"></path>
        <path d="M62 66V45H71V66H62Z" fill="#E8DDCC"></path>
        <path d="M23 69.5H73" stroke="#E8DDCC" strokeWidth="4" strokeLinecap="round"></path>
        <path d="M27 31C39 38 52.5 22.5 69 27" stroke="#7B2E2F" strokeWidth="5" strokeLinecap="round"></path>
        <path d="M65 22L70 27L64 32" stroke="#7B2E2F" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"></path>
      </svg>
    </span>
  );
}

export default function SiteLayout() {
  const [navOpen, setNavOpen] = useState(false);
  const location = useLocation();
  const mainRef = useRef(null);

  useEffect(() => {
    setNavOpen(false);
    if (mainRef.current) {
      mainRef.current.focus({ preventScroll: true });
    }
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>
      <header className="site-header" data-header>
        <a className="brand" href="/" data-link aria-label="P K Jain & Associates home">
          <BrandMark />
          <span>
            <strong>P K Jain & Associates</strong>
            <small>Company Secretary · Jaipur</small>
          </span>
        </a>
        <button
          className="nav-toggle"
          type="button"
          data-nav-toggle
          aria-label="Open navigation"
          aria-expanded={navOpen}
          onClick={() => setNavOpen((current) => !current)}
        >
          <span></span>
          <span></span>
        </button>
        <nav className={`site-nav ${navOpen ? 'open' : ''}`} data-nav>
          <NavLink to="/" end data-link className={({ isActive }) => (isActive ? 'active' : undefined)}>
            Home
          </NavLink>
          <NavLink to="/about" data-link className={({ isActive }) => (isActive ? 'active' : undefined)}>
            About
          </NavLink>
          <div className="nav-group">
            <NavLink to="/services" data-link className={({ isActive }) => (isActive ? 'active' : undefined)}>
              Services
            </NavLink>
            <div className="nav-menu" data-service-menu>
              {serviceMenuItems.map((item) => (
                <Link key={item.href} to={item.href} data-link onClick={() => setNavOpen(false)}>
                  {item.title}
                </Link>
              ))}
            </div>
          </div>
          <NavLink to="/contact" data-link className={({ isActive }) => (isActive ? 'active' : undefined)}>
            Contact
          </NavLink>
        </nav>
      </header>

      <main id="app" tabIndex={-1} ref={mainRef}>
        <Outlet />
      </main>

      <footer className="site-footer">
        <div>
          <a className="footer-brand" href="/" data-link>
            P K Jain & Associates
          </a>
          <p>CS Pradeep Kumar Jain · FCS-1965 · COP No. 26987</p>
        </div>
        <div className="footer-links">
          <a href="tel:+919413300426">+91 9413300426</a>
          <a href="mailto:pradeepjaincs@gmail.com">pradeepjaincs@gmail.com</a>
          <a href="https://www.linkedin.com/in/pradeepjain-48b69435" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
        <p className="footer-note">© {new Date().getFullYear()} P K Jain & Associates. All enquiries are handled in confidence.</p>
      </footer>
    </>
  );
}
