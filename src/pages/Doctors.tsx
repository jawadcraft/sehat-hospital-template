import { useDeferredValue, useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowUpRight, CalendarClock, SearchX, Stethoscope } from 'lucide-react';
import { Seo } from '../components/common/Seo';
import { PageHero } from '../components/common/PageHero';
import { SearchBar } from '../components/common/SearchBar';
import { FilterPanel } from '../components/common/FilterPanel';
import { ViewToggle, type ViewMode } from '../components/common/ViewToggle';
import { DoctorCard } from '../components/doctors/DoctorCard';
import { Pagination } from '../components/common/Pagination';
import { EmptyState } from '../components/common/EmptyState';
import { DemoNotice } from '../components/common/DemoNotice';
import { AppointmentCTA } from '../components/common/AppointmentCTA';
import { doctors, doctorSpecialties } from '../data/doctors';
import { useAppointmentStore } from '../store/appointmentStore';
import { getNextAvailableDate, isDoctorAvailableInNextDays } from '../utils/appointments';

const PAGE_SIZE = 10;

const experienceOptions = [
  { value: 'any', label: 'Any experience' },
  { value: '5', label: '5+ years' },
  { value: '10', label: '10+ years' },
  { value: '15', label: '15+ years' },
  { value: '20', label: '20+ years' },
];

const availabilityOptions = [
  { value: 'any', label: 'Any availability' },
  { value: 'week', label: 'Available this week' },
];

const sortOptions = [
  { value: 'recommended', label: 'Recommended' },
  { value: 'name', label: 'Name A–Z' },
  { value: 'experience', label: 'Most experienced' },
  { value: 'availability', label: 'Next available' },
];

export default function Doctors() {
  const [searchParams, setSearchParams] = useSearchParams();
  const appointments = useAppointmentStore((state) => state.appointments);
  const [query, setQuery] = useState(searchParams.get('q') ?? '');
  const [specialty, setSpecialty] = useState(searchParams.get('specialty') ?? 'all');
  const [experience, setExperience] = useState(searchParams.get('experience') ?? 'any');
  const [availability, setAvailability] = useState(searchParams.get('availability') ?? 'any');
  const [sort, setSort] = useState(searchParams.get('sort') ?? 'recommended');
  const [view, setView] = useState<ViewMode>(
    searchParams.get('view') === 'list' ? 'list' : 'grid',
  );
  const [page, setPage] = useState(Number(searchParams.get('page') ?? '1') || 1);
  const deferredQuery = useDeferredValue(query);

  useEffect(() => {
    const next = new URLSearchParams();
    if (query.trim()) next.set('q', query.trim());
    if (specialty !== 'all') next.set('specialty', specialty);
    if (experience !== 'any') next.set('experience', experience);
    if (availability !== 'any') next.set('availability', availability);
    if (sort !== 'recommended') next.set('sort', sort);
    if (view === 'list') next.set('view', 'list');
    if (page > 1) next.set('page', String(page));
    setSearchParams(next, { replace: true });
  }, [query, specialty, experience, availability, sort, view, page, setSearchParams]);

  const filtered = useMemo(() => {
    const q = deferredQuery.trim().toLowerCase();
    let result = doctors.filter((doctor) => {
      if (specialty !== 'all' && doctor.specialty !== specialty) return false;
      if (experience !== 'any' && doctor.experience < Number(experience)) return false;
      if (availability === 'week' && !isDoctorAvailableInNextDays(doctor, 7, appointments)) {
        return false;
      }
      if (!q) return true;
      return [
        doctor.name,
        doctor.specialty,
        doctor.title,
        ...doctor.qualifications,
        ...doctor.expertise,
        ...doctor.languages,
      ]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });

    result = [...result];
    if (sort === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === 'experience') {
      result.sort((a, b) => b.experience - a.experience);
    } else if (sort === 'availability') {
      result.sort((a, b) => {
        const aDate = getNextAvailableDate(a, appointments);
        const bDate = getNextAvailableDate(b, appointments);
        if (!aDate && !bDate) return 0;
        if (!aDate) return 1;
        if (!bDate) return -1;
        return aDate.localeCompare(bDate);
      });
    } else {
      result.sort((a, b) => {
        if (Boolean(b.featured) !== Boolean(a.featured)) return b.featured ? 1 : -1;
        return a.name.localeCompare(b.name);
      });
    }
    return result;
  }, [deferredQuery, specialty, experience, availability, sort, appointments]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);
  const activeCount =
    (query.trim() ? 1 : 0) +
    (specialty !== 'all' ? 1 : 0) +
    (experience !== 'any' ? 1 : 0) +
    (availability !== 'any' ? 1 : 0);

  const clear = () => {
    setQuery('');
    setSpecialty('all');
    setExperience('any');
    setAvailability('any');
    setSort('recommended');
    setPage(1);
  };

  const changePage = (nextPage: number) => {
    setPage(nextPage);
    document.getElementById('doctor-results')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <Seo
        title="Find a doctor"
        description="Search 20 fictional Pakistani specialist profiles by name, specialty, experience, languages and availability at Aurelia Care Hospital, Islamabad."
        path="/doctors"
        breadcrumbs={[{ name: 'Doctors', path: '/doctors' }]}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Aurelia Care Hospital doctor directory',
          description:
            'A fictional doctor directory created for a website demonstration. Not a real physician directory.',
          disambiguatingDescription:
            'All clinicians listed are fictional and do not represent real medical professionals.',
        }}
      />
      <PageHero
        title="Find the right specialist."
        lead="Search the fictional consultant directory by name, specialty, experience or availability. Every profile is demonstration content, clearly labelled and not a real physician."
        breadcrumbs={[{ name: 'Doctors', path: '/doctors' }]}
        context="Doctors"
        meta={[
          { label: 'Profiles', value: '20 Pakistani' },
          { label: 'Specialties', value: String(doctorSpecialties.length) },
          { label: 'Booking', value: 'Simulated only' },
        ]}
        actions={
          <>
            <Link to="/appointment" className="btn btn--primary">
              Book an appointment
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/departments" className="btn btn--secondary">
              Browse departments
            </Link>
          </>
        }
      />
      <section className="inner-section" aria-labelledby="doctor-results-title">
        <div className="container">
          <div className="directory-layout">
            <aside className="directory-layout__filters" aria-label="Doctor filters">
              <FilterPanel
                activeCount={activeCount}
                onClear={clear}
                title="Refine the directory"
                id="doctor-filters"
              >
                <SearchBar
                  id="doctor-search"
                  value={query}
                  onChange={(value) => {
                    setQuery(value);
                    setPage(1);
                  }}
                  placeholder="Name, specialty or language"
                  label="Search doctors"
                />
                <div className="filter-field">
                  <label htmlFor="doctor-specialty">Specialty</label>
                  <select
                    id="doctor-specialty"
                    value={specialty}
                    onChange={(event) => {
                      setSpecialty(event.target.value);
                      setPage(1);
                    }}
                  >
                    <option value="all">All specialties</option>
                    {doctorSpecialties.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="filter-field">
                  <label htmlFor="doctor-experience">Experience</label>
                  <select
                    id="doctor-experience"
                    value={experience}
                    onChange={(event) => {
                      setExperience(event.target.value);
                      setPage(1);
                    }}
                  >
                    {experienceOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="filter-field">
                  <label htmlFor="doctor-availability">Consultation availability</label>
                  <select
                    id="doctor-availability"
                    value={availability}
                    onChange={(event) => {
                      setAvailability(event.target.value);
                      setPage(1);
                    }}
                  >
                    {availabilityOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </FilterPanel>
              <div className="directory-help">
                <CalendarClock size={18} aria-hidden="true" />
                <div>
                  <h2>Availability is simulated</h2>
                  <p>
                    Clinic days and appointment slots are generated from local demonstration data,
                    not a real scheduling system.
                  </p>
                </div>
              </div>
            </aside>
            <div className="directory-layout__content" id="doctor-results">
              <div className="results-toolbar">
                <p className="result-count" id="doctor-results-title" aria-live="polite">
                  <strong>{filtered.length}</strong> {filtered.length === 1 ? 'profile' : 'profiles'}
                  {specialty !== 'all' ? ` in ${specialty}` : ''}
                  {query.trim() ? ` matching “${query.trim()}”` : ''}
                </p>
                <div className="results-toolbar__sort">
                  <ViewToggle value={view} onChange={setView} label="Doctor results layout" />
                  <label htmlFor="doctor-sort">Sort by</label>
                  <select
                    id="doctor-sort"
                    value={sort}
                    onChange={(event) => {
                      setSort(event.target.value);
                      setPage(1);
                    }}
                  >
                    {sortOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div
                className={`doctor-grid doctor-grid--directory${
                  view === 'list' ? ' doctor-grid--list' : ''
                }`}
              >
                {pageItems.map((doctor) => (
                  <DoctorCard doctor={doctor} key={doctor.slug} view={view} />
                ))}
              </div>
              {filtered.length === 0 ? (
                <EmptyState
                  icon={SearchX}
                  title="No clinicians match those filters"
                  description="Try a broader experience range, clear the availability filter, or search for a different specialty."
                  actionLabel="Clear all filters"
                  onAction={clear}
                />
              ) : (
                <Pagination
                  page={currentPage}
                  totalPages={totalPages}
                  onChange={changePage}
                  label="Doctor directory pagination"
                />
              )}
              <div className="directory-question">
                <Stethoscope size={20} aria-hidden="true" />
                <div>
                  <h2>Not sure which specialty you need?</h2>
                  <p>
                    Start with internal medicine, or send a general enquiry to the fictional patient
                    support team. Do not use this website for urgent symptoms.
                  </p>
                </div>
                <Link to="/contact" className="btn btn--secondary btn--small">
                  Ask patient support
                </Link>
              </div>
              <DemoNotice tone="warning">
                All 20 clinician profiles, qualifications, languages, availability windows and
                consultation fees are fictional Pakistani demonstration content. They are not real
                medical professionals and must not be used for real care. Portrait images are
                illustrative AI photography and do not depict the named fictional clinicians.
              </DemoNotice>
            </div>
          </div>
        </div>
      </section>
      <AppointmentCTA />
    </>
  );
}
