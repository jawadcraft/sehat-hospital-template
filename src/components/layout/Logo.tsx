import { Link } from 'react-router-dom';

export function Logo({
  tone = 'light',
  compact = false,
}: {
  tone?: 'dark' | 'light';
  compact?: boolean;
}) {
  return (
    <Link
      to="/"
      className={`logo logo--${tone}${compact ? ' logo--compact' : ''}`}
    >
      <span className="logo__mark" aria-hidden="true">
        <svg viewBox="0 0 48 48" width="42" height="42" focusable="false">
          <circle className="logo__ring" cx="24" cy="24" r="22.5" />
          <path
            className="logo__letter"
            d="M31.4 16.4c-2.1-2.7-4.8-4-7.8-3.8-4 .3-6.8 2.8-6.8 6.2 0 3.4 3.1 4.8 7.2 5 4.1.2 7.2 1.6 7.2 5.2 0 3.5-3 6-7.2 6-3.6 0-6.8-1.6-8.8-4.4"
            fill="none"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle className="logo__dot" cx="24" cy="12" r="2.1" />
        </svg>
      </span>
      <span className="logo__type">
        <span className="logo__name">Sehat</span>
        {!compact ? <span className="logo__descriptor">Care Hospital</span> : null}
      </span>
    </Link>
  );
}
