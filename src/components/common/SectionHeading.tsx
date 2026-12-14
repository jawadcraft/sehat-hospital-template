import type { ReactNode } from 'react';

interface SectionHeadingProps {
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  id?: string;
  level?: 2 | 3;
  tone?: 'dark' | 'light';
  className?: string;
}

export function SectionHeading({
  title,
  description,
  action,
  id,
  level = 2,
  tone = 'dark',
  className = '',
}: SectionHeadingProps) {
  const Tag = `h${level}` as 'h2' | 'h3';
  return (
    <div className={`section-heading section-heading--${tone} ${className}`.trim()}>
      <div className="section-heading__title-wrap">
        <Tag id={id} className="section-heading__title">
          {title}
        </Tag>
      </div>
      {description || action ? (
        <div className="section-heading__aside">
          {description ? <p className="section-heading__description">{description}</p> : null}
          {action ? <div className="section-heading__action">{action}</div> : null}
        </div>
      ) : null}
    </div>
  );
}
