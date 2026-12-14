import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarPlus,
  MapPin,
  Pause,
  Phone,
  Play,
  Stethoscope,
} from 'lucide-react';
import { hospital } from '../../data/site';
import { ResponsiveImage } from '../common/ResponsiveImage';

const slides = [
  {
    id: 'care',
    image: '/assets/images/hospital/hero-consultation-1200.webp',
    imageAlt:
      'An illustrative doctor speaking with a patient in a warm, light-filled hospital consultation lounge',
    position: 'center 38%',
    tag: 'Exceptional care. Every moment matters.',
    title: (
      <>
        Your health deserves
        <br />
        exceptional care.
      </>
    ),
    titleText: 'Your health deserves exceptional care.',
    lead: 'Consultant-led medicine, precise diagnostics and a calmer hospital experience in Islamabad — built around the person, not just the diagnosis.',
    primary: { to: '/appointment', label: 'Book an appointment', icon: 'calendar' },
    secondary: { to: '/services', label: 'Explore our services' },
  },
  {
    id: 'specialists',
    image: '/assets/images/hospital/nursing-team-1200.webp',
    imageAlt:
      'Illustrative clinical teams walking together through a bright hospital corridor',
    position: 'center 42%',
    tag: 'Twenty departments. One coordinated team.',
    title: (
      <>
        Expertise that
        <br />
        works together.
      </>
    ),
    titleText: 'Expertise that works together.',
    lead: 'Cardiology, neurology, surgery and more — connected by shared notes, joint review and one clear plan for every patient.',
    primary: { to: '/doctors', label: 'Meet our specialists', icon: 'stethoscope' },
    secondary: { to: '/departments', label: 'Explore departments' },
  },
  {
    id: 'place',
    image: '/assets/images/hospital/exterior-dusk-1200.webp',
    imageAlt:
      'The illustrative Aurelia Care Hospital exterior at dusk, with warm lit windows and landscaped gardens',
    position: 'center 52%',
    tag: 'A hospital designed around calm.',
    title: (
      <>
        Space to heal.
        <br />
        Time to listen.
      </>
    ),
    titleText: 'Space to heal. Time to listen.',
    lead: 'Daylight, quiet corners and considered clinical spaces are part of the care environment, not an afterthought.',
    primary: { to: '/facilities', label: 'Explore the hospital', icon: 'place' },
    secondary: { to: '/patient-guide', label: 'Plan your visit' },
  },
] as const;

const AUTOPLAY_MS = 7000;

function reducedMotionRequested() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function HomeHero() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(() => !reducedMotionRequested());
  const [hovered, setHovered] = useState(false);
  const timer = useRef<number | null>(null);
  const slide = slides[active];

  const go = useCallback((next: number) => {
    setActive((next + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (!playing || hovered) return;
    timer.current = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, AUTOPLAY_MS);
    return () => {
      if (timer.current) window.clearInterval(timer.current);
    };
  }, [playing, hovered]);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = (event: MediaQueryListEvent) => {
      if (event.matches) setPlaying(false);
    };
    query.addEventListener('change', handleChange);
    return () => query.removeEventListener('change', handleChange);
  }, []);

  return (
    <section
      className="home-hero"
      role="region"
      aria-roledescription="carousel"
      aria-label="Aurelia Care highlights"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <h1 className="sr-only">Aurelia Care Hospital — exceptional care, every moment</h1>
      <div className="home-hero__frame">
        <div className="home-hero__media-layer" aria-hidden="true">
          {slides.map((item, index) => (
            <div
              key={item.id}
              className={`home-hero__media${index === active ? ' is-active' : ''}`}
            >
              <ResponsiveImage
                src={item.image}
                alt={item.imageAlt}
                priority={index === 0}
                loading={index === 0 ? 'eager' : 'lazy'}
                sizes="100vw"
                className="home-hero__image"
              />
            </div>
          ))}
        </div>
        <div className="home-hero__overlay" aria-hidden="true" />
        <div className="home-hero__inner">
          <div className="home-hero__copy" key={slide.id}>
            <p className="home-hero__tag">
              <span aria-hidden="true" />
              {slide.tag}
            </p>
            <h2 className="home-hero__title">{slide.title}</h2>
            <p className="home-hero__lead">{slide.lead}</p>
            <div className="home-hero__actions">
              <Link to={slide.primary.to} className="btn btn--lime btn--orb">
                {slide.primary.label}
                <span className="btn__orb" aria-hidden="true">
                  {slide.primary.icon === 'calendar' ? (
                    <CalendarPlus size={14} />
                  ) : slide.primary.icon === 'stethoscope' ? (
                    <Stethoscope size={14} />
                  ) : (
                    <MapPin size={14} />
                  )}
                </span>
              </Link>
              <Link to={slide.secondary.to} className="btn btn--outline-light">
                {slide.secondary.label}
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="home-hero__bottom">
            <div className="home-hero__pills">
              <Link to="/emergency" className="home-hero__pill">
                <span className="home-hero__pill-index">01</span>
                <span>
                  <strong>Emergency care</strong>
                  <small>Open 24 hours · {hospital.phone.emergency}</small>
                </span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
              <Link to="/doctors" className="home-hero__pill">
                <span className="home-hero__pill-index">02</span>
                <span>
                  <strong>Find a specialist</strong>
                  <small>20 Pakistani consultant profiles</small>
                </span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
              <Link to="/patient-guide" className="home-hero__pill">
                <span className="home-hero__pill-index">03</span>
                <span>
                  <strong>Patient guide</strong>
                  <small>Before your first visit</small>
                </span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <div className="home-hero__controls">
              <div className="home-hero__pager" role="group" aria-label="Choose a hero slide">
                {slides.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`home-hero__dot${index === active ? ' is-active' : ''}`}
                    aria-label={`Show slide ${index + 1}: ${item.titleText}`}
                    aria-pressed={index === active}
                    onClick={() => go(index)}
                  />
                ))}
              </div>
              <div className="home-hero__arrows">
                <button
                  type="button"
                  className="home-hero__arrow"
                  aria-label="Previous slide"
                  onClick={() => go(active - 1)}
                >
                  <ArrowLeft size={16} aria-hidden="true" />
                </button>
                <p className="home-hero__count" aria-hidden="true">
                  <strong>0{active + 1}</strong>
                  <span>/ 03</span>
                </p>
                <button
                  type="button"
                  className="home-hero__arrow"
                  aria-label="Next slide"
                  onClick={() => go(active + 1)}
                >
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
              <button
                type="button"
                className="home-hero__pause"
                aria-label={playing ? 'Pause the slide show' : 'Play the slide show'}
                aria-pressed={!playing}
                onClick={() => setPlaying((current) => !current)}
              >
                {playing ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
              </button>
            </div>
          </div>
        </div>
        <a
          href={`tel:${hospital.phone.emergency.replace(/[^+\d]/g, '')}`}
          className="home-hero__call"
          aria-label="Emergency line, 24/7"
        >
          <Phone size={15} aria-hidden="true" />
          <span>24/7</span>
        </a>
      </div>
    </section>
  );
}
