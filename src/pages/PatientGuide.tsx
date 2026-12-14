import { Link } from 'react-router-dom';
import { ArrowUpRight, CircleAlert, Phone } from 'lucide-react';
import { Seo } from '../components/common/Seo';
import { PageHero } from '../components/common/PageHero';
import { DemoNotice } from '../components/common/DemoNotice';
import { TableOfContents } from '../components/common/TableOfContents';
import { FAQAccordion } from '../components/common/FAQAccordion';
import { AppointmentCTA } from '../components/common/AppointmentCTA';
import { faqGroups, feeGuide, hospital, patientGuideSections } from '../data/site';

export default function PatientGuide() {
  const tocItems = [
    ...patientGuideSections.map((section) => ({
      id: section.id,
      label: section.title,
    })),
    { id: 'fees', label: 'Fees in PKR' },
  ];
  const faqItems = [
    ...faqGroups.find((group) => group.category === 'Appointments')!.items.slice(0, 3),
    ...faqGroups.find((group) => group.category === 'Visiting and admissions')!.items.slice(0, 2),
  ];

  return (
    <>
      <Seo
        title="Patient guide"
        description="Practical, illustrative guidance for your first visit, appointment preparation, admission, discharge, visiting, patient rights, insurance and documents."
        path="/patient-guide"
        image="/assets/images/hospital/reception-1200.webp"
        breadcrumbs={[{ name: 'Patient Guide', path: '/patient-guide' }]}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'MedicalWebPage',
          name: 'Patient guide — Aurelia Care Hospital',
          description:
            'Illustrative patient guidance created for a fictional hospital website demonstration.',
          disambiguatingDescription:
            'Fictional hospital guidance. Not official patient instructions and not medical advice.',
        }}
      />
      <PageHero
        title="Know what to expect, before you arrive."
        lead="A practical guide to the fictional Aurelia experience — from preparing for a first appointment to understanding admission, discharge, visiting and patient rights."
        breadcrumbs={[{ name: 'Patient Guide', path: '/patient-guide' }]}
        context="Patient guide"
        meta={[
          { label: 'Sections', value: String(patientGuideSections.length + 1) },
          { label: 'Visiting', value: '16:00–20:00 · illustrative' },
          { label: 'Support', value: 'Mon–Sat, 09:00–20:00 PKT' },
        ]}
        image="/assets/images/hospital/reception-1200.webp"
        imageAlt="The illustrative reception lounge at Aurelia Care Hospital"
        actions={
          <>
            <Link to="/appointment" className="btn btn--primary">
              Book an appointment
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/contact" className="btn btn--secondary">
              Contact support
            </Link>
          </>
        }
      />

      <section className="inner-section">
        <div className="container guide-layout">
          <aside className="guide-toc">
            <TableOfContents items={tocItems} title="Guide contents" />
            <div className="guide-emergency">
              <CircleAlert size={17} aria-hidden="true" />
              <p>
                <strong>Urgent symptoms?</strong> This website cannot provide emergency care. Call
                Rescue 1122 in Pakistan.
              </p>
              <Link to="/emergency">Emergency information</Link>
            </div>
          </aside>

          <div className="guide-content">
            <DemoNotice>
              This guide is illustrative and written for a fictional hospital. Real admission,
              discharge, visiting and billing processes vary by provider and country. Always follow
              the written instructions given by your own care team.
            </DemoNotice>

            <div className="guide-jump">
              <div>
                <h2>Quick answers</h2>
                <p>
                  Looking for something specific? Patient support can help with non-clinical
                  questions.
                </p>
              </div>
              <a href={`tel:${hospital.phone.patientSupport.replace(/[^+\d]/g, '')}`}>
                <Phone size={16} aria-hidden="true" />
                {hospital.phone.patientSupport}
              </a>
            </div>

            {patientGuideSections.map((section) => (
              <section className="guide-section" id={section.id} key={section.id}>
                <h2>{section.title}</h2>
                <p className="guide-section__intro">{section.intro}</p>
                <ul className="list-checks list-checks--single">
                  {section.bullets.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                {section.note ? <p className="guide-section__note">{section.note}</p> : null}
              </section>
            ))}

            <section className="guide-section" id="fees">
              <h2>Fees in Pakistani rupees</h2>
              <p className="guide-section__intro">
                These illustrative private-patient fees are shown in PKR. They are not a quote and
                no payment is taken on this website. A real hospital would confirm current charges,
                panel coverage and any additional costs before treatment.
              </p>
              <dl className="fee-table">
                {feeGuide.map((item) => (
                  <div key={item.service}>
                    <dt>{item.service}</dt>
                    <dd>{item.fee}</dd>
                  </div>
                ))}
              </dl>
              <p className="guide-section__note">
                Fees are fictional and for demonstration only. Emergency and inpatient charges
                depend on the assessment and are not processed here.
              </p>
            </section>

            <section className="guide-faq" id="guide-faqs" aria-labelledby="guide-faq-title">
              <h2 id="guide-faq-title">Common questions</h2>
              <FAQAccordion items={faqItems} idPrefix="guide-faq" defaultOpen={null} />
              <Link to="/faq" className="text-link">
                Read all frequently asked questions
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </section>

            <div className="guide-contact">
              <div>
                <h2>Still unsure about something?</h2>
                <p>
                  The fictional patient support team can help with appointments, access needs and
                  non-clinical questions. They cannot give medical advice.
                </p>
              </div>
              <Link to="/contact" className="btn btn--secondary">
                Contact patient support
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <AppointmentCTA
        title="Ready to plan a demonstration visit?"
        description="The booking flow uses local mock data and saves nothing beyond your browser. Review each step before saving."
      />
    </>
  );
}
