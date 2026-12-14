import { Link } from 'react-router-dom';
import { CalendarClock, Languages, MapPin } from 'lucide-react';
import type { Doctor } from '../../types';
import { getDepartment } from '../../data/departments';
import { ResponsiveImage } from '../common/ResponsiveImage';
import { WEEKDAYS_SHORT } from '../../utils/date';
import { formatPKR } from '../../utils/currency';

export function DoctorCard({
  doctor,
  view = 'grid',
}: {
  doctor: Doctor;
  view?: 'grid' | 'list';
}) {
  const department = getDepartment(doctor.departmentSlug);
  const days = doctor.availabilityDays.length
    ? doctor.availabilityDays.map((day) => WEEKDAYS_SHORT[day]).join(', ')
    : 'Not open for routine booking';

  return (
    <article className={`doctor-card${view === 'list' ? ' doctor-card--list' : ''}`}>
      <div className="doctor-card__media">
        <ResponsiveImage
          src={doctor.image}
          alt={`Illustrative portrait of ${doctor.name}`}
          sizes="(min-width: 1280px) 22vw, (min-width: 768px) 44vw, 100vw"
          className="doctor-card__image"
        />
        <span className="doctor-card__tag">Illustrative profile</span>
      </div>
      <div className="doctor-card__body">
        <p className="doctor-card__specialty">{doctor.specialty}</p>
        <h3 className="doctor-card__name">
          <Link to={`/doctors/${doctor.slug}`}>{doctor.name}</Link>
        </h3>
        <p className="doctor-card__qualifications">{doctor.qualifications.join(' · ')}</p>
        {view === 'list' ? <p className="doctor-card__bio">{doctor.bio[0]}</p> : null}
        <dl className="doctor-card__facts">
          <div>
            <dt>Experience</dt>
            <dd>{doctor.experience} years</dd>
          </div>
          <div>
            <dt>Languages</dt>
            <dd>
              <Languages size={14} aria-hidden="true" /> {doctor.languages.slice(0, 2).join(', ')}
            </dd>
          </div>
          <div>
            <dt>Clinic</dt>
            <dd>
              <CalendarClock size={14} aria-hidden="true" /> {days}
            </dd>
          </div>
        </dl>
        <p className="doctor-card__location">
          <MapPin size={14} aria-hidden="true" />
          {doctor.location}
          {department ? <span> · {department.name}</span> : null}
        </p>
        <p className="doctor-card__fee">
          <span>Consultation</span>
          <strong>{formatPKR(doctor.consultationFee)}</strong>
        </p>
        <div className="doctor-card__actions">
          <Link to={`/doctors/${doctor.slug}`} className="btn btn--secondary btn--small">
            View profile
          </Link>
          {doctor.acceptingNew ? (
            <Link
              to={`/appointment?doctor=${doctor.slug}&department=${doctor.departmentSlug}`}
              className="btn btn--primary btn--small"
            >
              Book appointment
            </Link>
          ) : (
            <span className="doctor-card__unavailable">No routine online booking</span>
          )}
        </div>
      </div>
    </article>
  );
}
