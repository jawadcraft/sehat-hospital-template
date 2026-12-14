import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  Phone,
  Siren,
} from 'lucide-react';
import { Seo } from '../components/common/Seo';
import { PageHero } from '../components/common/PageHero';
import { DemoNotice } from '../components/common/DemoNotice';
import { ContactForm } from '../components/contact/ContactForm';
import { ContactMap } from '../components/contact/ContactMap';
import { FAQAccordion } from '../components/common/FAQAccordion';
import { AppointmentCTA } from '../components/common/AppointmentCTA';
import { contactDepartments, faqGroups, hospital } from '../data/site';

export default function Contact() {
  const contactFaqs = [
    ...faqGroups.find((group) => group.category === 'Appointments')!.items.slice(0, 2),
    ...faqGroups.find((group) => group.category === 'Account and website')!.items.slice(0, 2),
  ];

  return (
    <>
      <Seo
        title="Contact us"
        description="Contact the fictional Aurelia Care Hospital demonstration. Fictional Pakistani phone details, department extensions, a demo enquiry form and a Google map of Blue Area, Islamabad."
        path="/contact"
        image="/assets/images/hospital/reception-1200.webp"
        breadcrumbs={[{ name: 'Contact', path: '/contact' }]}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: 'Contact Aurelia Care Hospital',
          description:
            'Fictional contact information for a hospital website demonstration.',
          mainEntity: {
            '@type': 'Hospital',
            name: hospital.name,
            url: hospital.url,
            telephone: hospital.phone.main,
            email: hospital.email.general,
            address: {
              '@type': 'PostalAddress',
              streetAddress: hospital.address.line1,
              addressLocality: 'Blue Area, Islamabad',
              postalCode: hospital.address.postcode,
              addressCountry: 'PK',
            },
            disambiguatingDescription:
              'Fictional hospital. All contact details and locations are illustrative and not real.',
          },
        }}
      />
      <PageHero
        title="Talk to a person, not a maze."
        lead="Questions about appointments, access needs or a non-clinical concern? Here is how the fictional Aurelia team would be reachable — and how to use the demonstration contact form."
        breadcrumbs={[{ name: 'Contact', path: '/contact' }]}
        context="Contact and patient support"
        meta={[
          { label: 'Main line', value: hospital.phone.main },
          { label: 'Patient support', value: 'Mon–Fri, 08:00–18:00' },
          { label: 'Enquiries', value: hospital.email.general },
        ]}
        image="/assets/images/hospital/reception-1200.webp"
        imageAlt="The illustrative reception lounge at Aurelia Care Hospital"
        actions={
          <>
            <a href={`tel:${hospital.phone.patientSupport.replace(/[^+\d]/g, '')}`} className="btn btn--primary">
              <Phone size={16} aria-hidden="true" />
              Call patient support
            </a>
            <Link to="/appointment" className="btn btn--secondary">
              Book an appointment
            </Link>
          </>
        }
      />

      <section className="inner-section">
        <div className="container">
          <DemoNotice>
            Every phone number, email address, department extension and location on this page is
            fictional. This page does not contact a real hospital. In a real emergency, call Rescue
            1122 (1122).
          </DemoNotice>

          <div className="contact-layout">
            <div className="contact-main">
              <ContactForm />
            </div>
            <aside className="contact-aside">
              <div className="contact-emergency">
                <span className="contact-emergency__icon" aria-hidden="true">
                  <Siren size={20} />
                </span>
                <p className="contact-emergency__label">Emergency, 24/7 · fictional</p>
                <a href={`tel:${hospital.phone.emergency.replace(/[^+\d]/g, '')}`}>
                  {hospital.phone.emergency}
                </a>
                <p>
                  For severe chest pain, breathing difficulty, signs of stroke or major injury, call
                  Rescue 1122 in Pakistan. Do not use a website form.
                </p>
                <Link to="/emergency" className="text-link">
                  Emergency guidance
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>

              <div className="sidebar-card">
                <h2>General contacts</h2>
                <ul className="contact-list">
                  <li>
                    <Phone size={16} aria-hidden="true" />
                    <div>
                      <span>Main hospital</span>
                      <a href={`tel:${hospital.phone.main.replace(/[^+\d]/g, '')}`}>{hospital.phone.main}</a>
                    </div>
                  </li>
                  <li>
                    <Phone size={16} aria-hidden="true" />
                    <div>
                      <span>Patient support</span>
                      <a href={`tel:${hospital.phone.patientSupport.replace(/[^+\d]/g, '')}`}>
                        {hospital.phone.patientSupport}
                      </a>
                    </div>
                  </li>
                  <li>
                    <Phone size={16} aria-hidden="true" />
                    <div>
                      <span>Billing & insurance</span>
                      <a href={`tel:${hospital.phone.billing.replace(/[^+\d]/g, '')}`}>{hospital.phone.billing}</a>
                    </div>
                  </li>
                  <li>
                    <Mail size={16} aria-hidden="true" />
                    <div>
                      <span>General enquiries</span>
                      <a href={`mailto:${hospital.email.general}`}>{hospital.email.general}</a>
                    </div>
                  </li>
                  <li>
                    <MapPin size={16} aria-hidden="true" />
                    <div>
                      <span>Fictional address</span>
                      <p>
                        {hospital.address.line1}
                        <br />
                        {hospital.address.line2}
                        <br />
                        {hospital.address.postcode}
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="sidebar-card sidebar-card--mint">
                <h2>Opening and visiting</h2>
                <ul className="contact-hours">
                  <li>
                    <Clock size={15} aria-hidden="true" />
                    <div>
                      <span>Outpatient clinics</span>
                      <p>{hospital.hours.outpatient}</p>
                    </div>
                  </li>
                  <li>
                    <Clock size={15} aria-hidden="true" />
                    <div>
                      <span>Friday clinics</span>
                      <p>{hospital.hours.saturday}</p>
                    </div>
                  </li>
                  <li>
                    <Clock size={15} aria-hidden="true" />
                    <div>
                      <span>Visiting</span>
                      <p>{hospital.hours.visiting}</p>
                    </div>
                  </li>
                  <li>
                    <Siren size={15} aria-hidden="true" />
                    <div>
                      <span>Emergency</span>
                      <p>{hospital.hours.emergency}</p>
                    </div>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="inner-section inner-section--grey" aria-labelledby="map-title">
        <div className="container">
          <div className="library-section-head">
            <div>
              <p className="about-context">Location and access</p>
              <h2 id="map-title">A real map, a fictional address.</h2>
            </div>
            <p>
              The map is a real Google Map of Blue Area, Islamabad, used only as a geographic reference
              for this fictional hospital. 12-A Jinnah Avenue does not exist.
            </p>
          </div>
          <ContactMap />
        </div>
      </section>

      <section className="inner-section" aria-labelledby="department-contacts-title">
        <div className="container contact-departments-layout">
          <div>
            <p className="about-context">Department contacts</p>
            <h2 id="department-contacts-title">Direct lines, in the fiction.</h2>
            <p className="contact-departments-intro">
              These extensions belong to a fictional switchboard. For a real hospital, use the
              contact details published by that provider.
            </p>
          </div>
          <div className="contact-departments">
            {contactDepartments.map((department) => (
              <div className="contact-department" key={department.name}>
                <div>
                  <h3>{department.name}</h3>
                  <p>
                    <MapPin size={13} aria-hidden="true" />
                    {department.location}
                  </p>
                </div>
                <a href={`tel:${hospital.phone.main.replace(/[^+\d]/g, '')}`}>
                  ext. {department.extension}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="inner-section inner-section--mint" aria-labelledby="contact-faq-title">
        <div className="container faq-layout">
          <div className="faq-layout__intro">
            <p className="about-context">Questions before you write</p>
            <h2 id="contact-faq-title">A few useful answers.</h2>
            <p>
              These FAQs are illustrative. They cannot replace a conversation with a real hospital
              or clinician.
            </p>
            <Link to="/faq" className="text-link">
              All frequently asked questions
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
          <FAQAccordion items={contactFaqs} idPrefix="contact-faq" defaultOpen={null} />
        </div>
      </section>

      <AppointmentCTA
        title="Prefer to book online?"
        description="The guided demo flow lets you choose a fictional clinician, date and time, then saves the appointment in your browser."
      />
    </>
  );
}
