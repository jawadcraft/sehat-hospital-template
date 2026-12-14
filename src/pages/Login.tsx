import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CircleX, LogIn } from 'lucide-react';
import { Seo } from '../components/common/Seo';
import { AuthLayout } from '../components/account/AuthLayout';
import { DemoAccess } from '../components/account/DemoAccess';
import { PasswordField } from '../components/account/PasswordField';
import { useAuthStore } from '../store/authStore';
import { useToast } from '../context/ToastContext';
import { loginSchema, type LoginValues } from '../schemas';

export default function Login() {
  const session = useAuthStore((state) => state.session);
  const login = useAuthStore((state) => state.login);
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [error, setError] = useState<string | null>(null);
  const params = new URLSearchParams(location.search);
  const requestedRedirect = params.get('redirect') ?? '/my-account';
  const safeRedirect =
    requestedRedirect.startsWith('/') && !requestedRedirect.startsWith('//')
      ? requestedRedirect
      : '/my-account';

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '', remember: true },
  });

  if (session) {
    return <Navigate to={safeRedirect} replace />;
  }

  const onSubmit = async (values: LoginValues) => {
    setError(null);
    const result = await login(values.email, values.password, values.remember ?? false);
    if (!result.ok) {
      setError(result.error ?? 'Unable to sign in.');
      return;
    }
    toast({
      tone: 'success',
      title: 'Signed in to the demonstration',
      message: 'Your session is simulated and stored in this browser.',
    });
    navigate(safeRedirect, { replace: true });
  };

  return (
    <>
      <Seo
        title="Patient login"
        description="Sign in to the fictional Aurelia Care patient portal demonstration. Simulated authentication using local browser storage only."
        path="/login"
        noindex
      />
      <AuthLayout
        eyebrow="Patient portal"
        title="Welcome back."
        description="Sign in to view locally saved demonstration appointments and update your basic profile. This is a frontend demo, not a real patient portal."
        footer={
          <p>
            New to the demonstration?{' '}
            <Link to={`/register${params.get('redirect') ? `?redirect=${encodeURIComponent(safeRedirect)}` : ''}`}>
              Create a demo account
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
        <DemoAccess redirect={safeRedirect} />
        <p className="auth-divider">
          <span>or sign in with your own demo details</span>
        </p>
        <div className="auth-demo-note">
          <strong>Demonstration only.</strong> There are no real accounts, medical records or secure
          credentials here. Use fictional details and do not reuse a real password.
        </div>
        <form className="auth-form" onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="form-field">
            <label className="field-label" htmlFor="login-email">
              Email address
            </label>
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              aria-invalid={errors.email ? 'true' : 'false'}
              aria-describedby={errors.email ? 'login-email-error' : undefined}
              {...register('email')}
            />
            {errors.email ? (
              <p className="field-error" id="login-email-error">
                {errors.email.message}
              </p>
            ) : null}
          </div>
          <PasswordField
            id="login-password"
            label="Password"
            autoComplete="current-password"
            placeholder="Enter your demo password"
            registration={register('password')}
            error={errors.password?.message}
          />
          <div className="auth-form__row">
            <div className="checkbox-row">
              <input id="remember-me" type="checkbox" {...register('remember')} />
              <label htmlFor="remember-me">Keep me signed in on this device</label>
            </div>
            <Link to="/forgot-password" className="auth-inline-link">
              Forgot password?
            </Link>
          </div>
          <button type="submit" className="btn btn--primary btn--full" disabled={isSubmitting}>
            <LogIn size={17} aria-hidden="true" />
            {isSubmitting ? 'Signing in…' : 'Sign in'}
          </button>
        </form>
        <p className="auth-form__note">
          “Remember me” stores the demonstration session in localStorage. The session is not secure
          and should not be used for real health information.
        </p>
      </AuthLayout>
    </>
  );
}
