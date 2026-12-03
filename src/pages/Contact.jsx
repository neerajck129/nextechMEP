import { useRef } from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';
import useReveal from '../hooks/useReveal';
import useDocumentMeta from '../hooks/useDocumentMeta';
import Breadcrumb from '../components/Breadcrumb';
import Split from '../components/Split';
import Button from '../components/Button';
import ContactForm from '../components/ContactForm';

export default function Contact() {
  const root = useRef(null);
  useDocumentMeta(
    `Contact | ${siteConfig.company}`,
    'Contact Nextech MEP Solutions about your mechanical, electrical and plumbing engineering requirements.'
  );
  useReveal(root);

  return (
    <div ref={root}>
      <section className="page-hero page-hero--text">
        <div className="container">
          <Breadcrumb current="Contact" />
          <p className="eyebrow" data-fade>CONTACT NEXTECH</p>
          <Split as="h1" text="Let's Discuss Your Project." className="h1" />
          <p className="lead page-hero-text" data-fade data-delay="0.3">
            Tell us about your project requirements and prepare an enquiry for our team.
          </p>
        </div>
      </section>

      <section className="section contact-section">
        <div className="container contact-grid">
          <aside className="contact-info" data-fade>
            <h2 className="h3">{siteConfig.company}</h2>
            <p>Send us your project requirements and we will review them. You can also reach us directly using the details below.</p>
            <ul>
              <li><Phone size={18} aria-hidden="true" /><div><small>Phone</small><a href={siteConfig.phoneHref}>{siteConfig.phoneDisplay}</a></div></li>
              <li><Mail size={18} aria-hidden="true" /><div><small>Email</small><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></div></li>
              <li><MapPin size={18} aria-hidden="true" /><div><small>Country</small><span>{siteConfig.country}</span></div></li>
              {siteConfig.address && <li><div><small>Address</small><span>{siteConfig.address}</span></div></li>}
              {siteConfig.businessHours && <li><div><small>Hours</small><span>{siteConfig.businessHours}</span></div></li>}
            </ul>
            <Button href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer" variant="dark">Chat on WhatsApp</Button>
          </aside>
          <div data-fade data-delay="0.1"><ContactForm /></div>
        </div>
      </section>

      {siteConfig.mapEmbedUrl ? (
        <section className="section" aria-label="Location">
          <div className="container">
            <iframe className="map" title="Office location" src={siteConfig.mapEmbedUrl} loading="lazy" />
          </div>
        </section>
      ) : import.meta.env.DEV ? (
        <section className="section" aria-label="Location">
          <div className="container">
            <div className="map map--placeholder">Map placeholder (development only) — set mapEmbedUrl in src/data/siteConfig.js</div>
          </div>
        </section>
      ) : null}
    </div>
  );
}
