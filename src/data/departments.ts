import {
  Activity,
  Baby,
  Bone,
  Brain,
  CircleDot,
  Droplet,
  Droplets,
  Ear,
  Eye,
  Flower2,
  HandHeart,
  HeartPulse,
  Ribbon,
  Scan,
  Scissors,
  Siren,
  Sparkles,
  Stethoscope,
  Soup,
  Wind,
} from 'lucide-react';
import type { Department, DepartmentCategory } from '../types';

const img = (name: string) => `/assets/images/departments/${name}-1200.webp`;

export const departments: Department[] = [
  {
    slug: 'cardiology',
    name: 'Cardiology',
    category: 'Heart & Lung',
    icon: HeartPulse,
    tagline: 'Specialist heart care, from first assessment to long-term recovery.',
    shortDescription:
      'Consultant-led assessment, diagnostics and ongoing care for heart rhythm, blood pressure, valve and coronary conditions.',
    intro: [
      'The Department of Cardiology brings together consultant cardiologists, cardiac physiologists and specialist nurses to assess and support people with heart and circulation concerns. Care begins with a careful conversation about your symptoms, history and priorities.',
      'Our cardiac team works alongside imaging, emergency and rehabilitation services so that a diagnosis is followed by a clear, coordinated plan. Every pathway is explained in plain language, with time for questions.',
    ],
    conditions: [
      'Chest pain and breathlessness',
      'High blood pressure',
      'Heart rhythm concerns',
      'Heart failure',
      'Valve disease',
      'High cholesterol and cardiovascular risk',
    ],
    treatments: [
      'Cardiology consultation and risk review',
      'ECG, echocardiography and rhythm monitoring',
      'Cardiac stress assessment',
      'Heart failure and hypertension clinics',
      'Cardiac rehabilitation planning',
      'Referral for catheter-based or surgical procedures where appropriate',
    ],
    diagnostics: [
      'Resting and ambulatory ECG',
      'Echocardiography',
      'Cardiac stress testing',
      'Holter and event monitoring',
    ],
    facilities: [
      'Cardiac diagnostics suite',
      'Monitored inpatient beds',
      'Heart failure clinic',
      'Cardiac rehabilitation gym',
    ],
    faqs: [
      {
        question: 'Do I need a referral to see a cardiologist?',
        answer:
          'You can request an appointment directly in this demonstration. In real clinical practice, some insurance plans require a referral from your primary care clinician, so it is worth checking your own arrangements.',
      },
      {
        question: 'What should I bring to my first appointment?',
        answer:
          'Bring a list of your current medicines, any recent test results and notes about when your symptoms occur. If you use a home blood pressure monitor, bring a record of recent readings.',
      },
      {
        question: 'Is the cardiac rehabilitation programme suitable for everyone?',
        answer:
          'Cardiac rehabilitation is tailored after assessment. Eligibility and the format of the programme depend on your condition, goals and clinical clearance.',
      },
    ],
    image: img('cardiology'),
    featured: true,
    location: 'Heart & Vascular Centre, Level 2',
    phoneExtension: '2201',
  },
  {
    slug: 'neurology',
    name: 'Neurology',
    category: 'Brain & Nerves',
    icon: Brain,
    tagline: 'Careful diagnosis and support for conditions affecting the brain and nervous system.',
    shortDescription:
      'Assessment and management for headaches, seizures, movement disorders, nerve pain and memory concerns.',
    intro: [
      'Our neurology service offers a calm, structured assessment for symptoms that affect the brain, spinal cord, nerves and muscles. Consultants take a detailed history and use targeted testing to build a clear picture.',
      'Neurological symptoms can be worrying and sometimes complex. We explain what is known, what is still uncertain and what the next step should be. Rehabilitation and specialist nursing input are included where they can help.',
    ],
    conditions: [
      'Migraine and persistent headache',
      'Epilepsy and seizure disorders',
      'Stroke and transient ischaemic attack follow-up',
      'Parkinsonism and movement disorders',
      'Peripheral neuropathy',
      'Memory concerns and cognitive change',
    ],
    treatments: [
      'Neurology consultation and diagnostic planning',
      'Headache and migraine management',
      'Epilepsy medication review',
      'Stroke prevention and rehabilitation planning',
      'Movement disorder review',
      'Nerve and muscle assessment',
    ],
    diagnostics: [
      'EEG and ambulatory EEG',
      'Nerve conduction studies',
      'MRI and CT referral',
      'Cognitive screening',
    ],
    facilities: [
      'Neurodiagnostic suite',
      'Quiet consultation rooms',
      'Stroke rehabilitation pathway',
      'Specialist nurse clinic',
    ],
    faqs: [
      {
        question: 'Will I need a brain scan?',
        answer:
          'Not every neurological symptom needs imaging. Your consultant will recommend a scan only when it is likely to change the diagnosis or the plan, and will explain why.',
      },
      {
        question: 'How long does a first neurology appointment take?',
        answer:
          'A first appointment is usually planned for 45 minutes to allow a full history and examination. Some tests may be arranged for a separate visit.',
      },
      {
        question: 'Can I be seen for a second opinion?',
        answer:
          'Yes. A second-opinion appointment can review your existing notes, test results and current plan. Please bring copies of relevant records if you have them.',
      },
    ],
    image: img('neurology'),
    featured: true,
    location: 'Neuroscience Centre, Level 3',
    phoneExtension: '2301',
  },
  {
    slug: 'orthopedics',
    name: 'Orthopedics',
    category: 'Bones & Joints',
    icon: Bone,
    tagline: 'Helping you move with confidence again.',
    shortDescription:
      'Assessment and treatment for joint, muscle, spine and sports injuries, with rehabilitation built into the plan.',
    intro: [
      'The orthopedics team cares for people with bone, joint and soft-tissue concerns, from a sudden sports injury to long-standing hip or knee pain. The first step is an accurate diagnosis and an honest conversation about non-surgical and surgical options.',
      'We work closely with physiotherapy and pain services. The aim is not simply to treat an image on a scan, but to help you return to the activities that matter to you, safely and at a realistic pace.',
    ],
    conditions: [
      'Knee and hip osteoarthritis',
      'Sports injuries and ligament tears',
      'Back and neck pain',
      'Fractures and post-injury care',
      'Shoulder impingement and rotator cuff pain',
      'Osteoporosis and bone health',
    ],
    treatments: [
      'Orthopedic assessment and imaging review',
      'Joint injection and bracing',
      'Arthroscopy and joint replacement assessment',
      'Fracture follow-up',
      'Physiotherapy-led rehabilitation',
      'Bone health and falls prevention',
    ],
    diagnostics: [
      'Digital X-ray',
      'Musculoskeletal ultrasound',
      'MRI and CT referral',
      'Bone density scanning',
    ],
    facilities: [
      'Orthopedic clinic',
      'Cast and procedure room',
      'Rehabilitation gym',
      'Bone health service',
    ],
    faqs: [
      {
        question: 'Do all joint problems need surgery?',
        answer:
          'No. Many improve with activity modification, physiotherapy, medication or injections. Surgery is considered when symptoms remain significant and the likely benefit justifies the risks.',
      },
      {
        question: 'How soon can I be active after a joint replacement?',
        answer:
          'Mobilisation usually begins quickly with a physiotherapy plan, but recovery times vary. Your surgeon and physiotherapist will set milestones for your situation.',
      },
      {
        question: 'Can I bring my own scans?',
        answer:
          'Yes. Bring any imaging discs or reports you already have. The team may still request new imaging if the existing images are not recent or complete enough.',
      },
    ],
    image: img('orthopedics'),
    featured: true,
    location: 'Musculoskeletal Centre, Level 2',
    phoneExtension: '2401',
  },
  {
    slug: 'pediatrics',
    name: 'Pediatrics',
    category: 'Women & Children',
    icon: Baby,
    tagline: 'Gentle, family-centred care for babies, children and young people.',
    shortDescription:
      'Routine checks, urgent childhood illness, asthma, allergies and developmental support in a child-friendly setting.',
    intro: [
      'Our pediatric team looks after children from birth to young adulthood, with an approach that includes parents and carers at every step. Appointments are unhurried, and children are given time to feel comfortable.',
      'From newborn follow-up to school-age asthma and adolescent health, we offer assessment, treatment and clear guidance. When a child needs specialist input, the team coordinates the next step rather than leaving families to navigate it alone.',
    ],
    conditions: [
      'Fever and common childhood infections',
      'Asthma and recurrent wheeze',
      'Allergies and eczema',
      'Growth and feeding concerns',
      'Newborn jaundice and follow-up',
      'Developmental and behavioural questions',
    ],
    treatments: [
      'Well-child checks and development review',
      'Vaccination advice',
      'Asthma and allergy care',
      'Newborn feeding support',
      'Parent and carer education',
      'Referral to specialist pediatric services',
    ],
    diagnostics: [
      'Pediatric blood tests',
      'Allergy testing',
      'Lung function testing for older children',
      'Hearing and vision screening',
    ],
    facilities: [
      'Child-friendly consulting rooms',
      'Separate waiting area',
      'Play and distraction space',
      'Newborn support room',
    ],
    faqs: [
      {
        question: 'When should a child be seen urgently?',
        answer:
          'Seek urgent help for difficulty breathing, unusual drowsiness, a rash that does not fade under pressure, dehydration, or a fever in a very young infant. In a real emergency, contact Rescue 1122 in Pakistan.',
      },
      {
        question: 'Can both parents attend an appointment?',
        answer:
          'Yes, both parents or carers are welcome. Please let the team know in advance if more than two adults will attend so seating can be arranged.',
      },
      {
        question: 'Do you see adolescents on their own?',
        answer:
          'Older children may have part of the appointment on their own, with agreed confidentiality. Parents or carers remain involved in decisions unless there are safeguarding concerns.',
      },
    ],
    image: img('pediatrics'),
    featured: true,
    location: 'Family Centre, Level 1',
    phoneExtension: '2501',
  },
  {
    slug: 'gynecology-obstetrics',
    name: 'Gynecology & Obstetrics',
    category: 'Women & Children',
    icon: Flower2,
    tagline: 'Expert care through every stage of women’s health.',
    shortDescription:
      'Pregnancy care, menstrual and hormonal health, menopause support and gynecological assessment in a private, respectful setting.',
    intro: [
      'Our women’s health team provides care across adolescence, pregnancy, midlife and beyond. Appointments are private and unhurried, with consent and choice central to every conversation.',
      'Obstetric care is midwife-led with consultant support, while gynecology services cover menstrual concerns, pelvic pain, contraception, menopause and gynecological procedures. We explain options clearly and never rush a decision.',
    ],
    conditions: [
      'Pregnancy and antenatal concerns',
      'Irregular or painful periods',
      'Polycystic ovary syndrome and hormonal concerns',
      'Endometriosis and pelvic pain',
      'Menopause symptoms',
      'Cervical screening follow-up',
    ],
    treatments: [
      'Antenatal and postnatal care',
      'Pelvic ultrasound and pregnancy scans',
      'Contraception and menopause counselling',
      'Endometriosis assessment',
      'Minimally invasive gynecological procedures',
      'Fertility advice and referral',
    ],
    diagnostics: [
      'Pelvic and transvaginal ultrasound',
      'Antenatal monitoring',
      'Cervical screening and colposcopy',
      'Hormone and blood tests',
    ],
    facilities: [
      'Private antenatal rooms',
      'Maternity suite',
      'Ultrasound suite',
      'Postnatal support rooms',
    ],
    faqs: [
      {
        question: 'Can I choose who attends my antenatal appointments?',
        answer:
          'Yes. You are welcome to bring one support person to scans and consultations. Some specialist appointments may need to be conducted privately for clinical reasons.',
      },
      {
        question: 'Do you offer continuity of care in pregnancy?',
        answer:
          'The model is midwife-led with named consultant oversight. In this demonstration, continuity is illustrative; a real service would confirm its staffing model in advance.',
      },
      {
        question: 'Is menopause care available without a referral?',
        answer:
          'You can request a menopause appointment directly in this demo. A real clinic may ask for a summary of your history and recent screening results.',
      },
    ],
    image: img('gynecology'),
    featured: true,
    location: 'Women’s Centre, Level 1',
    phoneExtension: '2601',
  },
  {
    slug: 'oncology',
    name: 'Oncology',
    category: 'Cancer Care',
    icon: Ribbon,
    tagline: 'Specialist cancer care with time, clarity and support.',
    shortDescription:
      'Assessment, treatment planning and supportive care for adults affected by cancer, delivered by a multidisciplinary team.',
    intro: [
      'A cancer diagnosis brings many questions. Our oncology team offers a calm setting for assessment, treatment planning and ongoing support, with one coordinator helping to connect the different parts of care.',
      'Complex cases are reviewed by a multidisciplinary team that may include medical and surgical oncology, radiology, pathology, nursing and supportive care. Recommendations are discussed with you, including the uncertainties and the choices.',
    ],
    conditions: [
      'Breast cancer assessment and follow-up',
      'Colorectal cancer',
      'Lung cancer',
      'Prostate and urological cancers',
      'Treatment side-effect management',
      'Survivorship and rehabilitation',
    ],
    treatments: [
      'Medical oncology consultation',
      'Systemic therapy and infusion support',
      'Surgical oncology review',
      'Radiation oncology referral',
      'Palliative and supportive care',
      'Survivorship planning',
    ],
    diagnostics: [
      'Imaging review and biopsy coordination',
      'Pathology review',
      'Multidisciplinary tumor board',
      'Genetic and risk assessment',
    ],
    facilities: [
      'Day infusion suite',
      'Private consultation rooms',
      'Multidisciplinary review suite',
      'Supportive care space',
    ],
    faqs: [
      {
        question: 'Will I see the same doctor at every visit?',
        answer:
          'You are allocated a lead consultant, but other specialists may join your care for specific decisions. The team communicates internally so you do not have to repeat the same story.',
      },
      {
        question: 'Can I bring someone to my appointment?',
        answer:
          'Yes. One support person is welcome at consultations. For treatment areas, the clinical team will confirm what is possible on the day.',
      },
      {
        question: 'Is supportive care available alongside treatment?',
        answer:
          'Yes. Supportive care can help with symptoms, nutrition, fatigue and emotional wellbeing at any stage of treatment.',
      },
    ],
    image: img('oncology'),
    featured: true,
    location: 'Cancer Centre, Level 4',
    phoneExtension: '2701',
  },
  {
    slug: 'dermatology',
    name: 'Dermatology',
    category: 'Skin, Eye & ENT',
    icon: Sparkles,
    tagline: 'Evidence-led care for skin, hair and nails.',
    shortDescription:
      'Assessment of rashes, acne, eczema, psoriasis, hair loss and skin lesions, with clear treatment plans.',
    intro: [
      'Dermatology concerns can affect comfort, confidence and sleep. Our specialists assess the skin, hair and nails as a whole, taking time to understand triggers and previous treatments.',
      'We focus on practical, evidence-informed care. Where a lesion needs closer inspection, the team explains the procedure and what the result will mean. Cosmetic treatments are outside the scope of this demonstration service.',
    ],
    conditions: [
      'Acne and rosacea',
      'Eczema and contact dermatitis',
      'Psoriasis',
      'Hair loss and scalp concerns',
      'Suspicious skin lesions',
      'Skin allergies and urticaria',
    ],
    treatments: [
      'Dermatology consultation',
      'Topical and systemic treatment planning',
      'Skin lesion assessment and biopsy',
      'Patch testing',
      'Phototherapy review',
      'Hair and scalp assessment',
    ],
    diagnostics: [
      'Dermatoscopy',
      'Skin biopsy',
      'Patch testing',
      'Allergy and blood screening',
    ],
    facilities: [
      'Minor procedure room',
      'Dermatoscopy suite',
      'Phototherapy area',
      'Private consultation rooms',
    ],
    faqs: [
      {
        question: 'Should I stop my skin treatment before an appointment?',
        answer:
          'Keep using your treatment unless you have been told otherwise. Bring the products or a list of them so the specialist can see what has already been tried.',
      },
      {
        question: 'How are skin lesions assessed?',
        answer:
          'The specialist examines the lesion with a dermatoscope and asks about changes over time. If needed, a small biopsy can be arranged to confirm the diagnosis.',
      },
      {
        question: 'Do you offer cosmetic dermatology?',
        answer:
          'No. This demonstration focuses on medical dermatology. Cosmetic treatments are not part of the service.',
      },
    ],
    image: img('dermatology'),
    featured: true,
    location: 'Skin & Sensory Centre, Level 2',
    phoneExtension: '2801',
  },
  {
    slug: 'gastroenterology',
    name: 'Gastroenterology',
    category: 'Digestive & Renal',
    icon: Soup,
    tagline: 'Digestive care that starts with listening.',
    shortDescription:
      'Assessment and treatment for reflux, irritable bowel syndrome, inflammatory bowel disease and liver concerns.',
    intro: [
      'Digestive symptoms are common and often interconnected with food, stress, sleep and medication. Our gastroenterology team takes a careful history before arranging tests, so investigations are targeted rather than routine.',
      'We provide endoscopy, inflammatory bowel disease follow-up, liver assessment and nutrition support. The team explains what a test can and cannot tell you, and works with you on a plan that fits daily life.',
    ],
    conditions: [
      'Acid reflux and indigestion',
      'Irritable bowel syndrome',
      'Inflammatory bowel disease',
      'Coeliac disease and food intolerance',
      'Liver function concerns',
      'Gallstones and biliary symptoms',
    ],
    treatments: [
      'Gastroenterology consultation',
      'Endoscopy and colonoscopy',
      'IBD and liver clinics',
      'Nutrition and dietetic support',
      'Medication review',
      'Referral for specialist procedures',
    ],
    diagnostics: [
      'Upper endoscopy',
      'Colonoscopy',
      'Liver and abdominal ultrasound',
      'Stool and blood testing',
    ],
    facilities: [
      'Endoscopy suite',
      'Recovery bay',
      'Liver clinic',
      'Dietetics consulting room',
    ],
    faqs: [
      {
        question: 'How should I prepare for an endoscopy?',
        answer:
          'Preparation depends on the type of procedure. You will receive written instructions about fasting, medication and transport. Do not change your medicines without advice.',
      },
      {
        question: 'Is a colonoscopy painful?',
        answer:
          'Sedation and pain relief are offered for many patients. The team will discuss the options and what to expect before you consent.',
      },
      {
        question: 'Can diet alone manage IBS?',
        answer:
          'Diet can help some people, but the right approach varies. A dietitian can guide structured changes and help avoid unnecessary restriction.',
      },
    ],
    image: img('gastroenterology'),
    featured: true,
    location: 'Digestive Centre, Level 3',
    phoneExtension: '2901',
  },
  {
    slug: 'urology',
    name: 'Urology',
    category: 'Digestive & Renal',
    icon: Droplet,
    tagline: 'Discreet, practical care for urinary and prostate health.',
    shortDescription:
      'Assessment for urinary symptoms, kidney stones, prostate concerns and men’s health in a private setting.',
    intro: [
      'Urology concerns can feel difficult to discuss. Our team aims to make appointments straightforward and respectful, with clear explanations of what each test involves.',
      'We assess urinary symptoms, kidney stones, prostate health and male reproductive concerns, offering conservative management first where appropriate and specialist procedures when they are likely to help.',
    ],
    conditions: [
      'Urinary tract infections',
      'Kidney stones',
      'Prostate enlargement and PSA concerns',
      'Bladder control and overactive bladder',
      'Blood in urine',
      'Male sexual and reproductive health',
    ],
    treatments: [
      'Urology consultation',
      'Stone prevention and management',
      'Prostate assessment',
      'Bladder training and continence support',
      'Minor urological procedures',
      'Vasectomy counselling',
    ],
    diagnostics: [
      'Urinalysis and urine culture',
      'Kidney and bladder ultrasound',
      'Uroflow testing',
      'Cystoscopy',
    ],
    facilities: [
      'Urology clinic',
      'Procedure room',
      'Uroflow and bladder assessment suite',
      'Private consultation rooms',
    ],
    faqs: [
      {
        question: 'Is blood in urine always serious?',
        answer:
          'Not always, but it should be assessed. Visible blood in the urine needs medical review, even if it clears on its own.',
      },
      {
        question: 'Can kidney stones be prevented?',
        answer:
          'Some stones can be reduced with hydration and dietary changes, and sometimes medication. The right approach depends on the stone type and your history.',
      },
      {
        question: 'Will a prostate examination be needed?',
        answer:
          'It may be recommended after a conversation about your symptoms and test results. You can ask questions and decline any part of the examination.',
      },
    ],
    image: undefined,
    location: 'Urology Clinic, Level 2',
    phoneExtension: '3001',
  },
  {
    slug: 'ophthalmology',
    name: 'Ophthalmology',
    category: 'Skin, Eye & ENT',
    icon: Eye,
    tagline: 'Protecting sight with precise, patient-centred eye care.',
    shortDescription:
      'Comprehensive eye examinations and care for cataracts, glaucoma, retinal concerns and dry eye.',
    intro: [
      'Our eye service combines thorough examination with modern imaging to understand changes in vision. Appointments include time to discuss what the results mean for daily life, driving and work.',
      'We support people with gradual vision change as well as sudden concerns. Where a procedure is an option, the team explains the likely benefits, limits and recovery in plain terms.',
    ],
    conditions: [
      'Blurred vision and refractive change',
      'Cataracts',
      'Glaucoma monitoring',
      'Age-related macular degeneration',
      'Diabetic eye disease',
      'Dry eye and eye irritation',
    ],
    treatments: [
      'Comprehensive eye examination',
      'Cataract surgery assessment',
      'Glaucoma monitoring and treatment',
      'Retinal injection referral',
      'Dry eye management',
      'Children’s vision assessment',
    ],
    diagnostics: [
      'Visual acuity and refraction',
      'Optical coherence tomography',
      'Visual field testing',
      'Fundus photography',
    ],
    facilities: [
      'Eye clinic',
      'Ophthalmic imaging room',
      'Minor procedure room',
      'Low-vision support',
    ],
    faqs: [
      {
        question: 'Do I need to stop driving after eye drops?',
        answer:
          'Dilating drops can blur vision and increase light sensitivity for a few hours. It is safest to arrange transport or avoid driving until your vision feels normal again.',
      },
      {
        question: 'How often should glaucoma be monitored?',
        answer:
          'Monitoring intervals depend on your pressures, scans, visual field results and risk factors. Your ophthalmologist will set a review schedule for you.',
      },
      {
        question: 'Can children be seen in the eye clinic?',
        answer:
          'Yes, children can be assessed for vision, squint and other concerns. Let the team know the child’s age when booking so the appointment can be planned appropriately.',
      },
    ],
    image: undefined,
    location: 'Eye Clinic, Level 1',
    phoneExtension: '3101',
  },
  {
    slug: 'ent',
    name: 'Ear, Nose & Throat (ENT)',
    category: 'Skin, Eye & ENT',
    icon: Ear,
    tagline: 'Clearer hearing, breathing and balance.',
    shortDescription:
      'Assessment for hearing, sinus, throat, voice, snoring and balance concerns across all ages.',
    intro: [
      'ENT symptoms can affect communication, sleep and confidence. Our service assesses the ears, nose, throat and related structures with a focused examination and, where needed, audiology or imaging.',
      'We offer medical and surgical options, but not every problem needs an operation. Your specialist will explain what is likely to improve with time, what can be treated, and what should be monitored.',
    ],
    conditions: [
      'Hearing loss and tinnitus',
      'Sinusitis and nasal blockage',
      'Tonsillitis and throat symptoms',
      'Snoring and sleep concerns',
      'Vertigo and balance issues',
      'Voice changes',
    ],
    treatments: [
      'ENT consultation and examination',
      'Hearing assessment',
      'Sinus and allergy management',
      'Tonsil and adenoid assessment',
      'Balance clinic',
      'Sleep and snoring assessment',
    ],
    diagnostics: [
      'Audiometry',
      'Tympanometry',
      'Nasal endoscopy',
      'CT imaging referral',
    ],
    facilities: [
      'Audiology booth',
      'ENT procedure room',
      'Children’s ENT clinic',
      'Balance assessment room',
    ],
    faqs: [
      {
        question: 'When should hearing loss be checked?',
        answer:
          'If hearing change affects conversation, work or safety, it is worth having it assessed. Sudden hearing loss needs urgent medical review.',
      },
      {
        question: 'Can sinus problems be treated without surgery?',
        answer:
          'Many improve with sprays, rinses, allergy control or medication. Surgery is considered when symptoms persist despite a good trial of medical treatment.',
      },
      {
        question: 'What happens at a balance assessment?',
        answer:
          'The assessment may include eye movement, head movement and balance tests. Some tests can make you feel briefly dizzy, and the team will explain this beforehand.',
      },
    ],
    image: undefined,
    location: 'ENT Clinic, Level 1',
    phoneExtension: '3201',
  },
  {
    slug: 'pulmonology',
    name: 'Pulmonology',
    category: 'Heart & Lung',
    icon: Wind,
    tagline: 'Breathing well, living fully.',
    shortDescription:
      'Assessment and support for asthma, COPD, sleep apnoea, chronic cough and other respiratory conditions.',
    intro: [
      'Our respiratory team cares for people with long-term breathing conditions and new respiratory symptoms. A thorough history is combined with lung function testing and imaging when needed.',
      'Treatment plans include medication review, breathing techniques, vaccination advice and pulmonary rehabilitation. The aim is to reduce symptoms and help you stay active with a condition that may change over time.',
    ],
    conditions: [
      'Asthma',
      'Chronic obstructive pulmonary disease',
      'Chronic cough',
      'Sleep apnoea and snoring',
      'Breathlessness',
      'Recovery after respiratory infection',
    ],
    treatments: [
      'Respiratory consultation',
      'Inhaler technique and medication review',
      'Sleep study assessment',
      'Pulmonary rehabilitation',
      'Oxygen assessment',
      'Smoking cessation support',
    ],
    diagnostics: [
      'Spirometry',
      'Gas transfer testing',
      'Sleep studies',
      'Chest X-ray and CT referral',
    ],
    facilities: [
      'Lung function laboratory',
      'Sleep study rooms',
      'Pulmonary rehabilitation gym',
      'Respiratory clinic',
    ],
    faqs: [
      {
        question: 'How do I prepare for lung function tests?',
        answer:
          'Avoid smoking and heavy exercise before the test. If you use inhalers, the team will tell you whether to pause them and for how long.',
      },
      {
        question: 'Is breathlessness always a lung problem?',
        answer:
          'No. Heart, blood, muscle and anxiety-related conditions can also cause breathlessness. The assessment looks at the whole picture.',
      },
      {
        question: 'Can pulmonary rehabilitation help long-term conditions?',
        answer:
          'It can improve exercise tolerance and confidence for many people with chronic lung disease. The programme is tailored after assessment.',
      },
    ],
    image: undefined,
    location: 'Respiratory Centre, Level 2',
    phoneExtension: '3301',
  },
  {
    slug: 'nephrology',
    name: 'Nephrology',
    category: 'Digestive & Renal',
    icon: Droplets,
    tagline: 'Protecting kidney health with long-term, joined-up care.',
    shortDescription:
      'Monitoring and management for chronic kidney disease, electrolyte concerns, hypertension and dialysis planning.',
    intro: [
      'Kidney health is closely linked to blood pressure, diabetes and heart health. Our nephrology team reviews kidney function over time and builds a plan that addresses the whole picture.',
      'We work with dietitians, pharmacists and vascular access specialists. When kidney function changes, the team explains what can be protected, what should be monitored and what options may lie ahead.',
    ],
    conditions: [
      'Chronic kidney disease',
      'High blood pressure affecting the kidneys',
      'Protein in the urine',
      'Electrolyte disorders',
      'Recurrent kidney stones',
      'Dialysis planning',
    ],
    treatments: [
      'Nephrology consultation',
      'Kidney protection planning',
      'Blood pressure and medication review',
      'Dietitian-led kidney nutrition',
      'Dialysis education',
      'Transplant referral assessment',
    ],
    diagnostics: [
      'Kidney function and urine testing',
      'Kidney ultrasound',
      'Ambulatory blood pressure monitoring',
      'Electrolyte assessment',
    ],
    facilities: [
      'Renal clinic',
      'Dialysis education room',
      'Vascular access review',
      'Multidisciplinary clinic',
    ],
    faqs: [
      {
        question: 'Can kidney disease be slowed?',
        answer:
          'In many cases, progression can be slowed by managing blood pressure, blood sugar, diet and medicines. Regular monitoring helps the team adjust the plan.',
      },
      {
        question: 'Do I need to stop eating protein?',
        answer:
          'Not necessarily. Protein needs vary, and excessive restriction can be harmful. A kidney dietitian can give advice based on your blood results and overall health.',
      },
      {
        question: 'When is dialysis considered?',
        answer:
          'Dialysis is considered when kidney function falls to a level where the body can no longer maintain a safe balance, or when symptoms become difficult to manage. It is always discussed in advance.',
      },
    ],
    image: undefined,
    location: 'Renal Clinic, Level 3',
    phoneExtension: '3401',
  },
  {
    slug: 'endocrinology',
    name: 'Endocrinology',
    category: 'Primary Care',
    icon: Activity,
    tagline: 'Hormonal health, explained and managed with you.',
    shortDescription:
      'Care for diabetes, thyroid, bone, adrenal and reproductive hormone conditions, with practical self-management support.',
    intro: [
      'Endocrinology involves the hormones that influence energy, weight, mood, fertility and bone health. Our team takes time to understand symptoms and uses targeted tests to reach a clear diagnosis.',
      'Long-term conditions such as diabetes and thyroid disease benefit from a partnership between you and the clinical team. Education, medication review and realistic goal-setting are part of every plan.',
    ],
    conditions: [
      'Type 1 and type 2 diabetes',
      'Thyroid under- and overactivity',
      'Polycystic ovary syndrome',
      'Osteoporosis',
      'Adrenal concerns',
      'Weight and metabolic health',
    ],
    treatments: [
      'Endocrinology consultation',
      'Diabetes medication and technology review',
      'Thyroid management',
      'Bone health planning',
      'Hormone assessment',
      'Dietitian and diabetes education',
    ],
    diagnostics: [
      'HbA1c and glucose testing',
      'Thyroid function tests',
      'Bone density scanning',
      'Dynamic hormone testing',
    ],
    facilities: [
      'Diabetes centre',
      'Education room',
      'Diabetic foot clinic',
      'Bone density service',
    ],
    faqs: [
      {
        question: 'Can type 2 diabetes go into remission?',
        answer:
          'Some people achieve remission with sustained weight loss and support, but it is not possible or appropriate for everyone. The team can discuss realistic goals for you.',
      },
      {
        question: 'How often should thyroid levels be checked?',
        answer:
          'It depends on your condition, medication and symptoms. After a change in dose, testing is often repeated after several weeks.',
      },
      {
        question: 'Do I need to fast for hormone tests?',
        answer:
          'Some tests require fasting or a specific time of day. You will receive instructions when the test is booked.',
      },
    ],
    image: undefined,
    location: 'Endocrine & Diabetes Centre, Level 2',
    phoneExtension: '3501',
  },
  {
    slug: 'general-surgery',
    name: 'General Surgery',
    category: 'Surgery',
    icon: Scissors,
    tagline: 'Considered surgical care, from consultation to recovery.',
    shortDescription:
      'Assessment and surgical treatment for hernia, gallbladder, colorectal and other general surgical conditions.',
    intro: [
      'General surgery covers a wide range of conditions. Our surgeons explain the alternatives to surgery, the likely benefits and the recovery involved, so that a decision is made with you rather than for you.',
      'Where surgery is appropriate, the team coordinates pre-operative assessment, anaesthesia review, the procedure and follow-up. Day-case and inpatient pathways are planned around your needs.',
    ],
    conditions: [
      'Hernia',
      'Gallstones',
      'Appendicitis',
      'Benign skin and soft-tissue lesions',
      'Colorectal conditions',
      'Post-operative wound concerns',
    ],
    treatments: [
      'Surgical consultation',
      'Laparoscopic surgery assessment',
      'Hernia repair',
      'Gallbladder surgery',
      'Colorectal surgery review',
      'Day-case procedures',
    ],
    diagnostics: [
      'Abdominal ultrasound',
      'CT and MRI referral',
      'Pre-operative blood tests',
      'Wound assessment',
    ],
    facilities: [
      'Surgical clinic',
      'Pre-operative assessment',
      'Day surgery unit',
      'Dressing clinic',
    ],
    faqs: [
      {
        question: 'How long is recovery after keyhole surgery?',
        answer:
          'Recovery varies by procedure and by person. Many people return to light activity within one to two weeks, but your surgeon will give specific guidance.',
      },
      {
        question: 'What happens at pre-operative assessment?',
        answer:
          'The team reviews your health, medicines, allergies and previous anaesthetic history. Blood tests, ECG or imaging may be arranged if needed.',
      },
      {
        question: 'Can I choose not to have surgery?',
        answer:
          'Yes. Surgery is one option among several. Your surgeon should explain what is likely to happen with and without an operation so you can decide.',
      },
    ],
    image: undefined,
    location: 'Surgical Centre, Level 3',
    phoneExtension: '3601',
  },
  {
    slug: 'internal-medicine',
    name: 'Internal Medicine',
    category: 'Primary Care',
    icon: Stethoscope,
    tagline: 'A whole-person approach to complex or overlapping symptoms.',
    shortDescription:
      'Diagnostic review and coordinated care for adults with multiple conditions, unexplained symptoms or medication concerns.',
    intro: [
      'Internal medicine is for adults whose symptoms do not fit neatly into one specialty, or whose multiple conditions need a coordinated plan. The team takes a broad history and reviews the whole medication list.',
      'Our physicians work with specialists, pharmacists and social care where relevant. The aim is to reduce fragmentation, avoid unnecessary tests and make a plan that is understandable and realistic.',
    ],
    conditions: [
      'Multiple chronic conditions',
      'Unexplained fatigue or weight change',
      'Complex medication regimens',
      'Recurrent infections',
      'Blood pressure and metabolic concerns',
      'Older adult assessment',
    ],
    treatments: [
      'Comprehensive medical review',
      'Chronic disease care planning',
      'Medication reconciliation',
      'Infection assessment',
      'Geriatric assessment',
      'Care coordination',
    ],
    diagnostics: [
      'Laboratory testing',
      'ECG',
      'Ambulatory monitoring',
      'Targeted imaging referral',
    ],
    facilities: [
      'Internal medicine clinic',
      'Geriatric clinic',
      'Diagnostics access',
      'Care coordination desk',
    ],
    faqs: [
      {
        question: 'Is internal medicine the same as family medicine?',
        answer:
          'They overlap, but internal medicine usually focuses on adult complex care and diagnosis rather than ongoing family care across all ages. Many internists also provide primary care.',
      },
      {
        question: 'Will you review all my medicines?',
        answer:
          'Yes, a medication review is part of a comprehensive assessment. Bring all prescriptions, over-the-counter products and supplements, or a complete list.',
      },
      {
        question: 'Can you coordinate with my other specialists?',
        answer:
          'With your consent, the team can share relevant information and coordinate next steps with other clinicians involved in your care.',
      },
    ],
    image: undefined,
    location: 'Internal Medicine Clinic, Level 1',
    phoneExtension: '3701',
  },
  {
    slug: 'psychiatry-mental-health',
    name: 'Psychiatry & Mental Health',
    category: 'Mental Health',
    icon: HandHeart,
    tagline: 'Confidential, respectful mental health care.',
    shortDescription:
      'Assessment and treatment for anxiety, depression, bipolar disorder, OCD, trauma and sleep difficulties.',
    intro: [
      'Mental health care should feel safe and unhurried. Our psychiatry service offers a confidential assessment and a plan that may include therapy, medication review, lifestyle support or referral to specialist services.',
      'We work with you on goals that matter in your life, not just symptom scores. If you are in immediate danger, contact Rescue 1122 in Pakistan or a crisis line in your area; this website is a demonstration and cannot provide urgent help.',
    ],
    conditions: [
      'Anxiety and panic',
      'Depression and low mood',
      'Bipolar disorder',
      'Obsessive-compulsive disorder',
      'Trauma and stress responses',
      'Sleep difficulties',
    ],
    treatments: [
      'Psychiatric assessment',
      'Medication review',
      'Therapy referral and coordination',
      'Crisis and safety planning',
      'Family and carer support',
      'Workplace stress guidance',
    ],
    diagnostics: [
      'Clinical assessment',
      'Validated symptom screening',
      'Sleep review',
      'Medical workup where relevant',
    ],
    facilities: [
      'Private consultation rooms',
      'Group therapy room',
      'Quiet waiting area',
      'Crisis resource information',
    ],
    faqs: [
      {
        question: 'Is everything I say confidential?',
        answer:
          'Conversations are confidential within the clinical team. There are limited exceptions when there is a serious risk to you or others, and the clinician will explain these at the start.',
      },
      {
        question: 'Do I have to take medication?',
        answer:
          'No. Medication is one option. Your psychiatrist should discuss the evidence, alternatives, benefits and risks so you can make an informed choice.',
      },
      {
        question: 'Can I self-refer?',
        answer:
          'You can request an appointment in this demo. In a real service, self-referral availability and waiting times vary by location.',
      },
    ],
    image: undefined,
    location: 'Wellbeing Centre, Level 2',
    phoneExtension: '3801',
  },
  {
    slug: 'emergency-medicine',
    name: 'Emergency Medicine',
    category: 'Diagnostics & Emergency',
    icon: Siren,
    tagline: 'Urgent assessment, available every hour of every day.',
    shortDescription:
      '24/7 assessment for urgent injury and illness, with rapid diagnostics and coordinated specialist care.',
    intro: [
      'The Emergency Department is designed for problems that need urgent assessment. On arrival, a clinician assesses how quickly you need care, which means the order of patients is based on clinical need rather than arrival time.',
      'This website is a demonstration and does not provide real emergency care. If you or someone else is seriously unwell, contact Rescue 1122 (1122) immediately.',
    ],
    conditions: [
      'Chest pain or suspected stroke',
      'Severe injury or bleeding',
      'Breathing difficulty',
      'Severe abdominal pain',
      'Fever in a very young infant',
      'Sudden confusion or collapse',
    ],
    treatments: [
      'Triage and urgent assessment',
      'Resuscitation and stabilisation',
      'Urgent imaging and laboratory testing',
      'Minor injury care',
      'Observation and reassessment',
      'Transfer coordination when specialist care is needed',
    ],
    diagnostics: [
      'Urgent blood tests',
      'ECG',
      'CT and X-ray',
      'Bedside ultrasound',
    ],
    facilities: [
      '24/7 emergency department',
      'Resuscitation bays',
      'Observation unit',
      'Ambulance bay',
    ],
    faqs: [
      {
        question: 'When should I call an ambulance?',
        answer:
          'Call Rescue 1122 in Pakistan for severe chest pain, difficulty breathing, signs of stroke, heavy bleeding, major injury or a collapse. Do not drive yourself if you are seriously unwell.',
      },
      {
        question: 'Can the emergency department treat children?',
        answer:
          'Yes, children are assessed in a dedicated area where possible. Very young infants with fever need urgent review.',
      },
      {
        question: 'Will I be seen in arrival order?',
        answer:
          'No. Patients are seen according to clinical urgency. Someone who arrives later may be seen first if their condition is more time-critical.',
      },
    ],
    image: img('emergency'),
    location: 'Emergency Department, Ground Floor',
    phoneExtension: '0911',
  },
  {
    slug: 'radiology-imaging',
    name: 'Radiology & Imaging',
    category: 'Diagnostics & Emergency',
    icon: Scan,
    tagline: 'Clear images, careful reporting, timely answers.',
    shortDescription:
      'Diagnostic imaging including X-ray, ultrasound, CT, MRI, mammography and bone density scanning.',
    intro: [
      'Radiology supports almost every part of the hospital. Our imaging team combines careful technique with clear reporting, working with your referring clinician to answer a specific clinical question.',
      'Not every scan is necessary, and some findings need context rather than immediate action. The team explains preparation, risks and what will happen with your results before the examination.',
    ],
    conditions: [
      'Suspected fractures and joint injury',
      'Abdominal and pelvic symptoms',
      'Chest and lung concerns',
      'Neurological and spinal symptoms',
      'Breast screening and assessment',
      'Bone density concerns',
    ],
    treatments: [
      'Diagnostic X-ray and ultrasound',
      'CT and MRI scanning',
      'Mammography',
      'Bone density scanning',
      'Image-guided procedures',
      'Specialist reporting and review',
    ],
    diagnostics: [
      'Digital X-ray',
      'Ultrasound',
      'CT and MRI',
      'Mammography and DEXA',
    ],
    facilities: [
      'Digital imaging suite',
      'MRI and CT rooms',
      'Ultrasound rooms',
      'Mammography suite',
    ],
    faqs: [
      {
        question: 'Is imaging safe?',
        answer:
          'Ultrasound and MRI do not use ionising radiation. CT and X-ray use low doses and are requested only when the benefit is expected to outweigh the risk. Tell the team if you may be pregnant.',
      },
      {
        question: 'When will my results be ready?',
        answer:
          'Reporting times vary by examination. Urgent findings are communicated quickly to the clinical team. Routine results are usually available within a few working days.',
      },
      {
        question: 'Can I bring a support person?',
        answer:
          'In most imaging areas, one support person can wait nearby. Some examination rooms have restricted access for safety reasons.',
      },
    ],
    image: img('radiology'),
    location: 'Imaging Centre, Ground Floor',
    phoneExtension: '3901',
  },
  {
    slug: 'dentistry',
    name: 'Dentistry',
    category: 'Oral Health',
    icon: CircleDot,
    tagline: 'Comfortable dental care for healthier mouths and confident smiles.',
    shortDescription:
      'Preventive dentistry, restorative treatment and children’s dental care in a calm clinical setting.',
    intro: [
      'Our dental service focuses on prevention, comfort and clear explanations. Regular examinations help identify problems early, while treatment is planned around your needs and priorities.',
      'Dentistry is included in this fictional hospital demonstration to show an integrated approach to oral health. It is not presented as a real clinical service.',
    ],
    conditions: [
      'Tooth decay and sensitivity',
      'Gum inflammation and bleeding',
      'Routine dental check-ups',
      'Chipped or worn teeth',
      'Missing teeth',
      'Children’s dental concerns',
    ],
    treatments: [
      'Dental examination and cleaning',
      'Fillings and sealants',
      'Root canal assessment',
      'Crowns and bridges',
      'Extractions',
      'Children’s preventive care',
    ],
    diagnostics: [
      'Clinical dental examination',
      'Digital dental X-ray',
      'Gum health assessment',
      'Bite and jaw review',
    ],
    facilities: [
      'Dental suites',
      'Digital X-ray',
      'Sterilisation room',
      'Child-friendly treatment room',
    ],
    faqs: [
      {
        question: 'How often should I have a dental check-up?',
        answer:
          'Many people are advised to attend every six to twelve months, but the right interval depends on your oral health and risk factors.',
      },
      {
        question: 'I feel anxious about dental treatment. Can you help?',
        answer:
          'Tell the team when booking. A slower pace, clear explanations and agreed breaks can make appointments more comfortable. Sedation availability is not represented in this demo.',
      },
      {
        question: 'Are dental X-rays safe?',
        answer:
          'Dental X-rays use a very low dose of radiation and are only taken when there is a clinical reason. Let the team know if you may be pregnant.',
      },
    ],
    image: undefined,
    location: 'Dental Suite, Level 1',
    phoneExtension: '4001',
  },
];

export const departmentCategories: DepartmentCategory[] = [
  'Heart & Lung',
  'Brain & Nerves',
  'Bones & Joints',
  'Women & Children',
  'Cancer Care',
  'Skin, Eye & ENT',
  'Digestive & Renal',
  'Surgery',
  'Diagnostics & Emergency',
  'Mental Health',
  'Primary Care',
  'Oral Health',
];

export const getDepartment = (slug: string) =>
  departments.find((department) => department.slug === slug);

export const featuredDepartments = departments.filter((department) => department.featured);

export const getRelatedDepartments = (slug: string, limit = 3) => {
  const current = getDepartment(slug);
  if (!current) return departments.slice(0, limit);
  const sameCategory = departments.filter(
    (department) => department.slug !== slug && department.category === current.category,
  );
  const fallback = departments.filter(
    (department) => department.slug !== slug && department.category !== current.category,
  );
  return [...sameCategory, ...fallback].slice(0, limit);
};
