import type { ReactNode } from 'react';
import { Breadcrumbs } from './Breadcrumbs';
import { ResponsiveImage } from './ResponsiveImage';

interface PageHeroMeta {
  label: string;
  value: string;
}

interface PageHeroProps {
  title: string;
  lead: string;
  breadcrumbs: { name: string; path: string }[];
  context?: string;
  meta?: PageHeroMeta[];
  image?: string;
  imageAlt?: string;
  actions?: ReactNode;
  variant?: 'light' | 'navy' | 'mint';
}

export function PageHero({
  title,
  lead,
  breadcrumbs,
  context,
  meta,
  image,
  imageAlt = '',
  actions,
  variant = 'light',
}: PageHeroProps) {
  return (
    <section className={`page-hero page-hero--${variant}`}>
      <div className="container">
        <Breadcrumbs items={breadcrumbs} />
        <div className={`page-hero__grid${image ? ' page-hero__grid--image' : ''}`}>
          <div className="page-hero__copy">
            {context ? <p className="page-hero__context">{context}</p> : null}
            <h1 className="page-hero__title">{title}</h1>
            <p className="page-hero__lead">{lead}</p>
            {actions ? <div className="page-hero__actions">{actions}</div> : null}
            {meta && meta.length > 0 ? (
              <dl className="page-hero__meta">
                {meta.map((item) => (
                  <div key={item.label}>
                    <dt>{item.label}</dt>
                    <dd>{item.value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </div>
          {image ? (
            <div className="page-hero__media plate">
              <ResponsiveImage
                src={image}
                alt={imageAlt}
                priority
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="page-hero__image"
              />
              <p className="plate__caption">Illustrative image · fictional demonstration</p>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
