import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { Service } from '../../types';

export function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;
  return (
    <article className="service-card">
      <span className="service-card__icon" aria-hidden="true">
        <Icon size={22} strokeWidth={1.6} />
      </span>
      <div className="service-card__copy">
        <p className="service-card__category">{service.category}</p>
        <h3 className="service-card__title">
          <Link to={`/services/${service.slug}`}>{service.name}</Link>
        </h3>
        <p className="service-card__description">{service.shortDescription}</p>
      </div>
      <Link to={`/services/${service.slug}`} className="service-card__link" aria-label={`Learn about ${service.name}`}>
        <ArrowUpRight size={17} aria-hidden="true" />
      </Link>
    </article>
  );
}
