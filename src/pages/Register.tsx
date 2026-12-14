import { useMemo, useState } from 'react';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CircleX, UserPlus } from 'lucide-react';
import { Seo } from '../components/common/Seo';
import { AuthLayout } from '../components/account/AuthLayout';
import { DemoAccess } from '../components/account/DemoAccess';
import { PasswordField } from '../components/account/PasswordField';
import { useAuthStore } from '../store/authStore';
import { useToast } from '../context/ToastContext';
import { registerSchema, type RegisterValues } from '../schemas';

export default function Register() {
  const session = useAuthStore((state) => state.session);
  const signUp = useAuthStore((state) => state.register);
  const navigate = useNavigate();
  const { toast } = useToast();
  const [searchParams] = useSearchParams();
  const [error, setError] = useState<string | null>(null);
  const defaultEmail = useMemo(() => searchParams.get('email') ?? '', [searchParams]);
  const redirect = useMemo(() => {
    const value = searchParams.get('redirect') ?? '/my-account';
    return value.startsWith('/') && !value.startsWith('//') ? value : '/my-account';
  }, [searchParams]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: '',
      email: defaultEmail,
      phone: '',
      password: '',
      confirmPassword: '',
      terms: false,
    },
  });

  if (session) {
    return <Navigate to={redirect} replace />;
  }

  const onSubmit = async (values: RegisterValues) => {
    setError(null);
    const result = await signUp({
      fullName: values.fullName,
      email: values.email,
      phone: values.phone,
      password: values.password,
      remember: true,
    });
    if (!result.ok) {
      setError(result.error ?? 'Unable to create the demonstration account.');
      return;
    }
    toast({
      tone: 'success',
      title: 'Demonstration account created',
      message: 'You are signed in locally. No real account or email exists.',
    });
    navigate(redirect, { replace: true });
  };

  return (
    <>
      <Seo
        title="Create a demo account"
        description="Create a simulated patient account for the Aurelia Care Hospital website demonstration. Stored only in your browser."
        path="/register"
        noindex
      />
      <AuthLayout
        eyebrow="Patient portal"
        title="Create a demo account."
        description="A lightweight account for this fictional hospital: save appointments locally, keep basic contact details, and see the patient experience in action."
        footer={
          <p>
            Already have a demo account?{' '}
            <Link to={`/login${redirect !== '/my-account' ? `?redirect=${encodeURIComponent(redirect)}` : ''}`}>
              Sign in
            </Link>
          </p>
        }
      >
        {error ? (
          <div className="form-alert" role="alert">
            <CircleX size={17} aria-hidden="true" />
            <span>{error}</span>
          </div>
        ) : null}
        <DemoAccess redirect={redirect} />
        <p className="auth-divider">
          <span>or create your own demonstration account</span>
        </p>
        <div className="auth-demo-note">
          <strong>No real account will be created.</strong> Use fictional details. Passwords are
          hashed with the browser’s Web Crypto API, but this is still a frontend demonstration without
          production security.
        </div>
        <form className="auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="form-grid">
            <div className="form-field form-field--full">
              <label className="field-label" htmlFor="register-name">
                Full name
              </label>
              <input
                id="register-name"
                type="text"
                autoComplete="name"
                placeholder="Fictional name"
                aria-invalid={errors.fullName ? 'true' : 'false'}
                aria-describedby={errors.fullName ? 'register-name-error' : undefined}
                {...register('fullName')}
              />
              {errors.fullName ? (
                <p className="field-error" id="register-name-error">
                  {errors.fullName.message}
                </p>
              ) : null}
            </div>
            <div className="form-field">
              <label className="field-label" htmlFor="register-email">
                Email address
              </label>
              <input
                id="register-email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                aria-invalid={errors.email ? 'true' : 'false'}
                aria-describedby={errors.email ? 'register-email-error' : undefined}
                {...register('email')}
              />
              {errors.email ? (
                <p className="field-error" id="register-email-error">
                  {errors.email.message}
                </p>
              ) : null}
            </div>
            <div className="form-field">
              <label className="field-label" htmlFor="register-phone">
                Phone number
              </label>
              <input
                id="register-phone"
                type="tel"
                autoComplete="tel"
                placeholder="+92 300 1234567"
                aria-invalid={errors.phone ? 'true' : 'false'}
                aria-describedby={errors.phone ? 'register-phone-error' : undefined}
                {...register('phone')}
              />
              {errors.phone ? (
                <p className="field-error" id="register-phone-error">
                  {errors.phone.message}
                </p>
              ) : null}
            </div>
            <PasswordField
              id="register-password"
              label="Password"
              autoComplete="new-password"
              placeholder="Create a password"
              registration={register('password')}
              error={errors.password?.message}
              hint="At least 8 characters, including one letter and one number."
            />
            <PasswordField
              id="register-confirm"
              label="Confirm password"
              autoComplete="new-password"
              placeholder="Repeat your password"
              registration={register('confirmPassword')}
              error={errors.confirmPassword?.message}
            />
          </div>
          <div className="checkbox-row">
            <input
              id="register-terms"
              type="checkbox"
              aria-invalid={errors.terms ? 'true' : 'false'}
              aria-describedby={errors.terms ? 'register-terms-error' : undefined}
              {...register('terms')}
            />
            <label htmlFor="register-terms">
              I agree to the{' '}
              <Link to="/terms">demonstration terms</Link> and understand that this is not a real
              patient account.
            </label>
          </div>
          {errors.terms ? (
            <p className="field-error" id="register-terms-error">
              {errors.terms.message}
            </p>
          ) : null}
          <button type="submit" className="btn btn--primary btn--full" disabled={isSubmitting}>
            <UserPlus size={17} aria-hidden="true" />
            {isSubmitting ? 'Creating demonstration account…' : 'Create demonstration account'}
          </button>
        </form>
        <p className="auth-form__note">
          You can view and update these details in My Account. To remove them, clear this site’s
          browser storage.
        </p>
      </AuthLayout>
    </>
  );
}
