import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { Logo } from '../layout/Logo';
import { ResponsiveImage } from '../common/ResponsiveImage';

interface AuthLayoutProps {
  title: string;
  description: string;
  eyebrow: string;
  children: ReactNode;
  footer: ReactNode;
}

export function AuthLayout({ title, description, eyebrow, children, footer }: AuthLayoutProps) {
  return (
    <div className="auth-page">
      <div className="container auth-grid">
        <aside className="auth-aside">
          <ResponsiveImage
            src="/assets/images/hospital/courtyard-1200.webp"
            alt=""
            sizes="(min-width: 1000px) 40vw, 100vw"
            className="auth-aside__image"
          />
          <div className="auth-aside__overlay" aria-hidden="true" />
          <div className="auth-aside__content">
            <Logo tone="light" />
            <div>
              <p className="auth-aside__eyebrow">Patient portal · demonstration</p>
              <h2>Your care, in one calm place.</h2>
              <p>
                A simple account for this fictional hospital: view locally saved appointments,
                update basic details, and see how a lightweight patient experience could feel.
              </p>
            </div>
            <div className="auth-aside__note">
              <ShieldCheck size={17} aria-hidden="true" />
              <p>
                Not secure production authentication. Use fictional details only. Data stays in this
                browser.
              </p>
            </div>
          </div>
        </aside>
        <div className="auth-panel">
          <Link to="/" className="auth-back">
            <ArrowLeft size={15} aria-hidden="true" />
            Back to the hospital
          </Link>
          <div className="auth-panel__head">
            <p className="about-context">{eyebrow}</p>
            <h1>{title}</h1>
            <p>{description}</p>
          </div>
          {children}
          <div className="auth-panel__footer">{footer}</div>
        </div>
      </div>
    </div>
  );
}
