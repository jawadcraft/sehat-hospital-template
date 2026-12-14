import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  GraduationCap,
  HeartHandshake,
  ShieldCheck,
  UsersRound,
} from 'lucide-react';
import { Seo } from '../components/common/Seo';
import { PageHero } from '../components/common/PageHero';
import { SectionHeading } from '../components/common/SectionHeading';
import { DemoNotice } from '../components/common/DemoNotice';
import { CareerApplicationForm } from '../components/careers/CareerApplicationForm';
import { AppointmentCTA } from '../components/common/AppointmentCTA';
import { careerRoles, hospital } from '../data/site';
import { useState } from 'react';

const benefits = [
  {
    icon: GraduationCap,
    title: 'Learning time',
    text: 'A fictional commitment to protected development, supervision and cross-disciplinary learning.',
  },
  {
    icon: HeartHandshake,
    title: 'Support that is real',
    text: 'Illustrative access to mentoring, peer support and a wellbeing programme for clinical and non-clinical staff.',
  },
  {
    icon: UsersRound,
    title: 'A coordinated team',
    text: 'A workplace imagined around respect, clear communication and shared responsibility for patients.',
  },
  {
    icon: ShieldCheck,
    title: 'Safe to speak up',
    text: 'An illustrative culture where concerns can be raised without blame and used to improve care.',
  },
];

export default function Careers() {
  const [selectedRole, setSelectedRole] = useState('');

  const applyFor = (title: string) => {
    setSelectedRole(title);
    document.getElementById('career-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <Seo
        title="Careers"
        description="Explore fictional career opportunities at Aurelia Care Hospital and try a demonstration application form. No real recruitment process exists."
        path="/careers"
        image="/assets/images/hospital/nursing-team-1200.webp"
        breadcrumbs={[{ name: 'Careers', path: '/careers' }]}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Careers — Aurelia Care Hospital',
          description:
            'Fictional career information and a demonstration application form. No real jobs are advertised.',
          disambiguatingDescription:
            'Aurelia Care Hospital is fictional. Nothing on this page is a real job vacancy or recruitment process.',
        }}
      />
      <PageHero
        title="Work that asks for both head and heart."
        lead="Aurelia is imagined as a place where clinical rigour and human attention belong together. Explore fictional roles and try the demonstration application experience."
        breadcrumbs={[{ name: 'Careers', path: '/careers' }]}
        context="Careers"
        meta={[
          { label: 'Open roles', value: '6 fictional' },
          { label: 'Location', value: 'Blue Area, Islamabad' },
          { label: 'Applications', value: 'Demonstration only' },
        ]}
        image="/assets/images/hospital/nursing-team-1200.webp"
        imageAlt="An illustrative nursing team walking through a bright hospital corridor"
        actions={
          <>
            <button
              type="button"
              className="btn btn--primary"
              onClick={() =>
                document.getElementById('career-form')?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              Start an application
              <ArrowUpRight size={16} aria-hidden="true" />
            </button>
            <Link to="/about" className="btn btn--secondary">
              About the hospital
            </Link>
          </>
        }
      />

      <section className="inner-section">
        <div className="container">
          <DemoNotice>
            These vacancies, benefits and hiring steps are fictional. No real jobs are advertised and
            the application form does not send anything to a real employer.
          </DemoNotice>
          <div className="careers-intro">
            <div>
              <p className="about-context">Why work here, in the fiction</p>
              <h2>Build a career without losing the reason you started.</h2>
            </div>
            <div>
              <p>
                A premium hospital needs more than good equipment. It needs people who feel supported
                enough to think clearly, ask for help and keep learning. These commitments are
                illustrative, but they describe the kind of workplace Aurelia aspires to be.
              </p>
              <p>
                This page demonstrates how a careers section could feel: direct about expectations,
                transparent about the demo, and useful even without a real application.
              </p>
            </div>
          </div>
          <div className="benefits-grid">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <article className="benefit" key={benefit.title}>
                  <span className="benefit__icon" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <h3>{benefit.title}</h3>
                  <p>{benefit.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="inner-section inner-section--grey" aria-labelledby="roles-title">
        <div className="container">
          <SectionHeading
            title="Fictional opportunities."
            description="These roles belong to a demonstration hospital. Selecting one pre-fills the sample application form below."
            id="roles-title"
            action={<span className="tag tag--demo">Not real vacancies</span>}
          />
          <div className="career-roles">
            {careerRoles.map((role) => (
              <article className="career-role" key={role.id}>
                <div className="career-role__main">
                  <p className="career-role__department">{role.department}</p>
                  <h3>{role.title}</h3>
                  <p className="career-role__meta">
                    {role.type} · {role.location}
                  </p>
                  <p className="career-role__salary">{role.salary} · illustrative</p>
                  <p className="career-role__summary">{role.summary}</p>
                </div>
                <button
                  type="button"
                  className="btn btn--secondary btn--small"
                  onClick={() => applyFor(role.title)}
                >
                  Apply for this role
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="inner-section" aria-labelledby="process-title">
        <div className="container careers-process">
          <div>
            <p className="about-context">A transparent process</p>
            <h2 id="process-title">What a real application should look like.</h2>
            <p>
              Even in a fictional hospital, the process should be clear, respectful of time and free
              from unnecessary friction. This is the illustrative process we would imagine.
            </p>
            <div className="careers-process__contact">
              <p>Fictional careers team</p>
              <a href={`mailto:${hospital.email.careers}`}>{hospital.email.careers}</a>
              <span>No emails are monitored or sent.</span>
            </div>
          </div>
          <ol className="numbered-list careers-process__list">
            <li>
              <strong>Read the role</strong>
              Understand the responsibilities, working pattern and support available before applying.
            </li>
            <li>
              <strong>Have a conversation</strong>
              An initial discussion about experience, motivation and what you need to thrive.
            </li>
            <li>
              <strong>Meet the team</strong>
              A structured interview with the people you would work with, plus a chance to ask real
              questions.
            </li>
            <li>
              <strong>Decide together</strong>
              A clear offer, feedback and a named contact for the first day. No mystery steps.
            </li>
          </ol>
        </div>
      </section>

      <section className="inner-section inner-section--mint" aria-labelledby="career-form-title">
        <div className="container careers-form-layout">
          <div>
            <p className="about-context">Try the experience</p>
            <h2 id="career-form-title">A short, honest application demo.</h2>
            <p>
              The form validates your details and stores the application in this browser. It does not
              ask for a CV, identity documents or sensitive information.
            </p>
            <div className="careers-form-note">
              <ShieldCheck size={18} aria-hidden="true" />
              <p>
                No real employer will see this. Do not use real personal data you would not want
                stored in local browser storage.
              </p>
            </div>
          </div>
          <CareerApplicationForm initialRole={selectedRole} />
        </div>
      </section>

      <AppointmentCTA
        title="Not looking for a job today?"
        description="Explore the fictional hospital experience instead, or contact the demonstration patient support team."
      />
    </>
  );
}
