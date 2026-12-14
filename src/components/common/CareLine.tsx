interface CareLineProps {
  className?: string;
  tone?: 'teal' | 'gold' | 'light';
}

export function CareLine({ className = '', tone = 'teal' }: CareLineProps) {
  return (
    <svg
      className={`care-line care-line--${tone} ${className}`.trim()}
      viewBox="0 0 640 40"
      preserveAspectRatio="none"
      role="presentation"
      aria-hidden="true"
    >
      <path d="M0 22h188l14-12 12 24 15-30 16 34 13-16h40l12-8 12 16h50l10-22 14 32 14-10h218" />
    </svg>
  );
}
