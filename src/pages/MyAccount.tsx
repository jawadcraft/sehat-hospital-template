import { useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  CalendarClock,
  CalendarDays,
  CalendarX,
  CircleCheck,
  CircleX,
  LogOut,
  Phone,
  ShieldCheck,
  UserRound,
} from 'lucide-react';
import { Seo } from '../components/common/Seo';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { Modal } from '../components/common/Modal';
import { EmptyState } from '../components/common/EmptyState';
import { DemoNotice } from '../components/common/DemoNotice';
import { useAuthStore, useCurrentUser } from '../store/authStore';
import { appointmentsForAccount, useAppointmentStore } from '../store/appointmentStore';
import { useToast } from '../context/ToastContext';
import { profileSchema, type ProfileValues } from '../schemas';
import { getDoctor } from '../data/doctors';
import { getDepartment } from '../data/departments';
import { hospital } from '../data/site';
import { formatDate, formatTime, isFutureDate, isTimeInPast, isToday } from '../utils/date';

type Tab = 'upcoming' | 'past';

export default function MyAccount() {
  const user = useCurrentUser();
  const logout = useAuthStore((state) => state.logout);
  const updateProfile = useAuthStore((state) => state.updateProfile);
  const appointments = useAppointmentStore((state) => state.appointments);
  const cancelAppointment = useAppointmentStore((state) => state.cancelAppointment);
  const navigate = useNavigate();
  const { toast } = useToast();
  const [tab, setTab] = useState<Tab>('upcoming');
  const [cancelTarget, setCancelTarget] = useState<string | null>(null);
  const [profileError, setProfileError] = useState<string | null>(null);
  const [cancelling, setCancelling] = useState(false);
  const tabUpcomingRef = useRef<HTMLButtonElement | null>(null);
  const tabPastRef = useRef<HTMLButtonElement | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      fullName: user?.fullName ?? '',
      email: user?.email ?? '',
      phone: user?.phone ?? '',
    },
  });

  const mine = useMemo(
    () => appointmentsForAccount(appointments, user?.id, user?.email),
    [appointments, user],
  );

  const upcoming = useMemo(
    () =>
      mine
        .filter(
          (appointment) =>
            appointment.status === 'upcoming' &&
            (isFutureDate(appointment.date) ||
              (isToday(appointment.date) && !isTimeInPast(appointment.date, appointment.time, 0))),
        )
        .sort((a, b) => `${a.date}${a.time}`.localeCompare(`${b.date}${b.time}`)),
    [mine],
  );

  const past = useMemo(
    () =>
      mine
        .filter(
          (appointment) =>
            appointment.status === 'cancelled' ||
            isFutureDate(appointment.date) === false &&
              (!isToday(appointment.date) || isTimeInPast(appointment.date, appointment.time, 0)),
        )
        .sort((a, b) => `${b.date}${b.time}`.localeCompare(`${a.date}${a.time}`)),
    [mine],
  );

  const list = tab === 'upcoming' ? upcoming : past;
  const targetAppointment = cancelTarget
    ? mine.find((appointment) => appointment.id === cancelTarget)
    : null;
  const targetDoctor = targetAppointment ? getDoctor(targetAppointment.doctorSlug) : null;

  if (!user) {
    return null;
  }

  const onSubmitProfile = async (values: ProfileValues) => {
    setProfileError(null);
    const result = await updateProfile(values);
    if (!result.ok) {
      setProfileError(result.error ?? 'Unable to update your profile.');
      return;
    }
    toast({
      tone: 'success',
      title: 'Profile updated locally',
      message: 'Your basic demonstration details have been saved in this browser.',
    });
  };

  const handleLogout = () => {
    logout();
    toast({
      tone: 'info',
      title: 'Signed out',
      message: 'Your demonstration data remains in this browser until you clear it.',
    });
    navigate('/');
  };

  const handleCancel = () => {
    if (!cancelTarget) return;
    setCancelling(true);
    const success = cancelAppointment(cancelTarget);
    setCancelling(false);
    if (!success) {
      toast({
        tone: 'error',
        title: 'This appointment cannot be cancelled',
        message: 'It may already be cancelled, in the past, or within the cancellation window.',
      });
      setCancelTarget(null);
      return;
    }
    toast({
      tone: 'success',
      title: 'Demonstration appointment cancelled',
      message: 'No real hospital was notified. The booking is marked cancelled in this browser.',
    });
    setCancelTarget(null);
  };

  const switchTab = (next: Tab) => {
    setTab(next);
    window.requestAnimationFrame(() => {
      if (next === 'upcoming') tabUpcomingRef.current?.focus();
      else tabPastRef.current?.focus();
    });
  };

  const canCancel = (date: string, time: string) =>
    isFutureDate(date) || (isToday(date) && !isTimeInPast(date, time, 0));

  return (
    <>
      <Seo
        title="My account"
        description="A simple demonstration patient account for Aurelia Care Hospital. View locally saved appointments and edit basic details."
        path="/my-account"
        noindex
      />
      <div className="account-page">
        <div className="container">
          <Breadcrumbs items={[{ name: 'My account', path: '/my-account' }]} />
          <div className="account-header">
            <div>
              <p className="account-header__eyebrow">Patient portal · local demonstration</p>
              <h1>Hello, {user.fullName.split(' ')[0]}.</h1>
              <p>
                This is a lightweight account page, not a medical dashboard. Your details and
                appointments are stored only in this browser.
              </p>
            </div>
            <div className="account-header__actions">
              <span className="tag tag--demo">Demo account</span>
              <button type="button" className="btn btn--secondary btn--small" onClick={handleLogout}>
                <LogOut size={15} aria-hidden="true" />
                Sign out
              </button>
            </div>
          </div>

          <DemoNotice>
            Do not store real medical information here. This frontend uses localStorage, which is not
            secure production storage. You can remove all demo data by clearing site data in your
            browser.
          </DemoNotice>

          <div className="account-grid">
            <div className="account-main">
              <section className="account-section" aria-labelledby="profile-title">
                <div className="account-section__head">
                  <div>
                    <h2 id="profile-title">Personal information</h2>
                    <p>Edit the basic contact details used for this demonstration.</p>
                  </div>
                  <span className="account-avatar" aria-hidden="true">
                    {user.fullName
                      .split(' ')
                      .map((part) => part[0])
                      .slice(0, 2)
                      .join('')}
                  </span>
                </div>
                {profileError ? (
                  <div className="form-alert" role="alert">
                    <CircleX size={17} aria-hidden="true" />
                    <span>{profileError}</span>
                  </div>
                ) : null}
                <form onSubmit={handleSubmit(onSubmitProfile)} noValidate>
                  <div className="form-grid">
                    <div className="form-field form-field--full">
                      <label className="field-label" htmlFor="account-name">
                        Full name
                      </label>
                      <input
                        id="account-name"
                        type="text"
                        autoComplete="name"
                        aria-invalid={errors.fullName ? 'true' : 'false'}
                        aria-describedby={errors.fullName ? 'account-name-error' : undefined}
                        {...register('fullName')}
                      />
                      {errors.fullName ? (
                        <p className="field-error" id="account-name-error">
                          {errors.fullName.message}
                        </p>
                      ) : null}
                    </div>
                    <div className="form-field">
                      <label className="field-label" htmlFor="account-email">
                        Email address
                      </label>
                      <input
                        id="account-email"
                        type="email"
                        autoComplete="email"
                        aria-invalid={errors.email ? 'true' : 'false'}
                        aria-describedby={errors.email ? 'account-email-error' : undefined}
                        {...register('email')}
                      />
                      {errors.email ? (
                        <p className="field-error" id="account-email-error">
                          {errors.email.message}
                        </p>
                      ) : null}
                    </div>
                    <div className="form-field">
                      <label className="field-label" htmlFor="account-phone">
                        Phone number
                      </label>
                      <input
                        id="account-phone"
                        type="tel"
                        autoComplete="tel"
                        aria-invalid={errors.phone ? 'true' : 'false'}
                        aria-describedby={errors.phone ? 'account-phone-error' : undefined}
                        {...register('phone')}
                      />
                      {errors.phone ? (
                        <p className="field-error" id="account-phone-error">
                          {errors.phone.message}
                        </p>
                      ) : null}
                    </div>
                  </div>
                  <div className="form-actions">
                    <button type="submit" className="btn btn--primary" disabled={isSubmitting}>
                      Save changes
                    </button>
                    <span className="form-note">Saved locally only. No real profile is updated.</span>
                  </div>
                </form>
              </section>

              <section className="account-section" aria-labelledby="appointments-title">
                <div className="account-section__head">
                  <div>
                    <h2 id="appointments-title">Appointments</h2>
                    <p>Simulated bookings saved in this browser, including guest bookings made with your email.</p>
                  </div>
                  <Link to="/appointment" className="btn btn--secondary btn--small">
                    <CalendarDays size={15} aria-hidden="true" />
                    New booking
                  </Link>
                </div>

                <div className="account-tabs" role="tablist" aria-label="Appointment history">
                  <button
                    type="button"
                    role="tab"
                    id="tab-upcoming"
                    aria-selected={tab === 'upcoming'}
                    aria-controls="panel-appointments"
                    tabIndex={tab === 'upcoming' ? 0 : -1}
                    className={tab === 'upcoming' ? 'is-active' : ''}
                    ref={tabUpcomingRef}
                    onClick={() => switchTab('upcoming')}
                    onKeyDown={(event) => {
                      if (event.key === 'ArrowRight') {
                        event.preventDefault();
                        switchTab('past');
                      }
                    }}
                  >
                    Upcoming <span>{upcoming.length}</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    id="tab-past"
                    aria-selected={tab === 'past'}
                    aria-controls="panel-appointments"
                    tabIndex={tab === 'past' ? 0 : -1}
                    className={tab === 'past' ? 'is-active' : ''}
                    ref={tabPastRef}
                    onClick={() => switchTab('past')}
                    onKeyDown={(event) => {
                      if (event.key === 'ArrowLeft') {
                        event.preventDefault();
                        switchTab('upcoming');
                      }
                    }}
                  >
                    Past & cancelled <span>{past.length}</span>
                  </button>
                </div>

                <div
                  id="panel-appointments"
                  role="tabpanel"
                  aria-labelledby={tab === 'upcoming' ? 'tab-upcoming' : 'tab-past'}
                >
                  {list.length > 0 ? (
                    <ul className="appointment-list">
                      {list.map((appointment) => {
                        const doctor = getDoctor(appointment.doctorSlug);
                        const department = getDepartment(appointment.departmentSlug);
                        const cancelled = appointment.status === 'cancelled';
                        return (
                          <li className={`appointment-card${cancelled ? ' is-cancelled' : ''}`} key={appointment.id}>
                            <div className="appointment-card__date">
                              <span>{formatDate(appointment.date, { month: 'short' })}</span>
                              <strong>{formatDate(appointment.date, { day: 'numeric' })}</strong>
                              <small>{formatDate(appointment.date, { weekday: 'short' })}</small>
                            </div>
                            <div className="appointment-card__body">
                              <div className="appointment-card__top">
                                <div>
                                  <p className="appointment-card__type">{appointment.type}</p>
                                  <h3>{doctor?.name ?? 'Fictional clinician'}</h3>
                                  <p className="appointment-card__department">
                                    {department?.name} · {doctor?.location}
                                  </p>
                                </div>
                                <span className={`status-pill${cancelled ? ' status-pill--muted' : ''}`}>
                                  {cancelled ? 'Cancelled' : 'Upcoming'}
                                </span>
                              </div>
                              <div className="appointment-card__meta">
                                <span>
                                  <CalendarClock size={14} aria-hidden="true" />
                                  {formatDate(appointment.date, {
                                    weekday: 'long',
                                    day: 'numeric',
                                    month: 'long',
                                    year: 'numeric',
                                  })}{' '}
                                  · {formatTime(appointment.time)}
                                </span>
                                <span>
                                  <CircleCheck size={14} aria-hidden="true" />
                                  Ref. {appointment.reference}
                                </span>
                              </div>
                              {appointment.reason ? (
                                <p className="appointment-card__reason">
                                  <strong>Reason for visit:</strong> {appointment.reason}
                                </p>
                              ) : null}
                              <div className="appointment-card__actions">
                                {doctor ? (
                                  <Link to={`/doctors/${doctor.slug}`} className="text-link">
                                    View clinician
                                  </Link>
                                ) : null}
                                {!cancelled && tab === 'upcoming' && canCancel(appointment.date, appointment.time) ? (
                                  <button
                                    type="button"
                                    className="btn btn--secondary btn--small"
                                    onClick={() => setCancelTarget(appointment.id)}
                                  >
                                    Cancel appointment
                                  </button>
                                ) : null}
                                {!cancelled && tab === 'upcoming' && !canCancel(appointment.date, appointment.time) ? (
                                  <span className="appointment-card__closed">Cancellation window closed</span>
                                ) : null}
                              </div>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  ) : (
                    <EmptyState
                      icon={tab === 'upcoming' ? CalendarX : CalendarDays}
                      title={tab === 'upcoming' ? 'No upcoming appointments' : 'No past appointments yet'}
                      description={
                        tab === 'upcoming'
                          ? 'Book a demonstration appointment and it will appear here, saved only in this browser.'
                          : 'Completed or cancelled demonstration bookings will appear here.'
                      }
                      actionLabel="Book an appointment"
                      actionTo="/appointment"
                    />
                  )}
                </div>
              </section>
            </div>

            <aside className="account-aside">
              <div className="sidebar-card">
                <span className="account-aside__icon" aria-hidden="true">
                  <UserRound size={22} />
                </span>
                <h2>Account summary</h2>
                <dl className="fact-list">
                  <div>
                    <dt>Name</dt>
                    <dd>{user.fullName}</dd>
                  </div>
                  <div>
                    <dt>Email</dt>
                    <dd>{user.email}</dd>
                  </div>
                  <div>
                    <dt>Phone</dt>
                    <dd>{user.phone}</dd>
                  </div>
                  <div>
                    <dt>Member since</dt>
                    <dd>{formatDate(user.createdAt.slice(0, 10), { month: 'long', year: 'numeric' })}</dd>
                  </div>
                  <div>
                    <dt>Appointments</dt>
                    <dd>{mine.length} saved locally</dd>
                  </div>
                </dl>
                <p className="sidebar-card__note">Demonstration identity · not verified</p>
              </div>

              <div className="sidebar-card sidebar-card--mint">
                <ShieldCheck size={20} aria-hidden="true" />
                <h2>Your demo data</h2>
                <p>
                  Accounts, appointments and profile changes are stored in this browser. They are not
                  sent anywhere and are not protected by production security.
                </p>
                <Link to="/accessibility" className="btn btn--secondary btn--small">
                  How data works
                </Link>
              </div>

              <div className="account-support">
                <h2>Need support?</h2>
                <p>Patient support can help with this demonstration or general, non-urgent questions.</p>
                <a href={`tel:${hospital.phone.patientSupport.replace(/[^+\d]/g, '')}`}>
                  <Phone size={15} aria-hidden="true" />
                  {hospital.phone.patientSupport}
                </a>
                <span>Fictional contact · demonstration only</span>
              </div>
            </aside>
          </div>
        </div>
      </div>

      <Modal
        open={Boolean(targetAppointment)}
        onClose={() => setCancelTarget(null)}
        title="Cancel this demonstration appointment?"
      >
        {targetAppointment ? (
          <div className="cancel-modal">
            <p>
              You are about to cancel the simulated appointment with{' '}
              <strong>{targetDoctor?.name ?? 'this fictional clinician'}</strong> on{' '}
              <strong>
                {formatDate(targetAppointment.date, {
                  weekday: 'long',
                  day: 'numeric',
                  month: 'long',
                })}{' '}
                at {formatTime(targetAppointment.time)}
              </strong>
              .
            </p>
            <div className="notice notice--warning">
              <ShieldCheck size={17} aria-hidden="true" />
              <span>
                No real appointment exists and no hospital will be notified. The booking will be
                marked cancelled in this browser.
              </span>
            </div>
            <div className="form-actions">
              <button
                type="button"
                className="btn btn--secondary"
                onClick={() => setCancelTarget(null)}
                disabled={cancelling}
              >
                Keep appointment
              </button>
              <button
                type="button"
                className="btn btn--primary"
                onClick={handleCancel}
                disabled={cancelling}
              >
                {cancelling ? 'Cancelling…' : 'Cancel demonstration appointment'}
              </button>
            </div>
          </div>
        ) : null}
      </Modal>
    </>
  );
}
