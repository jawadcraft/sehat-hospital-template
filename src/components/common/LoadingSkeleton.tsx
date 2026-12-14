interface LoadingSkeletonProps {
  variant?: 'page' | 'grid' | 'list';
  count?: number;
}

export function LoadingSkeleton({ variant = 'page', count = 3 }: LoadingSkeletonProps) {
  if (variant === 'grid') {
    return (
      <div className="skeleton-grid" aria-hidden="true">
        {Array.from({ length: count }).map((_, index) => (
          <div className="skeleton-card" key={index}>
            <div className="skeleton skeleton--image" />
            <div className="skeleton skeleton--short" />
            <div className="skeleton skeleton--text" />
            <div className="skeleton skeleton--text" />
          </div>
        ))}
      </div>
    );
  }

  if (variant === 'list') {
    return (
      <div className="skeleton-list" aria-hidden="true">
        {Array.from({ length: count }).map((_, index) => (
          <div className="skeleton-row" key={index}>
            <div className="skeleton skeleton--avatar" />
            <div className="skeleton-row__copy">
              <div className="skeleton skeleton--short" />
              <div className="skeleton skeleton--text" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="page-skeleton" aria-hidden="true">
      <div className="container">
        <div className="skeleton skeleton--short" />
        <div className="skeleton skeleton--title" />
        <div className="skeleton skeleton--text" />
        <div className="skeleton skeleton--hero" />
        <div className="skeleton-grid">
          {Array.from({ length: 3 }).map((_, index) => (
            <div className="skeleton-card" key={index}>
              <div className="skeleton skeleton--image" />
              <div className="skeleton skeleton--text" />
            </div>
          ))}
        </div>
      </div>
      <span className="sr-only">Loading page content…</span>
    </div>
  );
}
