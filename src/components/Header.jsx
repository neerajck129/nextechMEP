import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import Button from './Button';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <a href="#main" className="skip-link">Skip to content</a>
      <div className="container header-inner">
        <Link to="/" className="brand" aria-label={`${siteConfig.company} — home`}>
          <img src={siteConfig.logo} alt={siteConfig.company} width="1255" height="264" />
        </Link>

        <nav className="nav-desktop" aria-label="Primary">
          {siteConfig.nav.map((n) => (
            <NavLink key={n.to} to={n.to} end={n.to === '/'} className="nav-link">{n.label}</NavLink>
          ))}
          <Button to="/contact" className="btn-sm">Start a Project</Button>
        </nav>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      <div id="mobile-nav" className={`mobile-nav ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <nav aria-label="Mobile">
          {siteConfig.nav.map((n, i) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.to === '/'}
              className="mobile-link"
              style={{ '--i': i }}
              tabIndex={open ? 0 : -1}
            >
              <span className="mobile-num">0{i + 1}</span>{n.label}
            </NavLink>
          ))}
          <Button to="/contact" className="mobile-cta" tabIndex={open ? 0 : -1}>Start a Project</Button>
        </nav>
      </div>
    </header>
  );
}
