import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Clock,
  MapPin,
  Phone,
  ShieldCheck,
  Siren,
} from 'lucide-react';
import { Seo } from '../components/common/Seo';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { ResponsiveImage } from '../components/common/ResponsiveImage';
import { SectionHeading } from '../components/common/SectionHeading';
import { FAQAccordion } from '../components/common/FAQAccordion';
import { hospital } from '../data/site';
import { getDepartment } from '../data/departments';

const emergencyFaqs = [
  {
    question: 'When should I call an ambulance?',
    answer:
      'Call Rescue 1122 in Pakistan for severe chest pain, difficulty breathing, signs of stroke, heavy bleeding, major injury, a seizure that does not stop, or a sudden collapse. Do not drive yourself if you are seriously unwell.',
  },
  {
    question: 'Will I be seen in arrival order?',
    answer:
      'No. A clinician assesses the urgency of each patient. Someone who arrives later may be seen first if their condition is more time-critical. This is standard triage practice.',
  },
  {
    question: 'Can children be seen in the emergency department?',
    answer:
      'In this fiction, yes, wherever possible in a dedicated area. A fever in a very young infant needs urgent medical assessment. In a real emergency, call Rescue 1122 in Pakistan.',
  },
  {
    question: 'Is the phone number on this page real?',
    answer:
      'No. The number is a fictional demonstration line. Calling it will not reach a hospital. In a real emergency, call Rescue 1122 (1122).',
  },
];

export default function Emergency() {
  const emergencyDepartment = getDepartment('emergency-medicine');

  return (
    <>
      <Seo
        title="Emergency care information"
        description="Fictional emergency care guidance from Aurelia Care Hospital: when to seek urgent help, what happens on arrival, what to bring and how to contact the simulated department."
        path="/emergency"
        image="/assets/images/departments/emergency-1200.webp"
        breadcrumbs={[{ name: 'Emergency', path: '/emergency' }]}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'MedicalWebPage',
          name: 'Emergency care — Aurelia Care Hospital',
          description:
            'Illustrative emergency care information for a fictional hospital website demonstration.',
          about: { '@type': 'MedicalSpecialty', name: 'Emergency Medicine' },
          disambiguatingDescription:
            'Fictional hospital demonstration. Does not provide emergency care or dispatch help. In a real emergency, call Rescue 1122 in Pakistan.',
        }}
      />
      <section className="emergency-page-hero">
        <ResponsiveImage
          src="/assets/images/departments/emergency-1200.webp"
          alt=""
          priority
          sizes="100vw"
          className="emergency-page-hero__image"
        />
        <div className="emergency-page-hero__overlay" aria-hidden="true" />
        <div className="container emergency-page-hero__inner">
          <Breadcrumbs items={[{ name: 'Emergency', path: '/emergency' }]} />
          <div className="emergency-page-hero__grid">
            <div>
              <p className="emergency-page-hero__eyebrow">
                <Siren size={16} aria-hidden="true" />
                Emergency care · 24/7 in this fiction
              </p>
              <h1>Emergency care, without an appointment.</h1>
              <p className="emergency-page-hero__lead">
                If someone is seriously unwell or injured, do not wait. Call Rescue 1122 (1122)
                immediately. The number below belongs to a fictional demonstration hospital and
                will not reach real help.
              </p>
              <div className="emergency-page-hero__actions">
                <a
                  href={`tel:${hospital.phone.emergency.replace(/[^+\d]/g, '')}`}
                  className="emergency-page-hero__phone"
                >
                  <span className="emergency-page-hero__phone-icon" aria-hidden="true">
                    <Phone size={21} />
                  </span>
                  <span>
                    <small>Fictional emergency line</small>
                    {hospital.phone.emergency}
                  </span>
                </a>
                <Link to="/contact" className="btn btn--light">
                  Contact the hospital
                </Link>
              </div>
              <p className="emergency-page-hero__warning">
                <ShieldCheck size={15} aria-hidden="true" />
                This website cannot assess symptoms, dispatch help or create a real emergency
                appointment.
              </p>
            </div>
            <div className="emergency-page-hero__card">
              <p className="emergency-page-hero__card-label">Emergency department</p>
              <h2>Ground Floor, North Entrance</h2>
              <ul>
                <li>
                  <Clock size={16} aria-hidden="true" />
                  Open 24 hours, every day
                </li>
                <li>
                  <MapPin size={16} aria-hidden="true" />
                  {hospital.address.line1}, {hospital.locationPrompt}
                </li>
                <li>
                  <Phone size={16} aria-hidden="true" />
                  {hospital.phone.emergency}
                </li>
              </ul>
              <p>Illustrative location and contact details. Not a real facility.</p>
              <Link to="/services/ambulance-information" className="text-link">
                Ambulance guidance
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="inner-section" aria-labelledby="when-to-come-title">
        <div className="container">
          <SectionHeading
            title="When to seek urgent help."
            description="These are general examples only. If you are worried about a life-threatening symptom, call Rescue 1122 in Pakistan rather than waiting for certainty."
            id="when-to-come-title"
          />
          <div className="emergency-columns">
            <div className="emergency-column emergency-column--urgent">
              <span className="emergency-column__icon" aria-hidden="true">
                <Siren size={20} />
              </span>
              <h3>Call Rescue 1122 in Pakistan</h3>
              <ul className="list-checks list-checks--single">
                <li>Severe chest pain or pressure</li>
                <li>Sudden weakness, facial droop or difficulty speaking</li>
                <li>Severe difficulty breathing or choking</li>
                <li>Heavy bleeding or a major injury</li>
                <li>Sudden collapse, seizure or unresponsiveness</li>
                <li>Severe allergic reaction</li>
              </ul>
            </div>
            <div className="emergency-column">
              <span className="emergency-column__icon" aria-hidden="true">
                <Clock size={20} />
              </span>
              <h3>The emergency department can assess</h3>
              <ul className="list-checks list-checks--single">
                <li>Urgent illness or injury that cannot wait</li>
                <li>Severe abdominal pain or persistent vomiting</li>
                <li>Suspected fracture or significant wound</li>
                <li>Fever in a very young infant</li>
                <li>Sudden confusion or deterioration</li>
                <li>Concerns that feel time-critical to you</li>
              </ul>
            </div>
          </div>
          <div className="notice notice--warning emergency-notice">
            <Siren size={18} aria-hidden="true" />
            <div>
              <strong>This page is not a triage tool.</strong> Do not use it to decide whether to wait.
              If you are seriously concerned, seek urgent help now. If you are unsure, call a local
              health advice line or emergency number and describe the situation.
            </div>
          </div>
        </div>
      </section>

      <section className="inner-section inner-section--mint" aria-labelledby="on-arrival-title">
        <div className="container emergency-arrival">
          <div>
            <p className="about-context">On arrival</p>
            <h2 id="on-arrival-title">What happens, in this fiction.</h2>
            <p>
              Emergency departments prioritise by clinical urgency, not arrival time. A calm
              explanation of each step can make an anxious experience easier.
            </p>
          </div>
          <ol className="numbered-list emergency-arrival__steps">
            <li>
              <strong>Reception and triage</strong>
              A clinician records your details, symptoms and vital signs, then assigns an urgency
              level.
            </li>
            <li>
              <strong>Assessment and tests</strong>
              You may see a doctor or specialist nurse and have blood tests, an ECG or imaging if
              they are likely to change the plan.
            </li>
            <li>
              <strong>Treatment or observation</strong>
              Care may include medication, wound care, fluids, monitoring, or a period of
              observation before a decision.
            </li>
            <li>
              <strong>Next step</strong>
              You may be discharged with follow-up, admitted, referred to a specialist team, or
              transferred if the required care is not available here.
            </li>
          </ol>
        </div>
      </section>

      <section className="inner-section" aria-labelledby="bring-title">
        <div className="container emergency-bring">
          <div className="emergency-bring__copy">
            <p className="about-context">Practical preparation</p>
            <h2 id="bring-title">What to bring, if you can.</h2>
            <p>
              In a real emergency, the clinical team will assess you first. These items can help
              later, but they should never delay seeking help.
            </p>
            <ul className="list-checks list-checks--single">
              <li>Identification and insurance card, if available</li>
              <li>A current medicine list, including doses</li>
              <li>Relevant medical records or recent test results</li>
              <li>Details of allergies and previous reactions</li>
              <li>Contact details for a family member or carer</li>
              <li>A phone charger and essential personal items</li>
            </ul>
            <p className="guide-section__note">
              Do not drive yourself if you are seriously unwell. Do not eat or drink if urgent
              surgery or sedation may be needed, unless a clinician tells you otherwise.
            </p>
          </div>
          <figure className="emergency-bring__media plate">
            <ResponsiveImage
              src="/assets/images/hospital/consultation-1200.webp"
              alt="An illustrative doctor speaking with a patient in a calm consultation room"
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="emergency-bring__image"
            />
            <p className="plate__caption">Illustrative care scene · not a real emergency</p>
          </figure>
        </div>
      </section>

      <section className="inner-section inner-section--grey" aria-labelledby="emergency-faq-title">
        <div className="container faq-layout">
          <div className="faq-layout__intro">
            <p className="about-context">Emergency FAQs</p>
            <h2 id="emergency-faq-title">Before you act.</h2>
            <p>
              These answers are illustrative. In a real emergency, follow the instructions from
              Rescue 1122.
            </p>
            {emergencyDepartment ? (
              <Link to={`/departments/${emergencyDepartment.slug}`} className="text-link">
                Emergency Medicine department
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            ) : null}
          </div>
          <FAQAccordion items={emergencyFaqs} idPrefix="emergency-faq" defaultOpen={null} />
        </div>
      </section>
    </>
  );
}
