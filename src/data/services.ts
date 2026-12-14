import {
  Activity,
  Ambulance,
  Baby,
  HeartPulse,
  Pill,
  Scan,
  Scissors,
  ShieldCheck,
  Siren,
  TestTube,
} from 'lucide-react';
import type { Service } from '../types';

export const services: Service[] = [
  {
    slug: 'emergency-care',
    name: 'Emergency Care',
    category: 'Emergency',
    icon: Siren,
    tagline: 'Urgent help, every hour of every day.',
    shortDescription:
      'Rapid assessment for serious injury and sudden illness, with specialists and diagnostics available around the clock.',
    overview: [
      'The Emergency Department is for problems that need urgent assessment. On arrival, a clinician assesses how quickly you need care; patients are seen according to clinical urgency rather than arrival time.',
      'The team can stabilise serious conditions, arrange urgent imaging and laboratory tests, and coordinate admission or transfer when specialist care is needed. This website is a demonstration and does not provide real emergency care.',
    ],
    whoMayNeed: [
      'Chest pain, fainting or suspected stroke',
      'Severe breathing difficulty',
      'Major injury, heavy bleeding or burns',
      'Severe abdominal pain or persistent vomiting',
      'Sudden confusion, weakness or collapse',
      'Fever in a very young infant',
    ],
    facilities: [
      '24/7 emergency department',
      'Resuscitation bays',
      'Urgent imaging and laboratory access',
      'Observation and short-stay unit',
      'Dedicated ambulance bay',
    ],
    preparation: [
      'Call Rescue 1122 in Pakistan if you are seriously unwell; do not drive yourself.',
      'Bring a medication list, identification and any relevant medical records if available.',
      'Do not eat or drink if you may need urgent surgery or sedation.',
      'Tell the triage team about pregnancy, allergies and recent travel.',
      'Arrange someone to stay with you if you may need support getting home.',
    ],
    relatedDepartments: ['emergency-medicine', 'cardiology', 'neurology'],
    faqs: [
      {
        question: 'How does triage work?',
        answer:
          'A clinician assesses your symptoms, vital signs and risk. The most time-critical patients are seen first, even if they arrived later.',
      },
      {
        question: 'Can I book an emergency appointment online?',
        answer:
          'No. Emergency care is available without an appointment. Routine online booking is not appropriate for emergency symptoms.',
      },
      {
        question: 'What should I bring?',
        answer:
          'Bring identification, a medicine list and any relevant records. If you cannot, the clinical team will still assess you first.',
      },
    ],
    image: '/assets/images/departments/emergency-1200.webp',
    featured: true,
  },
  {
    slug: 'diagnostic-imaging',
    name: 'Diagnostic Imaging',
    category: 'Diagnostics',
    icon: Scan,
    tagline: 'Advanced imaging with clear, considered reporting.',
    shortDescription:
      'X-ray, ultrasound, CT, MRI, mammography and bone density scanning, supported by specialist radiologists.',
    overview: [
      'Diagnostic imaging helps answer specific clinical questions about bones, organs, blood vessels and soft tissue. Our imaging team works with your referring clinician to choose the right examination and to report it clearly.',
      'Some examinations require preparation, and some use contrast or low-dose radiation. The team explains the reason for the test, what it involves and what will happen with the result before you consent.',
    ],
    whoMayNeed: [
      'Suspected fracture or joint injury',
      'Persistent abdominal or pelvic symptoms',
      'Chest or lung concerns',
      'Neurological or spinal symptoms',
      'Breast screening or follow-up',
      'Bone density assessment',
    ],
    facilities: [
      'Digital X-ray rooms',
      'CT and MRI scanners',
      'Ultrasound suites',
      'Mammography and DEXA',
      'Specialist reporting workstation',
    ],
    preparation: [
      'Tell the team if you may be pregnant or are breastfeeding.',
      'Declare implants, pacemakers or metal fragments before MRI.',
      'Follow fasting instructions if contrast or sedation is planned.',
      'Bring previous imaging and reports if you have them.',
      'Arrange transport if you have been advised that you may not drive.',
    ],
    relatedDepartments: ['radiology-imaging', 'orthopedics', 'oncology'],
    faqs: [
      {
        question: 'Are scans safe?',
        answer:
          'Ultrasound and MRI do not use ionising radiation. X-ray and CT use low doses and are requested when the expected benefit outweighs the risk.',
      },
      {
        question: 'When will I get my results?',
        answer:
          'Urgent findings are communicated quickly to the clinical team. Routine reports are usually available within a few working days.',
      },
      {
        question: 'Do I need a referral?',
        answer:
          'Most imaging is requested by a clinician. Some screening examinations can be arranged directly; the team will confirm when you enquire.',
      },
    ],
    image: '/assets/images/facilities/imaging-suite-1200.webp',
    featured: true,
  },
  {
    slug: 'laboratory-testing',
    name: 'Laboratory Testing',
    category: 'Diagnostics',
    icon: TestTube,
    tagline: 'Reliable results that inform the next decision.',
    shortDescription:
      'Blood, urine and pathology testing with quality-controlled processes and timely reporting.',
    overview: [
      'The laboratory supports diagnosis, treatment monitoring and preventive care. Tests are requested for a specific clinical reason, and results are interpreted alongside your history rather than in isolation.',
      'Our team handles routine and urgent samples, with strict attention to sample integrity and turnaround times. Some tests need fasting, timing or repeat sampling, and you will receive instructions in advance.',
    ],
    whoMayNeed: [
      'Routine health screening',
      'Monitoring a long-term condition',
      'Investigating infection or inflammation',
      'Checking medication levels',
      'Pre-operative assessment',
      'Urgent diagnostic support',
    ],
    facilities: [
      'Automated analysers',
      'Microbiology and pathology access',
      'Urgent sample pathway',
      'Phlebotomy rooms',
      'Secure result reporting',
    ],
    preparation: [
      'Ask whether fasting is required for your specific test.',
      'Drink water unless you have been told to restrict fluids.',
      'Tell the phlebotomist if you feel faint during blood tests.',
      'Avoid strenuous exercise before some tests.',
      'Bring your request form and identification.',
    ],
    relatedDepartments: ['internal-medicine', 'endocrinology', 'nephrology'],
    faqs: [
      {
        question: 'Do I need to fast?',
        answer:
          'Only some tests require fasting. Check the instructions provided with your request; unnecessary fasting can be unpleasant and is not needed for most tests.',
      },
      {
        question: 'How long do results take?',
        answer:
          'Many routine results are available within 24 to 72 hours. Some specialised tests take longer, and urgent tests are prioritised.',
      },
      {
        question: 'Can I get my results directly?',
        answer:
          'Results are usually released to the requesting clinician, who can explain what they mean in context. In this demo, no real results are generated.',
      },
    ],
    image: '/assets/images/facilities/laboratory-1200.webp',
  },
  {
    slug: 'surgical-services',
    name: 'Surgical Services',
    category: 'Surgery',
    icon: Scissors,
    tagline: 'Planned surgery with recovery designed in.',
    shortDescription:
      'Elective and day-case surgery supported by pre-operative assessment, anaesthesia review and coordinated follow-up.',
    overview: [
      'Surgical care begins long before the operating theatre. Our team reviews your symptoms, imaging and general health, explains the alternatives and plans the procedure around your recovery needs.',
      'On the day, a consultant-led theatre team and anaesthetist work together. After surgery, ward and outpatient follow-up continue the plan, with clear instructions about wounds, medication and when to seek help.',
    ],
    whoMayNeed: [
      'Hernia or abdominal wall concerns',
      'Gallbladder symptoms',
      'Joint or soft-tissue procedures',
      'Colorectal conditions',
      'Benign skin lesions',
      'Post-operative wound review',
    ],
    facilities: [
      'Operating theatres',
      'Day surgery unit',
      'Pre-operative assessment clinic',
      'Recovery bay',
      'Dressing clinic',
    ],
    preparation: [
      'Follow fasting instructions exactly.',
      'Tell the team about blood-thinning medicines and allergies.',
      'Arrange transport and someone to stay with you for 24 hours if advised.',
      'Prepare your home environment for limited mobility.',
      'Bring loose clothing and any agreed equipment.',
    ],
    relatedDepartments: ['general-surgery', 'orthopedics', 'gynecology-obstetrics'],
    faqs: [
      {
        question: 'Will I stay overnight?',
        answer:
          'Many procedures are planned as day cases. Your surgeon will confirm whether an overnight stay is expected and why.',
      },
      {
        question: 'When can I return to work?',
        answer:
          'It depends on the procedure, your job and your recovery. The team will give guidance before discharge and adjust it at follow-up.',
      },
      {
        question: 'What if I feel unwell after surgery?',
        answer:
          'Contact the surgical team or your local urgent care service if you develop fever, worsening pain, heavy bleeding, breathing difficulty or persistent vomiting.',
      },
    ],
    image: '/assets/images/facilities/operating-theatre-1200.webp',
    featured: true,
  },
  {
    slug: 'intensive-care',
    name: 'Intensive Care',
    category: 'Care',
    icon: HeartPulse,
    tagline: 'Close monitoring when every detail matters.',
    shortDescription:
      'Specialist critical care for patients who need continuous monitoring, organ support and complex medical supervision.',
    overview: [
      'The intensive care unit cares for patients with critical illness who need continuous monitoring and specialist support. Care is delivered by a multidisciplinary team of intensivists, nurses, pharmacists, physiotherapists and allied health professionals.',
      'Families are part of the conversation. The team explains what is happening, what is uncertain and what the goals of care are, with regular updates agreed around the patient’s needs.',
    ],
    whoMayNeed: [
      'Severe respiratory failure',
      'Circulatory instability',
      'Post-major surgery monitoring',
      'Severe infection or sepsis',
      'Neurological deterioration',
      'Complex multi-organ support',
    ],
    facilities: [
      'Individual critical care rooms',
      'Advanced monitoring',
      'Respiratory support equipment',
      'Family consultation space',
      '24/7 specialist staffing',
    ],
    preparation: [
      'Bring a short medication and medical history if the patient is transferred in.',
      'Nominate one family contact for updates.',
      'Keep phones answered for calls from the unit.',
      'Ask about visiting arrangements before travelling.',
      'Do not bring strong scents or large belongings into the unit.',
    ],
    relatedDepartments: ['emergency-medicine', 'pulmonology', 'cardiology'],
    faqs: [
      {
        question: 'Can family visit?',
        answer:
          'Visiting is arranged around the patient’s condition and unit activity. The team will agree a plan with the nominated family contact.',
      },
      {
        question: 'Who is in charge of care?',
        answer:
          'A consultant intensivist leads the medical plan, supported by a named nursing team and specialist consultants as needed.',
      },
      {
        question: 'Why does the patient seem different?',
        answer:
          'Critical illness, sedation, pain, sleep disruption and the environment can all affect orientation and communication. Ask the team to explain what you are seeing.',
      },
    ],
    image: '/assets/images/facilities/icu-1200.webp',
  },
  {
    slug: 'preventive-health-screening',
    name: 'Preventive Health Screening',
    category: 'Diagnostics',
    icon: ShieldCheck,
    tagline: 'A clear picture of your health, before symptoms appear.',
    shortDescription:
      'Structured health assessments focused on cardiovascular risk, metabolic health and age-appropriate screening.',
    overview: [
      'Preventive screening is an opportunity to review risk factors and discuss which tests are genuinely useful. A screening package should be tailored to your age, history and family background, not simply sold as a fixed bundle.',
      'Our team combines a health questionnaire, measurements, selected laboratory tests and a clinician review. The conversation afterwards is the most important part: what matters, what can change and what can be monitored.',
    ],
    whoMayNeed: [
      'Adults due for a routine health review',
      'Family history of heart disease or diabetes',
      'Blood pressure or cholesterol concerns',
      'Lifestyle risk factors',
      'Age-appropriate cancer screening discussion',
      'Pre-travel or pre-employment health checks',
    ],
    facilities: [
      'Private screening rooms',
      'Laboratory access',
      'ECG and physiological measurements',
      'Clinician review',
      'Written health summary',
    ],
    preparation: [
      'Fast for the agreed period if blood tests require it.',
      'Bring a list of medicines, supplements and allergies.',
      'Record your family history where possible.',
      'Avoid alcohol and strenuous exercise for 24 hours before some tests.',
      'Prepare questions you want to discuss.',
    ],
    relatedDepartments: ['internal-medicine', 'cardiology', 'endocrinology'],
    faqs: [
      {
        question: 'How often should I have a health check?',
        answer:
          'There is no single schedule for everyone. Your clinician can advise based on age, risk factors and previous results.',
      },
      {
        question: 'Will screening find everything?',
        answer:
          'No. Screening looks for specific conditions in people who may not have symptoms. It cannot rule out every possible health problem and may lead to further tests.',
      },
      {
        question: 'What happens after the results?',
        answer:
          'A clinician reviews the results with you, explains their significance and agrees any next steps. Some findings may need monitoring rather than immediate treatment.',
      },
    ],
    image: '/assets/images/health-library/preventive-care-1200.webp',
    featured: true,
  },
  {
    slug: 'maternity-care',
    name: 'Maternity Care',
    category: 'Care',
    icon: Baby,
    tagline: 'Continuity and calm through pregnancy and beyond.',
    shortDescription:
      'Midwife-led antenatal care with consultant oversight, private birthing rooms and postnatal support.',
    overview: [
      'Maternity care is a partnership between the pregnant person, their family and the clinical team. Our midwife-led model includes named consultant oversight and access to imaging, screening and specialist review when needed.',
      'The service covers antenatal appointments, birth planning, postnatal recovery and feeding support. Every plan is reviewed as pregnancy progresses, with room for preferences and changing needs.',
    ],
    whoMayNeed: [
      'Routine pregnancy care',
      'First pregnancy or subsequent pregnancy',
      'Pregnancy with medical complexity',
      'Antenatal screening and scans',
      'Postnatal recovery support',
      'Feeding and newborn care questions',
    ],
    facilities: [
      'Private antenatal rooms',
      'Birthing suites',
      'Ultrasound suite',
      'Postnatal rooms',
      'Newborn support room',
    ],
    preparation: [
      'Register the pregnancy early where possible.',
      'Bring previous pregnancy records and screening results.',
      'Agree who will attend appointments and the birth.',
      'Prepare a hospital bag from around 36 weeks.',
      'Know when to call Rescue 1122 and what to tell the operator.',
    ],
    relatedDepartments: ['gynecology-obstetrics', 'pediatrics', 'radiology-imaging'],
    faqs: [
      {
        question: 'Can I have a birth partner present?',
        answer:
          'In this illustration, one birth partner is accommodated. Real services may vary by stage of labour and clinical circumstances.',
      },
      {
        question: 'When should I call the maternity unit?',
        answer:
          'Call for reduced fetal movement, bleeding, severe abdominal pain, waters breaking early, regular painful contractions or if you feel seriously unwell.',
      },
      {
        question: 'Is postnatal support included?',
        answer:
          'The service includes a postnatal review and feeding support, with referral to specialist care when needed. This demo does not provide real clinical follow-up.',
      },
    ],
    image: '/assets/images/facilities/maternity-suite-1200.webp',
  },
  {
    slug: 'rehabilitation',
    name: 'Rehabilitation',
    category: 'Care',
    icon: Activity,
    tagline: 'Rebuilding strength, movement and confidence.',
    shortDescription:
      'Physiotherapy, occupational therapy and cardiac or pulmonary rehabilitation tailored to individual goals.',
    overview: [
      'Rehabilitation helps you recover function after injury, surgery or illness. The team starts with what you want to achieve, then builds a programme around movement, strength, breathing and confidence.',
      'Our physiotherapists and occupational therapists work with medical and surgical teams. Progress is reviewed regularly, and the programme adapts as your capacity changes.',
    ],
    whoMayNeed: [
      'Recovery after joint replacement',
      'Cardiac rehabilitation',
      'Pulmonary rehabilitation',
      'Stroke rehabilitation',
      'Balance and mobility concerns',
      'Return to sport or work',
    ],
    facilities: [
      'Rehabilitation gym',
      'Parallel bars and mobility equipment',
      'Physiotherapy rooms',
      'Cardiac and pulmonary rehab space',
      'Occupational therapy kitchen',
    ],
    preparation: [
      'Wear comfortable clothing and supportive shoes.',
      'Bring a current medicine list.',
      'Have a light snack if you are prone to low blood sugar.',
      'Tell the team about pain, dizziness or new symptoms.',
      'Set a realistic goal for the next few weeks.',
    ],
    relatedDepartments: ['orthopedics', 'neurology', 'pulmonology'],
    faqs: [
      {
        question: 'Do I need a referral?',
        answer:
          'Some programmes accept direct requests; others require a medical referral. The team will confirm after a short assessment.',
      },
      {
        question: 'How long does rehabilitation take?',
        answer:
          'It varies widely depending on your condition and goals. Your programme will be reviewed at agreed intervals.',
      },
      {
        question: 'What if activity makes my symptoms worse?',
        answer:
          'Tell the team. Some soreness is expected, but new or worsening symptoms may need a change in the programme or a medical review.',
      },
    ],
    image: '/assets/images/facilities/rehabilitation-1200.webp',
  },
  {
    slug: 'pharmacy-information',
    name: 'Pharmacy Information',
    category: 'Support',
    icon: Pill,
    tagline: 'Clear answers about medicines and how to take them safely.',
    shortDescription:
      'Medication review, counselling and practical guidance for inpatients and outpatients.',
    overview: [
      'Medicines are a routine part of care, but they can be confusing. Our pharmacy team supports safe prescribing, reviews interactions and helps patients understand what each medicine is for and how to take it.',
      'This page is informational. The demonstration pharmacy does not dispense medicines or provide individual clinical advice. Never start, stop or change a medicine without speaking to a qualified clinician.',
    ],
    whoMayNeed: [
      'Questions about a new medicine',
      'Multiple medicines and possible interactions',
      'Side effects or adherence concerns',
      'Medicine advice after discharge',
      'Travel medicine questions',
      'Safe disposal of unused medicines',
    ],
    facilities: [
      'Outpatient pharmacy',
      'Medication review service',
      'Private counselling room',
      'Inpatient dispensing',
      'Secure medicine storage',
    ],
    preparation: [
      'Bring all medicines or a complete list, including supplements.',
      'Note the dose, frequency and timing of each medicine.',
      'Write down side effects or missed doses.',
      'Ask about food, alcohol and driving interactions.',
      'Do not share prescription medicines with others.',
    ],
    relatedDepartments: ['internal-medicine', 'cardiology', 'endocrinology'],
    faqs: [
      {
        question: 'Can I get a repeat prescription here?',
        answer:
          'This is a demonstration website and no prescriptions are issued. In a real service, repeat prescriptions follow the prescriber’s process.',
      },
      {
        question: 'What should I do if I miss a dose?',
        answer:
          'Follow the advice on your medicine label or ask a pharmacist. Do not double up unless specifically instructed.',
      },
      {
        question: 'Can I dispose of old medicines here?',
        answer:
          'Many pharmacies offer safe disposal. Do not flush medicines down the toilet unless the label advises it.',
      },
    ],
    image: '/assets/images/gallery/pharmacy-1200.webp',
  },
  {
    slug: 'ambulance-information',
    name: 'Ambulance Information',
    category: 'Emergency',
    icon: Ambulance,
    tagline: 'The right help, as quickly as possible.',
    shortDescription:
      'Information on when to call Rescue 1122 and what to expect when an ambulance arrives.',
    overview: [
      'Ambulance services are for serious or time-critical emergencies. If someone is unconscious, not breathing normally, bleeding heavily, has severe chest pain or signs of stroke, call Rescue 1122 (1122) immediately.',
      'This page is illustrative and does not dispatch an ambulance. The hospital’s emergency department is available 24/7 in this fiction, but real emergency numbers vary by country and region.',
    ],
    whoMayNeed: [
      'Severe chest pain or suspected stroke',
      'Difficulty breathing or choking',
      'Major trauma or heavy bleeding',
      'Sudden collapse or unconsciousness',
      'Severe allergic reaction',
      'A seriously unwell infant or child',
    ],
    facilities: [
      'Dedicated ambulance bay',
      '24/7 emergency reception',
      'Resuscitation bays',
      'Urgent imaging access',
      'Secure handover area',
    ],
    preparation: [
      'Give a clear address and a landmark if possible.',
      'Describe the person’s condition and whether they are breathing.',
      'Follow the dispatcher’s instructions until help arrives.',
      'Unlock the door and clear a path if it is safe.',
      'Gather medicines and identification if you can do so safely.',
    ],
    relatedDepartments: ['emergency-medicine', 'cardiology', 'neurology'],
    faqs: [
      {
        question: 'Should I drive someone to hospital instead?',
        answer:
          'If the person is seriously unwell, call an ambulance. Driving can delay care and puts you and others at risk.',
      },
      {
        question: 'What if I am not sure it is an emergency?',
        answer:
          'If you are worried, call your local health advice line or emergency number and describe the situation. It is better to ask than to wait when someone is deteriorating.',
      },
      {
        question: 'Can I request a specific hospital?',
        answer:
          'This depends on local protocols, capacity and the person’s clinical needs. The ambulance team will explain the destination decision.',
      },
    ],
    image: '/assets/images/departments/emergency-1200.webp',
  },
];

export const getService = (slug: string) => services.find((service) => service.slug === slug);

export const featuredServices = services.filter((service) => service.featured);

export const getRelatedServices = (slug: string, limit = 3) =>
  services.filter((service) => service.slug !== slug).slice(0, limit);
