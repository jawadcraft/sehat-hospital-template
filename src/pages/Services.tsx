import { useDeferredValue, useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowUpRight, Phone, SearchX, Siren } from 'lucide-react';
import { Seo } from '../components/common/Seo';
import { PageHero } from '../components/common/PageHero';
import { SearchBar } from '../components/common/SearchBar';
import { ServiceCard } from '../components/common/ServiceCard';
import { EmptyState } from '../components/common/EmptyState';
import { AppointmentCTA } from '../components/common/AppointmentCTA';
import { services } from '../data/services';
import { hospital } from '../data/site';

const categories = ['All services', 'Emergency', 'Diagnostics', 'Surgery', 'Care', 'Support'] as const;

export default function Services() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [category, setCategory] = useState(searchParams.get('category') ?? 'All services');
  const deferredQuery = useDeferredValue(query);

  useEffect(() => {
    const next = new URLSearchParams();
    if (query.trim()) next.set('q', query.trim());
    if (category !== 'All services') next.set('category', category);
    setSearchParams(next, { replace: true });
  }, [query, category, setSearchParams]);

  const filtered = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return services.filter((service) => {
      if (category !== 'All services' && service.category !== category) return false;
      if (!q) return true;
      return [
        service.name,
        service.category,
        service.shortDescription,
        service.tagline,
        ...service.whoMayNeed,
        ...service.facilities,
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [category, deferredQuery]);

  const clear = () => {
    setQuery('');
    setCategory('All services');
  };

  return (
    <>
      <Seo
        title="Medical services"
        description="Explore fictional hospital services at Aurelia Care: emergency care, diagnostic imaging, laboratory testing, surgery, intensive care, maternity, rehabilitation and more."
        path="/services"
        image="/assets/images/hospital/consultation-1200.webp"
        breadcrumbs={[{ name: 'Services', path: '/services' }]}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Medical services at Aurelia Care Hospital',
          description:
            'A fictional services directory created for a frontend website demonstration.',
          disambiguatingDescription:
            'Aurelia Care Hospital is fictional. No real medical services are provided.',
        }}
      />
      <PageHero
        title="Care beyond the consultation."
        lead="From urgent assessment and diagnostics to maternity, surgery and rehabilitation, explore the fictional services that make up the Aurelia hospital experience."
        breadcrumbs={[{ name: 'Services', path: '/services' }]}
        context="Medical services"
        meta={[
          { label: 'Services', value: '10 illustrative' },
          { label: 'Emergency', value: '24/7 · fictional' },
          { label: 'Appointments', value: 'Simulated online booking' },
        ]}
        image="/assets/images/hospital/consultation-1200.webp"
        imageAlt="An illustrative consultation between a doctor and a patient in a bright room"
        actions={
          <>
            <Link to="/appointment" className="btn btn--primary">
              Book an appointment
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/emergency" className="btn btn--secondary">
              Emergency information
            </Link>
          </>
        }
      />

      <section className="services-emergency-strip">
        <div className="container">
          <div className="services-emergency-strip__inner">
            <span className="services-emergency-strip__icon" aria-hidden="true">
              <Siren size={20} />
            </span>
            <div>
              <h2>Emergency care is available without an appointment.</h2>
              <p>
                For chest pain, severe breathlessness, signs of stroke or major injury, call Rescue
                1122 (1122) immediately. This demonstration cannot provide urgent help.
              </p>
            </div>
            <a
              href={`tel:${hospital.phone.emergency.replace(/[^+\d]/g, '')}`}
              className="services-emergency-strip__phone"
            >
              <Phone size={17} aria-hidden="true" />
              {hospital.phone.emergency}
            </a>
            <span className="services-emergency-strip__note">Fictional line</span>
          </div>
        </div>
      </section>

      <section className="inner-section" aria-labelledby="services-directory-title">
        <div className="container">
          <div className="services-filter">
            <SearchBar
              id="service-search"
              value={query}
              onChange={setQuery}
              placeholder="Search services, preparation or facilities"
              label="Search services"
            />
            <div className="filter-chips" role="group" aria-label="Filter by service category">
              {categories.map((item) => (
                <button
                  type="button"
                  className={`filter-chip${category === item ? ' is-active' : ''}`}
                  key={item}
                  onClick={() => setCategory(item)}
                  aria-pressed={category === item}
                >
                  {item}
                  <span className="filter-chip__count">
                    {item === 'All services'
                      ? services.length
                      : services.filter((service) => service.category === item).length}
                  </span>
                </button>
              ))}
            </div>
          </div>
          <div className="filter-summary">
            <p className="result-count" id="services-directory-title" aria-live="polite">
              <strong>{filtered.length}</strong> of {services.length} services
              {category !== 'All services' ? ` in ${category}` : ''}
              {query.trim() ? ` matching “${query.trim()}”` : ''}
            </p>
            {query || category !== 'All services' ? (
              <button type="button" className="text-button" onClick={clear}>
                Clear filters
              </button>
            ) : null}
          </div>
          {filtered.length > 0 ? (
            <div className="services-grid">
              {filtered.map((service) => (
                <ServiceCard service={service} key={service.slug} />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={SearchX}
              title="No services match that search"
              description="Try a broader term or clear the category filter. If you are looking for a specific department, the department directory may be a better place to start."
              actionLabel="Clear filters"
              onAction={clear}
            />
          )}
          <p className="section-fineprint">
            Service descriptions are educational and illustrative. They do not promise eligibility,
            availability or outcomes, and they are not a substitute for individualized medical advice.
          </p>
        </div>
      </section>

      <section className="inner-section inner-section--mint services-pathway" aria-labelledby="pathway-title">
        <div className="container services-pathway__inner">
          <div>
            <p className="about-context">Joining the dots</p>
            <h2 id="pathway-title">One service should know what the next is doing.</h2>
            <p>
              In a real hospital, the quality of a service is often decided in the hand-offs:
              between the emergency department and a ward, a scan and a consultation, a discharge
              and a follow-up. This fictional model is designed around that continuity.
            </p>
            <Link to="/patient-guide" className="text-link">
              Read the patient guide
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
          <ol className="services-pathway__list">
            <li>
              <span>Assess</span>
              <p>Understand the concern and the right starting point.</p>
            </li>
            <li>
              <span>Investigate</span>
              <p>Use targeted diagnostics only when they change a decision.</p>
            </li>
            <li>
              <span>Explain</span>
              <p>Share what is known, what is uncertain and what happens next.</p>
            </li>
            <li>
              <span>Support</span>
              <p>Coordinate recovery, follow-up and access to the wider team.</p>
            </li>
          </ol>
        </div>
      </section>

      <AppointmentCTA />
    </>
  );
}
