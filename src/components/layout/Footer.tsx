import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, MapPin, Mail, Phone, Siren } from 'lucide-react';
import { hospital } from '../../data/site';
import { Logo } from './Logo';

const columns = [
  {
    title: 'The hospital',
    links: [
      { label: 'About Sehat', to: '/about' },
      { label: 'Facilities', to: '/facilities' },
      { label: 'Gallery', to: '/gallery' },
      { label: 'Careers', to: '/careers' },
      { label: 'Contact', to: '/contact' },
    ],
  },
  {
    title: 'Care and services',
    links: [
      { label: 'Departments', to: '/departments' },
      { label: 'Doctors', to: '/doctors' },
      { label: 'Medical services', to: '/services' },
      { label: 'Emergency care', to: '/emergency' },
      { label: 'Health library', to: '/health-library' },
    ],
  },
  {
    title: 'For patients',
    links: [
      { label: 'Book an appointment', to: '/appointment' },
      { label: 'Patient guide', to: '/patient-guide' },
      { label: 'Frequently asked questions', to: '/faq' },
      { label: 'My account', to: '/my-account' },
      { label: 'Patient support', to: '/contact' },
    ],
  },
  {
    title: 'Policies',
    links: [
      { label: 'Privacy policy', to: '/privacy-policy' },
      { label: 'Terms & conditions', to: '/terms' },
      { label: 'Accessibility', to: '/accessibility' },
      { label: 'Demo disclosure', to: '/terms#demonstration' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-contact-strip">
        <div className="container footer-contact-strip__inner">
          <div className="footer-contact-strip__item footer-contact-strip__item--emergency">
            <Siren size={20} aria-hidden="true" />
            <div>
              <p>Emergency, 24/7</p>
              <a href={`tel:${hospital.phone.emergency.replace(/[^+\d]/g, '')}`}>
                {hospital.phone.emergency}
              </a>
            </div>
          </div>
          <div className="footer-contact-strip__item">
            <MapPin size={20} aria-hidden="true" />
            <div>
              <p>Visit us</p>
              <span>
                {hospital.address.line1}, {hospital.locationPrompt}
              </span>
            </div>
          </div>
          <div className="footer-contact-strip__item">
            <Phone size={20} aria-hidden="true" />
            <div>
              <p>Patient support</p>
              <a href={`tel:${hospital.phone.patientSupport.replace(/[^+\d]/g, '')}`}>
                {hospital.phone.patientSupport}
              </a>
            </div>
          </div>
          <div className="footer-contact-strip__item">
            <Mail size={20} aria-hidden="true" />
            <div>
              <p>General enquiries</p>
              <a href={`mailto:${hospital.email.general}`}>{hospital.email.general}</a>
            </div>
          </div>
        </div>
      </div>

      <div className="container footer-main">
        <div className="footer-brand">
          <Logo tone="light" />
          <p className="footer-brand__tagline">{hospital.tagline}</p>
          <p className="footer-brand__note">
            A fictional multi-specialty hospital in Islamabad, created as a free, open-source
            hospital website template. Nothing on this site is a real medical service, appointment
            or record.
          </p>
          <div className="footer-brand__hours">
            <p>{hospital.hours.outpatient}</p>
            <p>{hospital.hours.saturday}</p>
          </div>
          <Link to="/appointment" className="footer-brand__cta">
            Book an appointment
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          <p className="footer-brand__social">{hospital.socialNote}</p>
          <a
            href="https://www.jawadiftikhar.com#contact"
            className="footer-brand__hire"
            target="_blank"
            rel="noreferrer noopener"
          >
            Need a custom website? Hire the developer
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>
        <nav className="footer-nav" aria-label="Footer">
          {columns.map((column) => (
            <div className="footer-nav__column" key={column.title}>
              <h2 className="footer-nav__title">{column.title}</h2>
              <ul>
                {column.links.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom__inner">
          <p>
            © {new Date().getFullYear()} {hospital.name}. Fictional brand and content.
          </p>
          <p className="footer-bottom__disclaimer">
            Frontend demonstration only. No real medical records, payments, or appointment
            confirmations are created.
          </p>
          <div className="footer-bottom__links">
            <Link to="/free-hospital-website-template">Free website template</Link>
            <span aria-hidden="true">·</span>
            <span>English</span>
            <span aria-hidden="true">·</span>
            <Link to="/accessibility">Accessibility</Link>
            <a href="#top" className="footer-bottom__top">
              Back to top
              <ArrowUp size={13} aria-hidden="true" />
            </a>
                <a className="footer-bottom__top" href="https://docs.jawadiftikhar.com/docs/sehat.html">Documentation</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
