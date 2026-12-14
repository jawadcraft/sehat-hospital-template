import { Link } from 'react-router-dom';
import { Seo } from './Seo';
import { PageHero } from './PageHero';
import { DemoNotice } from './DemoNotice';
import { TableOfContents } from './TableOfContents';

export interface LegalSection {
  id: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  note?: string;
}

interface LegalPageProps {
  title: string;
  lead: string;
  path: string;
  breadcrumb: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}

export function LegalPage({
  title,
  lead,
  path,
  breadcrumb,
  updated,
  intro,
  sections,
}: LegalPageProps) {
  return (
    <>
      <Seo
        title={title}
        description={lead}
        path={path}
        breadcrumbs={[{ name: breadcrumb, path }]}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: `${title} — Aurelia Care Hospital`,
          description: lead,
          dateModified: '2026-12-14',
          disambiguatingDescription:
            'Policy text for a fictional hospital website demonstration. Not legal advice.',
        }}
      />
      <PageHero
        title={title}
        lead={lead}
        breadcrumbs={[{ name: breadcrumb, path }]}
        context="Policy and information"
        meta={[
          { label: 'Effective', value: updated },
          { label: 'Applies to', value: 'This demonstration website' },
          { label: 'Contact', value: 'hello@aureliacare.pk' },
        ]}
      />
      <section className="inner-section">
        <div className="container legal-layout">
          <aside className="legal-toc">
            <TableOfContents
              items={sections.map((section) => ({ id: section.id, label: section.title }))}
              title="On this page"
            />
          </aside>
          <div className="legal-content">
            <DemoNotice>
              This policy is written for a fictional frontend demonstration. It is illustrative, not
              legal advice, and does not describe the practices of a real hospital.
            </DemoNotice>
            <p className="legal-intro">{intro}</p>
            {sections.map((section) => (
              <section id={section.id} key={section.id} className="legal-section">
                <h2>{section.title}</h2>
                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
                {section.bullets ? (
                  <ul>
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                ) : null}
                {section.note ? <p className="legal-note">{section.note}</p> : null}
              </section>
            ))}
            <div className="legal-contact">
              <h2>Questions about this policy?</h2>
              <p>
                Contact the fictional hospital team through the{' '}
                <Link to="/contact">demonstration contact page</Link>. No real legal or medical
                response will be provided.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
