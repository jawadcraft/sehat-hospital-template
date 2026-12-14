import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin } from 'lucide-react';
import type { Department } from '../../types';
import { getDoctorsByDepartment } from '../../data/doctors';
import { ResponsiveImage } from '../common/ResponsiveImage';
import { CareLine } from '../common/CareLine';

export function DepartmentCard({ department }: { department: Department }) {
  const Icon = department.icon;
  const specialists = getDoctorsByDepartment(department.slug).length;
  return (
    <article className="department-card">
      <Link to={`/departments/${department.slug}`} className="department-card__media">
        {department.image ? (
          <ResponsiveImage
            src={department.image}
            alt={`Illustrative view of the ${department.name} department`}
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw"
            className="department-card__image"
          />
        ) : (
          <div className="department-card__fallback">
            <CareLine className="department-card__line" />
          </div>
        )}
        <span className="department-card__badge" aria-hidden="true">
          <Icon size={18} strokeWidth={1.7} />
        </span>
        <span className="department-card__category">{department.category}</span>
      </Link>
      <div className="department-card__body">
        <h3 className="department-card__title">
          <Link to={`/departments/${department.slug}`}>{department.name}</Link>
        </h3>
        <p className="department-card__description">{department.shortDescription}</p>
        <div className="department-card__meta">
          <span className="department-card__meta-item">
            <MapPin size={14} aria-hidden="true" />
            {department.location}
          </span>
          <span className="department-card__meta-item">
            {specialists} specialist {specialists === 1 ? 'profile' : 'profiles'}
          </span>
        </div>
        <Link to={`/departments/${department.slug}`} className="department-card__link">
          Explore department
          <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
