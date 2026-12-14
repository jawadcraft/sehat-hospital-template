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
            d="M13.5 35.5 24 12l10.5 23.5"
            fill="none"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className="logo__cross"
            d="M18.4 28.2h11.2"
            fill="none"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle className="logo__dot" cx="24" cy="12" r="2.1" />
        </svg>
      </span>
      <span className="logo__type">
        <span className="logo__name">Aurelia</span>
        {!compact ? <span className="logo__descriptor">Care Hospital</span> : null}
      </span>
    </Link>
  );
}
