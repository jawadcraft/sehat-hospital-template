import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  BadgeCheck,
  HeartHandshake,
  MapPin,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Seo } from '../components/common/Seo';
import { PageHero } from '../components/common/PageHero';
import { DemoNotice } from '../components/common/DemoNotice';
import { SectionHeading } from '../components/common/SectionHeading';
import { AppointmentCTA } from '../components/common/AppointmentCTA';
import { ResponsiveImage } from '../components/common/ResponsiveImage';
import {
  facilities,
  hospital,
  leadership,
  qualityCommitments,
  stats,
  timeline,
  values,
} from '../data/site';
import { getDoctor } from '../data/doctors';

const aboutSchema = {
  '@context': 'https://schema.org',
  '@type': 'MedicalOrganization',
  name: hospital.name,
  url: hospital.url,
  logo: `${hospital.url}/favicon/favicon.svg`,
  description:
    'A fictional Pakistani multi-specialty hospital in Islamabad, created for a free hospital website template and frontend demonstration.',
  disambiguatingDescription:
    'Fictional institution. Not a real medical provider, and no real accreditation is claimed.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: hospital.address.line1,
    addressLocality: 'Blue Area, Islamabad',
    postalCode: hospital.address.postcode,
    addressCountry: 'PK',
  },
  telephone: hospital.phone.main,
};

const credentialItems = [
  {
    title: 'Patient safety programme',
    detail: 'Illustrative internal framework, not an external accreditation.',
  },
  {
    title: 'Infection prevention',
    detail: 'Illustrative cleaning, screening and audit commitments.',
  },
  {
    title: 'Medication safety',
    detail: 'Illustrative reconciliation and pharmacist review pathway.',
  },
  {
    title: 'Clinical governance',
    detail: 'Illustrative review, learning and quality improvement structure.',
  },
];

export default function About() {
  return (
    <>
      <Seo
        title="About the hospital"
        description="Meet the fictional Pakistani Aurelia Care Hospital in Islamabad: mission, values, leadership, quality commitments and illustrative history. A free hospital website template and premium healthcare demonstration."
        path="/about"
        image="/assets/images/hospital/nursing-team-1200.webp"
        keywords="fictional Pakistani hospital, Islamabad hospital website, free hospital template, healthcare website design"
        breadcrumbs={[{ name: 'About Us', path: '/about' }]}
        jsonLd={aboutSchema}
      />
      <PageHero
        title="A hospital imagined around the person."
        lead="Aurelia Care is a fictional multi-specialty hospital in Islamabad, Pakistan, created to demonstrate what a calmer, clearer patient experience could look like online — and how a premium healthcare brand can feel both credible and human."
        breadcrumbs={[{ name: 'About Us', path: '/about' }]}
        context="About Aurelia"
        meta={[
          { label: 'Established', value: '2004 · fictional' },
          { label: 'Location', value: 'Blue Area, Islamabad' },
          { label: 'Clinical departments', value: '20 · illustrative' },
        ]}
        image="/assets/images/hospital/nursing-team-1200.webp"
        imageAlt="An illustrative nursing team walking through a bright hospital corridor"
        actions={
          <>
            <Link to="/careers" className="btn btn--primary">
              Explore careers
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/facilities" className="btn btn--secondary">
              View facilities
            </Link>
          </>
        }
      />

      <section className="inner-section">
        <div className="container about-manifesto">
          <div className="about-manifesto__intro">
            <p className="about-context">Our purpose</p>
            <h2>Clinically excellent. Humanly legible.</h2>
            <p>
              Hospitals can be extraordinary places and still feel impossible to navigate. Aurelia
              was imagined around a different emphasis: specialist medicine delivered with enough
              time, plain language and continuity for people to feel like participants rather than
              passengers.
            </p>
            <p>
              Every detail in this demonstration — the department directory, the fictional
              clinician profiles, the booking flow and the account area — is shaped by that idea.
            </p>
            <DemoNotice>
              Aurelia Care Hospital is entirely fictional. The people, history, credentials,
              statistics and contact details on this page are illustrative and do not describe a
              real facility.
            </DemoNotice>
          </div>
          <div className="about-manifesto__pillars">
            <article className="about-pillar">
              <span className="about-pillar__icon" aria-hidden="true">
                <HeartHandshake size={21} />
              </span>
              <h3>Our mission</h3>
              <p>
                To make specialist care feel understandable and coordinated, with the person’s
                priorities at the centre of every clinical conversation.
              </p>
            </article>
            <article className="about-pillar">
              <span className="about-pillar__icon" aria-hidden="true">
                <Sparkles size={21} />
              </span>
              <h3>Our vision</h3>
              <p>
                A hospital where digital tools remove friction instead of adding another layer,
                and where every interaction leaves someone clearer about what happens next.
              </p>
            </article>
            <article className="about-pillar">
              <span className="about-pillar__icon" aria-hidden="true">
                <ShieldCheck size={21} />
              </span>
              <h3>Our philosophy</h3>
              <p>
                Evidence and empathy are not opposites. Good care leaves room for uncertainty,
                questions, consent and a realistic plan that fits daily life.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="inner-section inner-section--mint" aria-labelledby="values-title">
        <div className="container">
          <SectionHeading
            title="What we hold to."
            description="Four values that shape how the fictional team would work, communicate and make decisions."
            id="values-title"
          />
          <div className="about-values">
            {values.map((value, index) => (
              <article className="about-value" key={value.title}>
                <span className="about-value__index">{String(index + 1).padStart(2, '0')}</span>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </article>
            ))}
          </div>
          <dl className="about-stats">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>
                  {stat.value}
                  <span>{stat.note}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="inner-section" aria-labelledby="history-title">
        <div className="container">
          <SectionHeading
            title="A short, imagined history."
            description="Every milestone below is fictional and included to give the demonstration a coherent institutional story."
            id="history-title"
          />
          <ol className="timeline">
            {timeline.map((item) => (
              <li key={item.year}>
                <time>{item.year}</time>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="inner-section inner-section--grey" aria-labelledby="leadership-title">
        <div className="container">
          <SectionHeading
            title="The people behind the fiction."
            description="These leadership roles belong to fictional Pakistani clinicians in the demonstration directory. They do not represent real appointments or professional credentials."
            id="leadership-title"
            action={<span className="tag tag--demo">Illustrative leadership</span>}
          />
          <div className="leadership-grid">
            {leadership.map((member) => {
              const doctor = getDoctor(member.doctorSlug);
              if (!doctor) return null;
              return (
                <article className="leadership-card" key={member.doctorSlug}>
                  <Link to={`/doctors/${doctor.slug}`} className="leadership-card__media">
                    <ResponsiveImage
                      src={doctor.image}
                      alt={`Illustrative portrait of ${doctor.name}`}
                      sizes="(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 100vw"
                      className="leadership-card__image"
                    />
                  </Link>
                  <div className="leadership-card__body">
                    <p className="leadership-card__role">{member.role}</p>
                    <h3>
                      <Link to={`/doctors/${doctor.slug}`}>{doctor.name}</Link>
                    </h3>
                    <p>{member.note}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="inner-section" aria-labelledby="quality-title">
        <div className="container quality-split">
          <div className="quality-split__media plate">
            <ResponsiveImage
              src="/assets/images/facilities/operating-theatre-1200.webp"
              alt="An illustrative operating theatre prepared with teal drapes and surgical lighting"
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="quality-split__image"
            />
            <p className="plate__caption">Surgical centre · illustrative photography</p>
          </div>
          <div className="quality-split__copy">
            <p className="about-context">Quality and safety</p>
            <h2 id="quality-title">Safety is a system, not a slogan.</h2>
            <p>
              In a real hospital, quality depends on hundreds of small systems: consent,
              hand hygiene, medication checks, equipment maintenance, clear documentation and
              honest review when something goes wrong.
            </p>
            <p>
              Aurelia’s commitments below are illustrative, but they reflect the kind of visible
              standards a fictional premium hospital should aspire to.
            </p>
            <ul className="quality-list">
              {qualityCommitments.map((item) => (
                <li key={item.title}>
                  <ShieldCheck size={18} aria-hidden="true" />
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="inner-section inner-section--navy credentials" aria-labelledby="credentials-title">
        <div className="container">
          <div className="credentials__head">
            <div>
              <p className="about-context about-context--light">Standards and accreditation</p>
              <h2 id="credentials-title">Clearly illustrative. Never claimed as real.</h2>
            </div>
            <p>
              As a fictional demonstration hospital, Aurelia does not hold or claim any real
              accreditation. The items below are placeholder commitments, not certificates from an
              external body.
            </p>
          </div>
          <ul className="credentials__grid">
            {credentialItems.map((item) => (
              <li key={item.title}>
                <BadgeCheck size={20} aria-hidden="true" />
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
                <span>Illustrative standard</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="inner-section" aria-labelledby="about-facilities-title">
        <div className="container">
          <SectionHeading
            title="Designed for the whole visit."
            description="Architecture, daylight and quiet spaces are part of the care environment. These interiors are illustrations of a fictional facility."
            id="about-facilities-title"
            action={
              <Link to="/facilities" className="btn btn--secondary">
                All facilities
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            }
          />
          <div className="about-facilities">
            {facilities.slice(0, 3).map((facility) => (
              <figure key={facility.title}>
                <ResponsiveImage
                  src={facility.image}
                  alt={facility.alt}
                  sizes="(min-width: 1024px) 32vw, 100vw"
                  className="about-facilities__image"
                />
                <figcaption>
                  <span>{facility.title}</span>
                  <small>
                    <MapPin size={12} aria-hidden="true" />
                    {facility.location}
                  </small>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <AppointmentCTA
        title="Visit the hospital, in demonstration form."
        description="Choose a department and fictional clinician, then review a simulated appointment before saving it to your browser."
      />
    </>
  );
}
