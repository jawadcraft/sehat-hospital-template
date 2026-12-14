import { Code2, Download, ExternalLink, Mail, MessageCircle, Rocket } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Seo } from '../components/common/Seo';
import { PageHero } from '../components/common/PageHero';
import { DemoNotice } from '../components/common/DemoNotice';

const REPO = 'https://github.com/jawadiftikhar-dev/aurelia-hospital-website';
const DOWNLOAD = `${REPO}/archive/refs/heads/main.zip`;

const included = [
  {
    title: '24+ routes, one system',
    text: 'Home, departments, doctors, services, patient guide, health library, contact, careers, gallery, legal pages, auth and a custom 404.',
  },
  {
    title: 'Real booking flow',
    text: 'A seven-step appointment wizard with department, clinician, date, time, details, review and local confirmation.',
  },
  {
    title: 'Doctor directory',
    text: 'Two-up profiles, grid/list views, experience, languages, clinic days and illustrative PKR consultation fees.',
  },
  {
    title: 'Full-width search',
    text: 'A full-viewport off-canvas search sheet with live grouped results for departments, doctors, services and articles.',
  },
  {
    title: 'Designed for Pakistan',
    text: 'Islamabad location, Pakistani clinicians and contacts, Rescue 1122 guidance, PKR fees, CNIC references and local context.',
  },
  {
    title: 'Performance & SEO',
    text: 'Route-split React, lazy imagery, local fonts, JSON-LD, canonical metadata, sitemap, robots.txt and Lighthouse-tested accessibility.',
  },
];

export default function FreeHospitalTemplate() {
  return (
    <>
      <Seo
        title="Free Hospital Website Template — React & TypeScript"
        description="Download a free, open-source hospital website template built with React, TypeScript, Vite and vanilla CSS. Includes a fictional Pakistani hospital, doctor directory, appointment flow, full search, responsive design, SEO and accessibility."
        path="/free-hospital-website-template"
        image="/assets/images/branding/og-image.jpg"
        keywords="free hospital website template, hospital website template download, free React website template, Pakistani hospital website, healthcare website template, open source hospital website, free website download"
        breadcrumbs={[{ name: 'Free hospital website template', path: '/free-hospital-website-template' }]}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'SoftwareSourceCode',
          name: 'Aurelia Care Hospital — free hospital website template',
          description:
            'A free, open-source hospital website template built with React, TypeScript, Vite and vanilla CSS, featuring a fictional Pakistani hospital.',
          codeRepository: REPO,
          programmingLanguage: ['TypeScript', 'CSS', 'HTML'],
          license: 'https://opensource.org/license/mit',
          author: {
            '@type': 'Person',
            name: 'Jawad Iftikhar',
            url: 'https://www.jawadiftikhar.com',
            email: 'hello@jawadiftikhar.com',
          },
          isAccessibleForFree: true,
        }}
      />
      <PageHero
        title="A free hospital website template."
        lead="Aurelia Care is a free, open-source hospital template built with React, TypeScript, Vite and hand-written CSS. It ships as a polished fictional Pakistani hospital, ready to adapt for a real clinic, hospital or healthcare portfolio."
        breadcrumbs={[{ name: 'Free hospital website template', path: '/free-hospital-website-template' }]}
        context="Free template · open source"
        meta={[
          { label: 'Stack', value: 'React · TypeScript · Vite' },
          { label: 'Price', value: 'Free · MIT licence' },
          { label: 'Demo', value: 'Pakistani hospital' },
        ]}
        image="/assets/images/hospital/atrium-detail-1200.webp"
        imageAlt="The illustrative atrium at the fictional Aurelia Care Hospital"
        actions={
          <>
            <a href={DOWNLOAD} className="btn btn--primary" target="_blank" rel="noreferrer noopener">
              <Download size={17} aria-hidden="true" />
              Download the ZIP
            </a>
            <a href={REPO} className="btn btn--secondary" target="_blank" rel="noreferrer noopener">
              <Code2 size={17} aria-hidden="true" />
              View on GitHub
            </a>
          </>
        }
      />

      <section className="inner-section">
        <div className="container">
          <DemoNotice>
            Aurelia Care Hospital is fictional. The template contains no backend, no real medical
            records, payments or appointment confirmations. Replace all demo content and contacts
            before using it for a real organisation.
          </DemoNotice>

          <div className="template-intro">
            <div>
              <p className="about-context">What you get</p>
              <h2>A complete starting point, not a single landing page.</h2>
            </div>
            <p>
              The template is intentionally broad enough to demonstrate a real hospital journey:
              discovery, trust, specialty and clinician research, appointment preparation and a
              simulated booking. Every route is responsive and built from the same design tokens.
            </p>
          </div>

          <div className="template-grid">
            {included.map((item, index) => (
              <article className="template-card" key={item.title}>
                <span className="template-card__index">0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="inner-section inner-section--mint">
        <div className="container template-split">
          <div>
            <p className="about-context">Run it locally</p>
            <h2>Clone, install, customise.</h2>
            <p>
              The project uses npm and standard Vite scripts. Replace the fictional data in
              <code> src/data</code>, update the contact details in <code>src/data/site.ts</code>,
              then add your own brand assets.
            </p>
            <pre className="template-code">
              <code>{`git clone ${REPO}.git
cd aurelia-hospital-website
npm install
npm run dev`}</code>
            </pre>
            <div className="section-actions">
              <a href={DOWNLOAD} className="btn btn--primary" target="_blank" rel="noreferrer noopener">
                <Download size={16} aria-hidden="true" />
                Download ZIP
              </a>
              <Link to="/" className="btn btn--secondary">
                Explore the live demo
              </Link>
            </div>
          </div>
          <div className="template-checklist">
            <h3>Included in the source</h3>
            <ul className="list-checks list-checks--single">
              <li>React 19 + TypeScript + Vite</li>
              <li>Vanilla CSS design tokens and responsive rules</li>
              <li>React Router with lazy-loaded routes</li>
              <li>Accessible forms, focus states and skip link</li>
              <li>Local demo auth and appointment persistence</li>
              <li>SEO metadata, JSON-LD, sitemap and robots.txt</li>
              <li>MIT licence for commercial and personal projects</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="inner-section">
        <div className="container template-hire">
          <div>
            <p className="about-context">Want it made yours?</p>
            <h2>Need a custom hospital website or full integration?</h2>
            <p>
              This template is a starting point. If you need a custom design, real booking
              integrations, a CMS, payments, multilingual support or a complete healthcare product,
              hire the developer behind Aurelia.
            </p>
            <div className="template-hire__links">
              <a href="https://www.jawadiftikhar.com#contact" className="btn btn--primary" target="_blank" rel="noreferrer noopener">
                <Rocket size={16} aria-hidden="true" />
                Start a project
              </a>
              <a href="mailto:hello@jawadiftikhar.com" className="btn btn--secondary">
                <Mail size={16} aria-hidden="true" />
                hello@jawadiftikhar.com
              </a>
            </div>
          </div>
          <div className="template-hire__card">
            <h3>Jawad Iftikhar</h3>
            <p>Frontend developer & UI/UX designer · Islamabad, Pakistan</p>
            <ul>
              <li>
                <a href="https://www.jawadiftikhar.com" target="_blank" rel="noreferrer noopener">
                  Portfolio <ExternalLink size={13} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href="https://www.jawadiftikhar.com/projects" target="_blank" rel="noreferrer noopener">
                  All projects <ExternalLink size={13} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href="mailto:hello@jawadiftikhar.com">
                  Email <Mail size={13} aria-hidden="true" />
                </a>
              </li>
              <li>
                <a href="https://wa.me/923076987496" target="_blank" rel="noreferrer noopener">
                  WhatsApp <MessageCircle size={13} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="inner-section inner-section--tight">
        <div className="container">
          <p className="template-license">
            Released under the MIT licence. The fictional hospital content, names, prices and
            imagery are included for demonstration; review licensing and replace them before a
            commercial launch. Built by{' '}
            <a href="https://www.jawadiftikhar.com" target="_blank" rel="noreferrer noopener">
              Jawad Iftikhar
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
