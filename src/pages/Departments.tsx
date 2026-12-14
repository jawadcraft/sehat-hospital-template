import { useDeferredValue, useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowUpRight, CircleQuestionMark, SearchX, Stethoscope } from 'lucide-react';
import { Seo } from '../components/common/Seo';
import { PageHero } from '../components/common/PageHero';
import { SearchBar } from '../components/common/SearchBar';
import { FilterPanel } from '../components/common/FilterPanel';
import { DepartmentCard } from '../components/departments/DepartmentCard';
import { EmptyState } from '../components/common/EmptyState';
import { AppointmentCTA } from '../components/common/AppointmentCTA';
import { departments, departmentCategories } from '../data/departments';
import { doctors } from '../data/doctors';
import { hospital } from '../data/site';

const departmentsSchema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: 'Departments at Aurelia Care Hospital',
  description:
    'A fictional directory of 20 hospital departments created for a frontend website demonstration.',
  isPartOf: { '@type': 'WebSite', name: 'Aurelia Care Hospital', url: hospital.url },
};

export default function Departments() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [category, setCategory] = useState(searchParams.get('category') ?? 'All departments');
  const deferredQuery = useDeferredValue(query);

  useEffect(() => {
    const next = new URLSearchParams();
    if (query.trim()) next.set('q', query.trim());
    if (category && category !== 'All departments') next.set('category', category);
    setSearchParams(next, { replace: true });
  }, [query, category, setSearchParams]);

  const counts = useMemo(() => {
    const map = new Map<string, number>();
    departments.forEach((department) => {
      map.set(department.category, (map.get(department.category) ?? 0) + 1);
    });
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    return departments.filter((department) => {
      const matchesCategory =
        category === 'All departments' || department.category === category;
      if (!matchesCategory) return false;
      if (!q) return true;
      return [
        department.name,
        department.category,
        department.shortDescription,
        department.tagline,
        ...department.conditions,
        ...department.treatments,
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [category, deferredQuery]);

  const clear = () => {
    setQuery('');
    setCategory('All departments');
  };

  return (
    <>
      <Seo
        title="Clinical departments"
        description="Browse 20 fictional clinical departments at Aurelia Care Hospital, Islamabad, from cardiology and neurology to paediatrics, oncology and oral health."
        path="/departments"
        breadcrumbs={[{ name: 'Departments', path: '/departments' }]}
        jsonLd={departmentsSchema}
      />
      <PageHero
        title="Twenty departments. One coordinated team."
        lead="Browse the fictional clinical directory by specialty or search for a condition. Each department page includes illustrative services, facilities and specialist profiles."
        breadcrumbs={[{ name: 'Departments', path: '/departments' }]}
        context="Departments"
        meta={[
          { label: 'Departments', value: '20 · illustrative' },
          { label: 'Categories', value: String(departmentCategories.length) },
          { label: 'Specialist profiles', value: `${doctors.length} fictional` },
        ]}
        actions={
          <>
            <Link to="/appointment" className="btn btn--primary">
              Book an appointment
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/doctors" className="btn btn--secondary">
              Find a doctor
            </Link>
          </>
        }
      />
      <section className="inner-section" aria-labelledby="directory-title">
        <div className="container">
          <div className="directory-layout">
            <aside className="directory-layout__filters" aria-label="Department filters">
              <FilterPanel
                activeCount={(query ? 1 : 0) + (category !== 'All departments' ? 1 : 0)}
                onClear={clear}
                title="Find a department"
                id="department-filters"
              >
                <SearchBar
                  id="department-search"
                  value={query}
                  onChange={setQuery}
                  placeholder="Department or condition"
                  label="Search departments"
                />
                <div className="category-filter" role="group" aria-label="Filter by category">
                  <button
                    type="button"
                    className={category === 'All departments' ? 'is-active' : ''}
                    onClick={() => setCategory('All departments')}
                    aria-pressed={category === 'All departments'}
                  >
                    <span>All departments</span>
                    <span className="category-filter__count">{departments.length}</span>
                  </button>
                  {departmentCategories.map((item) => (
                    <button
                      type="button"
                      key={item}
                      className={category === item ? 'is-active' : ''}
                      onClick={() => setCategory(item)}
                      aria-pressed={category === item}
                    >
                      <span>{item}</span>
                      <span className="category-filter__count">{counts.get(item) ?? 0}</span>
                    </button>
                  ))}
                </div>
              </FilterPanel>
              <div className="directory-help">
                <Stethoscope size={18} aria-hidden="true" />
                <div>
                  <h2>Not sure where to start?</h2>
                  <p>
                    Internal medicine is often a good first conversation when symptoms overlap
                    several specialties.
                  </p>
                  <Link to="/departments/internal-medicine" className="text-link">
                    Explore internal medicine
                  </Link>
                </div>
              </div>
            </aside>
            <div className="directory-layout__content">
              <div className="filter-summary" aria-live="polite">
                <p className="result-count" id="directory-title">
                  <strong>{filtered.length}</strong> of {departments.length} departments
                  {category !== 'All departments' ? ` in ${category}` : ''}
                  {query.trim() ? ` matching “${query.trim()}”` : ''}
                </p>
                <Link to="/appointment" className="text-link">
                  Book an appointment
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
              {filtered.length > 0 ? (
                <div className="department-grid">
                  {filtered.map((department) => (
                    <DepartmentCard department={department} key={department.slug} />
                  ))}
                </div>
              ) : (
                <EmptyState
                  icon={SearchX}
                  title="No departments match that search"
                  description="Try a broader term such as “heart”, “child” or “skin”, or clear the category filter to see all 20 departments."
                  actionLabel="Clear filters"
                  onAction={clear}
                />
              )}
              <div className="directory-question" role="note">
                <CircleQuestionMark size={20} aria-hidden="true" />
                <div>
                  <h2>Still not sure which clinic to choose?</h2>
                  <p>
                    Contact the fictional patient support team for guidance. For urgent symptoms,
                    use emergency care or Rescue 1122 in Pakistan rather than booking online.
                  </p>
                </div>
                <Link to="/contact" className="btn btn--secondary btn--small">
                  Contact support
                </Link>
              </div>
              <p className="section-fineprint">
                Specialist counts are derived from the fictional demonstration directory and are not
                statements about a real hospital.
              </p>
            </div>
          </div>
        </div>
      </section>
      <AppointmentCTA />
    </>
  );
}
