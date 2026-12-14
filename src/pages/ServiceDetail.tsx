import { Link, useParams } from 'react-router-dom';
import { ArrowUpRight, CalendarPlus, Phone } from 'lucide-react';
import { Seo } from '../components/common/Seo';
import { PageHero } from '../components/common/PageHero';
import { DemoNotice } from '../components/common/DemoNotice';
import { SectionHeading } from '../components/common/SectionHeading';
import { FAQAccordion } from '../components/common/FAQAccordion';
import { DepartmentCard } from '../components/departments/DepartmentCard';
import { AppointmentCTA } from '../components/common/AppointmentCTA';
import { getService } from '../data/services';
import { getDepartment } from '../data/departments';
import { hospital } from '../data/site';
import NotFound from './NotFound';

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? getService(slug) : undefined;

  if (!service) {
    return <NotFound />;
  }

  const relatedDepartments = service.relatedDepartments
    .map((departmentSlug) => getDepartment(departmentSlug))
    .filter((department): department is NonNullable<typeof department> => Boolean(department));

  return (
    <>
      <Seo
        title={service.name}
        description={`${service.shortDescription} An illustrative service page for Aurelia Care Hospital.`}
        path={`/services/${service.slug}`}
        image={service.image}
        breadcrumbs={[
          { name: 'Services', path: '/services' },
          { name: service.name, path: `/services/${service.slug}` },
        ]}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'MedicalWebPage',
          name: `${service.name} — Aurelia Care Hospital`,
          description: service.shortDescription,
          isPartOf: { '@type': 'WebSite', name: hospital.name, url: hospital.url },
          disambiguatingDescription:
            'Fictional service information created for a website demonstration. Not medical advice and not a real service offering.',
        }}
      />
      <PageHero
        title={service.name}
        lead={service.tagline}
        breadcrumbs={[
          { name: 'Services', path: '/services' },
          { name: service.name, path: `/services/${service.slug}` },
        ]}
        context={`${service.category} · illustrative service`}
        meta={[
          { label: 'Service type', value: service.category },
          { label: 'Access', value: 'Illustrative information' },
          { label: 'Emergency', value: '24/7 · fictional' },
        ]}
        image={service.image}
        imageAlt={service.image ? `Illustrative image for ${service.name}` : undefined}
        actions={
          <>
            <Link to="/appointment" className="btn btn--primary">
              <CalendarPlus size={17} aria-hidden="true" />
              Book an appointment
            </Link>
            <Link to="/contact" className="btn btn--secondary">
              Ask a question
            </Link>
          </>
        }
      />

      <section className="inner-section">
        <div className="container service-detail-layout">
          <div className="service-detail-main">
            <div className="content-block">
              <p className="about-context">Service overview</p>
              <h2>{service.name} at Aurelia</h2>
              {service.overview.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
              <DemoNotice>
                This page is general educational content from a fictional hospital. It does not
                assess your symptoms, confirm eligibility or replace advice from a qualified
                clinician.
              </DemoNotice>
            </div>

            <div className="service-lists">
              <div>
                <h2>Who may need this service</h2>
                <ul className="list-checks list-checks--single">
                  {service.whoMayNeed.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h2>Available facilities</h2>
                <ul className="list-checks list-checks--single">
                  {service.facilities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="service-preparation">
              <h2>Patient preparation guidance</h2>
              <p>
                These are general examples only. A real service would give you written instructions
                for your specific appointment, test or procedure.
              </p>
              <ol className="numbered-list">
                {service.preparation.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            </div>

            <div className="service-contact-strip">
              <div>
                <h2>Need to discuss this service?</h2>
                <p>
                  The fictional patient support team can help with general, non-urgent questions
                  about access and appointments.
                </p>
              </div>
              <a href={`tel:${hospital.phone.patientSupport.replace(/[^+\d]/g, '')}`} className="btn btn--secondary">
                <Phone size={16} aria-hidden="true" />
                {hospital.phone.patientSupport}
              </a>
            </div>

            <div className="service-faq">
              <h2>Frequently asked questions</h2>
              <FAQAccordion items={service.faqs} idPrefix={`service-${service.slug}`} defaultOpen={null} />
            </div>
          </div>

          <aside className="service-detail-aside">
            <div className="sidebar-stack sidebar-sticky">
              <div className="sidebar-card sidebar-card--navy">
                <p className="booking-card__eyebrow">Appointments</p>
                <h2>Plan a demonstration visit</h2>
                <p>
                  The booking flow uses fictional availability and saves the result only in your
                  browser. No payment or medical record is involved.
                </p>
                <Link to="/appointment" className="btn btn--light btn--full">
                  <CalendarPlus size={16} aria-hidden="true" />
                  Start booking
                </Link>
                <p className="booking-card__note">Simulated · not a real appointment</p>
              </div>

              <div className="sidebar-card">
                <h2>At a glance</h2>
                <dl className="fact-list">
                  <div>
                    <dt>Category</dt>
                    <dd>{service.category}</dd>
                  </div>
                  <div>
                    <dt>Related departments</dt>
                    <dd>{relatedDepartments.length}</dd>
                  </div>
                  <div>
                    <dt>Emergency</dt>
                    <dd>24/7 · fictional</dd>
                  </div>
                </dl>
              </div>

              <div className="sidebar-card sidebar-card--mint">
                <h2>Related departments</h2>
                <ul className="aside-link-list">
                  {relatedDepartments.map((department) => (
                    <li key={department.slug}>
                      <Link to={`/departments/${department.slug}`}>
                        {department.name}
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="inner-section inner-section--grey" aria-labelledby="related-service-departments-title">
        <div className="container">
          <SectionHeading
            title="Related departments"
            description="These fictional departments are connected to this service."
            id="related-service-departments-title"
          />
          <div className="department-grid">
            {relatedDepartments.map((department) => (
              <DepartmentCard department={department} key={department.slug} />
            ))}
          </div>
        </div>
      </section>

      <AppointmentCTA />
    </>
  );
}
