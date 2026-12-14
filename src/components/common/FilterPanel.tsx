import type { ReactNode } from 'react';
import { SlidersHorizontal } from 'lucide-react';

interface FilterPanelProps {
  children: ReactNode;
  activeCount?: number;
  onClear?: () => void;
  title?: string;
  className?: string;
  id?: string;
}

export function FilterPanel({
  children,
  activeCount = 0,
  onClear,
  title = 'Refine your results',
  className = '',
  id = 'filter-panel',
}: FilterPanelProps) {
  return (
    <section className={`filter-panel ${className}`.trim()} id={id} aria-labelledby={`${id}-title`}>
      <div className="filter-panel__header">
        <h2 id={`${id}-title`} className="filter-panel__title">
          <SlidersHorizontal size={17} aria-hidden="true" />
          {title}
        </h2>
        {onClear ? (
          <button
            type="button"
            className="text-button"
            onClick={onClear}
            disabled={activeCount === 0}
          >
            Clear all{activeCount > 0 ? ` (${activeCount})` : ''}
          </button>
        ) : null}
      </div>
      <div className="filter-panel__body">{children}</div>
    </section>
  );
}
