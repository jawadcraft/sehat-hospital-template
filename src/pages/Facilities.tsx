import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Bath,
  Car,
  Coffee,
  MapPin,
  ShieldCheck,
  UsersRound,
  Wifi,
} from 'lucide-react';
import { Seo } from '../components/common/Seo';
import { PageHero } from '../components/common/PageHero';
import { SectionHeading } from '../components/common/SectionHeading';
import { ResponsiveImage } from '../components/common/ResponsiveImage';
import { AppointmentCTA } from '../components/common/AppointmentCTA';
import { facilities } from '../data/site';

const amenities = [
  { icon: Car, title: 'Drop-off and parking', text: 'Illustrative step-free drop-off and parking access near the north entrance.' },
  { icon: UsersRound, title: 'Access support', text: 'Fictional assistance with mobility, interpreting and wayfinding is available on request.' },
  { icon: Wifi, title: 'Connectivity', text: 'Guest Wi-Fi and charging points are imagined throughout the public areas.' },
  { icon: Coffee, title: 'Food and drink', text: 'A garden cafe and quiet refreshment points are part of the fictional hospital.' },
  { icon: Bath, title: 'Private facilities', text: 'Patient rooms include private bathrooms, with accessible options represented.' },
  { icon: ShieldCheck, title: 'Clean environments', text: 'Illustrative infection-prevention and cleaning standards apply across every space.' },
];

export default function Facilities() {
  return (
    <>
      <Seo
        title="Facilities and infrastructure"
        description="Explore the illustrative facilities of Aurelia Care Hospital: private patient suites, operating theatres, imaging, intensive care, maternity, rehabilitation and healing spaces."
        path="/facilities"
        image="/assets/images/hospital/courtyard-1200.webp"
        breadcrumbs={[{ name: 'Facilities', path: '/facilities' }]}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'MedicalWebPage',
          name: 'Facilities — Aurelia Care Hospital',
          description:
            'Illustrative hospital facilities created for a website demonstration.',
          disambiguatingDescription:
            'Fictional facility descriptions and AI-generated images. Not a real hospital.',
        }}
      />
      <PageHero
        title="Built around recovery, not just treatment."
        lead="Natural light, quiet rooms and a clear route through the hospital are part of the care environment. Explore the illustrative facilities imagined for Aurelia Care."
        breadcrumbs={[{ name: 'Facilities', path: '/facilities' }]}
        context="Facilities and infrastructure"
        meta={[
          { label: 'Facilities', value: '8 illustrative spaces' },
          { label: 'Access', value: 'Step-free throughout' },
          { label: 'Images', value: 'AI-generated · fictional' },
        ]}
        image="/assets/images/hospital/courtyard-1200.webp"
        imageAlt="The tranquil illustrative courtyard at Aurelia Care Hospital"
        actions={
          <>
            <Link to="/gallery" className="btn btn--primary">
              View the gallery
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/contact" className="btn btn--secondary">
              Location and access
            </Link>
          </>
        }
      />

      <section className="inner-section">
        <div className="container">
          <SectionHeading
            title="The spaces that shape the experience."
            description="These interiors are illustrations of a fictional hospital, not photographs of a real facility. Each space is designed around a different part of the care journey."
            id="facility-stories-title"
          />
          <div className="facility-stories">
            {facilities.map((facility, index) => (
              <article className={`facility-story${index % 2 === 1 ? ' facility-story--reverse' : ''}`} key={facility.title}>
                <div className="facility-story__media plate">
                  <ResponsiveImage
                    src={facility.image}
                    alt={facility.alt}
                    sizes="(min-width: 1024px) 48vw, 100vw"
                    className="facility-story__image"
                  />
                  <p className="plate__caption">Illustrative interior · fictional facility</p>
                </div>
                <div className="facility-story__copy">
                  <span className="facility-story__index">{String(index + 1).padStart(2, '0')}</span>
                  <h2>{facility.title}</h2>
                  <p>{facility.description}</p>
                  <p className="facility-story__location">
                    <MapPin size={14} aria-hidden="true" />
                    {facility.location}
                  </p>
                  <Link to="/gallery" className="text-link">
                    See the gallery
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="inner-section inner-section--mint" aria-labelledby="amenities-title">
        <div className="container">
          <SectionHeading
            title="Access and amenities."
            description="Practical details are part of feeling welcome. These amenities are illustrative and may differ in a real hospital."
            id="amenities-title"
          />
          <div className="amenities-grid">
            {amenities.map((item) => {
              const Icon = item.icon;
              return (
                <article className="amenity" key={item.title}>
                  <span className="amenity__icon" aria-hidden="true">
                    <Icon size={19} />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              );
            })}
          </div>
          <div className="notice notice--warning amenities-note">
            <ShieldCheck size={18} aria-hidden="true" />
            <span>
              This is a fictional hospital demonstration. It is not a real facility, and these
              amenities are not available to the public.
            </span>
          </div>
        </div>
      </section>

      <AppointmentCTA
        title="See the experience for yourself."
        description="Book a demonstration appointment and explore how the digital patient journey connects to the imagined physical spaces."
      />
    </>
  );
}
