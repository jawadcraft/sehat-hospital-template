import { Link } from 'react-router-dom';
import { Globe, LifeBuoy, MapPin, Siren } from 'lucide-react';
import { hospital, openingSummary } from '../../data/site';

export function TopBar({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="topbar" inert={hidden}>
      <div className="container topbar__inner">
        <div className="topbar__group topbar__group--emergency">
          <Siren size={13} aria-hidden="true" />
          <span className="topbar__label">Emergency, 24/7</span>
          <a href={`tel:${hospital.phone.emergency.replace(/[^+\d]/g, '')}`} className="topbar__phone">
            {hospital.phone.emergency}
          </a>
        </div>
        <div className="topbar__group topbar__group--hours">
          <MapPin size={13} aria-hidden="true" />
          <Link to="/contact">{hospital.locationPrompt}</Link>
          <span className="topbar__divider" aria-hidden="true" />
          <span>{openingSummary}</span>
        </div>
        <div className="topbar__group topbar__group--support">
          <LifeBuoy size={13} aria-hidden="true" />
          <Link to="/contact">Patient support</Link>
          <span className="topbar__divider" aria-hidden="true" />
          <Globe size={13} aria-hidden="true" />
          <span>English</span>
        </div>
      </div>
    </div>
  );
}

export function MobileTopBar() {
  return (
    <div className="mobile-topbar">
      <a
        href={`tel:${hospital.phone.emergency.replace(/[^+\d]/g, '')}`}
        className="mobile-topbar__emergency"
      >
        <Siren size={14} aria-hidden="true" />
        <span className="mobile-topbar__label">Emergency</span>
        <span className="mobile-topbar__value">{hospital.phone.emergency}</span>
      </a>
      <Link to="/contact" className="mobile-topbar__location">
        <MapPin size={13} aria-hidden="true" />
        <span>Blue Area</span>
      </Link>
    </div>
  );
}
