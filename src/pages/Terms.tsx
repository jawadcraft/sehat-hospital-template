import { LegalPage, type LegalSection } from '../components/common/LegalPage';

const sections: LegalSection[] = [
  {
    id: 'demonstration',
    title: 'A demonstration, not a hospital',
    paragraphs: [
      'Aurelia Care Hospital is a fictional multi-specialty hospital created for a frontend design and development portfolio. It is not a registered medical facility and does not provide medical care, appointments, diagnosis, treatment or emergency response.',
      'All names, clinicians, departments, qualifications, statistics, testimonials, locations, phone numbers, email addresses, availability and accreditation references are illustrative. No real doctor, hospital or health service is represented.',
    ],
    note: 'By using this website, you acknowledge that it is a demonstration and that nothing on it constitutes a real clinical or commercial relationship.',
  },
  {
    id: 'no-medical-advice',
    title: 'No medical advice or emergency service',
    paragraphs: [
      'The health library, department pages, service pages, FAQs and patient guide are general educational content. They are not a substitute for professional diagnosis, treatment or individualized medical advice, and they must not be relied on to make a health decision.',
      'This website cannot assess symptoms, dispatch an ambulance or contact a clinician. If you or someone else is seriously unwell, contact Rescue 1122 (1122) immediately. Do not delay care because of something you read here.',
    ],
  },
  {
    id: 'appointments-and-accounts',
    title: 'Appointments and accounts',
    bullets: [
      'Appointment availability is generated from local mock data, not from a real scheduling system.',
      'Booking confirmation means the details were saved in your browser. It does not mean a hospital has accepted or confirmed anything.',
      'No payment, insurance verification, medical record or clinical intake is created.',
      'Patient accounts are simulated and stored in browser localStorage. They are not production authentication and must not contain real patient data.',
      'Cancelling a demonstration appointment only changes a local record. No real hospital is notified.',
    ],
  },
  {
    id: 'acceptable-use',
    title: 'Acceptable use',
    paragraphs: [
      'You may explore this demonstration for learning, review or portfolio purposes. You must not use it to impersonate a real patient or clinician, submit real sensitive information, attempt to disrupt the site, or present the fictional hospital as a real provider.',
    ],
    bullets: [
      'Do not enter real medical records, payment details or identity documents.',
      'Do not use the contact, newsletter or careers forms to send real confidential information.',
      'Do not misrepresent the fictional credentials or availability as real.',
      'Do not copy the brand as if it belonged to an operating healthcare provider.',
    ],
  },
  {
    id: 'content-and-ip',
    title: 'Content and intellectual property',
    paragraphs: [
      'The brand name, copy, interface and demonstration data were created for this project. Illustrative images were generated for the project and are not photographs of a real hospital, clinician or patient. No real third-party trademark or clinical photograph is intentionally used.',
      'You may reference the project for portfolio or educational discussion, but you may not reuse the fictional brand in a way that implies a real medical service. Any resemblance to a real hospital is coincidental and unintentional.',
    ],
  },
  {
    id: 'disclaimers',
    title: 'Disclaimers',
    paragraphs: [
      'The website is provided “as is” for demonstration purposes, without warranties of availability, accuracy, fitness for a particular purpose or clinical suitability. Local browser storage may fail, be cleared or behave differently across browsers.',
      'Nothing on this site should be interpreted as a promise of care, outcome, eligibility, accreditation or regulatory compliance. The demonstration is not a production system and has not been assessed against healthcare information-security standards.',
    ],
  },
  {
    id: 'limitation',
    title: 'Limitation of liability',
    paragraphs: [
      'To the extent permitted by applicable law, the creator of this demonstration is not liable for decisions made in reliance on the fictional content or for any loss arising from use of the site. This clause is illustrative and is not a substitute for advice from a qualified legal professional.',
    ],
  },
  {
    id: 'changes',
    title: 'Changes to these terms',
    paragraphs: [
      'These terms may be updated as the demonstration evolves. The effective date at the top of the page reflects the current version. There is no real user account to notify.',
    ],
  },
];

export default function Terms() {
  return (
    <LegalPage
      title="Terms & conditions"
      lead="The ground rules for using a fictional hospital demonstration — including what it is not and how simulated bookings work."
      path="/terms"
      breadcrumb="Terms & conditions"
      updated="14 December 2026"
      intro="These terms are illustrative and written for a frontend demonstration. They are not legal advice for a real healthcare provider."
      sections={sections}
    />
  );
}
