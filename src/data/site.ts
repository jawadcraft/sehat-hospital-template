import type {
  CareerRole,
  ContactDepartment,
  Facility,
  FaqGroup,
  GalleryImage,
  LeadershipMember,
  PatientGuideSection,
  Testimonial,
  TimelineItem,
} from '../types';

export const hospital = {
  name: 'Aurelia Care Hospital',
  shortName: 'Aurelia',
  tagline: 'Exceptional Care. Every Moment Matters.',
  established: '2004',
  fictionalNote:
    'Aurelia Care Hospital is a fictional Pakistani hospital created for this website demonstration. It is not an operating medical facility, and its people, addresses, contact details, statistics, prices and credentials are illustrative.',
  address: {
    line1: '12-A, Jinnah Avenue',
    line2: 'Blue Area, Islamabad',
    postcode: '44000',
    country: 'Pakistan (fictional location)',
  },
  phone: {
    main: '+92 51 111 220 330',
    emergency: '+92 51 111 091 112',
    patientSupport: '+92 51 111 244 300',
    billing: '+92 51 111 228 800',
    careers: '+92 51 111 229 900',
  },
  email: {
    general: 'hello@aureliacare.pk',
    appointments: 'appointments@aureliacare.pk',
    billing: 'billing@aureliacare.pk',
    careers: 'careers@aureliacare.pk',
    media: 'media@aureliacare.pk',
  },
  hours: {
    outpatient: 'Monday–Saturday, 09:00–20:00',
    saturday: 'Friday, 09:00–13:00 · Jummah break observed',
    emergency: 'Emergency department open 24 hours',
    visiting: 'Daily, 16:00–20:00 (illustrative)',
  },
  locationPrompt: 'Blue Area, Islamabad',
  socialNote: 'No social media accounts are operated for this demonstration.',
  url: 'https://jawadiftikhar-dev.github.io/aurelia-hospital-website',
  emergencyService: 'Rescue 1122',
};


export const stats = [
  { value: '20', label: 'Clinical departments', note: 'Illustrative directory' },
  { value: '20', label: 'Specialist profiles', note: 'Fictional clinicians' },
  { value: '24/7', label: 'Emergency care', note: 'Demonstration only' },
  { value: '120', label: 'Inpatient beds', note: 'Illustrative figure' },
];

export const values = [
  {
    title: 'Listening first',
    description:
      'Good care starts with understanding what matters to the person in front of us, not just what the scan shows.',
  },
  {
    title: 'Clinical rigour',
    description:
      'We value careful assessment, evidence and honest uncertainty over confident answers that are not yet earned.',
  },
  {
    title: 'Respect and dignity',
    description:
      'Privacy, consent and clear language are part of clinical care, not optional extras.',
  },
  {
    title: 'One coordinated team',
    description:
      'Patients should not have to repeat their story or coordinate the fragments of their own care.',
  },
];

export const qualityCommitments = [
  {
    title: 'Consent-led care',
    description:
      'Every examination and procedure starts with an explanation, an opportunity for questions and a clear choice.',
  },
  {
    title: 'Clean, safe environments',
    description:
      'Infection prevention, equipment checks and environmental standards are reviewed through internal governance.',
  },
  {
    title: 'Medication safety',
    description:
      'Medication reconciliation, allergy checks and pharmacist review are built into admission and discharge.',
  },
  {
    title: 'Open communication',
    description:
      'Patients and families are told what is happening, what is uncertain and what the next step will be.',
  },
];

export const timeline: TimelineItem[] = [
  {
    year: '2004',
    title: 'A community hospital opens in Islamabad',
    description:
      'Aurelia begins as a small community hospital on Jinnah Avenue, Islamabad, with a focus on general medicine and family care. This history is fictional.',
  },
  {
    year: '2009',
    title: 'Cardiac diagnostics arrive',
    description:
      'The hospital expands its heart service at the Blue Area campus with echocardiography, stress testing and a cardiac rehabilitation pathway.',
  },
  {
    year: '2014',
    title: 'The women’s centre opens',
    description:
      'A dedicated Women?s & Children?s Centre brings maternity, gynaecology and paediatric outpatient care into one calm, family-focused space.',
  },
  {
    year: '2018',
    title: 'Cancer care and imaging expand',
    description:
      'A multidisciplinary cancer centre and expanded imaging suite support faster, more coordinated assessment.',
  },
  {
    year: '2022',
    title: 'Healing garden and rehabilitation gym',
    description:
      'New recovery spaces make movement, daylight and quiet moments part of the hospital environment.',
  },
  {
    year: '2026',
    title: 'A new digital front door',
    description:
      'This demonstration website is created to show how a calm, accessible patient experience could work.',
  },
];

export const facilities: Facility[] = [
  {
    title: 'Private patient suites',
    description:
      'Quiet rooms with natural light, space for a support person and thoughtful details for restful recovery.',
    image: '/assets/images/hospital/patient-room-1200.webp',
    alt: 'A private hospital patient room with pale oak cabinetry and garden views',
    location: 'Inpatient floors, Levels 2–4',
  },
  {
    title: 'Specialist operating theatres',
    description:
      'Purpose-designed theatres with advanced lighting and equipment, supported by a day-surgery pathway.',
    image: '/assets/images/facilities/operating-theatre-1200.webp',
    alt: 'A modern operating theatre prepared with teal surgical drapes',
    location: 'Surgical Centre, Level 3',
  },
  {
    title: 'Imaging centre',
    description:
      'X-ray, ultrasound, CT and MRI rooms designed to keep preparation clear and waiting calm.',
    image: '/assets/images/facilities/imaging-suite-1200.webp',
    alt: 'A modern MRI suite with soft teal ambient lighting',
    location: 'Imaging Centre, Ground Floor',
  },
  {
    title: 'Intensive care',
    description:
      'Individual critical care rooms with continuous monitoring and space for family conversations.',
    image: '/assets/images/facilities/icu-1200.webp',
    alt: 'A calm intensive care room with a single bed and monitoring equipment',
    location: 'Critical Care, Level 3',
  },
  {
    title: 'Maternity suite',
    description:
      'Private birthing rooms, antenatal clinics and postnatal spaces designed around continuity and calm.',
    image: '/assets/images/facilities/maternity-suite-1200.webp',
    alt: 'A private maternity suite with soft sage and ivory textiles',
    location: 'Women’s Centre, Level 1',
  },
  {
    title: 'Rehabilitation gym',
    description:
      'A bright space for physiotherapy, cardiac and pulmonary rehabilitation, and return-to-movement programmes.',
    image: '/assets/images/facilities/rehabilitation-1200.webp',
    alt: 'A hospital rehabilitation gym with parallel bars and garden views',
    location: 'Rehabilitation Centre, Level 1',
  },
  {
    title: 'Pathology laboratory',
    description:
      'Quality-controlled laboratory services supporting routine, urgent and pre-operative testing.',
    image: '/assets/images/facilities/laboratory-1200.webp',
    alt: 'A modern hospital laboratory with analysers and sample racks',
    location: 'Diagnostics, Ground Floor',
  },
  {
    title: 'Healing courtyard',
    description:
      'A planted courtyard with shaded seating, olive trees and quiet corners for patients, families and staff.',
    image: '/assets/images/hospital/courtyard-1200.webp',
    alt: 'A tranquil hospital courtyard with olive trees and pale stone seating',
    location: 'Central courtyard, Ground Floor',
  },
];

export const testimonials: Testimonial[] = [
  {
    quote:
      'The cardiology team explained every test before it happened and gave me time to ask the questions I had written down. I never felt like I was holding up the clinic.',
    name: 'Sample story — “Ayesha R.”',
    context: 'Fictional cardiology patient, Islamabad',
    department: 'Cardiology',
  },
  {
    quote:
      'As a first-time parent, I appreciated the unhurried appointments and the way the team spoke to us as partners rather than spectators.',
    name: 'Sample story — “Hamza & Sana M.”',
    context: 'Fictional maternity patients, Rawalpindi',
    department: 'Maternity Care',
  },
  {
    quote:
      'The infusion suite was calm, the chairs were comfortable, and someone always checked how I was feeling before starting. Small things made a difficult period more bearable.',
    name: 'Sample story — “Farah K.”',
    context: 'Fictional oncology patient, Islamabad',
    department: 'Oncology',
  },
  {
    quote:
      'After my knee replacement, the physiotherapy plan was clear and realistic. I knew what to do between sessions and when to ask for help.',
    name: 'Sample story — “Bilal T.”',
    context: 'Fictional orthopedic patient, Lahore',
    department: 'Orthopedics',
  },
  {
    quote:
      'The pediatric team gave us a written plan for our son’s asthma and showed us how to use the inhaler properly. That made the biggest difference.',
    name: 'Sample story — “Sana L.”',
    context: 'Fictional pediatric patient, Islamabad',
    department: 'Pediatrics',
  },
  {
    quote:
      'A follow-up call after discharge caught a medication problem early. It felt like the hospital had not simply finished with me at the door.',
    name: 'Sample story — “Imran A.”',
    context: 'Fictional internal medicine patient, Rawalpindi',
    department: 'Internal Medicine',
  },
];

export const faqGroups: FaqGroup[] = [
  {
    category: 'Appointments',
    items: [
      {
        question: 'How do I book an appointment on this website?',
        answer:
          'Use the Book Appointment flow, choose a department, doctor, date and time, then enter your patient details. The booking is saved only in your browser. This is a demonstration and no real appointment is created.',
      },
      {
        question: 'Can I change or cancel an appointment?',
        answer:
          'You can cancel an upcoming demonstration appointment from My Account. Rescheduling is not implemented; cancel and book again. In a real hospital, contact the appointments team as early as possible.',
      },
      {
        question: 'Do I need a referral?',
        answer:
          'In this demo, no referral is needed. Real services may require one for certain specialists or insurance plans. Check with the relevant department or your insurer.',
      },
      {
        question: 'What should I bring to my appointment?',
        answer:
          'Bring identification, a medicine list, recent test results and any questions you want to discuss. Arrive a little early in a real setting to complete registration.',
      },
      {
        question: 'How early should I arrive?',
        answer:
          'Many outpatient clinics ask patients to arrive 10 to 15 minutes early. This demonstration does not issue real arrival instructions.',
      },
    ],
  },
  {
    category: 'Visiting and admissions',
    items: [
      {
        question: 'What are the visiting hours?',
        answer:
          'The illustrative visiting window is 16:00–20:00 daily, Pakistan time. Real hospitals vary by ward and patient condition. Always confirm with the ward before travelling.',
      },
      {
        question: 'Can children visit?',
        answer:
          'In many real hospitals children may visit in some areas with adult supervision. Restrictions may apply to critical care, oncology and infection-control areas. The demonstration does not set a real policy.',
      },
      {
        question: 'What happens on admission?',
        answer:
          'You will usually complete registration, provide your CNIC and panel/insurance information, and meet the nursing team. Bring medicines and relevant records. A real hospital will give written admission instructions.',
      },
      {
        question: 'What should I pack for an overnight stay?',
        answer:
          'Comfortable clothing, toiletries, slippers, phone charger, medication list and any agreed equipment. Leave valuables at home. Some units advise against strong scents and large belongings.',
      },
      {
        question: 'Can I bring my own medication?',
        answer:
          'Tell the clinical team about all medicines, including supplements. Do not take your own supply without confirmation, because hospital records and doses need to be verified.',
      },
    ],
  },
  {
    category: 'Billing and insurance',
    items: [
      {
        question: 'Does this website take payments?',
        answer:
          'No. There is no payment gateway, billing system or insurance verification in this demonstration. Never enter real card or medical data into a demo site.',
      },
      {
        question: 'How would insurance be handled?',
        answer:
          'In a real hospital, the billing team would verify eligibility and explain covered and non-covered items. This demonstration does not represent a real insurance process.',
      },
      {
        question: 'Can I get an estimate before treatment?',
        answer:
          'Many real providers offer estimates for planned care. Ask for a written breakdown, including known exclusions. No real estimate is generated here.',
      },
      {
        question: 'Who can I contact about a bill?',
        answer:
          `The illustrative billing line is ${hospital.phone.billing}. The email address is fictional and the details do not belong to a real facility.`,
      },
    ],
  },
  {
    category: 'Services and specialties',
    items: [
      {
        question: 'How do I know which department to choose?',
        answer:
          'Start with your main concern. If you are unsure, internal medicine is often a reasonable first conversation. In a real emergency, do not book online — seek urgent help.',
      },
      {
        question: 'Are all departments accepting new patients?',
        answer:
          'In this demonstration, most clinicians show availability. Emergency medicine is not bookable online because emergency care is provided without an appointment.',
      },
      {
        question: 'Do you offer virtual consultations?',
        answer:
          'The appointment form includes in-person, follow-up and second-opinion types. Virtual care is not implemented. A real service would explain consent, privacy and limitations before a virtual visit.',
      },
      {
        question: 'How can I get my test results?',
        answer:
          'No real results are generated by this website. In a real setting, results are usually released to the requesting clinician, who can explain them in context.',
      },
    ],
  },
  {
    category: 'Account and website',
    items: [
      {
        question: 'Is my account secure?',
        answer:
          'No. This is a frontend demonstration using browser storage, not production authentication. Do not use a real password or enter real medical information.',
      },
      {
        question: 'Where is my data stored?',
        answer:
          'Demonstration accounts, appointments and preferences are stored in your browser’s localStorage. They stay on your device and can be removed by clearing site data.',
      },
      {
        question: 'What does “Remember me” do?',
        answer:
          'It keeps the demonstration session available in localStorage. Without it, the session is kept in sessionStorage and clears when the browser session ends.',
      },
      {
        question: 'Can I delete my account?',
        answer:
          'Account deletion is not implemented. You can clear the site’s local storage in your browser settings to remove demonstration data.',
      },
      {
        question: 'Why do I see a demo notice?',
        answer:
          'Because this hospital, its clinicians, testimonials, images and services are fictional. The notice prevents the demonstration from being mistaken for a real medical provider.',
      },
    ],
  },
];

export const patientGuideSections: PatientGuideSection[] = [
  {
    id: 'first-visit',
    title: 'Your first visit',
    intro:
      'A first appointment is an opportunity to describe what has been happening and what you want from care. Arrive with enough time to settle, and bring someone with you if it would help.',
    bullets: [
      'Bring photo identification (CNIC for adults, B-Form for children) and your appointment reference.',
      'Bring a complete medicine list, including supplements.',
      'Note your main symptoms, when they started and what makes them better or worse.',
      'Write down your top three questions.',
      'Tell the reception team if you need accessibility support or an interpreter.',
    ],
    note: 'This is illustrative guidance. A real hospital will provide its own arrival instructions and requirements.',
  },
  {
    id: 'appointment-preparation',
    title: 'Preparing for an appointment',
    intro:
      'A little preparation can make a consultation more useful. Focus on the information that will help the clinician understand your situation, rather than trying to remember everything perfectly.',
    bullets: [
      'Keep a short symptom diary if your symptoms are intermittent.',
      'Record home readings such as blood pressure or temperature, with times.',
      'Bring recent test results or imaging if you have them.',
      'Ask whether fasting or medication changes are required for any test.',
      'Arrange transport if you may have dilating eye drops or sedation.',
    ],
  },
  {
    id: 'admission',
    title: 'Hospital admission',
    intro:
      'An admission may be planned or urgent. The team will explain the reason, expected length of stay and what will happen next. You can ask for clarification at any point.',
    bullets: [
      'Complete registration and provide your CNIC or passport.',
      'Share your medicine list, allergies and previous reactions.',
      'Ask about consent for any procedure or treatment.',
      'Keep valuables at home and label personal items.',
      'Nominate one family contact for updates.',
    ],
    note: 'In this demonstration, admission is not a real process and no beds are allocated.',
  },
  {
    id: 'discharge',
    title: 'Discharge and going home',
    intro:
      'Discharge is a transition, not the end of care. Before leaving, make sure you understand your medicines, follow-up, warning signs and who to contact.',
    bullets: [
      'Check the written discharge summary and medicine changes.',
      'Confirm follow-up appointments and test results.',
      'Ask what symptoms should prompt a call or urgent review.',
      'Arrange transport and support at home if needed.',
      'Keep the discharge letter somewhere you can find it.',
    ],
  },
  {
    id: 'visiting',
    title: 'Visiting hours and support',
    intro:
      'Visitors can be an important part of recovery, but rest and clinical care come first. The illustrative visiting window is 16:00–20:00 daily, Pakistan time.',
    bullets: [
      'Confirm visiting arrangements with the ward before travelling.',
      'One or two visitors at a time may be more comfortable in shared areas.',
      'Do not visit if you have a fever, cough or gastrointestinal symptoms.',
      'Supervise children and keep noise low near patient rooms.',
      'Ask before taking photographs or sharing another patient’s information.',
    ],
    note: 'Real visiting policies vary by ward, infection-control status and patient preference.',
  },
  {
    id: 'rights',
    title: 'Patient rights and responsibilities',
    intro:
      'Respectful care is a partnership. You have rights, and you also have a role in keeping communication clear and safe.',
    bullets: [
      'You have the right to be treated with dignity and without discrimination.',
      'You have the right to clear information, privacy and informed consent.',
      'You can ask for a second opinion or decline a treatment.',
      'You have a responsibility to share relevant health information honestly.',
      'You have a responsibility to respect staff, other patients and hospital property.',
    ],
  },
  {
    id: 'billing',
    title: 'Insurance and billing',
    intro:
      'This demonstration has no payment, billing or panel/insurance integration. The information below is general and does not represent a real financial arrangement.',
    bullets: [
      'Ask for a written estimate before planned care where possible.',
      'Check what your panel or insurance policy covers, including exclusions.',
      'Keep receipts and claim references.',
      'Ask who to contact if a bill looks incorrect.',
      'Never send sensitive payment details through an unsecured form.',
    ],
    note: `Illustrative billing contact: ${hospital.phone.billing}. All contact details are fictional.`,
  },
  {
    id: 'documents',
    title: 'Documents to bring',
    intro:
      'Having the right information with you reduces delays and helps the clinical team make safer decisions.',
    bullets: [
      'CNIC or B-Form for children.',
      'Panel or insurance approval, if applicable.',
      'A current medicine list with doses.',
      'Recent test results, scans or discharge letters.',
      'Advance care documents or allergies information, if relevant.',
    ],
  },
];

export const careerRoles: CareerRole[] = [
  {
    id: 'staff-nurse-cardiology',
    title: 'Staff Nurse — Cardiology',
    department: 'Cardiology',
    type: 'Full time',
    location: 'Heart & Vascular Centre, Blue Area',
    salary: 'PKR 95,000-135,000 / month',
    summary:
      'Support inpatient cardiac care, rehabilitation and patient education within a consultant-led team.',
  },
  {
    id: 'radiographer',
    title: 'Radiographer',
    department: 'Radiology & Imaging',
    type: 'Full time',
    location: 'Imaging Centre, Blue Area',
    salary: 'PKR 110,000-160,000 / month',
    summary:
      'Deliver high-quality CT and X-ray imaging with a focus on safety, consent and clear communication.',
  },
  {
    id: 'physiotherapist',
    title: 'Physiotherapist',
    department: 'Rehabilitation',
    type: 'Part time',
    location: 'Rehabilitation Centre, Blue Area',
    salary: 'PKR 90,000-140,000 / month',
    summary:
      'Build recovery plans for orthopedic, neurological and pulmonary patients across inpatient and outpatient settings.',
  },
  {
    id: 'patient-services-coordinator',
    title: 'Patient Services Coordinator',
    department: 'Patient Experience',
    type: 'Full time',
    location: 'Main Reception, Blue Area',
    salary: 'PKR 70,000-100,000 / month',
    summary:
      'Help patients navigate appointments, accessibility needs and non-clinical questions with warmth and clarity.',
  },
  {
    id: 'clinical-pharmacist',
    title: 'Clinical Pharmacist',
    department: 'Pharmacy',
    type: 'Full time',
    location: 'Pharmacy Department, Blue Area',
    salary: 'PKR 120,000-180,000 / month',
    summary:
      'Support medication reconciliation, safety review and discharge counselling across inpatient teams.',
  },
  {
    id: 'junior-doctor-internal-medicine',
    title: 'Junior Doctor — Internal Medicine',
    department: 'Internal Medicine',
    type: 'Fixed term',
    location: 'Internal Medicine Clinic, Blue Area',
    salary: 'PKR 150,000-220,000 / month',
    summary:
      'Join a supportive medical team providing assessment, coordination and continuity for complex adult care.',
  },
];

export const galleryImages: GalleryImage[] = [
  {
    src: '/assets/images/hospital/exterior-hero-1200.webp',
    alt: 'Aurelia Care Hospital’s curved limestone and glass exterior with olive trees',
    caption: 'The north entrance and olive-lined forecourt',
    category: 'Architecture',
    width: 1200,
    height: 800,
  },
  {
    src: '/assets/images/hospital/reception-1200.webp',
    alt: 'A curved limestone reception desk with a deep teal wall and indoor olive trees',
    caption: 'Reception and welcome lounge',
    category: 'Architecture',
    width: 1200,
    height: 800,
  },
  {
    src: '/assets/images/gallery/lobby-atrium-1200.webp',
    alt: 'A bright hospital atrium with a pale staircase and hanging plants',
    caption: 'The central atrium',
    category: 'Architecture',
    width: 1200,
    height: 800,
  },
  {
    src: '/assets/images/hospital/courtyard-1200.webp',
    alt: 'A tranquil hospital courtyard with olive trees and stone seating',
    caption: 'The healing courtyard',
    category: 'Healing gardens',
    width: 1200,
    height: 800,
  },
  {
    src: '/assets/images/hospital/patient-room-1200.webp',
    alt: 'A private patient suite with pale oak, white linens and a garden view',
    caption: 'A private inpatient suite',
    category: 'Clinical spaces',
    width: 1200,
    height: 800,
  },
  {
    src: '/assets/images/hospital/consultation-1200.webp',
    alt: 'A doctor speaking with a patient in a bright consulting room',
    caption: 'An outpatient consultation',
    category: 'Hospital life',
    width: 1200,
    height: 800,
  },
  {
    src: '/assets/images/hospital/nursing-team-1200.webp',
    alt: 'Three nurses in teal uniforms walking along a bright hospital corridor',
    caption: 'The nursing team in the east corridor',
    category: 'Hospital life',
    width: 1200,
    height: 800,
  },
  {
    src: '/assets/images/facilities/operating-theatre-1200.webp',
    alt: 'A modern operating theatre with teal drapes and surgical lights',
    caption: 'An operating theatre, prepared',
    category: 'Clinical spaces',
    width: 1200,
    height: 800,
  },
  {
    src: '/assets/images/facilities/imaging-suite-1200.webp',
    alt: 'An MRI suite with a white scanner and soft teal lighting',
    caption: 'The MRI suite',
    category: 'Clinical spaces',
    width: 1200,
    height: 800,
  },
  {
    src: '/assets/images/facilities/laboratory-1200.webp',
    alt: 'A clean hospital laboratory with analysers and sample racks',
    caption: 'Pathology and laboratory services',
    category: 'Clinical spaces',
    width: 1200,
    height: 800,
  },
  {
    src: '/assets/images/facilities/icu-1200.webp',
    alt: 'A calm intensive care room with a single bed and monitors',
    caption: 'A critical care room',
    category: 'Clinical spaces',
    width: 1200,
    height: 800,
  },
  {
    src: '/assets/images/facilities/maternity-suite-1200.webp',
    alt: 'A private maternity suite with soft sage textiles and a garden view',
    caption: 'A private maternity suite',
    category: 'Clinical spaces',
    width: 1200,
    height: 800,
  },
  {
    src: '/assets/images/facilities/rehabilitation-1200.webp',
    alt: 'A bright rehabilitation gym with parallel bars and large windows',
    caption: 'The rehabilitation gym',
    category: 'Clinical spaces',
    width: 1200,
    height: 800,
  },
  {
    src: '/assets/images/gallery/quiet-room-1200.webp',
    alt: 'A serene quiet room with sage armchairs and sheer curtains',
    caption: 'The family quiet room',
    category: 'Healing gardens',
    width: 1200,
    height: 800,
  },
  {
    src: '/assets/images/gallery/cafe-1200.webp',
    alt: 'A calm hospital cafe with pale wood tables and large windows',
    caption: 'The garden cafe',
    category: 'Hospital life',
    width: 1200,
    height: 800,
  },
  {
    src: '/assets/images/gallery/pharmacy-1200.webp',
    alt: 'A modern hospital pharmacy with pale oak shelving and soft teal accents',
    caption: 'The outpatient pharmacy',
    category: 'Clinical spaces',
    width: 1200,
    height: 800,
  },
];

export const leadership: LeadershipMember[] = [
  {
    doctorSlug: 'marcus-whitfield',
    role: 'Chief Medical Officer (illustrative)',
    note: 'Clinical governance, surgical services and medical workforce.',
  },
  {
    doctorSlug: 'adaeze-okonkwo',
    role: 'Director of Cardiac Services (illustrative)',
    note: 'Cardiovascular pathways, rehabilitation and quality improvement.',
  },
  {
    doctorSlug: 'priya-raman',
    role: 'Director of Cancer Services (illustrative)',
    note: 'Multidisciplinary cancer care and supportive services.',
  },
  {
    doctorSlug: 'amara-diallo',
    role: 'Lead for Patient Experience (illustrative)',
    note: 'Communication, care transitions and patient feedback.',
  },
];

export const contactDepartments: ContactDepartment[] = [
  { name: 'Appointments & patient support', extension: '2244', location: 'Main reception, Ground Floor' },
  { name: 'Cardiology', extension: '2201', location: 'Heart & Vascular Centre, Level 2' },
  { name: 'Neurology', extension: '2301', location: 'Neuroscience Centre, Level 3' },
  { name: 'Women’s health & maternity', extension: '2601', location: 'Women’s Centre, Level 1' },
  { name: 'Pediatrics', extension: '2501', location: 'Family Centre, Level 1' },
  { name: 'Cancer services', extension: '2701', location: 'Cancer Centre, Level 4' },
  { name: 'Diagnostic imaging', extension: '3901', location: 'Imaging Centre, Ground Floor' },
  { name: 'Billing & insurance', extension: '2288', location: 'Patient Services, Ground Floor' },
];

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Departments', to: '/departments', mega: 'departments' },
  { label: 'Doctors', to: '/doctors', mega: 'doctors' },
  { label: 'Services', to: '/services', mega: 'services' },
  { label: 'Patient Guide', to: '/patient-guide', mega: 'patient-guide' },
  { label: 'Health Library', to: '/health-library' },
  { label: 'Contact', to: '/contact' },
];

export const openingSummary = 'OPD Mon–Sat, 09:00–20:00 PKT';


export const feeGuide = [
  { service: 'General medicine consultation', fee: 'PKR 3,000–4,500' },
  { service: 'Specialist consultation', fee: 'PKR 4,000–7,500' },
  { service: 'Follow-up consultation', fee: 'PKR 2,500–5,000' },
  { service: 'Chest X-ray', fee: 'From PKR 1,800' },
  { service: 'Ultrasound scan', fee: 'From PKR 3,500' },
  { service: 'MRI scan', fee: 'From PKR 18,000' },
  { service: 'Basic laboratory panel', fee: 'From PKR 2,500' },
  { service: 'Preventive health screening', fee: 'Packages from PKR 18,500' },
  { service: 'Maternity package', fee: 'From PKR 185,000' },
  { service: 'Ambulance transfer (Islamabad)', fee: 'From PKR 3,500' },
];
