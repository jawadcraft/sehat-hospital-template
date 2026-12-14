import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, CalendarDays, Info, Stethoscope } from 'lucide-react';
import { departments } from '../../data/departments';
import { doctors, getDoctorsByDepartment } from '../../data/doctors';
import { useAppointmentStore } from '../../store/appointmentStore';
import { getSlotsForDate } from '../../utils/appointments';
import { toISODate, addDays, getRelativeDayLabel } from '../../utils/date';
import { formatDate } from '../../utils/date';

export function QuickBooking() {
  const navigate = useNavigate();
  const appointments = useAppointmentStore((state) => state.appointments);
  const [departmentSlug, setDepartmentSlug] = useState('');
  const [doctorSlug, setDoctorSlug] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');

  const availableDepartments = useMemo(
    () =>
      departments.filter((department) =>
        doctors.some(
          (doctor) => doctor.departmentSlug === department.slug && doctor.acceptingNew,
        ),
      ),
    [],
  );

  const departmentDoctors = useMemo(
    () =>
      departmentSlug
        ? getDoctorsByDepartment(departmentSlug).filter((doctor) => doctor.acceptingNew)
        : [],
    [departmentSlug],
  );

  const selectedDoctor = useMemo(
    () => doctors.find((doctor) => doctor.slug === doctorSlug),
    [doctorSlug],
  );

  const availableDates = useMemo(() => {
    if (!selectedDoctor) return [];
    const dates: string[] = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    for (let i = 0; i < 45 && dates.length < 7; i += 1) {
      const candidate = addDays(today, i);
      if (candidate.getDay() === 0) continue;
      const iso = toISODate(candidate);
      const slots = getSlotsForDate(selectedDoctor, iso, appointments);
      if (slots.some((slot) => slot.available)) dates.push(iso);
    }
    return dates;
  }, [selectedDoctor, appointments]);

  const availableTimes = useMemo(() => {
    if (!selectedDoctor || !date) return [];
    return getSlotsForDate(selectedDoctor, date, appointments).filter((slot) => slot.available);
  }, [selectedDoctor, date, appointments]);

  useEffect(() => {
    if (departmentSlug) {
      setDoctorSlug('');
      setDate('');
      setTime('');
    }
  }, [departmentSlug]);

  useEffect(() => {
    if (doctorSlug) {
      setDate('');
      setTime('');
    }
  }, [doctorSlug]);

  useEffect(() => {
    if (date) {
      setTime(availableTimes[0]?.time ?? '');
    }
  }, [date, availableTimes]);

  const selectedDepartment = departments.find(
    (department) => department.slug === departmentSlug,
  );
  const noDoctors = Boolean(departmentSlug) && departmentDoctors.length === 0;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!departmentSlug || !doctorSlug || !date || !time) return;
    const params = new URLSearchParams({
      department: departmentSlug,
      doctor: doctorSlug,
      date,
      time,
    });
    navigate(`/appointment?${params.toString()}`);
  };

  return (
    <section className="quick-booking" aria-labelledby="quick-booking-title">
      <div className="container">
        <form className="quick-booking__panel" onSubmit={handleSubmit}>
          <div className="quick-booking__intro">
            <span className="quick-booking__icon" aria-hidden="true">
              <Stethoscope size={20} />
            </span>
            <div>
              <h2 id="quick-booking-title" className="quick-booking__title">
                Find an appointment
              </h2>
              <p>Choose a clinic to begin. You can review every detail before saving.</p>
            </div>
          </div>
          <div className="quick-booking__fields">
            <div className="quick-booking__field">
              <label htmlFor="quick-department" className="field-label">
                Department
              </label>
              <select
                id="quick-department"
                value={departmentSlug}
                onChange={(event) => setDepartmentSlug(event.target.value)}
              >
                <option value="">Select a department</option>
                {availableDepartments.map((department) => (
                  <option key={department.slug} value={department.slug}>
                    {department.name}
                  </option>
                ))}
              </select>
            </div>
            <div className="quick-booking__field">
              <label htmlFor="quick-doctor" className="field-label">
                Doctor
              </label>
              <select
                id="quick-doctor"
                value={doctorSlug}
                onChange={(event) => setDoctorSlug(event.target.value)}
                disabled={!departmentSlug || noDoctors}
              >
                <option value="">
                  {departmentSlug ? 'Select a doctor' : 'Choose a department first'}
                </option>
                {departmentDoctors.map((doctor) => (
                  <option key={doctor.slug} value={doctor.slug}>
                    {doctor.name} — {doctor.specialty}
                  </option>
                ))}
              </select>
            </div>
            <div className="quick-booking__field">
              <label htmlFor="quick-date" className="field-label">
                Date
              </label>
              <select
                id="quick-date"
                value={date}
                onChange={(event) => setDate(event.target.value)}
                disabled={!doctorSlug || availableDates.length === 0}
              >
                <option value="">
                  {doctorSlug ? 'Select a date' : 'Choose a doctor first'}
                </option>
                {availableDates.map((item) => (
                  <option key={item} value={item}>
                    {getRelativeDayLabel(item)} · {formatDate(item, { day: 'numeric', month: 'short' })}
                  </option>
                ))}
              </select>
            </div>
            <div className="quick-booking__field">
              <label htmlFor="quick-time" className="field-label">
                Time
              </label>
              <select
                id="quick-time"
                value={time}
                onChange={(event) => setTime(event.target.value)}
                disabled={!date || availableTimes.length === 0}
              >
                <option value="">{date ? 'Select a time' : 'Choose a date first'}</option>
                {availableTimes.map((slot) => (
                  <option key={slot.time} value={slot.time}>
                    {new Intl.DateTimeFormat('en-PK', {
                      hour: 'numeric',
                      minute: '2-digit',
                    }).format(new Date(`2000-01-01T${slot.time}:00`))}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="submit"
              className="btn btn--primary quick-booking__submit"
              disabled={!departmentSlug || !doctorSlug || !date || !time}
            >
              Continue
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
          <div className="quick-booking__footer">
            <p className="quick-booking__note">
              <Info size={14} aria-hidden="true" />
              Simulated booking saved in your browser. No real appointment is created.
            </p>
            {noDoctors ? (
              <p className="quick-booking__warning" role="status">
                <CalendarDays size={14} aria-hidden="true" />
                {selectedDepartment?.slug === 'emergency-medicine'
                  ? 'Emergency care is walk-in, 24/7. Online booking is not available for this service.'
                  : 'Routine online booking is not available for this department. Please contact patient support.'}
              </p>
            ) : null}
          </div>
        </form>
      </div>
    </section>
  );
}
