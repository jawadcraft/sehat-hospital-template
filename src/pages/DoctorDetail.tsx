import { Link, useParams } from 'react-router-dom';
import {
  ArrowUpRight,
  CalendarClock,
  CalendarPlus,
  CircleCheck,
  Languages,
  MapPin,
  Phone,
  Stethoscope,
} from 'lucide-react';
import { Seo } from '../components/common/Seo';
import { PageHero } from '../components/common/PageHero';
import { DemoNotice } from '../components/common/DemoNotice';
import { SectionHeading } from '../components/common/SectionHeading';
import { DoctorCard } from '../components/doctors/DoctorCard';
import { AppointmentCTA } from '../components/common/AppointmentCTA';
import { getDepartment } from '../data/departments';
import { getDoctor, getRelatedDoctors } from '../data/doctors';
import { hospital } from '../data/site';
import { formatPKR } from '../utils/currency';
import { useAppointmentStore } from '../store/appointmentStore';
import { getNextAvailableDate } from '../utils/appointments';
import { formatDate, WEEKDAYS } from '../utils/date';
import NotFound from './NotFound';

export default function DoctorDetail() {
  const { slug } = useParams<{ slug: string }>();
  const doctor = slug ? getDoctor(slug) : undefined;
  const appointments = useAppointmentStore((state) => state.appointments);

  if (!doctor) {
    return <NotFound />;
  }

  const department = getDepartment(doctor.departmentSlug);
  const related = getRelatedDoctors(doctor.slug, 3);
  const nextAvailable = getNextAvailableDate(doctor, appointments);
  const bookingLink = `/appointment?department=${doctor.departmentSlug}&doctor=${doctor.slug}`;
  const scheduleDays = doctor.availabilityDays.map((day) => WEEKDAYS[day]);

  return (
    <>
      <Seo
        title={`${doctor.name} — fictional profile`}
        description={`${doctor.title}. ${doctor.experience} years of illustrative experience. Fictional clinician profile for the Aurelia Care Hospital demonstration.`}
        path={`/doctors/${doctor.slug}`}
        image={doctor.image}
        type="profile"
        breadcrumbs={[
          { name: 'Doctors', path: '/doctors' },
          { name: doctor.name, path: `/doctors/${doctor.slug}` },
        ]}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'Physician',
          name: doctor.name,
          description: `${doctor.title}. ${doctor.bio[0]}`,
          image: `${hospital.url}${doctor.image}`,
          medicalSpecialty: doctor.specialty,
          knowsLanguage: doctor.languages,
          worksFor: { '@type': 'MedicalOrganization', name: hospital.name },
          disambiguatingDescription:
            'Fictional physician profile created for a website demonstration. This person is not a real medical professional. Qualifications and availability are illustrative.',
        }}
      />
      <PageHero
        title={doctor.name}
        lead={`${doctor.title} · ${doctor.specialty}`}
        breadcrumbs={[
          { name: 'Doctors', path: '/doctors' },
          { name: doctor.name, path: `/doctors/${doctor.slug}` },
        ]}
        context={`Fictional profile${department ? ` · ${department.name}` : ''}`}
        meta={[
          { label: 'Experience', value: `${doctor.experience} years · illustrative` },
          { label: 'Languages', value: doctor.languages.join(', ') },
          { label: 'Consultation', value: formatPKR(doctor.consultationFee) },
        ]}
        image={doctor.image}
        imageAlt={`Illustrative portrait of ${doctor.name}, a fictional physician`}
        actions={
          <>
            {doctor.acceptingNew ? (
              <Link to={bookingLink} className="btn btn--primary">
                <CalendarPlus size={17} aria-hidden="true" />
                Book an appointment
              </Link>
            ) : (
              <Link to="/emergency" className="btn btn--primary">
                Emergency information
              </Link>
            )}
            {department ? (
              <Link to={`/departments/${department.slug}`} className="btn btn--secondary">
                {department.name} department
              </Link>
            ) : null}
          </>
        }
      />

      <section className="inner-section">
        <div className="container doctor-profile-layout">
          <div className="doctor-profile-main">
            <DemoNotice title="Fictional clinician profile">
              {doctor.name} does not exist. This profile, including qualifications, experience,
              languages and availability, is illustrative and must not be used for real care or
              verification.
            </DemoNotice>

            <div className="profile-section">
              <p className="about-context">Biography</p>
              <h2>About {doctor.name.split(' ').slice(0, 2).join(' ')}</h2>
              {doctor.bio.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>

            <div className="profile-section">
              <h2>Areas of expertise</h2>
              <ul className="list-checks">
                {doctor.expertise.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="profile-section profile-section--split">
              <div>
                <h2>Qualifications</h2>
                <ul className="qualification-list">
                  {doctor.qualifications.map((qualification) => (
                    <li key={qualification}>
                      <CircleCheck size={16} aria-hidden="true" />
                      {qualification}
                      <span>illustrative</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2>Consultation information</h2>
                <dl className="fact-list">
                  <div>
                    <dt>Clinic days</dt>
                    <dd>{scheduleDays.join(', ')}</dd>
                  </div>
                  <div>
                    <dt>Hours</dt>
                    <dd>{doctor.hours}</dd>
                  </div>
                  <div>
                    <dt>Consultation</dt>
                    <dd>{formatPKR(doctor.consultationFee)} · simulated</dd>
                  </div>
                  <div>
                    <dt>Languages</dt>
                    <dd>{doctor.languages.join(', ')}</dd>
                  </div>
                  <div>
                    <dt>Location</dt>
                    <dd>{doctor.location}</dd>
                  </div>
                </dl>
              </div>
            </div>

            {department ? (
              <div className="profile-department">
                <span className="profile-department__icon" aria-hidden="true">
                  <Stethoscope size={21} />
                </span>
                <div>
                  <p className="about-context">Associated department</p>
                  <h2>{department.name}</h2>
                  <p>{department.shortDescription}</p>
                </div>
                <Link to={`/departments/${department.slug}`} className="btn btn--secondary btn--small">
                  View department
                </Link>
              </div>
            ) : null}
          </div>

          <aside className="doctor-profile-aside">
            <div className="sidebar-stack sidebar-sticky">
              <div className="sidebar-card booking-card">
                <p className="booking-card__eyebrow">Consultation</p>
                <h2>Book with {doctor.name}</h2>
                <p>
                  Choose a simulated appointment time in the guided booking flow. Nothing is sent
                  to a real hospital.
                </p>
                <dl className="fact-list">
                  <div>
                    <dt>Next availability</dt>
                    <dd>
                      {nextAvailable
                        ? formatDate(nextAvailable, { weekday: 'short', day: 'numeric', month: 'short' })
                        : 'Not currently bookable'}
                    </dd>
                  </div>
                  <div>
                    <dt>Clinic</dt>
                    <dd>
                      {doctor.availabilityDays.length
                        ? scheduleDays.join(', ')
                        : 'Emergency only'}
                    </dd>
                  </div>
                  <div>
                    <dt>Hours</dt>
                    <dd>{doctor.hours}</dd>
                  </div>
                  <div>
                    <dt>Location</dt>
                    <dd>{doctor.location}</dd>
                  </div>
                </dl>
                {doctor.acceptingNew ? (
                  <Link to={bookingLink} className="btn btn--primary btn--full">
                    <CalendarPlus size={16} aria-hidden="true" />
                    Book appointment
                  </Link>
                ) : (
                  <p className="booking-card__unavailable">
                    This fictional clinician does not take routine online bookings. Emergency care
                    is available without an appointment.
                  </p>
                )}
                <p className="booking-card__note">
                  No payment is collected · not a real medical appointment
                </p>
              </div>

              <div className="sidebar-card sidebar-card--mint">
                <h2>Questions before booking?</h2>
                <p>
                  Patient support can help with access needs, general questions and choosing a
                  clinic.
                </p>
                <a href={`tel:${hospital.phone.patientSupport.replace(/[^+\d]/g, '')}`} className="contact-quick">
                  <Phone size={15} aria-hidden="true" />
                  {hospital.phone.patientSupport}
                </a>
                <Link to="/contact" className="text-link">
                  Contact patient support
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>

              <div className="doctor-aside-meta">
                <p>
                  <Languages size={15} aria-hidden="true" />
                  {doctor.languages.join(' · ')}
                </p>
                <p>
                  <MapPin size={15} aria-hidden="true" />
                  {doctor.location}
                </p>
                <p>
                  <CalendarClock size={15} aria-hidden="true" />
                  {doctor.hours}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="inner-section inner-section--grey" aria-labelledby="related-doctors-title">
        <div className="container">
          <SectionHeading
            title="More fictional specialists"
            description="Explore other illustrative profiles in the Aurelia directory."
            id="related-doctors-title"
          />
          <div className="doctor-grid">
            {related.map((item) => (
              <DoctorCard doctor={item} key={item.slug} />
            ))}
          </div>
        </div>
      </section>

      <AppointmentCTA
        title="Book a demonstration consultation."
        description="Review a fictional clinician, choose a date and time, and save the simulated appointment to this browser."
      />
    </>
  );
}
