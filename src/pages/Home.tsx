import { Seo } from '../components/common/Seo';
import { HomeHero } from '../components/home/HomeHero';
import { QuickBooking } from '../components/home/QuickBooking';
import {
  AppointmentBanner,
  DiagnosticsServices,
  EmergencySection,
  FacilitiesSection,
  FeatureCards,
  FeaturedDoctors,
  HealthJournal,
  HospitalStory,
  NewsletterSection,
  SpecialtiesSection,
  TestimonialsSection,
  WhyAurelia,
} from '../components/home/HomeSections';
import { hospital } from '../data/site';
import { departments } from '../data/departments';
import { services } from '../data/services';
import { doctors } from '../data/doctors';

const hospitalSchema = {
  '@context': 'https://schema.org',
  '@type': 'Hospital',
  '@id': `${hospital.url}/#hospital`,
  name: hospital.name,
  alternateName: 'Aurelia Care',
  url: hospital.url,
  logo: `${hospital.url}/favicon/favicon.svg`,
  image: `${hospital.url}/assets/images/hospital/hero-consultation-1200.webp`,
  description:
    'A fictional Pakistani multi-specialty hospital in Islamabad, created as a free hospital website template and patient-experience demonstration.',
  disambiguatingDescription:
    'This is a fictional Pakistani hospital created for a frontend website demonstration and free template. It is not a real medical facility and does not provide medical care.',
  telephone: hospital.phone.main,
  email: hospital.email.general,
  address: {
    '@type': 'PostalAddress',
    streetAddress: hospital.address.line1,
    addressLocality: 'Blue Area, Islamabad',
    postalCode: hospital.address.postcode,
    addressCountry: 'PK',
  },
  medicalSpecialty: departments.slice(0, 8).map((department) => department.name),
  availableService: services.slice(0, 6).map((service) => ({
    '@type': 'MedicalProcedure',
    name: service.name,
    description: service.shortDescription,
  })),
  employee: doctors.slice(0, 4).map((doctor) => ({
    '@type': 'Physician',
    name: doctor.name,
    medicalSpecialty: doctor.specialty,
    disambiguatingDescription: 'Fictional physician profile created for a website demonstration.',
  })),
};

export default function Home() {
  return (
    <>
      <Seo
        title="Free Hospital Website Template & Pakistani Hospital Demo"
        description="Download a free hospital website template built with React, TypeScript and Vite. Aurelia Care is a fictional Pakistani hospital with a doctor directory, appointment booking, full search, responsive design and production-grade SEO."
        path="/"
        image="/assets/images/branding/og-image.jpg"
        keywords="free hospital website template, hospital website template download, React hospital website, Pakistani hospital website, healthcare website design, open source hospital template, Vite TypeScript template"
        jsonLd={hospitalSchema}
      />
      <HomeHero />
      <FeatureCards />
      <QuickBooking />
      <HospitalStory />
      <SpecialtiesSection />
      <FeaturedDoctors />
      <WhyAurelia />
      <DiagnosticsServices />
      <EmergencySection />
      <FacilitiesSection />
      <TestimonialsSection />
      <HealthJournal />
      <AppointmentBanner />
      <NewsletterSection />
    </>
  );
}
