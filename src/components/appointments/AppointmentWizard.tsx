import {
  useEffect,
  useMemo,
  useState,
} from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  ArrowLeft,
  ArrowRight,
  CalendarCheck,
  CalendarDays,
  Check,
  CircleCheck,
  Clock,
  Copy,
  Info,
  Phone,
  Stethoscope,
} from 'lucide-react';
import type { Appointment } from '../../types';
import { departments, getDepartment } from '../../data/departments';
import { getDoctor, getDoctorsByDepartment } from '../../data/doctors';
import { hospital } from '../../data/site';
import { useAppointmentStore } from '../../store/appointmentStore';
import { useAuthStore, useCurrentUser } from '../../store/authStore';
import { useToast } from '../../context/ToastContext';
import { assetUrl } from '../../utils/assets';
import { formatPKR } from '../../utils/currency';
import {
  appointmentPatientSchema,
  type AppointmentPatientValues,
} from '../../schemas';
import {
  getSlotsForDate,
  getSlotLabel,
} from '../../utils/appointments';
import {
  formatDate,
  getDayIndex,
  getRelativeDayLabel,
  isPastDate,
  startOfToday,
  addDays,
  toISODate,
  WEEKDAYS_SHORT,
} from '../../utils/date';

const steps = [
  { id: 1, label: 'Department' },
  { id: 2, label: 'Doctor' },
  { id: 3, label: 'Date' },
  { id: 4, label: 'Time' },
  { id: 5, label: 'Details' },
  { id: 6, label: 'Review' },
  { id: 7, label: 'Confirmed' },
];

interface PatientDetails extends AppointmentPatientValues {}

interface InitialBooking {
  departmentSlug: string;
  doctorSlug: string;
  date: string;
  time: string;
  step: number;
}

function buildInitialBooking(
  params: URLSearchParams,
  appointments: Appointment[],
): InitialBooking {
  const department = getDepartment(params.get('department') ?? '');
  const doctor = getDoctor(params.get('doctor') ?? '');
  if (!department) {
    return { departmentSlug: '', doctorSlug: '', date: '', time: '', step: 1 };
  }
  if (!doctor || doctor.departmentSlug !== department.slug || !doctor.acceptingNew) {
    return { departmentSlug: department.slug, doctorSlug: '', date: '', time: '', step: 2 };
  }

  const requestedDate = params.get('date') ?? '';
  const requestedTime = params.get('time') ?? '';
  const dateValid =
    Boolean(requestedDate) &&
    !isPastDate(requestedDate) &&
    doctor.availabilityDays.includes(getDayIndex(requestedDate));
  if (!dateValid) {
    return {
      departmentSlug: department.slug,
      doctorSlug: doctor.slug,
      date: '',
      time: '',
      step: 3,
    };
  }

  const slots = getSlotsForDate(doctor, requestedDate, appointments);
  const timeValid = slots.some((slot) => slot.time === requestedTime && slot.available);
  return {
    departmentSlug: department.slug,
    doctorSlug: doctor.slug,
    date: requestedDate,
    time: timeValid ? requestedTime : '',
    step: timeValid ? 5 : 4,
  };
}

function getAvailableDates(doctorSlug: string, appointments: Appointment[]): string[] {
  const doctor = getDoctor(doctorSlug);
  if (!doctor) return [];
  const dates: string[] = [];
  const today = startOfToday();
  for (let i = 0; i < 45 && dates.length < 12; i += 1) {
    const candidate = addDays(today, i);
    if (candidate.getDay() === 0) continue;
    const iso = toISODate(candidate);
    if (!doctor.availabilityDays.includes(candidate.getDay())) continue;
    const slots = getSlotsForDate(doctor, iso, appointments);
    if (slots.some((slot) => slot.available)) dates.push(iso);
  }
  return dates;
}

function WizardProgress({
  step,
  onStepClick,
}: {
  step: number;
  onStepClick: (step: number) => void;
}) {
  return (
    <nav className="wizard-progress" aria-label="Booking progress">
      <ol>
        {steps.map((item) => {
          const state = item.id < step ? 'done' : item.id === step ? 'current' : 'upcoming';
          const clickable = item.id < step && step < 7;
          return (
            <li key={item.id} className={`wizard-progress__item is-${state}`}>
              <button
                type="button"
                onClick={() => clickable && onStepClick(item.id)}
                disabled={!clickable}
                aria-current={state === 'current' ? 'step' : undefined}
              >
                <span className="wizard-progress__number" aria-hidden="true">
                  {state === 'done' ? <Check size={13} /> : item.id}
                </span>
                <span className="wizard-progress__label" aria-hidden="true">
                  {item.label}
                </span>
                <span className="sr-only">
                  Step {item.id}: {item.label}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      <div className="wizard-progress__track" aria-hidden="true">
        <span style={{ width: `${((Math.min(step, 7) - 1) / 6) * 100}%` }} />
      </div>
    </nav>
  );
}

function BookingSummary({
  departmentSlug,
  doctorSlug,
  date,
  time,
  patient,
  step,
}: {
  departmentSlug: string;
  doctorSlug: string;
  date: string;
  time: string;
  patient: PatientDetails | null;
  step: number;
}) {
  const department = getDepartment(departmentSlug);
  const doctor = getDoctor(doctorSlug);
  const hasSelection = Boolean(department || doctor || date || time);
  return (
    <aside className="booking-summary" aria-label="Current booking selection">
      <div className="booking-summary__head">
        <p className="booking-summary__eyebrow">Your demonstration booking</p>
        <h2>Appointment summary</h2>
      </div>
      {hasSelection ? (
        <dl className="booking-summary__list">
          <div>
            <dt>Department</dt>
            <dd>{department?.name ?? 'Not selected'}</dd>
          </div>
          <div>
            <dt>Clinician</dt>
            <dd>{doctor?.name ?? 'Not selected'}</dd>
          </div>
          <div>
            <dt>Date</dt>
            <dd>{date ? formatDate(date, { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' }) : 'Not selected'}</dd>
          </div>
          <div>
            <dt>Time</dt>
            <dd>{time ? getSlotLabel(time) : 'Not selected'}</dd>
          </div>
          <div>
            <dt>Patient</dt>
            <dd>{patient?.patientName || 'Added at step 5'}</dd>
          </div>
          <div>
            <dt>Location</dt>
            <dd>{doctor?.location ?? department?.location ?? 'Blue Area, Islamabad'}</dd>
          </div>
          {doctor ? (
            <div>
              <dt>Consultation fee</dt>
              <dd>{formatPKR(doctor.consultationFee)} · illustrative</dd>
            </div>
          ) : null}
        </dl>
      ) : (
        <p className="booking-summary__empty">
          Start by choosing a department. Your selections will appear here as you go.
        </p>
      )}
      <div className="booking-summary__note">
        <Info size={15} aria-hidden="true" />
        <p>
          Availability is generated from local demonstration data. Nothing is sent to a real
          hospital, and no payment is collected.
        </p>
      </div>
      <div className="booking-summary__contact">
        <p>Need help choosing?</p>
        <a href={`tel:${hospital.phone.patientSupport.replace(/[^+\d]/g, '')}`}>
          <Phone size={14} aria-hidden="true" />
          {hospital.phone.patientSupport}
        </a>
        <span>Fictional patient support line</span>
      </div>
      <div className="booking-summary__step">
        Step {Math.min(step, 6)} of 6
      </div>
    </aside>
  );
}

function PatientDetailsStep({
  defaults,
  formId,
  onSubmit,
}: {
  defaults: PatientDetails;
  formId: string;
  onSubmit: (values: PatientDetails) => void;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AppointmentPatientValues>({
    resolver: zodResolver(appointmentPatientSchema),
    defaultValues: defaults,
    mode: 'onTouched',
  });

  const today = toISODate(new Date());

  return (
    <form id={formId} onSubmit={handleSubmit(onSubmit)} noValidate className="patient-form">
      <div className="form-grid">
        <div className="form-field form-field--full">
          <label className="field-label" htmlFor="patient-name">
            Full name
          </label>
          <input
            id="patient-name"
            type="text"
            autoComplete="name"
            placeholder="e.g. Jordan Blake"
            aria-invalid={errors.patientName ? 'true' : 'false'}
            aria-describedby={errors.patientName ? 'patient-name-error' : undefined}
            {...register('patientName')}
          />
          {errors.patientName ? (
            <p className="field-error" id="patient-name-error">
              {errors.patientName.message}
            </p>
          ) : null}
        </div>
        <div className="form-field">
          <label className="field-label" htmlFor="patient-email">
            Email address
          </label>
          <input
            id="patient-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={errors.email ? 'true' : 'false'}
            aria-describedby={errors.email ? 'patient-email-error' : undefined}
            {...register('email')}
          />
          {errors.email ? (
            <p className="field-error" id="patient-email-error">
              {errors.email.message}
            </p>
          ) : null}
        </div>
        <div className="form-field">
          <label className="field-label" htmlFor="patient-phone">
            Phone number
          </label>
          <input
            id="patient-phone"
            type="tel"
            autoComplete="tel"
            placeholder="+92 300 1234567"
            aria-invalid={errors.phone ? 'true' : 'false'}
            aria-describedby={errors.phone ? 'patient-phone-error' : undefined}
            {...register('phone')}
          />
          {errors.phone ? (
            <p className="field-error" id="patient-phone-error">
              {errors.phone.message}
            </p>
          ) : null}
        </div>
        <div className="form-field">
          <label className="field-label" htmlFor="patient-dob">
            Date of birth <span className="optional-label">(optional)</span>
          </label>
          <input
            id="patient-dob"
            type="date"
            max={today}
            autoComplete="bday"
            aria-invalid={errors.dateOfBirth ? 'true' : 'false'}
            aria-describedby={errors.dateOfBirth ? 'patient-dob-error' : undefined}
            {...register('dateOfBirth')}
          />
          {errors.dateOfBirth ? (
            <p className="field-error" id="patient-dob-error">
              {errors.dateOfBirth.message}
            </p>
          ) : null}
        </div>
        <div className="form-field">
          <label className="field-label" htmlFor="patient-type">
            Appointment type
          </label>
          <select
            id="patient-type"
            aria-invalid={errors.type ? 'true' : 'false'}
            {...register('type')}
          >
            <option value="In-person consultation">In-person consultation</option>
            <option value="Follow-up consultation">Follow-up consultation</option>
            <option value="Second opinion">Second opinion</option>
          </select>
          {errors.type ? <p className="field-error">{errors.type.message}</p> : null}
        </div>
        <div className="form-field form-field--full">
          <label className="field-label" htmlFor="patient-reason">
            Short reason for visit <span className="optional-label">(optional)</span>
          </label>
          <textarea
            id="patient-reason"
            maxLength={300}
            placeholder="For example: follow-up discussion about an existing concern."
            aria-invalid={errors.reason ? 'true' : 'false'}
            aria-describedby="patient-reason-hint patient-reason-error"
            {...register('reason')}
          />
          <p className="field-hint" id="patient-reason-hint">
            Do not include medical history, symptoms in detail, or other sensitive health
            information. This demo stores text locally in your browser.
          </p>
          {errors.reason ? (
            <p className="field-error" id="patient-reason-error">
              {errors.reason.message}
            </p>
          ) : null}
        </div>
      </div>
      <div className="checkbox-row">
        <input
          id="booking-consent"
          type="checkbox"
          aria-invalid={errors.consent ? 'true' : 'false'}
          aria-describedby={errors.consent ? 'booking-consent-error' : undefined}
          {...register('consent')}
        />
        <label htmlFor="booking-consent">
          I understand this is a simulated appointment. It does not reserve a real hospital
          appointment, and the details are saved only in this browser.
        </label>
      </div>
      {errors.consent ? (
        <p className="field-error" id="booking-consent-error">
          {errors.consent.message}
        </p>
      ) : null}
    </form>
  );
}

export function AppointmentWizard() {
  const [searchParams] = useSearchParams();
  const reduceMotion = useReducedMotion();
  const appointments = useAppointmentStore((state) => state.appointments);
  const addAppointment = useAppointmentStore((state) => state.addAppointment);
  const currentUser = useCurrentUser();
  const session = useAuthStore((state) => state.session);
  const { toast } = useToast();

  const [initial] = useState(() => buildInitialBooking(searchParams, appointments));
  const [step, setStep] = useState(initial.step);
  const [departmentSlug, setDepartmentSlug] = useState(initial.departmentSlug);
  const [doctorSlug, setDoctorSlug] = useState(initial.doctorSlug);
  const [date, setDate] = useState(initial.date);
  const [time, setTime] = useState(initial.time);
  const [patient, setPatient] = useState<PatientDetails | null>(null);
  const [stepError, setStepError] = useState<string | null>(null);
  const [saved, setSaved] = useState<Appointment | null>(null);
  const [saving, setSaving] = useState(false);

  const department = getDepartment(departmentSlug);
  const doctor = getDoctor(doctorSlug);
  const departmentDoctors = useMemo(
    () => (departmentSlug ? getDoctorsByDepartment(departmentSlug).filter((item) => item.acceptingNew) : []),
    [departmentSlug],
  );
  const availableDates = useMemo(
    () => (doctorSlug ? getAvailableDates(doctorSlug, appointments) : []),
    [doctorSlug, appointments],
  );
  const slots = useMemo(
    () => (doctor && date ? getSlotsForDate(doctor, date, appointments) : []),
    [doctor, date, appointments],
  );
  const availableSlots = slots.filter((slot) => slot.available);

  useEffect(() => {
    if (!patient) {
      setPatient({
        patientName: currentUser?.fullName ?? '',
        email: currentUser?.email ?? '',
        phone: currentUser?.phone ?? '',
        dateOfBirth: '',
        type: 'In-person consultation',
        reason: '',
        consent: false,
      });
    }
  }, [currentUser, patient]);

  const selectDepartment = (nextSlug: string) => {
    setDepartmentSlug(nextSlug);
    setDoctorSlug('');
    setDate('');
    setTime('');
    setPatient(null);
    setStepError(null);
    setStep(2);
  };

  const selectDoctor = (nextSlug: string) => {
    setDoctorSlug(nextSlug);
    setDate('');
    setTime('');
    setStepError(null);
    setStep(3);
  };

  const selectDate = (nextDate: string) => {
    setDate(nextDate);
    setTime('');
    setStepError(null);
  };

  const selectTime = (nextTime: string) => {
    setTime(nextTime);
    setStepError(null);
  };

  const goNext = () => {
    setStepError(null);
    if (step === 1) {
      if (!departmentSlug) {
        setStepError('Choose a department before continuing.');
        return;
      }
      setStep(2);
      return;
    }
    if (step === 2) {
      if (!doctorSlug) {
        setStepError('Choose a clinician before continuing.');
        return;
      }
      setStep(3);
      return;
    }
    if (step === 3) {
      if (!date) {
        setStepError('Choose an available date before continuing.');
        return;
      }
      setStep(4);
      return;
    }
    if (step === 4) {
      if (!time) {
        setStepError('Choose an available time before continuing.');
        return;
      }
      setStep(5);
      return;
    }
    if (step === 6) {
      confirmBooking();
    }
  };

  const goBack = () => {
    setStepError(null);
    setStep((current) => Math.max(1, current - 1));
  };

  const handlePatientSubmit = (values: PatientDetails) => {
    setPatient(values);
    setStepError(null);
    setStep(6);
  };

  const confirmBooking = () => {
    if (!patient || !departmentSlug || !doctorSlug || !date || !time) {
      setStepError('Some booking details are missing. Go back and complete each step.');
      return;
    }
    const latestSlots = getSlotsForDate(getDoctor(doctorSlug) as NonNullable<ReturnType<typeof getDoctor>>, date, appointments);
    if (!latestSlots.some((slot) => slot.time === time && slot.available)) {
      setStepError('That time is no longer available. Please choose another slot.');
      setStep(4);
      setTime('');
      return;
    }
    setSaving(true);
    window.setTimeout(() => {
      const appointment = addAppointment({
        userId: session?.userId,
        patientName: patient.patientName,
        email: patient.email,
        phone: patient.phone,
        dateOfBirth: patient.dateOfBirth || undefined,
        departmentSlug,
        doctorSlug,
        date,
        time,
        type: patient.type,
        reason: patient.reason?.trim() || undefined,
      });
      setSaved(appointment);
      setStep(7);
      setSaving(false);
      toast({
        tone: 'success',
        title: 'Demonstration booking saved',
        message: 'Saved in this browser only. No real appointment was made.',
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 450);
  };

  const resetWizard = () => {
    setDepartmentSlug('');
    setDoctorSlug('');
    setDate('');
    setTime('');
    setPatient({
      patientName: currentUser?.fullName ?? '',
      email: currentUser?.email ?? '',
      phone: currentUser?.phone ?? '',
      dateOfBirth: '',
      type: 'In-person consultation',
      reason: '',
      consent: false,
    });
    setSaved(null);
    setStep(1);
    setStepError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const copyReference = async () => {
    if (!saved) return;
    try {
      await navigator.clipboard.writeText(saved.reference);
      toast({
        tone: 'success',
        title: 'Reference copied',
        message: 'Paste it anywhere you like. It exists only in this browser demo.',
      });
    } catch {
      toast({
        tone: 'info',
        title: 'Copy unavailable',
        message: `Your reference is ${saved.reference}.`,
      });
    }
  };

  if (step === 7 && saved) {
    const savedDepartment = getDepartment(saved.departmentSlug);
    const savedDoctor = getDoctor(saved.doctorSlug);
    return (
      <div className="booking-confirmation">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="booking-confirmation__card"
        >
          <span className="booking-confirmation__icon" aria-hidden="true">
            <CircleCheck size={34} strokeWidth={1.6} />
          </span>
          <p className="booking-confirmation__eyebrow">Saved locally · demonstration only</p>
          <h2>Your simulated appointment is ready.</h2>
          <p className="booking-confirmation__lead">
            This is <strong>not a real hospital appointment</strong>. The details have been saved in
            this browser so you can review them in My Account on this device.
          </p>
          <div className="booking-confirmation__reference">
            <span>Reference</span>
            <strong>{saved.reference}</strong>
            <button type="button" className="icon-button" onClick={copyReference} aria-label="Copy booking reference">
              <Copy size={16} aria-hidden="true" />
            </button>
          </div>
          <dl className="booking-confirmation__details">
            <div>
              <dt>Department</dt>
              <dd>{savedDepartment?.name}</dd>
            </div>
            <div>
              <dt>Clinician</dt>
              <dd>{savedDoctor?.name}</dd>
            </div>
            <div>
              <dt>Date & time</dt>
              <dd>
                {formatDate(saved.date, {
                  weekday: 'long',
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}{' '}
                at {getSlotLabel(saved.time)}
              </dd>
            </div>
            <div>
              <dt>Type</dt>
              <dd>{saved.type}</dd>
            </div>
            <div>
              <dt>Patient</dt>
              <dd>{saved.patientName}</dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>{savedDoctor?.location ?? 'Blue Area, Islamabad'}</dd>
            </div>
          </dl>
          <div className="booking-confirmation__notice">
            <Info size={16} aria-hidden="true" />
            <p>
              No confirmation email has been sent. No real clinician has been notified. Availability,
              people and contact details are fictional.
            </p>
          </div>
          <div className="booking-confirmation__actions">
            {session ? (
              <Link to="/my-account" className="btn btn--primary">
                View in My Account
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            ) : (
              <Link
                to={`/register?email=${encodeURIComponent(saved.email)}`}
                className="btn btn--primary"
              >
                Create an account to keep track
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            )}
            <button type="button" className="btn btn--secondary" onClick={resetWizard}>
              Book another appointment
            </button>
            <Link to="/" className="btn btn--quiet">
              Return home
            </Link>
          </div>
          {!session ? (
            <p className="booking-confirmation__footnote">
              Register with the same email address ({saved.email}) to see this demonstration
              booking in My Account.
            </p>
          ) : null}
        </motion.div>
      </div>
    );
  }

  return (
    <div className="booking-layout">
      <div className="booking-main">
        <WizardProgress
          step={step}
          onStepClick={(nextStep) => {
            setStepError(null);
            setStep(nextStep);
          }}
        />

        {stepError ? (
          <div className="form-alert" role="alert">
            <Info size={17} aria-hidden="true" />
            <span>{stepError}</span>
          </div>
        ) : null}

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={step}
            initial={reduceMotion ? false : { opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          >
            {step === 1 ? (
              <div className="wizard-panel">
                <div className="wizard-panel__head">
                  <p className="wizard-panel__eyebrow">Step 1 · Department</p>
                  <h2>Where would you like to start?</h2>
                  <p>
                    Choose the clinic closest to your concern. If you are unsure, internal medicine
                    is often a reasonable starting point in a real setting.
                  </p>
                </div>
                <div className="wizard-options wizard-options--departments">
                  {departments.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        type="button"
                        key={item.slug}
                        className={`wizard-option${departmentSlug === item.slug ? ' is-selected' : ''}`}
                        onClick={() => selectDepartment(item.slug)}
                        aria-pressed={departmentSlug === item.slug}
                      >
                        <span className="wizard-option__icon" aria-hidden="true">
                          <Icon size={19} strokeWidth={1.6} />
                        </span>
                        <span className="wizard-option__copy">
                          <strong>{item.name}</strong>
                          <small>{item.category}</small>
                        </span>
                        {departmentSlug === item.slug ? (
                          <span className="wizard-option__check" aria-hidden="true">
                            <Check size={13} />
                          </span>
                        ) : null}
                      </button>
                    );
                  })}
                </div>
                <p className="wizard-panel__note">
                  Emergency care does not require an appointment. For urgent symptoms, use the{' '}
                  <Link to="/emergency">emergency information page</Link> or call Rescue 1122
                  (1122).
                </p>
              </div>
            ) : null}

            {step === 2 ? (
              <div className="wizard-panel">
                <div className="wizard-panel__head">
                  <p className="wizard-panel__eyebrow">Step 2 · Clinician</p>
                  <h2>Choose a clinician.</h2>
                  <p>
                    {department
                      ? `Available fictional consultant profiles in ${department.name}.`
                      : 'Choose a department first.'}
                  </p>
                </div>
                {departmentDoctors.length > 0 ? (
                  <div className="wizard-options wizard-options--doctors">
                    {departmentDoctors.map((item) => (
                      <button
                        type="button"
                        key={item.slug}
                        className={`wizard-doctor${doctorSlug === item.slug ? ' is-selected' : ''}`}
                        onClick={() => selectDoctor(item.slug)}
                        aria-pressed={doctorSlug === item.slug}
                      >
                        <img
                          src={assetUrl(item.image.replace('-800.webp', '-480.webp'))}
                          alt=""
                          width={480}
                          height={600}
                          loading="lazy"
                          className="wizard-doctor__image"
                        />
                        <span className="wizard-doctor__copy">
                          <span className="wizard-doctor__specialty">{item.specialty}</span>
                          <strong>{item.name}</strong>
                          <small>{item.title}</small>
                          <span className="wizard-doctor__meta">
                            {item.experience} years · {item.languages.slice(0, 2).join(', ')}
                          </span>
                          <span className="wizard-doctor__days">
                            {item.availabilityDays.map((day) => WEEKDAYS_SHORT[day]).join(' · ')} ·{' '}
                            {item.hours}
                          </span>
                        </span>
                        {doctorSlug === item.slug ? (
                          <span className="wizard-option__check" aria-hidden="true">
                            <Check size={13} />
                          </span>
                        ) : null}
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="wizard-empty">
                    <Stethoscope size={26} aria-hidden="true" />
                    <h3>No routine online booking for this department</h3>
                    <p>
                      Emergency medicine is available without an appointment. Choose another
                      department, or read the emergency information before continuing.
                    </p>
                    <div className="wizard-empty__actions">
                      <button type="button" className="btn btn--secondary" onClick={() => setStep(1)}>
                        Choose another department
                      </button>
                      <Link to="/emergency" className="btn btn--primary">
                        Emergency information
                      </Link>
                    </div>
                  </div>
                )}
                <p className="wizard-panel__note">
                  All profiles are fictional demonstration data. No real clinician will receive this
                  request.
                </p>
              </div>
            ) : null}

            {step === 3 ? (
              <div className="wizard-panel">
                <div className="wizard-panel__head">
                  <p className="wizard-panel__eyebrow">Step 3 · Date</p>
                  <h2>Choose an available date.</h2>
                  <p>
                    {doctor
                      ? `${doctor.name} is illustrated as available on ${doctor.availabilityDays
                          .map((day) => WEEKDAYS_SHORT[day])
                          .join(', ')}. Dates below include simulated open slots.`
                      : 'Choose a clinician first.'}
                  </p>
                </div>
                {availableDates.length > 0 ? (
                  <div className="date-options">
                    {availableDates.map((item) => (
                      <button
                        type="button"
                        key={item}
                        className={`date-option${date === item ? ' is-selected' : ''}`}
                        onClick={() => selectDate(item)}
                        aria-pressed={date === item}
                      >
                        <span className="date-option__relative">{getRelativeDayLabel(item)}</span>
                        <span className="date-option__day">
                          {formatDate(item, { day: 'numeric' })}
                        </span>
                        <span className="date-option__month">
                          {formatDate(item, { month: 'short' })}
                        </span>
                        <span className="date-option__weekday">
                          {formatDate(item, { weekday: 'long' })}
                        </span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="wizard-empty">
                    <CalendarDays size={26} aria-hidden="true" />
                    <h3>No dates available</h3>
                    <p>
                      This demonstration clinician has no remaining simulated slots in the next six
                      weeks. Choose another clinician to continue.
                    </p>
                    <button type="button" className="btn btn--secondary" onClick={() => setStep(2)}>
                      Back to clinicians
                    </button>
                  </div>
                )}
                <p className="wizard-panel__note">
                  Past dates are excluded. Sunday clinics are not represented in this demo.
                </p>
              </div>
            ) : null}

            {step === 4 ? (
              <div className="wizard-panel">
                <div className="wizard-panel__head">
                  <p className="wizard-panel__eyebrow">Step 4 · Time</p>
                  <h2>Pick a time that works.</h2>
                  <p>
                    {date
                      ? `Illustrative slots for ${formatDate(date, {
                          weekday: 'long',
                          day: 'numeric',
                          month: 'long',
                        })}. Times already taken by this browser are shown as unavailable.`
                      : 'Choose a date first.'}
                  </p>
                </div>
                {availableSlots.length > 0 ? (
                  <>
                    <div className="slot-grid">
                      {slots.map((slot) => (
                        <button
                          type="button"
                          key={slot.time}
                          className={`slot${time === slot.time ? ' is-selected' : ''}`}
                          onClick={() => selectTime(slot.time)}
                          disabled={!slot.available}
                          aria-pressed={time === slot.time}
                          aria-label={`${getSlotLabel(slot.time)}${slot.available ? '' : ` — ${slot.reason ?? 'unavailable'}`}`}
                        >
                          {getSlotLabel(slot.time)}
                          {!slot.available ? <small>{slot.reason ?? 'Unavailable'}</small> : null}
                        </button>
                      ))}
                    </div>
                    <p className="wizard-panel__note">
                      <Clock size={14} aria-hidden="true" />
                      Time zone is local to this browser. A 30-minute consultation is assumed for
                      this demonstration.
                    </p>
                  </>
                ) : (
                  <div className="wizard-empty">
                    <Clock size={26} aria-hidden="true" />
                    <h3>No available slots on this date</h3>
                    <p>Choose another date to see more simulated availability.</p>
                    <button type="button" className="btn btn--secondary" onClick={() => setStep(3)}>
                      Choose another date
                    </button>
                  </div>
                )}
              </div>
            ) : null}

            {step === 5 ? (
              <div className="wizard-panel">
                <div className="wizard-panel__head">
                  <p className="wizard-panel__eyebrow">Step 5 · Your details</p>
                  <h2>Who is this appointment for?</h2>
                  <p>
                    Enter the details that would appear on the demonstration booking. Use fictional
                    information only. Do not enter real medical records or sensitive health data.
                  </p>
                </div>
                {patient ? (
                  <PatientDetailsStep
                    defaults={patient}
                    formId="patient-details-form"
                    onSubmit={handlePatientSubmit}
                  />
                ) : null}
                <p className="wizard-panel__note">
                  This demo does not collect medical history, insurance details, payment information
                  or identity documents.
                </p>
              </div>
            ) : null}

            {step === 6 ? (
              <div className="wizard-panel wizard-panel--review">
                <div className="wizard-panel__head">
                  <p className="wizard-panel__eyebrow">Step 6 · Review</p>
                  <h2>Review before saving.</h2>
                  <p>
                    Check the details below. You can edit any section before creating the
                    demonstration booking.
                  </p>
                </div>
                <div className="review-grid">
                  <div className="review-block">
                    <div className="review-block__head">
                      <h3>Appointment</h3>
                      <button type="button" className="text-button" onClick={() => setStep(1)}>
                        Edit
                      </button>
                    </div>
                    <dl className="review-list">
                      <div>
                        <dt>Department</dt>
                        <dd>{department?.name}</dd>
                      </div>
                      <div>
                        <dt>Clinician</dt>
                        <dd>{doctor?.name}</dd>
                      </div>
                      <div>
                        <dt>Date</dt>
                        <dd>{date ? formatDate(date, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }) : '—'}</dd>
                      </div>
                      <div>
                        <dt>Time</dt>
                        <dd>{time ? getSlotLabel(time) : '—'}</dd>
                      </div>
                      <div>
                        <dt>Location</dt>
                        <dd>{doctor?.location}</dd>
                      </div>
                    </dl>
                  </div>
                  <div className="review-block">
                    <div className="review-block__head">
                      <h3>Patient details</h3>
                      <button type="button" className="text-button" onClick={() => setStep(5)}>
                        Edit
                      </button>
                    </div>
                    <dl className="review-list">
                      <div>
                        <dt>Name</dt>
                        <dd>{patient?.patientName}</dd>
                      </div>
                      <div>
                        <dt>Email</dt>
                        <dd>{patient?.email}</dd>
                      </div>
                      <div>
                        <dt>Phone</dt>
                        <dd>{patient?.phone}</dd>
                      </div>
                      <div>
                        <dt>Type</dt>
                        <dd>{patient?.type}</dd>
                      </div>
                      {patient?.reason ? (
                        <div>
                          <dt>Reason</dt>
                          <dd>{patient.reason}</dd>
                        </div>
                      ) : null}
                    </dl>
                  </div>
                </div>
                <div className="review-demo" role="note">
                  <Info size={17} aria-hidden="true" />
                  <div>
                    <strong>This will not create a real appointment.</strong>
                    <p>
                      No email, message or request leaves this browser. The booking will be stored in
                      localStorage and can be cancelled from My Account.
                    </p>
                  </div>
                </div>
              </div>
            ) : null}
          </motion.div>
        </AnimatePresence>

        <div className="wizard-nav">
          {step > 1 ? (
            <button type="button" className="btn btn--secondary" onClick={goBack} disabled={saving}>
              <ArrowLeft size={16} aria-hidden="true" />
              Previous
            </button>
          ) : (
            <span />
          )}
          {step < 6 ? (
            <button
              type={step === 5 ? 'submit' : 'button'}
              form={step === 5 ? 'patient-details-form' : undefined}
              className="btn btn--primary"
              onClick={step === 5 ? undefined : goNext}
            >
              {step === 5 ? 'Review appointment' : 'Continue'}
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          ) : step === 6 ? (
            <button
              type="button"
              className="btn btn--primary"
              onClick={confirmBooking}
              disabled={saving}
            >
              {saving ? 'Saving…' : 'Save demonstration booking'}
              <CalendarCheck size={16} aria-hidden="true" />
            </button>
          ) : null}
        </div>
      </div>

      {step < 7 ? (
        <BookingSummary
          departmentSlug={departmentSlug}
          doctorSlug={doctorSlug}
          date={date}
          time={time}
          patient={patient}
          step={step}
        />
      ) : null}
    </div>
  );
}
