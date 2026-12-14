import { Link, useParams } from 'react-router-dom';
import {
  ArrowUpRight,
  CalendarPlus,
  Clock,
  MapPin,
  Phone,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import { Seo } from '../components/common/Seo';
import { PageHero } from '../components/common/PageHero';
import { SectionHeading } from '../components/common/SectionHeading';
import { DemoNotice } from '../components/common/DemoNotice';
import { FAQAccordion } from '../components/common/FAQAccordion';
import { AppointmentCTA } from '../components/common/AppointmentCTA';
import { DepartmentCard } from '../components/departments/DepartmentCard';
import { ResponsiveImage } from '../components/common/ResponsiveImage';
import {
  getDepartment,
  getRelatedDepartments,
} from '../data/departments';
import { getDoctorsByDepartment } from '../data/doctors';
import { hospital } from '../data/site';
import { WEEKDAYS_SHORT } from '../utils/date';
import NotFound from './NotFound';

export default function DepartmentDetail() {
  const { slug } = useParams<{ slug: string }>();
  const department = slug ? getDepartment(slug) : undefined;

  if (!department) {
    return <NotFound />;
  }

  const specialistDoctors = getDoctorsByDepartment(department.slug);
  const related = getRelatedDepartments(department.slug, 3);
  const bookingLink = `/appointment?department=${department.slug}`;

  return (
    <>
      <Seo
        title={`${department.name} department`}
        description={`${department.shortDescription} Explore the fictional ${department.name} department at Aurelia Care Hospital.`}
        path={`/departments/${department.slug}`}
        image={department.image}
        breadcrumbs={[
          { name: 'Departments', path: '/departments' },
          { name: department.name, path: `/departments/${department.slug}` },
        ]}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'MedicalWebPage',
          name: `${department.name} — Aurelia Care Hospital`,
          description: department.shortDescription,
          about: { '@type': 'MedicalSpecialty', name: department.name },
          isPartOf: { '@type': 'WebSite', name: hospital.name, url: hospital.url },
          disambiguatingDescription:
            'Fictional department content created for a website demonstration. Not medical advice.',
        }}
      />
      <PageHero
        title={department.name}
        lead={department.tagline}
        breadcrumbs={[
          { name: 'Departments', path: '/departments' },
          { name: department.name, path: `/departments/${department.slug}` },
        ]}
        context={`${department.category} · ${department.location}`}
        meta={[
          {
            label: 'Specialist profiles',
            value: `${specialistDoctors.length} fictional`,
          },
          { label: 'Department line', value: `ext. ${department.phoneExtension}` },
          { label: 'Appointments', value: 'Mon–Fri · simulated' },
        ]}
        image={department.image}
        imageAlt={
          department.image
            ? `Illustrative view of the ${department.name} department`
            : undefined
        }
        actions={
          <>
            <Link to={bookingLink} className="btn btn--primary">
              <CalendarPlus size={17} aria-hidden="true" />
              Book an appointment
            </Link>
            <Link to="/contact" className="btn btn--secondary">
              Contact the department
            </Link>
          </>
        }
      />

      <section className="inner-section">
        <div className="container department-body">
          <div className="department-main">
            <div className="content-block">
              <p className="about-context">About the department</p>
              {department.intro.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
              <DemoNotice>
                This department page is fictional demonstration content. It is not a directory of a
                real clinical service, and the conditions and treatments listed are educational
                examples rather than a personal care plan.
              </DemoNotice>
            </div>

            <div className="department-care-lists">
              <div>
                <h2>Conditions we assess</h2>
                <ul className="list-checks list-checks--single">
                  {department.conditions.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h2>Services and procedures</h2>
                <ul className="list-checks list-checks--single">
                  {department.treatments.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="department-diagnostics">
              <div>
                <h2>Diagnostic services</h2>
                <ul className="department-diagnostics__list">
                  {department.diagnostics.map((item) => (
                    <li key={item}>
                      <span aria-hidden="true">
                        <Stethoscope size={16} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2>Facilities and equipment</h2>
                <ul className="department-diagnostics__list">
                  {department.facilities.map((item) => (
                    <li key={item}>
                      <span aria-hidden="true">
                        <ShieldCheck size={16} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="section-fineprint">
              Facilities, equipment and service details are illustrative. Always confirm current
              services, preparation and eligibility with a qualified provider.
            </p>
          </div>

          <aside className="department-aside">
            <div className="sidebar-stack sidebar-sticky">
              <div className="sidebar-card">
                <h2>Clinic details</h2>
                <dl className="fact-list">
                  <div>
                    <dt>Location</dt>
                    <dd>{department.location}</dd>
                  </div>
                  <div>
                    <dt>Department line</dt>
                    <dd>
                      {hospital.phone.main} · ext. {department.phoneExtension}
                    </dd>
                  </div>
                  <div>
                    <dt>Outpatient hours</dt>
                    <dd>Mon–Fri, 08:00–18:00</dd>
                  </div>
                  <div>
                    <dt>Emergency</dt>
                    <dd>Open 24/7</dd>
                  </div>
                </dl>
                <p className="sidebar-card__note">
                  Fictional contact details · demonstration only
                </p>
                <Link to={bookingLink} className="btn btn--primary btn--full">
                  <CalendarPlus size={16} aria-hidden="true" />
                  Book an appointment
                </Link>
                <a href={`tel:${hospital.phone.main.replace(/[^+\d]/g, '')}`} className="contact-quick">
                  <Phone size={15} aria-hidden="true" />
                  {hospital.phone.main}
                </a>
              </div>
              <div className="sidebar-card sidebar-card--mint">
                <h2>Not sure if this is the right clinic?</h2>
                <p>
                  Patient support can help you choose a starting point. For urgent symptoms, do not
                  wait for an appointment.
                </p>
                <Link to="/contact" className="text-link">
                  Contact patient support
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {specialistDoctors.length > 0 ? (
        <section className="inner-section inner-section--paper" aria-labelledby="specialists-title">
          <div className="container">
            <SectionHeading
              title="Consultant profile"
              description="Every clinician profile on this site is fictional and clearly labelled demonstration content."
              id="specialists-title"
              action={<span className="tag tag--demo">Illustrative profile</span>}
            />
            <div className="department-specialists">
              {specialistDoctors.map((doctor) => (
                <article className="specialist-spotlight" key={doctor.slug}>
                  <Link to={`/doctors/${doctor.slug}`} className="specialist-spotlight__media">
                    <ResponsiveImage
                      src={doctor.image}
                      alt={`Illustrative portrait of ${doctor.name}`}
                      sizes="(min-width: 900px) 260px, 100vw"
                      className="specialist-spotlight__image"
                    />
                  </Link>
                  <div className="specialist-spotlight__body">
                    <p className="specialist-spotlight__specialty">{doctor.specialty}</p>
                    <h3>
                      <Link to={`/doctors/${doctor.slug}`}>{doctor.name}</Link>
                    </h3>
                    <p className="specialist-spotlight__title">{doctor.title}</p>
                    <p className="specialist-spotlight__qualifications">
                      {doctor.qualifications.join(' · ')}
                    </p>
                    <p className="specialist-spotlight__bio">{doctor.bio[0]}</p>
                    <dl className="specialist-spotlight__facts">
                      <div>
                        <dt>Experience</dt>
                        <dd>{doctor.experience} years</dd>
                      </div>
                      <div>
                        <dt>Languages</dt>
                        <dd>{doctor.languages.join(', ')}</dd>
                      </div>
                      <div>
                        <dt>Clinic</dt>
                        <dd>
                          {doctor.availabilityDays
                            .map((day) => WEEKDAYS_SHORT[day])
                            .join(', ')}{' '}
                          · {doctor.hours}
                        </dd>
                      </div>
                    </dl>
                    <div className="specialist-spotlight__actions">
                      <Link to={`/doctors/${doctor.slug}`} className="btn btn--secondary btn--small">
                        View full profile
                      </Link>
                      {doctor.acceptingNew ? (
                        <Link
                          to={`/appointment?department=${department.slug}&doctor=${doctor.slug}`}
                          className="btn btn--primary btn--small"
                        >
                          Book appointment
                        </Link>
                      ) : (
                        <span className="specialist-spotlight__unavailable">
                          No routine online booking
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              ))}
              <aside className="specialist-team-card">
                <span className="specialist-team-card__icon" aria-hidden="true">
                  <Stethoscope size={24} />
                </span>
                <h3>The wider clinical team</h3>
                <p>
                  Behind every consultant profile, a real department would include nurses,
                  technologists, pharmacists, allied health professionals and administrative staff.
                  This demonstration focuses on the doctor directory only.
                </p>
                <div className="specialist-team-card__meta">
                  <span>
                    <Clock size={14} aria-hidden="true" />
                    Mon–Fri, 08:00–18:00
                  </span>
                  <span>
                    <MapPin size={14} aria-hidden="true" />
                    {department.location}
                  </span>
                </div>
                <Link to="/contact" className="text-link">
                  Contact the department
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </aside>
            </div>
          </div>
        </section>
      ) : null}

      <section className="inner-section" aria-labelledby="department-faq-title">
        <div className="container faq-layout">
          <div className="faq-layout__intro">
            <p className="about-context">Frequently asked</p>
            <h2 id="department-faq-title">Practical questions, answered.</h2>
            <p>
              These answers are illustrative and cannot replace individual advice from a qualified
              clinician.
            </p>
          </div>
          <FAQAccordion items={department.faqs} idPrefix={`dept-${department.slug}`} />
        </div>
      </section>

      <section className="inner-section inner-section--grey" aria-labelledby="related-title">
        <div className="container">
          <SectionHeading
            title="Related departments"
            description="Explore adjacent services in the fictional directory."
            id="related-title"
          />
          <div className="department-grid">
            {related.map((item) => (
              <DepartmentCard department={item} key={item.slug} />
            ))}
          </div>
        </div>
      </section>

      <AppointmentCTA
        title={`Book a ${department.name.toLowerCase()} appointment.`}
        description="The guided booking flow will preselect this department. Review the fictional clinician, date and time before saving anything."
      />
    </>
  );
}
