import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  CalendarPlus,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Phone,
  Siren,
} from 'lucide-react';
import { hospital, stats, testimonials } from '../../data/site';
import { featuredDepartments } from '../../data/departments';
import { featuredDoctors } from '../../data/doctors';
import { services } from '../../data/services';
import { latestArticles } from '../../data/articles';
import { ResponsiveImage } from '../common/ResponsiveImage';
import { ArticleCard } from '../articles/ArticleCard';
import { NewsletterForm } from '../common/NewsletterForm';
import { CareLine } from '../common/CareLine';
import { WEEKDAYS_SHORT } from '../../utils/date';

export function FeatureCards() {
  return (
    <section className="feature-cards section" aria-labelledby="feature-cards-title">
      <div className="container">
        <h2 id="feature-cards-title" className="sr-only">
          What defines care at Aurelia
        </h2>
        <div className="feature-cards__grid">
          <article className="feature-card feature-card--lead">
            <ResponsiveImage
              src="/assets/images/hospital/atrium-detail-1200.webp"
              alt="The illustrative atrium at Aurelia Care, with a sculptural staircase and hanging greenery"
              sizes="(min-width: 1100px) 55vw, 100vw"
              className="feature-card__lead-image"
            />
            <span className="feature-card__lead-shade" aria-hidden="true" />
            <div className="feature-card__lead-top">
              <span className="feature-card__lead-label">Who we are</span>
              <span className="feature-card__index feature-card__index--light">01</span>
            </div>
            <div className="feature-card__lead-body">
              <h3>Leading provider of connected, human hospital care.</h3>
              <p>
                A fictional multi-specialty hospital in Islamabad, imagined around one idea:
                specialist medicine should feel clear, calm and personal.
              </p>
              <Link to="/about" className="feature-card__cta feature-card__cta--light">
                More about Aurelia
                <span className="feature-card__cta-icon" aria-hidden="true">
                  <ArrowUpRight size={15} />
                </span>
              </Link>
            </div>
          </article>

          <article className="feature-card feature-card--promise">
            <div className="feature-card__promise-top">
              <span className="feature-card__promise-label">Our promise</span>
              <span className="feature-card__index">02</span>
            </div>
            <h3>Care that listens first, then acts with precision.</h3>
            <p>
              Consent, clear language and time for questions are treated as clinical essentials,
              not optional extras.
            </p>
            <ul className="feature-card__points">
              <li>Consultant-led conversations</li>
              <li>Plain-language care plans</li>
              <li>One team, from first question to follow-up</li>
            </ul>
            <Link to="/about" className="feature-card__cta feature-card__cta--dark">
              Our approach to care
              <span className="feature-card__cta-icon" aria-hidden="true">
                <ArrowUpRight size={15} />
              </span>
            </Link>
          </article>

          <article className="feature-card feature-card--guide">
            <Link
              to="/patient-guide"
              className="feature-card__thumb"
              aria-label="Open the patient guide"
            >
              <ResponsiveImage
                src="/assets/images/hospital/patient-room-1200.webp"
                alt="An illustrative private patient suite with pale oak and a garden view"
                sizes="(min-width: 1100px) 20vw, 40vw"
                className="feature-card__thumb-image"
              />
            </Link>
            <div className="feature-card__guide-body">
              <div className="feature-card__guide-top">
                <span className="feature-card__label">Patient guide</span>
                <span className="feature-card__index">03</span>
              </div>
              <h3>A first visit without the guesswork.</h3>
              <p>
                From preparation and admission to visiting hours and billing, know what to expect.
              </p>
              <Link to="/patient-guide" className="feature-card__cta feature-card__cta--dark">
                Open the patient guide
                <span className="feature-card__cta-icon" aria-hidden="true">
                  <ArrowUpRight size={15} />
                </span>
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export function HospitalStory() {
  return (
    <section className="hospital-story section" aria-labelledby="story-title">
      <div className="container">
        <div className="hospital-story__panel">
          <div className="hospital-story__copy">
            <p className="meta-line">The hospital</p>
            <h2 id="story-title">Care that begins with listening.</h2>
            <p className="hospital-story__lead">
              Aurelia Care is a fictional hospital in Islamabad, shaped around clinical excellence,
              calm communication and one coordinated team.
            </p>
            <p>
              Departments share context so patients do not have to repeat their story or coordinate
              their own care. Diagnostics, specialist review and recovery planning are designed to
              move together.
            </p>
            <Link to="/about" className="btn btn--primary">
              More about Aurelia
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="hospital-story__visual">
            <ResponsiveImage
              src="/assets/images/hospital/consultation-1200.webp"
              alt="An illustrative consultation between a doctor and patient in a bright room"
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="hospital-story__image"
            />
            <div className="hospital-story__badge">
              <span className="hospital-story__badge-icon" aria-hidden="true">
                <CalendarPlus size={18} />
              </span>
              <div>
                <p>20 clinical departments</p>
                <span>One coordinated team · illustrative</span>
              </div>
            </div>
          </div>
        </div>
        <dl className="hospital-story__stats">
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
  );
}

export function SpecialtiesSection() {
  const selected = featuredDepartments.slice(0, 4);
  return (
    <section className="specialties-home section" aria-labelledby="specialties-title">
      <div className="container">
        <div className="specialties-home__panel">
          <div className="specialties-home__head">
            <p className="meta-line">Specialties</p>
            <h2 id="specialties-title">
              Care across every
              <br />
              stage of life.
            </h2>
            <p>
              Twenty fictional departments, led by named consultant profiles. Start with the area
              that matters most, or ask patient support if you are unsure.
            </p>
          </div>
          <div className="specialties-home__grid">
            {selected.map((department) => {
              const Icon = department.icon;
              return (
                <Link
                  to={`/departments/${department.slug}`}
                  className="specialty-card"
                  key={department.slug}
                >
                  <ResponsiveImage
                    src={department.image ?? '/assets/images/hospital/reception-1200.webp'}
                    alt={`Illustrative view of the ${department.name} department`}
                    sizes="(min-width: 1024px) 24vw, (min-width: 640px) 46vw, 100vw"
                    className="specialty-card__image"
                  />
                  <span className="specialty-card__icon" aria-hidden="true">
                    <Icon size={19} strokeWidth={1.7} />
                  </span>
                  <span className="specialty-card__arrow" aria-hidden="true">
                    <ArrowUpRight size={15} />
                  </span>
                  <span className="specialty-card__body">
                    <small>{department.category}</small>
                    <strong>{department.name}</strong>
                  </span>
                </Link>
              );
            })}
          </div>
          <Link to="/departments" className="btn btn--primary specialties-home__all">
            View all 20 departments
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export function FeaturedDoctors() {
  return (
    <section className="doctors-home section" aria-labelledby="doctors-home-title">
      <div className="container">
        <div className="doctors-home__head">
          <div>
            <p className="meta-line">Clinicians</p>
            <h2 id="doctors-home-title">
              Consultants who take
              <br />
              the time to explain.
            </h2>
          </div>
          <div className="doctors-home__head-aside">
            <p>
              Every portrait, qualification and availability window is fictional demonstration
              content, clearly labelled.
            </p>
            <Link to="/doctors" className="btn btn--secondary">
              All doctors
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="doctors-home__grid">
          {featuredDoctors.slice(0, 4).map((doctor) => (
            <article className="doctor-home-card" key={doctor.slug}>
              <Link to={`/doctors/${doctor.slug}`} className="doctor-home-card__media">
                <ResponsiveImage
                  src={doctor.image}
                  alt={`Illustrative portrait of ${doctor.name}`}
                  sizes="(min-width: 1024px) 23vw, (min-width: 640px) 45vw, 100vw"
                  className="doctor-home-card__image"
                />
                <span className="doctor-home-card__tag">Illustrative profile</span>
                <span className="doctor-home-card__arrow" aria-hidden="true">
                  <ArrowUpRight size={15} />
                </span>
              </Link>
              <div className="doctor-home-card__body">
                <p className="doctor-home-card__specialty">{doctor.specialty}</p>
                <h3>
                  <Link to={`/doctors/${doctor.slug}`}>{doctor.name}</Link>
                </h3>
                <p className="doctor-home-card__qualifications">
                  {doctor.qualifications.join(' · ')}
                </p>
                <p className="doctor-home-card__meta">
                  {doctor.experience} years · {doctor.availabilityDays.map((day) => WEEKDAYS_SHORT[day]).join(', ')}
                </p>
                <Link
                  to={`/appointment?doctor=${doctor.slug}&department=${doctor.departmentSlug}`}
                  className="doctor-home-card__book"
                >
                  <CalendarPlus size={14} aria-hidden="true" />
                  Book appointment
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const whyItems = [
  {
    title: 'Experienced specialists',
    text: 'A fictional directory of consultant-led departments across the whole of medicine.',
  },
  {
    title: 'Modern diagnostics',
    text: 'Imaging, laboratory and physiological testing connected to a clear clinical question.',
  },
  {
    title: 'Patient-focused care',
    text: 'Plain-language explanations, private spaces and time for the questions that matter.',
  },
  {
    title: 'Advanced facilities',
    text: 'Purpose-designed theatres, critical care, maternity suites and rehabilitation spaces.',
  },
  {
    title: 'One team',
    text: 'Specialists, nursing, pharmacy and rehabilitation coordinate so patients do not have to.',
  },
];

export function WhyAurelia() {
  return (
    <section className="why-home section" aria-labelledby="why-home-title">
      <div className="container">
        <div className="why-home__panel">
          <div className="why-home__top">
            <div className="why-home__copy">
              <p className="meta-line meta-line--lime">Why Aurelia</p>
              <h2 id="why-home-title">Clinical precision. Human attention.</h2>
              <p>
                A premium hospital should not feel complicated. Every part of this fictional
                experience is shaped around clarity, consent and continuity.
              </p>
              <Link to="/about" className="btn btn--primary">
                Our approach to care
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
            <div className="why-home__media">
              <ResponsiveImage
                src="/assets/images/hospital/nursing-team-1200.webp"
                alt="Illustrative hospital nurses walking together through a bright corridor"
                sizes="(min-width: 1024px) 38vw, 100vw"
                className="why-home__image"
              />
              <div className="why-home__media-card">
                <span className="why-home__media-dot" aria-hidden="true" />
                <p>One team, from first question to follow-up.</p>
              </div>
            </div>
          </div>
          <ol className="why-home__list">
            {whyItems.map((item, index) => (
              <li key={item.title}>
                <span className="why-home__number">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

const diagnosticImages: Record<string, string> = {
  'diagnostic-imaging': '/assets/images/facilities/imaging-suite-1200.webp',
  'laboratory-testing': '/assets/images/facilities/laboratory-1200.webp',
  'surgical-services': '/assets/images/facilities/operating-theatre-1200.webp',
  'preventive-health-screening': '/assets/images/hospital/consultation-1200.webp',
};

export function DiagnosticsServices() {
  const selected = services.filter((service) =>
    ['diagnostic-imaging', 'laboratory-testing', 'surgical-services', 'preventive-health-screening'].includes(
      service.slug,
    ),
  );

  return (
    <section className="diagnostics-home section" aria-labelledby="diagnostics-home-title">
      <div className="container">
        <div className="diagnostics-home__panel">
          <div className="diagnostics-home__copy">
            <p className="meta-line">Diagnostics & services</p>
            <h2 id="diagnostics-home-title">From first question to clear answer.</h2>
            <p>
              Diagnostics and specialist services work together, so a test is always connected to a
              decision, a conversation and a plan.
            </p>
            <ul className="diagnostics-home__list">
              {selected.map((service, index) => (
                <li key={service.slug}>
                  <Link to={`/services/${service.slug}`}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <strong>{service.name}</strong>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
            <Link to="/services" className="btn btn--secondary">
              All medical services
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="diagnostics-home__grid">
            {selected.map((service) => (
              <Link to={`/services/${service.slug}`} className="diagnostic-picture" key={service.slug}>
                <ResponsiveImage
                  src={diagnosticImages[service.slug]}
                  alt={`Illustrative image for ${service.name}`}
                  sizes="(min-width: 1024px) 24vw, (min-width: 640px) 45vw, 100vw"
                  className="diagnostic-picture__image"
                />
                <span className="diagnostic-picture__caption">
                  <span>{service.category}</span>
                  <strong>{service.name}</strong>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function EmergencySection() {
  return (
    <section className="emergency-home section" aria-labelledby="emergency-home-title">
      <div className="container">
        <div className="emergency-home__panel">
          <span className="emergency-home__ghost" aria-hidden="true">
            24/7
          </span>
          <div className="emergency-home__copy">
            <p className="meta-line meta-line--light">
              <Siren size={12} aria-hidden="true" />
              Emergency care
            </p>
            <h2 id="emergency-home-title">When every minute matters.</h2>
            <p>
              Emergency care is available without an appointment. If you are seriously unwell, call
              Rescue 1122 (1122) immediately — do not use this website as a substitute for urgent
              help.
            </p>
            <div className="emergency-home__actions">
              <Link to="/emergency" className="btn btn--lime">
                Emergency information
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link to="/services/ambulance-information" className="emergency-home__text-link">
                Ambulance guidance
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>
          <div className="emergency-home__contact">
            <p>Emergency line · fictional demo</p>
            <a href={`tel:${hospital.phone.emergency.replace(/[^+\d]/g, '')}`}>
              <Phone size={20} aria-hidden="true" />
              {hospital.phone.emergency}
            </a>
            <div>
              <span>
                <MapPin size={14} aria-hidden="true" />
                Emergency Department, Ground Floor
              </span>
              <span>
                <Clock size={14} aria-hidden="true" />
                Open 24 hours, every day
              </span>
            </div>
            <CareLine tone="light" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function FacilitiesSection() {
  return (
    <section className="facilities-home section" aria-labelledby="facilities-home-title">
      <div className="container">
        <div className="facilities-home__head">
          <div>
            <p className="meta-line">The building</p>
            <h2 id="facilities-home-title">
              Space to heal.
              <br />
              Room to breathe.
            </h2>
          </div>
          <div className="facilities-home__aside">
            <p>
              Natural light, quiet corners and considered clinical spaces are part of the care
              environment, not an afterthought.
            </p>
            <Link to="/gallery" className="btn btn--secondary">
              View gallery
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="facilities-home__grid">
          <Link to="/facilities" className="facility-card facility-card--large">
            <ResponsiveImage
              src="/assets/images/hospital/atrium-detail-1200.webp"
              alt="Illustrative double-height hospital atrium with a sculptural oak staircase"
              sizes="(min-width: 1024px) 54vw, 100vw"
              className="facility-card__image"
            />
            <span className="facility-card__label">
              <small>01 · Architecture</small>
              <strong>The atrium</strong>
            </span>
            <span className="facility-card__arrow" aria-hidden="true">
              <ArrowUpRight size={15} />
            </span>
          </Link>
          <Link to="/facilities" className="facility-card">
            <ResponsiveImage
              src="/assets/images/hospital/courtyard-1200.webp"
              alt="Illustrative hospital courtyard with olive trees and stone seating"
              sizes="(min-width: 1024px) 28vw, 100vw"
              className="facility-card__image"
            />
            <span className="facility-card__label">
              <small>02 · Healing garden</small>
              <strong>The courtyard</strong>
            </span>
            <span className="facility-card__arrow" aria-hidden="true">
              <ArrowUpRight size={15} />
            </span>
          </Link>
          <Link to="/facilities" className="facility-card">
            <ResponsiveImage
              src="/assets/images/hospital/patient-room-1200.webp"
              alt="Illustrative private hospital patient suite with pale oak and garden views"
              sizes="(min-width: 1024px) 28vw, 100vw"
              className="facility-card__image"
            />
            <span className="facility-card__label">
              <small>03 · Recovery</small>
              <strong>Private suites</strong>
            </span>
            <span className="facility-card__arrow" aria-hidden="true">
              <ArrowUpRight size={15} />
            </span>
          </Link>
        </div>
        <p className="section-fineprint">
          Interiors are AI-generated illustrations of a fictional facility, not photographs of a
          real hospital.
        </p>
      </div>
    </section>
  );
}

export function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const testimonial = testimonials[active];
  const go = (direction: number) => {
    setActive((current) => (current + direction + testimonials.length) % testimonials.length);
  };

  return (
    <section className="testimonials-home section" aria-labelledby="testimonials-home-title">
      <div className="container">
        <div className="testimonials-home__panel">
          <div className="testimonials-home__head">
            <span className="meta-line">Patient voices</span>
            <span className="tag tag--demo">Sample stories · demo content</span>
          </div>
          <h2 id="testimonials-home-title" className="sr-only">
            Sample patient stories
          </h2>
          <div className="testimonials-home__stage" aria-live="polite">
            <span className="testimonials-home__mark" aria-hidden="true">
              “
            </span>
            <blockquote>
              <p>{testimonial.quote}</p>
            </blockquote>
            <div className="testimonials-home__footer">
              <div>
                <p className="testimonials-home__name">{testimonial.name}</p>
                <p className="testimonials-home__context">{testimonial.context}</p>
              </div>
              <div className="testimonials-home__controls">
                <button type="button" className="icon-button" onClick={() => go(-1)} aria-label="Previous sample story">
                  <ChevronLeft size={18} aria-hidden="true" />
                </button>
                <span className="testimonials-home__count">
                  {String(active + 1).padStart(2, '0')} / {String(testimonials.length).padStart(2, '0')}
                </span>
                <button type="button" className="icon-button" onClick={() => go(1)} aria-label="Next sample story">
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
          <div className="testimonials-home__dots" role="group" aria-label="Choose a sample story">
            {testimonials.map((item, index) => (
              <button
                type="button"
                key={item.name}
                className={index === active ? 'is-active' : ''}
                onClick={() => setActive(index)}
                aria-label={`Show sample story ${index + 1}: ${item.department}`}
                aria-pressed={index === active}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function HealthJournal() {
  return (
    <section className="journal-home section" aria-labelledby="journal-home-title">
      <div className="container">
        <div className="journal-home__head">
          <div>
            <p className="meta-line">Health library</p>
            <h2 id="journal-home-title">
              Health notes, written
              <br />
              for real life.
            </h2>
          </div>
          <div className="journal-home__aside">
            <p>
              Plain-language guides from the fictional Aurelia clinical team. Educational only —
              never a substitute for individual medical advice.
            </p>
            <Link to="/health-library" className="btn btn--secondary">
              Browse the library
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div className="journal-home__grid">
          {latestArticles.slice(0, 3).map((article) => (
            <ArticleCard article={article} key={article.slug} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function AppointmentBanner() {
  return (
    <section className="cta-banner" aria-labelledby="cta-title">
      <div className="container">
        <div className="cta-banner__panel">
          <div className="cta-banner__copy">
            <p className="meta-line meta-line--lime">Appointments</p>
            <h2 id="cta-title">A first step that feels manageable.</h2>
            <p>
              Choose a department, a clinician and a time in one guided flow. Review everything
              before your demonstration booking is saved.
            </p>
          </div>
          <div className="cta-banner__actions">
            <Link to="/appointment" className="btn btn--primary btn--orb btn--orb-dark">
              Book an appointment
              <span className="btn__orb" aria-hidden="true">
                <ArrowUpRight size={14} />
              </span>
            </Link>
            <a href={`tel:${hospital.phone.patientSupport.replace(/[^+\d]/g, '')}`}>
              <Phone size={15} aria-hidden="true" />
              {hospital.phone.patientSupport}
            </a>
            <span>Patient support · fictional contact</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function NewsletterSection() {
  return (
    <section className="newsletter-home section section--tight" aria-labelledby="newsletter-home-title">
      <div className="container">
        <div className="newsletter-home__panel">
          <div>
            <p className="meta-line">Demonstration newsletter</p>
            <h2 id="newsletter-home-title">Health notes, without the noise.</h2>
            <p>
              Occasional educational articles from the fictional Aurelia team. This demo stores your
              email locally and never sends anything.
            </p>
          </div>
          <NewsletterForm />
        </div>
      </div>
    </section>
  );
}
