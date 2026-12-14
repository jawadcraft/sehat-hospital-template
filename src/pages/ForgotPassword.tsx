import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft, Mail, Send } from 'lucide-react';
import { Seo } from '../components/common/Seo';
import { AuthLayout } from '../components/account/AuthLayout';
import { forgotPasswordSchema, type ForgotPasswordValues } from '../schemas';

export default function ForgotPassword() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: '' },
  });

  const onSubmit = () => {
    setSubmitted(true);
  };

  return (
    <>
      <Seo
        title="Forgot password"
        description="Simulated password reset confirmation for the Aurelia Care Hospital website demonstration. No real reset email is sent."
        path="/forgot-password"
        noindex
      />
      <AuthLayout
        eyebrow="Patient portal"
        title="Forgot your password?"
        description="In a real patient portal, you would receive a secure reset link. In this demonstration, the request is simulated and no email is sent."
        footer={
          <p>
            Remembered it?{' '}
            <Link to="/login">Back to sign in</Link>
          </p>
        }
      >
        {submitted ? (
          <div className="auth-confirmation" role="status">
            <span className="auth-confirmation__icon" aria-hidden="true">
              <Mail size={26} />
            </span>
            <h2>Reset request simulated</h2>
            <p>
              If this were a real service, a reset link would be sent to the address you entered.
              <strong> No email has been sent</strong> and no account has been changed.
            </p>
            <p className="auth-confirmation__note">
              This is a frontend demonstration. You can clear local browser data to remove a demo
              account entirely.
            </p>
            <div className="auth-confirmation__actions">
              <Link to="/login" className="btn btn--primary">
                Return to sign in
              </Link>
              <Link to="/register" className="btn btn--secondary">
                Create a demo account
              </Link>
            </div>
          </div>
        ) : (
          <>
            <div className="auth-demo-note">
              <strong>No email will be sent.</strong> This form only shows the confirmation state a
              real password reset flow might use.
            </div>
            <form className="auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
              <div className="form-field">
                <label className="field-label" htmlFor="forgot-email">
                  Email address
                </label>
                <input
                  id="forgot-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  aria-invalid={errors.email ? 'true' : 'false'}
                  aria-describedby={errors.email ? 'forgot-email-error' : undefined}
                  {...register('email')}
                />
                {errors.email ? (
                  <p className="field-error" id="forgot-email-error">
                    {errors.email.message}
                  </p>
                ) : null}
              </div>
              <button type="submit" className="btn btn--primary btn--full" disabled={isSubmitting}>
                <Send size={16} aria-hidden="true" />
                Simulate reset request
              </button>
              <Link to="/login" className="auth-text-link">
                <ArrowLeft size={14} aria-hidden="true" />
                Back to sign in
              </Link>
            </form>
          </>
        )}
      </AuthLayout>
    </>
  );
}
