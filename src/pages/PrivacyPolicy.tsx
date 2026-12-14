import { LegalPage, type LegalSection } from '../components/common/LegalPage';

const sections: LegalSection[] = [
  {
    id: 'overview',
    title: 'Overview',
    paragraphs: [
      'Aurelia Care Hospital is a fictional hospital created for a frontend portfolio demonstration. This privacy notice explains how the demonstration website handles information in your browser.',
      'It is not a privacy notice for a real hospital, and it does not describe a production health service. Do not use this website for real medical information or real patient data.',
    ],
  },
  {
    id: 'data-we-store',
    title: 'What the demonstration stores',
    paragraphs: [
      'The site uses browser localStorage and, when you choose not to stay signed in, sessionStorage. The following information may be saved on your device:',
    ],
    bullets: [
      'Demonstration account details: name, email address, phone number, a salted password hash and the date the account was created.',
      'Simulated appointments: patient name, email, phone, optional date of birth, department, fictional clinician, date, time, appointment type, optional reason, reference and status.',
      'General contact messages submitted through the demonstration contact form.',
      'Newsletter email addresses submitted through the demonstration form.',
      'Career application demonstration details, including the selected role and optional note.',
      'A simulated session identifier and whether “Remember me” was selected.',
    ],
  },
  {
    id: 'not-collected',
    title: 'What the demonstration does not collect',
    bullets: [
      'Real medical records, diagnoses, test results or treatment history.',
      'Payment card details, bank information or insurance identifiers.',
      'Government identity documents or uploaded files.',
      'Precise device location, advertising identifiers or behavioral analytics.',
      'Real passwords or credentials for any external service.',
    ],
    note: 'The appointment form asks you not to include detailed health information in the optional reason field.',
  },
  {
    id: 'how-storage-works',
    title: 'How storage works',
    paragraphs: [
      'All demonstration data stays in your browser. There is no backend, database, email service, analytics platform or real appointment system connected to this site. No information is transmitted to the site owner when you create an account or book an appointment.',
      'Data remains until you clear it through your browser settings or remove the site data for this domain. “Remember me” stores the simulated session in localStorage; without it, the session uses sessionStorage and ends when the browser session ends.',
    ],
  },
  {
    id: 'security-limitations',
    title: 'Security limitations',
    paragraphs: [
      'Passwords are not stored in plain text: they are hashed with the Web Crypto API using a per-account salt. That does not make this a secure production authentication system. Browser storage can be read by scripts running on the same origin, and it is not a substitute for server-side authentication, access control or encryption.',
      'Do not reuse a real password. Do not enter real personal, medical or financial information. This demonstration is designed for fictional data only.',
    ],
  },
  {
    id: 'cookies-and-third-parties',
    title: 'Cookies and third parties',
    paragraphs: [
      'This demonstration does not set advertising or analytics cookies and does not load third-party tracking scripts. Fonts and images are served locally as part of the project. The contact and email links use your own email client or telephone app.',
      'The hospital brand, clinicians, addresses, phone numbers, email addresses and statistics are fictional. Email addresses use the reserved .example domain, and phone numbers use the 555 exchange for illustration.',
    ],
  },
  {
    id: 'your-choices',
    title: 'Your choices',
    bullets: [
      'You can edit basic profile details from My Account.',
      'You can cancel eligible demonstration appointments from My Account.',
      'You can sign out at any time. Signing out does not delete locally saved accounts or appointments.',
      'You can clear this site’s browser storage to remove all demonstration data.',
      'You can use the contact form without creating an account; the message is still stored locally.',
    ],
  },
  {
    id: 'children',
    title: 'Children and this demonstration',
    paragraphs: [
      'This website is a general demonstration and is not directed at children. It does not knowingly collect real children’s health information. The pediatrics content is educational and fictional.',
    ],
  },
  {
    id: 'changes',
    title: 'Changes to this notice',
    paragraphs: [
      'This notice may be updated as the demonstration changes. The effective date at the top of the page reflects the current illustrative version. No real users are notified because no real service is operated.',
    ],
  },
];

export default function PrivacyPolicy() {
  return (
    <LegalPage
      title="Privacy policy"
      lead="How this fictional hospital demonstration handles data in your browser — and what it deliberately does not collect."
      path="/privacy-policy"
      breadcrumb="Privacy policy"
      updated="14 December 2026"
      intro="This notice is written for a fictional hospital website demonstration. It explains the local-only data model in plain language and does not describe a real medical provider."
      sections={sections}
    />
  );
}
