import { useDeferredValue, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, SearchX } from 'lucide-react';
import { Seo } from '../components/common/Seo';
import { PageHero } from '../components/common/PageHero';
import { SearchBar } from '../components/common/SearchBar';
import { FAQAccordion } from '../components/common/FAQAccordion';
import { EmptyState } from '../components/common/EmptyState';
import { AppointmentCTA } from '../components/common/AppointmentCTA';
import { faqGroups, hospital } from '../data/site';

export default function FAQ() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All questions');
  const deferredQuery = useDeferredValue(query);

  const groups = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return faqGroups
      .filter((group) => category === 'All questions' || group.category === category)
      .map((group) => ({
        ...group,
        items: group.items.filter(
          (item) =>
            !q ||
            item.question.toLowerCase().includes(q) ||
            item.answer.toLowerCase().includes(q),
        ),
      }))
      .filter((group) => group.items.length > 0);
  }, [category, deferredQuery]);

  const total = groups.reduce((count, group) => count + group.items.length, 0);
  const allFaqs = faqGroups.flatMap((group) => group.items);

  const clear = () => {
    setQuery('');
    setCategory('All questions');
  };

  return (
    <>
      <Seo
        title="Frequently asked questions"
        description="Answers to common questions about appointments, visiting, billing, services and the Aurelia Care website demonstration."
        path="/faq"
        breadcrumbs={[{ name: 'FAQ', path: '/faq' }]}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: allFaqs.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: { '@type': 'Answer', text: item.answer },
          })),
          disambiguatingDescription:
            'Fictional hospital demonstration. Answers are illustrative and not official patient guidance.',
        }}
      />
      <PageHero
        title="Answers, without the runaround."
        lead="Search common questions about appointments, visiting, billing, services and this website demonstration. If something is still unclear, patient support can help with general, non-urgent questions."
        breadcrumbs={[{ name: 'FAQ', path: '/faq' }]}
        context="Frequently asked questions"
        meta={[
          { label: 'Questions', value: String(allFaqs.length) },
          { label: 'Categories', value: String(faqGroups.length) },
          { label: 'Support', value: hospital.phone.patientSupport },
        ]}
        actions={
          <>
            <Link to="/patient-guide" className="btn btn--primary">
              Read the patient guide
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/contact" className="btn btn--secondary">
              Contact support
            </Link>
          </>
        }
      />

      <section className="inner-section" aria-labelledby="faq-search-title">
        <div className="container faq-page-layout">
          <aside className="faq-page-aside">
            <div className="sidebar-stack">
              <div className="sidebar-card">
                <h2 id="faq-search-title">Find an answer</h2>
                <SearchBar
                  id="faq-search"
                  value={query}
                  onChange={setQuery}
                  placeholder="Search questions"
                  label="Search FAQs"
                  hideLabel
                />
                <div className="faq-categories" role="group" aria-label="FAQ categories">
                  <button
                    type="button"
                    className={category === 'All questions' ? 'is-active' : ''}
                    onClick={() => setCategory('All questions')}
                    aria-pressed={category === 'All questions'}
                  >
                    All questions <span>{allFaqs.length}</span>
                  </button>
                  {faqGroups.map((group) => (
                    <button
                      type="button"
                      key={group.category}
                      className={category === group.category ? 'is-active' : ''}
                      onClick={() => setCategory(group.category)}
                      aria-pressed={category === group.category}
                    >
                      {group.category} <span>{group.items.length}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div className="sidebar-card sidebar-card--mint">
                <h2>Still stuck?</h2>
                <p>
                  Patient support can help with non-clinical questions about appointments, access and
                  this demonstration.
                </p>
                <a href={`tel:${hospital.phone.patientSupport.replace(/[^+\d]/g, '')}`} className="contact-quick">
                  {hospital.phone.patientSupport}
                </a>
                <Link to="/contact" className="text-link">
                  Send a general enquiry
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </aside>

          <div className="faq-page-content">
            <div className="filter-summary">
              <p className="result-count" aria-live="polite">
                <strong>{total}</strong> {total === 1 ? 'answer' : 'answers'}
                {category !== 'All questions' ? ` in ${category}` : ''}
                {query.trim() ? ` matching “${query.trim()}”` : ''}
              </p>
              {query || category !== 'All questions' ? (
                <button type="button" className="text-button" onClick={clear}>
                  Clear filters
                </button>
              ) : null}
            </div>

            {groups.length > 0 ? (
              groups.map((group) => (
                <section className="faq-group" id={`faq-${group.category.toLowerCase().replace(/\s+/g, '-')}`} key={group.category}>
                  <h2>{group.category}</h2>
                  <FAQAccordion
                    items={group.items}
                    idPrefix={`faq-page-${group.category.toLowerCase().replace(/\s+/g, '-')}`}
                    defaultOpen={null}
                  />
                </section>
              ))
            ) : (
              <EmptyState
                icon={SearchX}
                title="No answers match that search"
                description="Try a shorter phrase or browse a category. If you cannot find what you need, contact the fictional patient support team."
                actionLabel="Clear search"
                onAction={clear}
              />
            )}

            <div className="faq-support">
              <div>
                <h2>Did not find your question?</h2>
                <p>
                  General enquiries can be saved through the demonstration contact form. For urgent
                  symptoms, do not use a website form — call Rescue 1122 (1122).
                </p>
              </div>
              <Link to="/contact" className="btn btn--primary">
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </section>

      <AppointmentCTA />
    </>
  );
}
