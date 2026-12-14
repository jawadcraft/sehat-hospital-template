import { Link } from 'react-router-dom';
import { Info, ShieldCheck } from 'lucide-react';
import { Seo } from '../components/common/Seo';
import { PageHero } from '../components/common/PageHero';
import { AppointmentWizard } from '../components/appointments/AppointmentWizard';

export default function Appointment() {
  return (
    <>
      <Seo
        title="Book an appointment"
        description="Use the guided Aurelia Care demonstration booking flow to choose a fictional department, clinician, date and time. Saved only in your browser."
        path="/appointment"
        breadcrumbs={[{ name: 'Book an appointment', path: '/appointment' }]}
      />
      <PageHero
        title="A calmer way to book."
        lead="Choose a department, fictional clinician and available time in one guided flow. Review every detail before saving a demonstration appointment to this browser."
        breadcrumbs={[{ name: 'Book an appointment', path: '/appointment' }]}
        context="Appointments"
        meta={[
          { label: 'Format', value: '7 guided steps' },
          { label: 'Data', value: 'Stored locally only' },
          { label: 'Status', value: 'Simulated · not real' },
        ]}
        actions={
          <>
            <span className="inline-note">
              <ShieldCheck size={16} aria-hidden="true" />
              No payment, medical record or real booking is created.
            </span>
            <Link to="/patient-guide" className="text-link">
              Read the patient guide
            </Link>
          </>
        }
      />

      <section className="booking-section">
        <div className="container">
          <div className="booking-disclaimer">
            <Info size={18} aria-hidden="true" />
            <div>
              <strong>This booking flow is a frontend demonstration.</strong>
              <p>
                It saves your choices and patient details in localStorage. Do not enter real medical
                information. If you need urgent help, call Rescue 1122 in Pakistan instead of using
                this form.
              </p>
            </div>
            <Link to="/emergency" className="text-link">
              Emergency information
            </Link>
          </div>
          <AppointmentWizard />
        </div>
      </section>
    </>
  );
}
