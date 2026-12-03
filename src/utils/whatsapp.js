import { siteConfig } from '../data/siteConfig';

export function buildEnquiryMessage(v) {
  const lines = ['NEW PROJECT ENQUIRY — NEXTECH MEP SOLUTIONS', ''];
  lines.push(`Name: ${v.name.trim()}`);
  if (v.company.trim()) lines.push(`Company: ${v.company.trim()}`);
  lines.push(`Email: ${v.email.trim()}`);
  lines.push(`Phone: ${v.phone.trim()}`);
  lines.push(`Project Type: ${v.projectType}`);
  if (v.location.trim()) lines.push(`Project Location: ${v.location.trim()}`);
  lines.push(`Subject: ${v.subject.trim()}`, '', 'Project Details:', v.message.trim());
  return lines.join('\n');
}

export function buildWhatsAppUrl(message) {
  // Encode the message once only; the base URL is not encoded.
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function validateEnquiry(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Please enter your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Please enter a valid email address.';
  const digits = v.phone.replace(/\D/g, '');
  if (!/^[+\d\s()-]+$/.test(v.phone.trim()) || digits.length < 7 || digits.length > 15)
    e.phone = 'Please enter a valid phone number.';
  if (!v.projectType) e.projectType = 'Please select a project type.';
  if (v.subject.trim().length < 3) e.subject = 'Please enter a subject.';
  if (v.message.trim().length < 10) e.message = 'Please describe your project (at least 10 characters).';
  return e;
}
