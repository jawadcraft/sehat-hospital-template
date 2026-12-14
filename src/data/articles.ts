import type { Article } from '../types';

export const articles: Article[] = [
  {
    slug: 'understanding-blood-pressure',
    title: 'Understanding blood pressure: what the numbers mean',
    excerpt:
      'A practical guide to systolic and diastolic readings, how to measure at home, and when a number deserves a conversation.',
    category: 'Heart Health',
    image: '/assets/images/health-library/heart-health-1200.webp',
    imageAlt: 'A couple walking together on a tree-lined path in soft morning light',
    author: {
      name: 'Dr. Ayesha Khan',
      role: 'Consultant Cardiologist',
      initials: 'AO',
    },
    publishedAt: '2026-11-18',
    readingTime: 7,
    featured: true,
    takeaways: [
      'Blood pressure is recorded as two numbers: systolic over diastolic.',
      'One high reading is not a diagnosis; patterns over time matter.',
      'Correct cuff size and a calm, seated position improve accuracy.',
      'Persistent high readings should be discussed with a qualified clinician.',
    ],
    sections: [
      {
        id: 'blood-pressure-in-context',
        heading: 'Blood pressure in context',
        paragraphs: [
          'Blood pressure is the force of blood against the walls of your arteries. It changes constantly — when you stand up, exercise, sleep, feel stressed or drink coffee. A single reading is a snapshot, not a verdict.',
          'Clinicians look at the pattern across several readings, alongside other risk factors such as age, cholesterol, smoking, diabetes and family history. The number matters, but it is only one part of the picture.',
        ],
      },
      {
        id: 'what-the-numbers-mean',
        heading: 'What the two numbers mean',
        paragraphs: [
          'The top number is systolic pressure, the pressure when the heart contracts. The bottom number is diastolic pressure, the pressure when the heart relaxes between beats. A reading is written as systolic/diastolic, measured in millimetres of mercury (mmHg).',
          'For most adults, a reading around 120/80 mmHg is considered normal. Readings that are consistently elevated may suggest hypertension, but the threshold and the plan depend on your overall cardiovascular risk and any other conditions you have.',
        ],
        bullets: [
          'Normal: often around 120/80 mmHg',
          'Elevated: consistently above the normal range',
          'High: repeatedly above the threshold agreed with your clinician',
          'Low: symptoms and context matter more than a single number',
        ],
      },
      {
        id: 'measuring-well',
        heading: 'Measuring blood pressure well',
        paragraphs: [
          'A home monitor can be useful, but technique matters. Sit quietly for five minutes with your back supported and feet flat on the floor. Rest your arm at heart level and use a cuff that fits properly. Avoid smoking, caffeine and exercise for 30 minutes beforehand.',
          'Take two readings a minute apart and record them, along with the date and time. Do not adjust medication based on a single reading. Bring your record to appointments so your clinician can see the pattern.',
        ],
      },
      {
        id: 'when-to-seek-advice',
        heading: 'When to seek advice',
        paragraphs: [
          'Contact a qualified clinician if your readings are persistently high, if you have new headaches, visual changes, chest pain or breathlessness, or if you feel dizzy or faint. Do not wait for a routine appointment if you are seriously unwell.',
          'A very high reading with symptoms such as chest pain, weakness on one side, difficulty speaking or severe headache needs urgent assessment. In a real emergency, call Rescue 1122 (1122).',
        ],
      },
      {
        id: 'everyday-support',
        heading: 'Everyday support for healthy blood pressure',
        paragraphs: [
          'Small, sustainable changes can support cardiovascular health: moving regularly, eating a varied diet with plenty of vegetables and fibre, limiting excess salt and alcohol, sleeping enough and finding ways to manage stress.',
          'Medication may also be appropriate for some people. It is not a sign of failure, and it should be reviewed regularly. The best plan is the one that fits your life and is monitored over time.',
        ],
      },
      {
        id: 'the-bigger-picture',
        heading: 'The bigger picture',
        paragraphs: [
          'Blood pressure care is about reducing future risk, not chasing a perfect number. Ask what your target is, how often to measure, which symptoms matter and when to seek help. A clear plan beats anxious daily checking.',
          'This article is educational and does not replace individual medical advice. If you are concerned about your blood pressure, speak with a qualified healthcare professional.',
        ],
      },
    ],
  },
  {
    slug: 'everyday-mental-wellbeing',
    title: 'Everyday mental wellbeing: small practices that help',
    excerpt:
      'Evidence-informed habits for stress, mood and resilience — without turning wellbeing into another task list.',
    category: 'Mental Health',
    image: '/assets/images/health-library/mental-health-1200.webp',
    imageAlt: 'A person sitting by a bright window with a notebook and a cup of tea',
    author: {
      name: 'Dr. Nida Tariq',
      role: 'Consultant Psychiatrist',
      initials: 'LN',
    },
    publishedAt: '2026-12-02',
    readingTime: 6,
    featured: true,
    takeaways: [
      'Mental wellbeing is influenced by sleep, movement, connection and meaning.',
      'Small repeatable habits usually matter more than dramatic overhauls.',
      'Persistent low mood or anxiety deserves professional support.',
      'Crisis support should be sought immediately when safety is at risk.',
    ],
    sections: [
      {
        id: 'wellbeing-is-not-a-checklist',
        heading: 'Wellbeing is not a checklist',
        paragraphs: [
          'Mental wellbeing is not a fixed state, and it is not something you can optimise into permanence. It shifts with events, health, relationships, work and sleep. A useful goal is not constant happiness, but enough stability and support to meet life as it comes.',
          'This matters because wellbeing advice can become another source of pressure. If a habit does not fit your life, it is not a moral failure. It may simply be the wrong habit, or the wrong time.',
        ],
      },
      {
        id: 'start-with-sleep',
        heading: 'Start with sleep',
        paragraphs: [
          'Sleep affects mood, concentration and stress tolerance. A regular wake time, a dimmer evening and a cooler bedroom can help. Screens are not inherently harmful, but stimulating content close to bedtime can make it harder to settle.',
          'If sleep is persistently poor, or you snore heavily, wake gasping or feel exhausted despite time in bed, speak with a clinician. Sleep problems are common and treatable, and they are not a character flaw.',
        ],
      },
      {
        id: 'connection',
        heading: 'Connection is a health behaviour',
        paragraphs: [
          'Feeling connected to other people is one of the strongest predictors of wellbeing. That does not mean being socially busy. It means having at least one or two relationships where you can be honest.',
          'Connection can be small: a message, a walk with a friend, a shared meal, or asking for help before you reach breaking point. If relationships feel unsafe or difficult, a therapist can help you explore patterns and boundaries.',
        ],
      },
      {
        id: 'movement-and-meaning',
        heading: 'Movement, meaning and attention',
        paragraphs: [
          'Movement can reduce anxiety and improve mood, but it does not need to be an intense workout. A short walk, gentle stretching or gardening can count. The best movement is the kind you are likely to repeat.',
          'Attention also matters. A few minutes of quiet focus — breathing, journalling, prayer, music or simply sitting outside — can create a pause between a feeling and a reaction. These practices are not a cure, but they can support self-regulation.',
        ],
      },
      {
        id: 'when-to-get-help',
        heading: 'When to get help',
        paragraphs: [
          'Consider professional support if low mood, anxiety or sleep problems persist for several weeks, affect work or relationships, or stop you doing things you used to value. A GP or psychiatrist can help clarify what is happening and discuss options.',
          'Seek urgent help if you are thinking of harming yourself or someone else, or if you feel unsafe. This website is a demonstration and cannot provide crisis care. Contact Rescue 1122 in Pakistan or a crisis line in your area.',
        ],
      },
    ],
  },
  {
    slug: 'balanced-plate-without-rules',
    title: 'A balanced plate without the rules',
    excerpt:
      'A flexible way to think about proportions, fibre and satisfaction — without macros, guilt or a perfect meal.',
    category: 'Nutrition',
    image: '/assets/images/health-library/nutrition-1200.webp',
    imageAlt: 'Overhead still life of vegetables, lentils, olive oil and fresh herbs on a pale counter',
    author: {
      name: 'Aurelia Dietetics Team',
      role: 'Clinical nutrition team (illustrative)',
      initials: 'AD',
    },
    publishedAt: '2026-11-25',
    readingTime: 6,
    takeaways: [
      'Balance is about proportions across meals, not perfection at every meal.',
      'Fibre, protein and healthy fats support fullness and steady energy.',
      'Food choices are shaped by culture, budget, time and preference.',
      'Individual dietary advice should come from a qualified professional.',
    ],
    sections: [
      {
        id: 'proportions',
        heading: 'Think proportions, not perfection',
        paragraphs: [
          'A balanced plate is a flexible idea, not a set of rigid rules. Many meals can be built around a generous portion of vegetables, a source of protein, a fibre-rich carbohydrate and a little fat for flavour and satisfaction.',
          'The proportions do not need to be identical every day. Some meals will be lighter, some heavier. What matters is the overall pattern across a week, alongside how you feel, your activity and any medical conditions.',
        ],
      },
      {
        id: 'fibre-and-fullness',
        heading: 'Fibre and fullness',
        paragraphs: [
          'Fibre supports digestion, feeds beneficial gut bacteria and helps with fullness. It is found in vegetables, fruit, legumes, whole grains, nuts and seeds. Increasing fibre gradually and drinking enough water can reduce bloating.',
          'Protein also contributes to fullness and helps maintain muscle. Sources include beans, lentils, eggs, dairy, fish, poultry, tofu and other soy foods. There is no single best protein; variety and practicality matter.',
        ],
        bullets: [
          'Add vegetables to meals you already eat.',
          'Choose whole grains some of the time.',
          'Include legumes two or more times a week if tolerated.',
          'Keep a source of protein at breakfast to support steadier energy.',
        ],
      },
      {
        id: 'snacks-and-satisfaction',
        heading: 'Snacks, satisfaction and the stress factor',
        paragraphs: [
          'Snacks are not automatically a problem. They can bridge a long gap between meals, support energy during activity or be part of enjoyment. The useful question is whether the snack leaves you satisfied and fits your overall pattern.',
          'Food is also social and emotional. Restricting heavily often backfires, and labelling foods as good or bad can increase anxiety. A dietitian can help if you feel stuck in a cycle of restriction and overeating.',
        ],
      },
      {
        id: 'patterns-that-last',
        heading: 'Building a pattern that lasts',
        paragraphs: [
          'Start with one change that feels realistic: a vegetable at lunch, a protein source at breakfast, or a planned snack before the afternoon slump. Keep meals you enjoy and adapt them rather than replacing your whole diet.',
          'Consider culture, budget, cooking time and access. A diet that ignores these realities is unlikely to last. Small changes that survive a busy week are more valuable than a perfect plan that collapses.',
        ],
      },
      {
        id: 'seeking-advice',
        heading: 'When to seek individual advice',
        paragraphs: [
          'If you have diabetes, kidney disease, a digestive condition, an eating disorder, food allergies or a history of bariatric surgery, individual advice is important. The same is true during pregnancy or for children with growth concerns.',
          'This article is general education. It is not a meal plan and does not replace assessment by a qualified dietitian or clinician.',
        ],
      },
    ],
  },
  {
    slug: 'womens-health-checks-through-the-decades',
    title: 'Women’s health checks through the decades',
    excerpt:
      'What to discuss in your 30s, 40s, 50s and beyond — and why a check-up is a conversation, not just a test.',
    category: "Women's Health",
    image: '/assets/images/health-library/womens-health-1200.webp',
    imageAlt: 'A woman in a calm room by a window wearing soft neutral clothing',
    author: {
      name: 'Dr. Mahnoor Ali',
      role: 'Consultant Obstetrician & Gynecologist',
      initials: 'CL',
    },
    publishedAt: '2026-11-08',
    readingTime: 7,
    takeaways: [
      'Health checks should reflect your history, not only your age.',
      'Cervical screening intervals follow local guidelines.',
      'Menopause is a transition, not a single test result.',
      'Contraception and sexual health need ongoing review.',
    ],
    sections: [
      {
        id: 'checks-are-conversations',
        heading: 'A check-up is a conversation',
        paragraphs: [
          'Women’s health appointments often focus on a test or a symptom, but the conversation matters just as much. Your history, family background, pregnancy plans, medications and concerns shape which checks are useful.',
          'There is no single template that fits everyone. The aim is to make space for what you have noticed, what you are worried about and what you want to know.',
        ],
      },
      {
        id: 'thirties',
        heading: 'In your thirties',
        paragraphs: [
          'Contraception, cervical screening, sexual health, fertility intentions and menstrual changes are common topics. If you are planning a pregnancy, a preconception review can discuss folic acid, medicines, vaccination and any health conditions.',
          'Persistent pelvic pain, heavy bleeding or changes in bowel or bladder function deserve assessment rather than being dismissed as normal. Providing a clear symptom diary can help.',
        ],
      },
      {
        id: 'forties',
        heading: 'In your forties',
        paragraphs: [
          'This decade often brings changes in cycles and can include the early stages of perimenopause. Hot flushes, sleep disruption, mood changes and irregular bleeding are common, but they still deserve a conversation — especially if bleeding is very heavy or occurs after sex.',
          'Breast awareness, cervical screening and cardiovascular risk review may be relevant, depending on local guidance and your history. Screening decisions should be shared and informed.',
        ],
      },
      {
        id: 'menopause',
        heading: 'Menopause and beyond',
        paragraphs: [
          'Menopause is diagnosed clinically after twelve months without a period, unless there is another explanation. Perimenopause can last several years, and symptoms vary widely. Treatment options include lifestyle support, non-hormonal treatments and hormone therapy for some people.',
          'Bone and cardiovascular health become increasingly important. Weight-bearing exercise, adequate calcium and vitamin D, and blood pressure review are practical areas to discuss. The risks and benefits of any treatment should be individualised.',
        ],
      },
      {
        id: 'what-to-ask',
        heading: 'What to ask at your next appointment',
        paragraphs: [
          'You might ask which screening tests are due, how results will be communicated, what symptoms would need a follow-up and how any treatment is expected to help. It is also reasonable to ask about alternatives and side effects.',
          'Bring a symptom diary and a medicine list. You are allowed to ask for more time, a second opinion or a chaperone. Good care should make room for those requests.',
        ],
      },
    ],
  },
  {
    slug: 'childhood-fever-guide',
    title: 'Fever in children: a calm guide for parents',
    excerpt:
      'How to assess a febrile child, what to record, and the warning signs that need urgent help.',
    category: "Children's Health",
    image: '/assets/images/health-library/childrens-health-1200.webp',
    imageAlt: 'A young child’s hands building wooden blocks in warm daylight',
    author: {
      name: 'Dr. Usman Raza',
      role: 'Consultant Pediatrician',
      initials: 'EV',
    },
    publishedAt: '2026-12-09',
    readingTime: 7,
    takeaways: [
      'Fever is a temperature response, not an illness in itself.',
      'How a child looks and behaves matters as much as the number.',
      'Very young infants with fever need prompt medical assessment.',
      'Warning signs such as difficult breathing or unusual drowsiness need urgent help.',
    ],
    sections: [
      {
        id: 'what-is-fever',
        heading: 'What fever means',
        paragraphs: [
          'Fever is usually a temperature of 38°C or higher. It is part of the body’s immune response and is often caused by viral infections. The height of the fever alone does not reliably tell you how serious the illness is.',
          'A child’s age, behaviour, breathing, hydration and the presence of other symptoms are important parts of the assessment. Your instinct that something is not right also matters.',
        ],
      },
      {
        id: 'how-to-assess',
        heading: 'What to look at',
        paragraphs: [
          'Notice whether the child is alert, feeding or drinking, producing urine, and comfortable enough to rest. Look at breathing: is it faster, laboured, noisy or accompanied by chest indrawing? Check for a rash that does not fade when pressed.',
          'Use a thermometer if you have one and record the time and method. A temperature reading is more useful alongside a description of how the child is behaving than on its own.',
        ],
      },
      {
        id: 'comfort-measures',
        heading: 'Comfort and fluids',
        paragraphs: [
          'Offer regular fluids and allow rest. Dress the child in light clothing and keep the room comfortable. If the child is uncomfortable, age-appropriate fever medicine can help, following the label or a pharmacist’s advice.',
          'Do not sponge with cold water or use alcohol rubs. Do not give aspirin to a child. If you are unsure about a dose, ask a pharmacist or clinician rather than estimating.',
        ],
      },
      {
        id: 'urgent-signs',
        heading: 'Signs that need urgent help',
        paragraphs: [
          'Seek urgent medical help for a baby under three months with fever, difficulty breathing, a seizure, a non-fading rash, unusual drowsiness or difficulty waking, severe dehydration, or a child who is becoming rapidly more unwell.',
          'Trust your instincts if something feels wrong. In a real emergency, contact Rescue 1122 in Pakistan rather than waiting for an online answer.',
        ],
        bullets: [
          'Under 3 months: any fever needs prompt assessment.',
          'Breathing difficulty, blue lips or pauses in breathing.',
          'A rash that does not fade under pressure.',
          'Unusual sleepiness, confusion or a stiff neck.',
          'Fewer wet nappies, no tears or a dry mouth.',
        ],
      },
      {
        id: 'after-the-fever',
        heading: 'After the fever settles',
        paragraphs: [
          'Most viral fevers settle over a few days. A review is sensible if the fever persists, keeps returning, or is accompanied by new symptoms. Ask your clinician when to return and what to watch for.',
          'This article is educational and does not replace an assessment of your child. If you are worried, seek advice from a qualified pediatric clinician.',
        ],
      },
    ],
  },
  {
    slug: 'movement-that-lasts',
    title: 'Movement that lasts: building an activity habit',
    excerpt:
      'Why the best exercise plan is the one you can repeat — and how to build strength without an all-or-nothing mindset.',
    category: 'Fitness',
    image: '/assets/images/health-library/fitness-1200.webp',
    imageAlt: 'A person stretching on a yoga mat in a bright studio with plants',
    author: {
      name: 'Aurelia Movement Team',
      role: 'Physiotherapy and rehabilitation (illustrative)',
      initials: 'MT',
    },
    publishedAt: '2026-10-29',
    readingTime: 6,
    takeaways: [
      'Consistency matters more than intensity at the start.',
      'Strength, balance and aerobic activity each support health.',
      'Some soreness is normal; sharp or worsening pain is not.',
      'Build gradually and seek advice if pain persists.',
    ],
    sections: [
      {
        id: 'start-smaller',
        heading: 'Start smaller than you think',
        paragraphs: [
          'A common reason exercise plans fail is that they begin at a level that only works during a perfect week. A ten-minute walk after lunch or two short strength sessions may be more sustainable than a five-day gym plan.',
          'The goal at the beginning is not fitness in the abstract; it is building a reliable habit. Once the habit exists, duration and intensity can grow.',
        ],
      },
      {
        id: 'three-ingredients',
        heading: 'Three ingredients',
        paragraphs: [
          'Aerobic activity supports heart and lung health. Strength work supports muscles, bones and daily function. Balance and mobility work reduce the risk of falls and keep movement comfortable.',
          'You do not need separate complicated programmes. Walking, climbing stairs, carrying groceries, yoga, cycling, swimming and bodyweight exercises can all contribute. The mix should reflect your starting point and goals.',
        ],
        bullets: [
          'Aerobic: build up to regular moderate activity most days.',
          'Strength: two sessions a week is a useful starting target.',
          'Balance: practice regularly, especially as you get older.',
          'Recovery: sleep, food and rest days are part of the plan.',
        ],
      },
      {
        id: 'progress',
        heading: 'Progress without punishment',
        paragraphs: [
          'Increase one variable at a time, and not every week. If you add more walking, keep strength the same for a while. If life gets busy, reduce the duration rather than abandoning the habit completely.',
          'Mild muscle soreness after a new activity is common. Sharp pain, joint swelling, chest pain, dizziness or unusual breathlessness should prompt you to stop and seek advice.',
        ],
      },
      {
        id: 'consistency',
        heading: 'Design for consistency',
        paragraphs: [
          'Attach movement to something you already do, prepare your clothes the night before, or arrange to walk with someone. Remove friction where you can. A plan that requires perfect motivation is fragile.',
          'If you have a health condition, are pregnant, are recovering from injury or have been inactive for a long time, ask a qualified clinician or physiotherapist about the safest starting point.',
        ],
      },
      {
        id: 'beyond-exercise',
        heading: 'Beyond exercise',
        paragraphs: [
          'Movement is not only a workout. Standing up regularly, taking the stairs, gardening and walking to the shop all count. Small amounts of movement accumulated through the day can be valuable.',
          'The aim is a body you can use comfortably for the things that matter to you. That may be playing with a child, carrying shopping, travelling or simply getting out of a chair without pain.',
        ],
      },
    ],
  },
  {
    slug: 'preventive-checks-worth-the-time',
    title: 'Preventive checks that are worth the time',
    excerpt:
      'How to choose screening and health checks based on evidence, risk and what you would do with the answer.',
    category: 'Preventive Care',
    image: '/assets/images/health-library/preventive-care-1200.webp',
    imageAlt: 'A clinician’s hands checking a blood pressure cuff on an adult patient’s arm',
    author: {
      name: 'Dr. Saima Nawaz',
      role: 'Consultant Internal Medicine Physician',
      initials: 'AD',
    },
    publishedAt: '2026-11-30',
    readingTime: 6,
    takeaways: [
      'Screening is for people without symptoms and should have a clear purpose.',
      'Guidelines vary by age, risk and local health system.',
      'A test can lead to further tests, anxiety and treatment.',
      'Discuss benefits, harms and follow-up before screening.',
    ],
    sections: [
      {
        id: 'what-screening-is',
        heading: 'What screening is — and is not',
        paragraphs: [
          'Screening looks for a condition before symptoms appear, in people who may be at risk. It is different from investigating symptoms. A good screening programme has evidence that finding the condition early leads to better outcomes.',
          'Screening is not a general MOT that can rule out every problem. A normal result may provide reassurance, but it does not guarantee health. A positive result may need further tests that carry their own uncertainty.',
        ],
      },
      {
        id: 'personal-risk',
        heading: 'Start with personal risk',
        paragraphs: [
          'Your age, sex, family history, blood pressure, smoking status, alcohol use, activity and previous results all influence which checks are relevant. A family history of early heart disease, for example, may change the conversation about cholesterol.',
          'Bring what you know: previous results, a medicine list and any family history. Do not feel pressured to buy a large package of tests without understanding what each one is for.',
        ],
      },
      {
        id: 'common-checks',
        heading: 'Common checks and their purpose',
        paragraphs: [
          'Blood pressure measurement can identify hypertension, a major modifiable risk factor for stroke and heart disease. Cholesterol testing can inform cardiovascular risk. Cervical screening looks for changes that may lead to cancer. Mammography and bowel screening are offered in many systems at specified ages.',
          'Diabetes risk assessment may use a blood test or a risk score. Bone density scanning may be appropriate for some people with risk factors. Each test has a purpose, a preparation and a follow-up pathway.',
        ],
      },
      {
        id: 'benefits-and-harms',
        heading: 'Benefits, harms and the next step',
        paragraphs: [
          'Before any screening test, ask what the test is looking for, how accurate it is, what happens if the result is positive, and what happens if it is negative. Ask whether there is evidence that the test improves outcomes for someone like you.',
          'Overdiagnosis is a real possibility: some findings would never have caused harm, yet treatment may cause side effects. A clinician should help you weigh this rather than presenting screening as an obligation.',
        ],
      },
      {
        id: 'prevention-beyond-tests',
        heading: 'Prevention beyond tests',
        paragraphs: [
          'Screening is only one part of prevention. Not smoking, maintaining a healthy blood pressure, staying active, eating a varied diet, limiting alcohol, protecting sleep and keeping vaccinations up to date all matter.',
          'This article is general education. Screening recommendations vary by country and individual circumstance, so discuss your own plan with a qualified clinician.',
        ],
      },
    ],
  },
  {
    slug: 'better-rest-sleep-guide',
    title: 'Better rest: a practical guide to sleep',
    excerpt:
      'What normal sleep looks like, why wakefulness happens, and when persistent insomnia deserves more than a checklist.',
    category: 'General Wellness',
    image: '/assets/images/health-library/general-wellness-1200.webp',
    imageAlt: 'A quiet morning scene with water, fruit and walking shoes by a sunlit window',
    author: {
      name: 'Aurelia Editorial Team',
      role: 'Health content team (illustrative)',
      initials: 'AE',
    },
    publishedAt: '2026-12-12',
    readingTime: 6,
    featured: true,
    takeaways: [
      'Sleep needs vary; seven to nine hours is a common adult range.',
      'A consistent wake time anchors the body clock.',
      'Long-term insomnia is treatable, often with behavioural therapy.',
      'Loud snoring with pauses or severe daytime sleepiness needs assessment.',
    ],
    sections: [
      {
        id: 'what-normal-looks-like',
        heading: 'What normal sleep looks like',
        paragraphs: [
          'Sleep is not a single uniform state. We cycle through lighter and deeper sleep, with brief awakenings that are often not remembered. A night that includes a wake-up is not automatically a bad night.',
          'Most adults need around seven to nine hours, but the range varies. The better question is whether you wake feeling reasonably restored and can function through the day. Persistent exhaustion despite enough time in bed deserves attention.',
        ],
      },
      {
        id: 'body-clock',
        heading: 'Work with your body clock',
        paragraphs: [
          'A regular wake time is one of the most powerful anchors for sleep. Light in the morning and dimmer light in the evening help set the rhythm. Try to keep the wake time fairly consistent, even after a poor night, and avoid long daytime catch-up sleeps.',
          'Caffeine stays in the body for hours. If sleep is fragile, experiment with moving the last coffee earlier. Alcohol may make you fall asleep faster but commonly fragments sleep later in the night.',
        ],
      },
      {
        id: 'bed-and-mind',
        heading: 'The bed and the mind',
        paragraphs: [
          'If you cannot sleep, lying in bed willing yourself to sleep can create frustration. It can help to get up, do something quiet in dim light, and return when sleepy. Keep the bed for sleep and intimacy where possible.',
          'A brain that is busy at night often needs a place to put tomorrow. Write down worries or tasks earlier in the evening. If anxiety is the main barrier, a therapist can help with targeted approaches rather than relying on sleep aids alone.',
        ],
      },
      {
        id: 'insomnia',
        heading: 'When insomnia persists',
        paragraphs: [
          'Cognitive behavioural therapy for insomnia is a structured, evidence-based treatment for long-term sleep difficulties. It addresses the thoughts and behaviours that keep insomnia going. Sleeping tablets may have a role for some people for a short period, but they are not a universal solution.',
          'Ask for help if poor sleep lasts for several weeks, affects your mood or work, or leads you to rely on alcohol or unprescribed medicines. Sleep problems are treatable.',
        ],
      },
      {
        id: 'seek-assessment',
        heading: 'When to seek assessment',
        paragraphs: [
          'Loud snoring with pauses in breathing, gasping or choking during sleep, morning headaches or severe daytime sleepiness can suggest sleep apnoea. This needs assessment rather than another sleep hygiene checklist.',
          'This article is educational and does not replace an individual assessment. If sleep problems are persistent or affecting your safety, speak with a qualified clinician.',
        ],
      },
    ],
  },
];

export const getArticle = (slug: string) => articles.find((article) => article.slug === slug);

export const articleCategories = Array.from(new Set(articles.map((article) => article.category)));

export const latestArticles = [...articles].sort(
  (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
);

export const featuredArticles = articles.filter((article) => article.featured);

export const getRelatedArticles = (slug: string, limit = 3) => {
  const current = getArticle(slug);
  if (!current) return latestArticles.slice(0, limit);
  const sameCategory = articles.filter(
    (article) => article.slug !== slug && article.category === current.category,
  );
  const fallback = latestArticles.filter(
    (article) => article.slug !== slug && article.category !== current.category,
  );
  return [...sameCategory, ...fallback].slice(0, limit);
};
