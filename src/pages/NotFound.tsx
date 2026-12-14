import { Link } from 'react-router-dom';
import { ArrowUpRight, BookOpen, CalendarPlus, Hospital, MapPin } from 'lucide-react';
import { Seo } from '../components/common/Seo';
import { CareLine } from '../components/common/CareLine';

const quickLinks = [
  {
    to: '/appointment',
    icon: CalendarPlus,
    title: 'Book an appointment',
    text: 'Start the guided demonstration booking flow.',
  },
  {
    to: '/departments',
    icon: Hospital,
    title: 'Browse departments',
    text: 'Find a clinical specialty in the fictional directory.',
  },
  {
    to: '/health-library',
    icon: BookOpen,
    title: 'Health library',
    text: 'Read plain-language, educational health guides.',
  },
  {
    to: '/contact',
    icon: MapPin,
    title: 'Contact the hospital',
    text: 'Fictional contact details and patient support.',
  },
];

export default function NotFound() {
  return (
    <>
      <Seo
        title="Page not found"
        description="This page could not be found in the Aurelia Care Hospital demonstration."
        path="/404"
        noindex
      />
      <section className="notfound">
        <div className="container notfound__inner">
          <div className="notfound__copy">
            <p className="notfound__code">404</p>
            <h1>This page isn’t on the ward map.</h1>
            <p className="notfound__lead">
              The link may be old, the page may have moved, or the address may be fictional. Nothing
              has gone wrong with your demonstration data.
            </p>
            <div className="notfound__actions">
              <Link to="/" className="btn btn--primary">
                Return to the homepage
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/departments" className="btn btn--secondary">
                Browse departments
              </Link>
            </div>
            <CareLine className="notfound__line" />
            <p className="notfound__fine">
              Aurelia Care Hospital is a fictional demonstration. This 404 page is part of the
              project, not a real hospital error.
            </p>
          </div>
          <div className="notfound__links">
            <p className="notfound__links-title">Or try one of these</p>
            {quickLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link to={link.to} className="notfound-link" key={link.to}>
                  <span className="notfound-link__icon" aria-hidden="true">
                    <Icon size={18} />
                  </span>
                  <span>
                    <strong>{link.title}</strong>
                    <small>{link.text}</small>
                  </span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
