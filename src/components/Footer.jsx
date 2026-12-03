import { Link } from 'react-router-dom';
import { Mail, Phone, MessageCircle } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import { services } from '../data/services';

export default function Footer() {
  const socials = Object.entries(siteConfig.social).filter(([, url]) => url);
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" aria-label={`${siteConfig.company} — home`}>
            <img src={siteConfig.logo} alt={siteConfig.company} width="1255" height="264" loading="lazy" />
          </Link>
          <p>{siteConfig.description}</p>
        </div>

        <nav aria-label="Footer">
          <h2 className="footer-title">Navigate</h2>
          <ul>
            {siteConfig.nav.map((n) => (
              <li key={n.to}><Link to={n.to}>{n.label}</Link></li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="footer-title">Services</h2>
          <ul>
            {services.map((s) => (
              <li key={s.id}><Link to="/about">{s.title}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="footer-title">Contact</h2>
          <ul className="footer-contact">
            <li><Mail size={16} aria-hidden="true" /><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></li>
            <li><Phone size={16} aria-hidden="true" /><a href={siteConfig.phoneHref}>{siteConfig.phoneDisplay}</a></li>
            <li><MessageCircle size={16} aria-hidden="true" /><a href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
            {siteConfig.address && <li className="footer-address">{siteConfig.address}</li>}
          </ul>
          {socials.length > 0 && (
            <ul className="footer-social">
              {socials.map(([name, url]) => (
                <li key={name}><a href={url} target="_blank" rel="noopener noreferrer">{name}</a></li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} {siteConfig.company}. All rights reserved.</p>
        <p>{siteConfig.country}</p>
      </div>
    </footer>
  );
}
