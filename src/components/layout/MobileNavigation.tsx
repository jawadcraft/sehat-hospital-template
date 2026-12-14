import { useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  CalendarPlus,
  ChevronDown,
  CircleUser,
  MapPin,
  Phone,
  X,
} from 'lucide-react';
import { hospital } from '../../data/site';
import { useAuthStore } from '../../store/authStore';
import { useFocusTrap, useLockBodyScroll } from '../../hooks/useFocusTrap';
import { Logo } from './Logo';
import { ResponsiveImage } from '../common/ResponsiveImage';

interface MobileNavigationProps {
  open: boolean;
  onClose: () => void;
}

const navGroups = [
  {
    id: 'departments',
    label: 'Departments',
    links: [
      { label: 'All departments', to: '/departments' },
      { label: 'Cardiology', to: '/departments/cardiology' },
      { label: 'Neurology', to: '/departments/neurology' },
      { label: 'Orthopedics', to: '/departments/orthopedics' },
      { label: 'Pediatrics', to: '/departments/pediatrics' },
      { label: 'Gynecology & Obstetrics', to: '/departments/gynecology-obstetrics' },
      { label: 'Oncology', to: '/departments/oncology' },
      { label: 'Gastroenterology', to: '/departments/gastroenterology' },
    ],
  },
  {
    id: 'doctors',
    label: 'Doctors',
    links: [
      { label: 'All doctors', to: '/doctors' },
      { label: 'Available this week', to: '/doctors?availability=week' },
      { label: 'Most experienced', to: '/doctors?sort=experience' },
      { label: 'Book an appointment', to: '/appointment' },
    ],
  },
  {
    id: 'services',
    label: 'Services',
    links: [
      { label: 'All services', to: '/services' },
      { label: 'Emergency care', to: '/services/emergency-care' },
      { label: 'Diagnostic imaging', to: '/services/diagnostic-imaging' },
      { label: 'Surgical services', to: '/services/surgical-services' },
      { label: 'Preventive screening', to: '/services/preventive-health-screening' },
      { label: 'Maternity care', to: '/services/maternity-care' },
    ],
  },
  {
    id: 'patient-guide',
    label: 'Patient Guide',
    links: [
      { label: 'Patient guide overview', to: '/patient-guide' },
      { label: 'Your first visit', to: '/patient-guide#first-visit' },
      { label: 'Preparing for an appointment', to: '/patient-guide#appointment-preparation' },
      { label: 'Admission and discharge', to: '/patient-guide#admission' },
      { label: 'Visiting hours', to: '/patient-guide#visiting' },
      { label: 'Insurance and billing', to: '/patient-guide#billing' },
      { label: 'Frequently asked questions', to: '/faq' },
    ],
  },
];

export function MobileNavigation({ open, onClose }: MobileNavigationProps) {
  const hasSession = useAuthStore((state) => Boolean(state.session));
  const [openGroup, setOpenGroup] = useState<string | null>('departments');
  const drawerRef = useFocusTrap<HTMLDivElement>(open, onClose);
  useLockBodyScroll(open);

  if (typeof document === 'undefined') return null;

  return createPortal(
    open ? (
      <div className="mobile-nav">
        <div className="mobile-nav__backdrop" onClick={onClose} aria-hidden="true" />
        <div
          className="mobile-nav__drawer"
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          ref={drawerRef}
          tabIndex={-1}
        >
            <div className="mobile-nav__header">
              <Logo tone="dark" />
              <button
                type="button"
                className="icon-button"
                onClick={onClose}
                aria-label="Close navigation menu"
                data-autofocus
              >
                <X size={21} aria-hidden="true" />
              </button>
            </div>
            <div className="mobile-nav__body">
              <nav aria-label="Mobile navigation">
                <ul className="mobile-nav__list">
                  {[
                    { label: 'Home', to: '/' },
                    { label: 'About Us', to: '/about' },
                  ].map((link) => (
                    <li key={link.to}>
                      <Link to={link.to} className="mobile-nav__direct" onClick={onClose}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                  {navGroups.map((group) => {
                    const expanded = openGroup === group.id;
                    return (
                      <li key={group.id} className="mobile-nav__group">
                        <button
                          type="button"
                          className={`mobile-nav__group-trigger${expanded ? ' is-open' : ''}`}
                          aria-expanded={expanded}
                          aria-controls={`mobile-group-${group.id}`}
                          onClick={() => setOpenGroup(expanded ? null : group.id)}
                        >
                          <span>{group.label}</span>
                          <ChevronDown size={17} aria-hidden="true" />
                        </button>
                        {expanded ? (
                          <ul id={`mobile-group-${group.id}`} className="mobile-nav__sublist">
                            {group.links.map((link) => (
                              <li key={link.to}>
                                <Link to={link.to} onClick={onClose}>
                                  {link.label}
                                  <ArrowUpRight size={13} aria-hidden="true" />
                                </Link>
                              </li>
                            ))}
                          </ul>
                        ) : null}
                      </li>
                    );
                  })}
                  {[
                    { label: 'Health Library', to: '/health-library' },
                    { label: 'Contact', to: '/contact' },
                    { label: 'Emergency information', to: '/emergency' },
                    { label: 'Patient FAQ', to: '/faq' },
                  ].map((link) => (
                    <li key={link.to}>
                      <Link to={link.to} className="mobile-nav__direct" onClick={onClose}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="mobile-nav__actions">
                <Link to="/appointment" className="btn btn--light btn--full" onClick={onClose}>
                  <CalendarPlus size={17} aria-hidden="true" />
                  Book an appointment
                </Link>
                <Link
                  to={hasSession ? '/my-account' : '/login'}
                  className="btn btn--outline-light btn--full"
                  onClick={onClose}
                >
                  <CircleUser size={17} aria-hidden="true" />
                  {hasSession ? 'My account' : 'Patient login'}
                </Link>
              </div>

              <div className="mobile-nav__visual">
                <ResponsiveImage
                  src="/assets/images/hospital/atrium-detail-1200.webp"
                  alt=""
                  sizes="(min-width: 480px) 380px, 100vw"
                  className="mobile-nav__visual-image"
                />
                <p>Atrium · Blue Area, Islamabad</p>
              </div>

              <div className="mobile-nav__contact">
                <a href={`tel:${hospital.phone.emergency.replace(/[^+\d]/g, '')}`}>
                  <span className="mobile-nav__contact-label">Emergency, 24/7</span>
                  <span className="mobile-nav__contact-value">
                    <Phone size={16} aria-hidden="true" />
                    {hospital.phone.emergency}
                  </span>
                </a>
                <p>
                  <MapPin size={15} aria-hidden="true" />
                  {hospital.address.line1}, {hospital.locationPrompt}
                </p>
                <p className="mobile-nav__note">Fictional contact details · demonstration only</p>
              </div>
            </div>
        </div>
      </div>
    ) : null,
    document.body,
  );
}
