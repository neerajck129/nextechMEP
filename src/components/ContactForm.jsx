import { useState } from 'react';
import { siteConfig } from '../data/siteConfig';
import { buildEnquiryMessage, buildWhatsAppUrl, validateEnquiry } from '../utils/whatsapp';
import Button from './Button';

const TYPES = ['Residential', 'Commercial', 'Hotels & Resorts', 'Healthcare', 'Institutional', 'IT & Offices', 'Other'];
const EMPTY = { name: '', company: '', email: '', phone: '', projectType: '', location: '', subject: '', message: '' };

function Field({ id, label, required, error, children }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}{required && <span aria-hidden="true"> *</span>}</label>
      {children}
      {error && <p className="field-error" id={`${id}-err`} role="alert">{error}</p>}
    </div>
  );
}

export default function ContactForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [waUrl, setWaUrl] = useState('');

  const set = (k) => (e) => {
    const next = { ...values, [k]: e.target.value };
    setValues(next);
    if (touched[k]) setErrors((p) => ({ ...p, [k]: validateEnquiry(next)[k] }));
  };
  const blur = (k) => () => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors((p) => ({ ...p, [k]: validateEnquiry(values)[k] }));
  };
  const props = (k) => ({
    id: k, name: k, value: values[k], onChange: set(k), onBlur: blur(k),
    'aria-invalid': errors[k] ? 'true' : undefined,
    'aria-describedby': errors[k] ? `${k}-err` : undefined,
  });

  const submit = (e) => {
    e.preventDefault();
    const found = validateEnquiry(values);
    setErrors(found);
    setTouched(Object.fromEntries(Object.keys(EMPTY).map((k) => [k, true])));
    const firstKey = Object.keys(found)[0];
    if (firstKey) { document.getElementById(firstKey)?.focus(); setWaUrl(''); return; }

    const url = buildWhatsAppUrl(buildEnquiryMessage(values));
    setWaUrl(url);
    // User-initiated: open WhatsApp in a new tab. Form values are kept.
    const a = document.createElement('a');
    a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer';
    document.body.appendChild(a); a.click(); a.remove();
  };

  return (
    <form className="contact-form" onSubmit={submit} noValidate>
      <div className="form-grid">
        <Field id="name" label="Full Name" required error={errors.name}>
          <input type="text" autoComplete="name" {...props('name')} />
        </Field>
        <Field id="company" label="Company Name">
          <input type="text" autoComplete="organization" {...props('company')} />
        </Field>
        <Field id="email" label="Email Address" required error={errors.email}>
          <input type="email" autoComplete="email" {...props('email')} />
        </Field>
        <Field id="phone" label="Phone Number" required error={errors.phone}>
          <input type="tel" autoComplete="tel" {...props('phone')} />
        </Field>
        <Field id="projectType" label="Project Type" required error={errors.projectType}>
          <select {...props('projectType')}>
            <option value="">Select a project type</option>
            {TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
        </Field>
        <Field id="location" label="Project Location">
          <input type="text" {...props('location')} />
        </Field>
        <div className="field-full">
          <Field id="subject" label="Subject" required error={errors.subject}>
            <input type="text" {...props('subject')} />
          </Field>
        </div>
        <div className="field-full">
          <Field id="message" label="Project Details / Message" required error={errors.message}>
            <textarea rows={6} {...props('message')} />
          </Field>
        </div>
      </div>

      <Button type="submit">Send Enquiry via WhatsApp</Button>
      <p className="form-note">
        WhatsApp will open with your enquiry prepared. Review and send the message to complete your enquiry.
      </p>

      {waUrl && (
        <div className="form-status" role="status">
          <p>
            Your enquiry is ready in WhatsApp but has not been sent yet. If WhatsApp did not open,{' '}
            <a href={waUrl} target="_blank" rel="noopener noreferrer">open the prepared message</a> or{' '}
            <a href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer">contact us directly on WhatsApp</a>.
          </p>
        </div>
      )}
    </form>
  );
}
