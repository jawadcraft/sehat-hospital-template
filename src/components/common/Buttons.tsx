import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface BaseButtonProps {
  children: ReactNode;
  to?: string;
  href?: string;
  icon?: ReactNode;
  className?: string;
  variant?: 'primary' | 'secondary' | 'quiet' | 'light';
  fullWidth?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  form?: string;
  'aria-label'?: string;
}

export function Button({
  children,
  to,
  href,
  icon,
  className = '',
  variant = 'primary',
  fullWidth,
  onClick,
  type = 'button',
  disabled,
  form,
  'aria-label': ariaLabel,
}: BaseButtonProps) {
  const classes = `btn btn--${variant}${fullWidth ? ' btn--full' : ''}${className ? ` ${className}` : ''}`;

  const content = (
    <>
      <span>{children}</span>
      {icon ? (
        <span className="btn__icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick} aria-label={ariaLabel}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick} aria-label={ariaLabel}>
        {content}
      </a>
    );
  }

  return (
    <button
      className={classes}
      onClick={onClick}
      type={type}
      disabled={disabled}
      form={form}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  );
}

export function PrimaryButton(props: BaseButtonProps) {
  return <Button {...props} variant="primary" />;
}

export function SecondaryButton(props: BaseButtonProps) {
  return <Button {...props} variant="secondary" />;
}

export function QuietButton(props: BaseButtonProps) {
  return <Button {...props} variant="quiet" />;
}
