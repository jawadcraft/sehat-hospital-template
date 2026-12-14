import { useId, useState, type FormEvent } from 'react';
import { CircleCheck, Send } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import { STORAGE_KEYS, safeRead, safeWrite } from '../../utils/storage';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const { toast } = useToast();
  const instanceId = useId();
  const emailId = `${compact ? 'newsletter-footer' : 'newsletter'}-email-${instanceId}`;
  const consentId = `${compact ? 'newsletter-footer' : 'newsletter'}-consent-${instanceId}`;
  const emailErrorId = `${emailId}-error`;
  const consentErrorId = `${consentId}-error`;
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; consent?: string }>({});

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: { email?: string; consent?: string } = {};
    const trimmed = email.trim();

    if (!trimmed) nextErrors.email = 'Enter your email address.';
    else if (!EMAIL_PATTERN.test(trimmed)) nextErrors.email = 'Enter a valid email address.';
    if (!consent) nextErrors.consent = 'Please confirm this is a demonstration.';

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const firstInvalid = document.getElementById(nextErrors.email ? emailId : consentId);
      firstInvalid?.focus();
      return;
    }

    const existing = safeRead<{ email: string; createdAt: string }[]>(
      STORAGE_KEYS.newsletter,
      [],
    );
    const exists = existing.some((item) => item.email.toLowerCase() === trimmed.toLowerCase());
    if (!exists) {
      safeWrite(STORAGE_KEYS.newsletter, [
        ...existing,
        { email: trimmed.toLowerCase(), createdAt: new Date().toISOString() },
      ]);
    }
    toast({
      tone: 'success',
      title: exists ? 'You are already on this demo list' : 'Saved to the demo newsletter list',
      message: 'No emails are sent. This subscription is stored only in your browser.',
    });
    setEmail('');
    setConsent(false);
    setErrors({});
  };

  return (
    <form
      className={`newsletter-form${compact ? ' newsletter-form--compact' : ''}`}
      onSubmit={onSubmit}
      noValidate
    >
      <div className="newsletter-form__field">
        <label htmlFor={emailId} className="field-label">
          Email address
        </label>
        <div className="newsletter-form__row">
          <input
            id={emailId}
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (errors.email) setErrors((current) => ({ ...current, email: undefined }));
            }}
            aria-invalid={errors.email ? 'true' : 'false'}
            aria-describedby={errors.email ? emailErrorId : undefined}
          />
          <button type="submit" className="btn btn--primary">
            <Send size={16} aria-hidden="true" />
            Subscribe
          </button>
        </div>
        {errors.email ? (
          <p className="field-error" id={emailErrorId}>
            {errors.email}
          </p>
        ) : null}
      </div>
      <div className="checkbox-row">
        <input
          id={consentId}
          type="checkbox"
          checked={consent}
          onChange={(event) => {
            setConsent(event.target.checked);
            if (errors.consent) setErrors((current) => ({ ...current, consent: undefined }));
          }}
          aria-invalid={errors.consent ? 'true' : 'false'}
          aria-describedby={errors.consent ? consentErrorId : undefined}
        />
        <label htmlFor={consentId}>
          I understand this is a demonstration and no emails will be sent.
        </label>
      </div>
      {errors.consent ? (
        <p className="field-error" id={consentErrorId}>
          {errors.consent}
        </p>
      ) : null}
      <p className="newsletter-form__note">
        <CircleCheck size={14} aria-hidden="true" /> Stored locally. Never used for real marketing.
      </p>
    </form>
  );
}
