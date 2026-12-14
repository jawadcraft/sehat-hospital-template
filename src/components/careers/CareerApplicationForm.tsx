import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CircleCheck, Send } from 'lucide-react';
import { careerSchema, type CareerValues } from '../../schemas';
import { careerRoles } from '../../data/site';
import { STORAGE_KEYS, safeRead, safeWrite } from '../../utils/storage';
import { useToast } from '../../context/ToastContext';

export function CareerApplicationForm({ initialRole }: { initialRole: string }) {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<CareerValues>({
    resolver: zodResolver(careerSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      role: initialRole || '',
      message: '',
      consent: false,
    },
  });

  useEffect(() => {
    if (initialRole) {
      setValue('role', initialRole);
      setSubmitted(false);
    }
  }, [initialRole, setValue]);

  const onSubmit = (values: CareerValues) => {
    const existing = safeRead<unknown[]>(STORAGE_KEYS.careerApplications, []);
    safeWrite(STORAGE_KEYS.careerApplications, [
      ...existing,
      {
        ...values,
        id: `application_${Date.now()}`,
        createdAt: new Date().toISOString(),
        demo: true,
      },
    ]);
    setSubmitted(true);
    toast({
      tone: 'success',
      title: 'Demonstration application saved',
      message: 'No real recruitment team has received this. Nothing left your browser.',
    });
    reset({ name: '', email: '', phone: '', role: values.role, message: '', consent: false });
  };

  return (
    <div className="career-form" id="career-form">
      <p className="about-context">Application demo</p>
      <h2>Apply for a fictional role.</h2>
      <p className="career-form__intro">
        This form records an illustrative application only. It does not create a real job
        application, send an email or collect a CV. Use fictional details.
      </p>
      {submitted ? (
        <div className="form-success" role="status">
          <CircleCheck size={18} aria-hidden="true" />
          <div>
            <strong>Your demonstration application was saved locally.</strong>
            <p>No recruitment process exists. Clear site data to remove it.</p>
          </div>
        </div>
      ) : null}
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="form-grid">
          <div className="form-field">
            <label className="field-label" htmlFor="career-name">
              Full name
            </label>
            <input
              id="career-name"
              type="text"
              autoComplete="name"
              aria-invalid={errors.name ? 'true' : 'false'}
              aria-describedby={errors.name ? 'career-name-error' : undefined}
              {...register('name')}
            />
            {errors.name ? (
              <p className="field-error" id="career-name-error">
                {errors.name.message}
              </p>
            ) : null}
          </div>
          <div className="form-field">
            <label className="field-label" htmlFor="career-email">
              Email address
            </label>
            <input
              id="career-email"
              type="email"
              autoComplete="email"
              aria-invalid={errors.email ? 'true' : 'false'}
              aria-describedby={errors.email ? 'career-email-error' : undefined}
              {...register('email')}
            />
            {errors.email ? (
              <p className="field-error" id="career-email-error">
                {errors.email.message}
              </p>
            ) : null}
          </div>
          <div className="form-field">
            <label className="field-label" htmlFor="career-phone">
              Phone number
            </label>
            <input
              id="career-phone"
              type="tel"
              autoComplete="tel"
              aria-invalid={errors.phone ? 'true' : 'false'}
              aria-describedby={errors.phone ? 'career-phone-error' : undefined}
              {...register('phone')}
            />
            {errors.phone ? (
              <p className="field-error" id="career-phone-error">
                {errors.phone.message}
              </p>
            ) : null}
          </div>
          <div className="form-field">
            <label className="field-label" htmlFor="career-role">
              Role of interest
            </label>
            <select
              id="career-role"
              aria-invalid={errors.role ? 'true' : 'false'}
              aria-describedby={errors.role ? 'career-role-error' : undefined}
              {...register('role')}
            >
              <option value="">Select a role</option>
              {careerRoles.map((role) => (
                <option key={role.id} value={role.title}>
                  {role.title}
                </option>
              ))}
            </select>
            {errors.role ? (
              <p className="field-error" id="career-role-error">
                {errors.role.message}
              </p>
            ) : null}
          </div>
          <div className="form-field form-field--full">
            <label className="field-label" htmlFor="career-message">
              A short note <span className="optional-label">(optional)</span>
            </label>
            <textarea
              id="career-message"
              maxLength={1000}
              placeholder="Why this role, and what would you bring to the fictional team?"
              aria-invalid={errors.message ? 'true' : 'false'}
              aria-describedby={errors.message ? 'career-message-error' : undefined}
              {...register('message')}
            />
            {errors.message ? (
              <p className="field-error" id="career-message-error">
                {errors.message.message}
              </p>
            ) : null}
          </div>
        </div>
        <div className="checkbox-row">
          <input
            id="career-consent"
            type="checkbox"
            aria-invalid={errors.consent ? 'true' : 'false'}
            aria-describedby={errors.consent ? 'career-consent-error' : undefined}
            {...register('consent')}
          />
          <label htmlFor="career-consent">
            I understand this is a demonstration application, not a real recruitment process, and
            that no response will be sent.
          </label>
        </div>
        {errors.consent ? (
          <p className="field-error" id="career-consent-error">
            {errors.consent.message}
          </p>
        ) : null}
        <div className="form-actions">
          <button type="submit" className="btn btn--primary" disabled={isSubmitting}>
            <Send size={16} aria-hidden="true" />
            Save demonstration application
          </button>
          <span className="form-note">No CV or sensitive document is requested.</span>
        </div>
      </form>
    </div>
  );
}
