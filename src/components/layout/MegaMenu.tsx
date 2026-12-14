import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import {
  ArrowUpRight,
  Phone,
} from 'lucide-react';
import { hospital } from '../../data/site';
import { doctors } from '../../data/doctors';
import { CareLine } from '../common/CareLine';
import { ResponsiveImage } from '../common/ResponsiveImage';

interface MegaMenuProps {
  menu: string;
  onNavigate: () => void;
}

function MenuLink({
  to,
  children,
  onNavigate,
  meta,
}: {
  to: string;
  children: ReactNode;
  onNavigate: () => void;
  meta?: string;
}) {
  return (
    <Link to={to} className="mega-menu__link" onClick={onNavigate}>
      <span>
        {children}
        {meta ? <small>{meta}</small> : null}
      </span>
      <ArrowUpRight size={14} aria-hidden="true" />
    </Link>
  );
}

export function MegaMenu({ menu, onNavigate }: MegaMenuProps) {
  const featuredDoctor = doctors.find((doctor) => doctor.featured);

  if (menu === 'departments') {
    return (
      <div className="mega-menu" aria-label="Departments menu">
        <div className="mega-menu__grid">
          <div className="mega-menu__column">
            <p className="mega-menu__label">Centres of care</p>
            <MenuLink to="/departments/cardiology" onNavigate={onNavigate} meta="Heart & Lung">
              Cardiology
            </MenuLink>
            <MenuLink to="/departments/neurology" onNavigate={onNavigate} meta="Brain & Nerves">
              Neurology
            </MenuLink>
            <MenuLink to="/departments/orthopedics" onNavigate={onNavigate} meta="Bones & Joints">
              Orthopedics
            </MenuLink>
            <MenuLink to="/departments/pediatrics" onNavigate={onNavigate} meta="Women & Children">
              Pediatrics
            </MenuLink>
            <MenuLink to="/departments/gynecology-obstetrics" onNavigate={onNavigate} meta="Women & Children">
              Gynecology & Obstetrics
            </MenuLink>
            <MenuLink to="/departments/oncology" onNavigate={onNavigate} meta="Cancer Care">
              Oncology
            </MenuLink>
          </div>
          <div className="mega-menu__column">
            <p className="mega-menu__label">More specialties</p>
            <MenuLink to="/departments/gastroenterology" onNavigate={onNavigate}>
              Gastroenterology
            </MenuLink>
            <MenuLink to="/departments/dermatology" onNavigate={onNavigate}>
              Dermatology
            </MenuLink>
            <MenuLink to="/departments/ent" onNavigate={onNavigate}>
              Ear, Nose & Throat
            </MenuLink>
            <MenuLink to="/departments/ophthalmology" onNavigate={onNavigate}>
              Ophthalmology
            </MenuLink>
            <MenuLink to="/departments/internal-medicine" onNavigate={onNavigate}>
              Internal Medicine
            </MenuLink>
            <MenuLink to="/departments" onNavigate={onNavigate} meta="Browse all 20">
              All departments
            </MenuLink>
          </div>
          <div className="mega-menu__feature">
            <div className="mega-menu__feature-media">
              <ResponsiveImage
                src="/assets/images/hospital/exterior-dusk-1200.webp"
                alt=""
                sizes="360px"
                className="mega-menu__feature-image"
              />
            </div>
            <p className="mega-menu__label">Emergency care</p>
            <p className="mega-menu__feature-title">Urgent help, every hour of every day.</p>
            <a
              href={`tel:${hospital.phone.emergency.replace(/[^+\d]/g, '')}`}
              className="mega-menu__phone"
            >
              <Phone size={16} aria-hidden="true" />
              {hospital.phone.emergency}
            </a>
            <Link to="/emergency" className="mega-menu__feature-link" onClick={onNavigate}>
              Emergency information <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
            <CareLine tone="gold" className="mega-menu__line" />
            <p className="mega-menu__fine">Fictional contact · demonstration only</p>
          </div>
        </div>
      </div>
    );
  }

  if (menu === 'doctors') {
    return (
      <div className="mega-menu" aria-label="Doctors menu">
        <div className="mega-menu__grid">
          <div className="mega-menu__column">
            <p className="mega-menu__label">Find by specialty</p>
            <MenuLink to="/doctors?specialty=Cardiology" onNavigate={onNavigate}>
              Cardiology
            </MenuLink>
            <MenuLink to="/doctors?specialty=Neurology" onNavigate={onNavigate}>
              Neurology
            </MenuLink>
            <MenuLink to="/doctors?specialty=Orthopedics" onNavigate={onNavigate}>
              Orthopedics
            </MenuLink>
            <MenuLink to="/doctors?specialty=Pediatrics" onNavigate={onNavigate}>
              Pediatrics
            </MenuLink>
            <MenuLink to="/doctors?specialty=Oncology" onNavigate={onNavigate}>
              Oncology
            </MenuLink>
            <MenuLink to="/doctors?specialty=Psychiatry & Mental Health" onNavigate={onNavigate}>
              Psychiatry
            </MenuLink>
          </div>
          <div className="mega-menu__column">
            <p className="mega-menu__label">The directory</p>
            <MenuLink to="/doctors" onNavigate={onNavigate} meta="20 Pakistani profiles">
              All doctors
            </MenuLink>
            <MenuLink to="/doctors?availability=week" onNavigate={onNavigate}>
              Available this week
            </MenuLink>
            <MenuLink to="/doctors?sort=experience" onNavigate={onNavigate}>
              Most experienced
            </MenuLink>
            <MenuLink to="/doctors" onNavigate={onNavigate}>
              Languages spoken
            </MenuLink>
            <MenuLink to="/appointment" onNavigate={onNavigate}>
              Book an appointment
            </MenuLink>
          </div>
          <div className="mega-menu__feature mega-menu__feature--mint">
            <div className="mega-menu__feature-media">
              {featuredDoctor ? (
                <ResponsiveImage
                  src={featuredDoctor.image}
                  alt=""
                  sizes="360px"
                  className="mega-menu__feature-image"
                />
              ) : null}
            </div>
            <p className="mega-menu__label">Not sure who to see?</p>
            <p className="mega-menu__feature-title">
              Start with a conversation. Our patient support team can help you find the right clinic.
            </p>
            {featuredDoctor ? (
              <MenuLink to={`/doctors/${featuredDoctor.slug}`} onNavigate={onNavigate} meta={featuredDoctor.specialty}>
                Featured: {featuredDoctor.name}
              </MenuLink>
            ) : null}
            <Link to="/contact" className="mega-menu__feature-link" onClick={onNavigate}>
              Contact patient support <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (menu === 'services') {
    return (
      <div className="mega-menu" aria-label="Services menu">
        <div className="mega-menu__grid">
          <div className="mega-menu__column">
            <p className="mega-menu__label">Urgent and clinical</p>
            <MenuLink to="/services/emergency-care" onNavigate={onNavigate} meta="24/7">
              Emergency care
            </MenuLink>
            <MenuLink to="/services/diagnostic-imaging" onNavigate={onNavigate} meta="Diagnostics">
              Diagnostic imaging
            </MenuLink>
            <MenuLink to="/services/laboratory-testing" onNavigate={onNavigate} meta="Diagnostics">
              Laboratory testing
            </MenuLink>
            <MenuLink to="/services/surgical-services" onNavigate={onNavigate} meta="Surgery">
              Surgical services
            </MenuLink>
            <MenuLink to="/services/intensive-care" onNavigate={onNavigate} meta="Critical care">
              Intensive care
            </MenuLink>
          </div>
          <div className="mega-menu__column">
            <p className="mega-menu__label">Everyday care</p>
            <MenuLink to="/services/preventive-health-screening" onNavigate={onNavigate}>
              Preventive screening
            </MenuLink>
            <MenuLink to="/services/maternity-care" onNavigate={onNavigate}>
              Maternity care
            </MenuLink>
            <MenuLink to="/services/rehabilitation" onNavigate={onNavigate}>
              Rehabilitation
            </MenuLink>
            <MenuLink to="/services/pharmacy-information" onNavigate={onNavigate}>
              Pharmacy information
            </MenuLink>
            <MenuLink to="/services/ambulance-information" onNavigate={onNavigate}>
              Ambulance information
            </MenuLink>
            <MenuLink to="/services" onNavigate={onNavigate} meta="View all services">
              All services
            </MenuLink>
          </div>
          <div className="mega-menu__feature">
            <div className="mega-menu__feature-media">
              <ResponsiveImage
                src="/assets/images/facilities/imaging-suite-1200.webp"
                alt=""
                sizes="360px"
                className="mega-menu__feature-image"
              />
            </div>
            <p className="mega-menu__label">Plan your visit</p>
            <p className="mega-menu__feature-title">
              Choose a department, clinician and time in one guided flow.
            </p>
            <Link to="/appointment" className="mega-menu__cta" onClick={onNavigate}>
              Book an appointment
            </Link>
            <p className="mega-menu__fine">Simulated booking · saved in your browser</p>
          </div>
        </div>
      </div>
    );
  }

  if (menu === 'patient-guide') {
    return (
      <div className="mega-menu" aria-label="Patient guide menu">
        <div className="mega-menu__grid">
          <div className="mega-menu__column">
            <p className="mega-menu__label">Before and during your visit</p>
            <MenuLink to="/patient-guide#first-visit" onNavigate={onNavigate}>
              Your first visit
            </MenuLink>
            <MenuLink to="/patient-guide#appointment-preparation" onNavigate={onNavigate}>
              Preparing for an appointment
            </MenuLink>
            <MenuLink to="/patient-guide#admission" onNavigate={onNavigate}>
              Hospital admission
            </MenuLink>
            <MenuLink to="/patient-guide#discharge" onNavigate={onNavigate}>
              Discharge information
            </MenuLink>
            <MenuLink to="/patient-guide#visiting" onNavigate={onNavigate}>
              Visiting hours
            </MenuLink>
          </div>
          <div className="mega-menu__column">
            <p className="mega-menu__label">Support and information</p>
            <MenuLink to="/patient-guide#rights" onNavigate={onNavigate}>
              Rights & responsibilities
            </MenuLink>
            <MenuLink to="/patient-guide#billing" onNavigate={onNavigate}>
              Insurance & billing
            </MenuLink>
            <MenuLink to="/patient-guide#documents" onNavigate={onNavigate}>
              Documents to bring
            </MenuLink>
            <MenuLink to="/faq" onNavigate={onNavigate}>
              Frequently asked questions
            </MenuLink>
            <MenuLink to="/health-library" onNavigate={onNavigate}>
              Health library
            </MenuLink>
          </div>
          <div className="mega-menu__feature mega-menu__feature--mint">
            <div className="mega-menu__feature-media">
              <ResponsiveImage
                src="/assets/images/hospital/reception-1200.webp"
                alt=""
                sizes="360px"
                className="mega-menu__feature-image"
              />
            </div>
            <p className="mega-menu__label">Need help finding your way?</p>
            <p className="mega-menu__feature-title">
              Patient support can help with appointments, access needs and general questions.
            </p>
            <a
              href={`tel:${hospital.phone.patientSupport.replace(/[^+\d]/g, '')}`}
              className="mega-menu__phone mega-menu__phone--dark"
            >
              <Phone size={16} aria-hidden="true" />
              {hospital.phone.patientSupport}
            </a>
            <Link to="/contact" className="mega-menu__feature-link" onClick={onNavigate}>
              Contact us <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
            <p className="mega-menu__fine">Fictional contact · demonstration only</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mega-menu" aria-label="Search menu">
      <div className="mega-menu__grid mega-menu__grid--single">
        <div className="mega-menu__column">
          <p className="mega-menu__label">Quick links</p>
          <MenuLink to="/doctors" onNavigate={onNavigate}>
            Find a doctor
          </MenuLink>
          <MenuLink to="/departments" onNavigate={onNavigate}>
            Browse departments
          </MenuLink>
          <MenuLink to="/appointment" onNavigate={onNavigate}>
            Book an appointment
          </MenuLink>
          <MenuLink to="/emergency" onNavigate={onNavigate}>
            Emergency information
          </MenuLink>
        </div>
        <div className="mega-menu__column">
          <p className="mega-menu__label">Support</p>
          <MenuLink to="/patient-guide" onNavigate={onNavigate}>
            Patient guide
          </MenuLink>
          <MenuLink to="/faq" onNavigate={onNavigate}>
            FAQs
          </MenuLink>
          <MenuLink to="/contact" onNavigate={onNavigate}>
            Contact the hospital
          </MenuLink>
          <MenuLink to="/health-library" onNavigate={onNavigate}>
            Health library
          </MenuLink>
        </div>
      </div>
    </div>
  );
}
