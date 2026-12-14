import { Link } from 'react-router-dom';
import { CircleX, RotateCcw } from 'lucide-react';

interface ErrorStateProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
}

export function ErrorState({
  title = 'Something did not load',
  description = 'Try refreshing the page. If the problem continues, return to the homepage and try again.',
  onRetry,
}: ErrorStateProps) {
  return (
    <div className="error-state" role="alert">
      <span className="error-state__icon" aria-hidden="true">
        <CircleX size={28} strokeWidth={1.6} />
      </span>
      <h2>{title}</h2>
      <p>{description}</p>
      <div className="error-state__actions">
        {onRetry ? (
          <button type="button" className="btn btn--secondary" onClick={onRetry}>
            <RotateCcw size={16} aria-hidden="true" />
            Try again
          </button>
        ) : null}
        <Link to="/" className="btn btn--primary">
          Return home
        </Link>
      </div>
    </div>
  );
}
