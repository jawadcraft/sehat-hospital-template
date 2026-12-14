import { Link } from 'react-router-dom';
import { ArrowUpRight, CalendarPlus, Phone } from 'lucide-react';
import { hospital } from '../../data/site';

interface AppointmentCTAProps {
  title?: string;
  description?: string;
  context?: string;
}

export function AppointmentCTA({
  title = 'Ready when you are.',
  description = 'Book a demonstration appointment in a guided flow, or speak with our fictional patient support team if you would like help choosing a clinic.',
  context = 'Appointments',
}: AppointmentCTAProps) {
  return (
    <section className="appointment-cta" aria-labelledby="appointment-cta-title">
      <div className="container appointment-cta__inner">
        <div className="appointment-cta__copy">
          <p className="appointment-cta__context">{context}</p>
          <h2 id="appointment-cta-title">{title}</h2>
          <p>{description}</p>
        </div>
        <div className="appointment-cta__actions">
          <Link to="/appointment" className="btn btn--primary">
            <CalendarPlus size={17} aria-hidden="true" />
            Book an appointment
          </Link>
          <Link to="/contact" className="btn btn--secondary">
            Contact patient support
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          <a href={`tel:${hospital.phone.patientSupport.replace(/[^+\d]/g, '')}`} className="appointment-cta__phone">
            <Phone size={15} aria-hidden="true" />
            {hospital.phone.patientSupport}
          </a>
          <span className="appointment-cta__note">
            Simulated booking · no real appointment is created · fictional contact
          </span>
        </div>
      </div>
    </section>
  );
}
