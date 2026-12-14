import { useDeferredValue, useMemo, useState, type KeyboardEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowUpRight,
  Search,
  Stethoscope,
  Building,
  Newspaper,
  HeartPulse,
  CalendarPlus,
  LifeBuoy,
  type LucideIcon,
} from 'lucide-react';
import { Modal } from '../common/Modal';
import { departments } from '../../data/departments';
import { doctors } from '../../data/doctors';
import { services } from '../../data/services';
import { articles } from '../../data/articles';

interface SearchDialogProps {
  open: boolean;
  onClose: () => void;
}

type ResultKind = 'Department' | 'Doctor' | 'Service' | 'Article' | 'Page';

interface Result {
  kind: ResultKind;
  title: string;
  description: string;
  to: string;
}

const pageResults: Result[] = [
  {
    kind: 'Page',
    title: 'Book an appointment',
    description: 'Choose a department, clinician, date and time in the guided demo booking flow.',
    to: '/appointment',
  },
  {
    kind: 'Page',
    title: 'Patient guide',
    description: 'First visit, admission, discharge, visiting hours, rights and billing information.',
    to: '/patient-guide',
  },
  {
    kind: 'Page',
    title: 'Emergency information',
    description: 'When to seek urgent help and how emergency care works in this demonstration.',
    to: '/emergency',
  },
  {
    kind: 'Page',
    title: 'Patient account',
    description: 'Sign in to view locally saved demonstration appointments.',
    to: '/my-account',
  },
  {
    kind: 'Page',
    title: 'Contact and patient support',
    description: 'Fictional contact details, department extensions and an illustrative location map.',
    to: '/contact',
  },
];

const kindIcons: Record<ResultKind, LucideIcon> = {
  Department: Building,
  Doctor: Stethoscope,
  Service: HeartPulse,
  Article: Newspaper,
  Page: CalendarPlus,
};

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function buildResults(query: string): Result[] {
  const q = normalize(query.trim());
  if (q.length < 2) return [];

  const departmentResults: Result[] = departments
    .filter((department) => {
      const haystack = normalize(
        [
          department.name,
          department.category,
          department.shortDescription,
          department.tagline,
          ...department.conditions,
          ...department.treatments,
        ].join(' '),
      );
      return haystack.includes(q);
    })
    .slice(0, 5)
    .map((department) => ({
      kind: 'Department',
      title: department.name,
      description: department.shortDescription,
      to: `/departments/${department.slug}`,
    }));

  const doctorResults: Result[] = doctors
    .filter((doctor) => {
      const haystack = normalize(
        [doctor.name, doctor.specialty, doctor.title, ...doctor.expertise, ...doctor.languages].join(' '),
      );
      return haystack.includes(q);
    })
    .slice(0, 5)
    .map((doctor) => ({
      kind: 'Doctor',
      title: doctor.name,
      description: `${doctor.specialty} · ${doctor.experience} years’ experience`,
      to: `/doctors/${doctor.slug}`,
    }));

  const serviceResults: Result[] = services
    .filter((service) => {
      const haystack = normalize(
        [service.name, service.category, service.shortDescription, ...service.whoMayNeed].join(' '),
      );
      return haystack.includes(q);
    })
    .slice(0, 4)
    .map((service) => ({
      kind: 'Service',
      title: service.name,
      description: service.shortDescription,
      to: `/services/${service.slug}`,
    }));

  const articleResults: Result[] = articles
    .filter((article) => {
      const haystack = normalize(
        [article.title, article.excerpt, article.category, article.author.name].join(' '),
      );
      return haystack.includes(q);
    })
    .slice(0, 4)
    .map((article) => ({
      kind: 'Article',
      title: article.title,
      description: `${article.category} · ${article.readingTime} min read`,
      to: `/health-library/${article.slug}`,
    }));

  const pageMatches = pageResults
    .filter((page) => normalize(`${page.title} ${page.description}`).includes(q))
    .slice(0, 3);

  return [...departmentResults, ...doctorResults, ...serviceResults, ...articleResults, ...pageMatches];
}

const popularLinks = [
  { label: 'Cardiology', to: '/departments/cardiology' },
  { label: 'Find a doctor', to: '/doctors' },
  { label: 'Book an appointment', to: '/appointment' },
  { label: 'First visit guide', to: '/patient-guide#first-visit' },
  { label: 'Heart health', to: '/health-library?category=Heart%20Health' },
  { label: 'Emergency care', to: '/emergency' },
];

export function SearchDialog({ open, onClose }: SearchDialogProps) {
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const navigate = useNavigate();
  const results = useMemo(() => buildResults(deferredQuery), [deferredQuery]);
  const grouped = useMemo(() => {
    const map = new Map<ResultKind, Result[]>();
    results.forEach((result) => {
      const list = map.get(result.kind) ?? [];
      list.push(result);
      map.set(result.kind, list);
    });
    return Array.from(map.entries());
  }, [results]);

  const handleClose = () => {
    onClose();
    window.setTimeout(() => setQuery(''), 200);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter' && results.length > 0) {
      event.preventDefault();
      navigate(results[0].to);
      handleClose();
    }
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title="Search Aurelia Care"
      className="search-modal"
      variant="sheet"
    >
      <form className="search-modal__form" role="search" onSubmit={(event) => event.preventDefault()}>
        <label htmlFor="site-search" className="sr-only">
          Search departments, doctors, services and articles
        </label>
        <div className="search-modal__input">
          <Search size={20} aria-hidden="true" />
          <input
            id="site-search"
            type="search"
            placeholder="Search departments, doctors…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={handleKeyDown}
            autoComplete="off"
            data-autofocus
          />
          <kbd>Esc</kbd>
        </div>
      </form>

      {query.trim().length < 2 ? (
        <div className="search-modal__popular">
          <p className="search-modal__hint">
            Try a department, a symptom area, or a clinician’s name. This search covers the local
            demonstration content only.
          </p>
          <p className="search-modal__label">Popular starting points</p>
          <div className="search-modal__chips">
            {popularLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="search-chip"
                onClick={handleClose}
              >
                {link.label}
                <ArrowUpRight size={13} aria-hidden="true" />
              </Link>
            ))}
          </div>
          <p className="search-modal__label">Or browse the directory</p>
          <div className="search-modal__browse">
            <Link to="/departments" className="search-browse" onClick={handleClose}>
              <span className="search-browse__icon" aria-hidden="true">
                <Building size={19} strokeWidth={1.7} />
              </span>
              <span>
                <strong>All departments</strong>
                <small>Twenty fictional specialties</small>
              </span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
            <Link to="/doctors" className="search-browse" onClick={handleClose}>
              <span className="search-browse__icon" aria-hidden="true">
                <Stethoscope size={19} strokeWidth={1.7} />
              </span>
              <span>
                <strong>All doctors</strong>
                <small>Consultant profiles and clinic days</small>
              </span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
            <Link to="/patient-guide" className="search-browse" onClick={handleClose}>
              <span className="search-browse__icon" aria-hidden="true">
                <CalendarPlus size={19} strokeWidth={1.7} />
              </span>
              <span>
                <strong>Plan a visit</strong>
                <small>First appointment, admission and billing</small>
              </span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <p className="search-modal__support">
            <LifeBuoy size={15} aria-hidden="true" />
            Not finding it?{' '}
            <Link to="/contact" onClick={handleClose}>
              Contact patient support
            </Link>
          </p>
        </div>
      ) : results.length === 0 ? (
        <div className="search-modal__empty" role="status">
          <Search size={26} aria-hidden="true" />
          <h3>No matches for “{query}”</h3>
          <p>
            Try a broader term, check the spelling, or browse the{' '}
            <Link to="/departments" onClick={handleClose}>
              department directory
            </Link>{' '}
            or{' '}
            <Link to="/doctors" onClick={handleClose}>
              doctor directory
            </Link>
            .
          </p>
        </div>
      ) : (
        <div className="search-modal__results" aria-live="polite">
          <p className="search-modal__count">
            {results.length} {results.length === 1 ? 'result' : 'results'} for “{query}”
          </p>
          {grouped.map(([kind, items]) => {
            const Icon = kindIcons[kind];
            return (
              <section key={kind} className="search-results-group">
                <h3 className="search-results-group__title">{kind}</h3>
                <ul>
                  {items.map((item) => (
                    <li key={item.to}>
                      <Link to={item.to} onClick={handleClose} className="search-result">
                        <span className="search-result__icon" aria-hidden="true">
                          <Icon size={17} strokeWidth={1.7} />
                        </span>
                        <span className="search-result__copy">
                          <span className="search-result__title">{item.title}</span>
                          <span className="search-result__description">{item.description}</span>
                        </span>
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
          <p className="search-modal__note">
            All results are fictional demonstration content. No real patient data is searched.
          </p>
        </div>
      )}
    </Modal>
  );
}
