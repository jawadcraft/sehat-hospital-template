import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { CircleCheck, Send } from 'lucide-react';
import { contactSchema, type ContactValues } from '../../schemas';
import { useToast } from '../../context/ToastContext';
import { STORAGE_KEYS, safeRead, safeWrite } from '../../utils/storage';

export function ContactForm() {
  const { toast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      topic: 'General enquiry',
      message: '',
      consent: false,
    },
  });

  const onSubmit = (values: ContactValues) => {
    const existing = safeRead<unknown[]>(STORAGE_KEYS.contactMessages, []);
    safeWrite(STORAGE_KEYS.contactMessages, [
      ...existing,
      {
        ...values,
        id: `message_${Date.now()}`,
        createdAt: new Date().toISOString(),
        demo: true,
      },
    ]);
    setSubmitted(true);
    toast({
      tone: 'success',
      title: 'Message saved locally',
      message: 'This demonstration does not send messages. Nothing left your browser.',
    });
    reset();
  };

  return (
    <div className="contact-form-card">
      <div className="contact-form-card__head">
        <p className="about-context">Send a general enquiry</p>
        <h2>How can we help?</h2>
        <p>
          Use this form for general, non-urgent questions. It is a demonstration and does not send
          messages to a real hospital.
        </p>
      </div>
      {submitted ? (
        <div className="form-success" role="status">
          <CircleCheck size={18} aria-hidden="true" />
          <div>
            <strong>Your message was validated and saved locally.</strong>
            <p>
              No email was sent and no one has received it. You can submit another enquiry below.
            </p>
          </div>
        </div>
      ) : null}
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="form-grid">
          <div className="form-field">
            <label className="field-label" htmlFor="contact-name">
              Full name
            </label>
            <input
              id="contact-name"
              type="text"
              autoComplete="name"
              placeholder="e.g. Jordan Blake"
              aria-invalid={errors.name ? 'true' : 'false'}
              aria-describedby={errors.name ? 'contact-name-error' : undefined}
              {...register('name')}
            />
            {errors.name ? (
              <p className="field-error" id="contact-name-error">
                {errors.name.message}
              </p>
            ) : null}
          </div>
          <div className="form-field">
            <label className="field-label" htmlFor="contact-email">
              Email address
            </label>
            <input
              id="contact-email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              aria-invalid={errors.email ? 'true' : 'false'}
              aria-describedby={errors.email ? 'contact-email-error' : undefined}
              {...register('email')}
            />
            {errors.email ? (
              <p className="field-error" id="contact-email-error">
                {errors.email.message}
              </p>
            ) : null}
          </div>
          <div className="form-field">
            <label className="field-label" htmlFor="contact-phone">
              Phone <span className="optional-label">(optional)</span>
            </label>
            <input
              id="contact-phone"
              type="tel"
              autoComplete="tel"
              placeholder="+92 300 1234567"
              aria-invalid={errors.phone ? 'true' : 'false'}
              aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
              {...register('phone')}
            />
            {errors.phone ? (
              <p className="field-error" id="contact-phone-error">
                {errors.phone.message}
              </p>
            ) : null}
          </div>
          <div className="form-field">
            <label className="field-label" htmlFor="contact-topic">
              Topic
            </label>
            <select id="contact-topic" {...register('topic')}>
              <option value="General enquiry">General enquiry</option>
              <option value="Appointments">Appointments</option>
              <option value="Patient feedback">Patient feedback</option>
              <option value="Billing">Billing</option>
              <option value="Media">Media</option>
              <option value="Careers">Careers</option>
            </select>
          </div>
          <div className="form-field form-field--full">
            <label className="field-label" htmlFor="contact-message">
              Message
            </label>
            <textarea
              id="contact-message"
              placeholder="Please keep your message general. Do not include medical history or sensitive health information."
              aria-invalid={errors.message ? 'true' : 'false'}
              aria-describedby="contact-message-hint contact-message-error"
              {...register('message')}
            />
            <p className="field-hint" id="contact-message-hint">
              At least 20 characters. Do not include symptoms, diagnoses, medical records or payment
              details.
            </p>
            {errors.message ? (
              <p className="field-error" id="contact-message-error">
                {errors.message.message}
              </p>
            ) : null}
          </div>
        </div>
        <div className="checkbox-row">
          <input
            id="contact-consent"
            type="checkbox"
            aria-invalid={errors.consent ? 'true' : 'false'}
            aria-describedby={errors.consent ? 'contact-consent-error' : undefined}
            {...register('consent')}
          />
          <label htmlFor="contact-consent">
            I understand this is a demonstration form. My message is stored only in this browser and
            is not sent to a real hospital.
          </label>
        </div>
        {errors.consent ? (
          <p className="field-error" id="contact-consent-error">
            {errors.consent.message}
          </p>
        ) : null}
        <div className="form-actions">
          <button type="submit" className="btn btn--primary" disabled={isSubmitting}>
            <Send size={16} aria-hidden="true" />
            Save demonstration message
          </button>
          <span className="form-note">No backend. No email. No real response.</span>
        </div>
      </form>
    </div>
  );
}
