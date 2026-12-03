import doctorPortrait from '../assets/doctor-portrait.jpg';
import doctorCutout from '../assets/doctor-cutout.png';
import opdPoster from '../assets/opd-poster.jpg';
import profileCard from '../assets/profile-card.jpg';
import doctorScrubs from '../assets/doctor-scrubs.jpg';
import stockDiabetes from '../assets/stock-diabetes.jpg';
import stockBp from '../assets/stock-bp.jpg';
import stockElderly from '../assets/stock-elderly.jpg';
import stockLungs from '../assets/stock-lungs.jpg';
import stockLab from '../assets/stock-lab.jpg';
import stockConsult from '../assets/stock-consult.jpg';
import stockLifestyle from '../assets/stock-lifestyle.jpg';
import stockDiet from '../assets/stock-diet.jpg';
import stockExam from '../assets/stock-exam.jpg';
import stockSample from '../assets/stock-sample.jpg';
import stockCheckup from '../assets/stock-checkup.jpg';

const FOOTER_LOGO_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 170" width="720" height="170">
  <rect x="6" y="15" width="140" height="140" rx="34" fill="#0b4a4d"/>
  <path d="M26 92h26l12-30 18 58 16-44 8 16h22" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M112 34c0 0-17 19-17 30a17 17 0 0 0 34 0c0-11-17-30-17-30Z" fill="#5fd3c8"/>
  <text x="172" y="88" font-family="'Plus Jakarta Sans', 'Manrope', sans-serif" font-size="46" font-weight="800" fill="#0d3b4f">Dr Gautam Gorityala</text>
  <text x="174" y="132" font-family="'Manrope', Arial, sans-serif" font-size="23" font-weight="700" letter-spacing="2.8" fill="#0e7f7c">PHYSICIAN &amp; DIABETOLOGIST</text>
</svg>`;

export const FOOTER_LOGO_DATA_URI = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(FOOTER_LOGO_SVG)}`;

export const ASSETS = {
  doctorPortrait,
  doctorCutout,
  opdPoster,
  profileCard,
  doctorScrubs,
  stockDiabetes,
  stockBp,
  stockElderly,
  stockLungs,
  stockLab,
  stockConsult,
  stockLifestyle,
  stockDiet,
  stockExam,
  stockSample,
  stockCheckup,
} as const;

export interface ServiceItem {
  slug: string;
  number: string;
  title: string;
  telugu: string;
  image: string;
  summary: string;
  overview: string;
  urgentExtra?: string;
  includeUrgentNote: boolean;
  items: string[];
  care: string[];
}

export interface ClinicLocation {
  number: string;
  areaTag: string;
  name: string;
  address: string;
  days: string;
  timings: { label: string; time: string }[];
  mapLink: string;
  mapEmbed: string;
}

export interface PreviousHospital {
  name: string;
  area: string;
}

export interface ApproachCard {
  number: string;
  title: string;
  text: string;
}

export interface JourneyStep {
  number: string;
  title: string;
  text: string;
}

export interface ConditionGroup {
  number: string;
  title: string;
  slug: string;
  conditions: string[];
}

export interface HealthTip {
  number: string;
  tag: string;
  title: string;
  text: string;
  linkLabel: string;
  slug: string;
}

export interface CommunityCard {
  icon: 'phone' | 'kit' | 'oxygen' | 'hands';
  figure?: string;
  title: string;
  text: string;
}

export interface Testimonial {
  initial: string;
  name: string;
  note: string;
  rating: number;
  text: string;
}

export interface FaqItem {
  number: string;
  q: string;
  a: string;
}

export interface GalleryItem {
  image: string;
  title: string;
  category: 'Doctor' | 'Announcements';
}

export interface CreditItem {
  number: string;
  subject: string;
  author: string;
  license: string;
  url: string;
}

export interface LegalSection {
  heading: string;
  paragraphs: string[];
}

export interface LegalDocument {
  eyebrow: string;
  breadcrumb: string;
  title: string;
  updated: string;
  sections: LegalSection[];
}

export const CLINIC = {
  name: 'Dr Gautam Gorityala',
  role: 'Consultant Physician & Diabetologist',
  credentials: 'MBBS, DNB (General Medicine)',
  experience: '9+ Years of medical practice',
  teluguTagline: 'షుగర్, థైరాయిడ్, బీపీ, ఆస్తమా మరియు దీర్ఘకాలిక వ్యాధులకై సంప్రదించండి',
  phoneDisplay: '+91 93461 76484',
  phoneHref: 'tel:+919346176484',
  apolloPhone: '1860 258 1066',
  email: 'drgautamgorityala@gmail.com',
  emailHref: 'mailto:drgautamgorityala@gmail.com',
  whatsappNumber: '919346176484',
  whatsappHref: 'https://wa.me/919346176484',
  prescripUrl: 'https://digiclinics.prescrip.in/welcome/609c407021ce9e40f8873343',
  primaryLocationShort: 'Apollo Hospitals, DRDO Kanchanbagh, Hyderabad',
  copyright:
    '© 2026 Dr Gautam Gorityala, Consultant Physician & Diabetologist. Information on this site is general and does not replace a consultation.',
};

export const CLINIC_SELECT_OPTIONS = [
  'Apollo Hospitals – DRDO Kanchanbagh',
  'Padma Nursing Home – Karmanghat',
  'Vaidyalaya Speciality Clinics – LB Nagar',
] as const;

export const REASON_SELECT_OPTIONS = [
  'Diabetes & Thyroid',
  'Blood Pressure, Weight & Lifestyle',
  'Asthma & COPD',
  'Infections, Fever & Anemia',
  'Complex & Autoimmune Conditions',
  'Geriatric Care',
  'Other',
] as const;

export const SHARED_URGENT_NOTE =
  'For chest pain, severe breathing difficulty, fainting, seizures or other serious symptoms, seek emergency medical care immediately. Do not wait for a routine appointment.';

export const SERVICES: ServiceItem[] = [
  {
    slug: 'diabetes-thyroid',
    number: '01',
    title: 'Diabetes & Thyroid',
    telugu: 'షుగర్ & థైరాయిడ్',
    image: ASSETS.stockDiabetes,
    summary: 'Sugar and thyroid control that fits your daily life.',
    overview:
      'Diabetes often requires ongoing management. Thyroid conditions vary in cause and duration. Assessment and treatment depend on individual needs, and are planned around your test results, your meals and routine, and the other medicines you take.',
    includeUrgentNote: true,
    items: [
      'Type 1, type 2 and gestational diabetes',
      'High sugars despite tablets or insulin',
      'Starting or adjusting insulin',
      'Underactive or overactive thyroid',
      'Thyroid swelling or abnormal thyroid tests',
    ],
    care: [
      'Diabetes assessment and HbA1c review',
      'Tablet and insulin planning',
      'Screening for kidney, eye, nerve and heart complications',
      'Thyroid evaluation and treatment',
    ],
  },
  {
    slug: 'bp-lifestyle',
    number: '02',
    title: 'Blood Pressure, Weight & Lifestyle',
    telugu: 'బీపీ & జీవనశైలి',
    image: ASSETS.stockBp,
    summary: 'Assessment and long-term care for blood pressure, weight and cholesterol.',
    overview:
      'Blood pressure, weight and cholesterol management may help reduce health risks. High blood pressure often causes no symptoms, so regular checks matter. Individual targets and treatment depend on clinical assessment.',
    includeUrgentNote: true,
    items: [],
    care: [
      'Blood pressure assessment and treatment',
      'Heart and kidney risk check',
      'Weight and diet guidance',
      'Long-term follow-up plans',
    ],
  },
  {
    slug: 'asthma-copd',
    number: '03',
    title: 'Asthma & COPD',
    telugu: 'ఆస్తమా & సీఓపీడీ',
    image: ASSETS.stockLungs,
    summary: 'Assessment of breathing problems and review of inhaler treatment.',
    overview:
      'Wheezing, breathlessness and a cough that keeps coming back can be signs of asthma or COPD. Inhaler technique and treatment should be reviewed individually.',
    urgentExtra:
      'Severe breathlessness or difficulty speaking due to breathing problems requires urgent medical assessment. Go to the nearest emergency department.',
    includeUrgentNote: true,
    items: [
      'Wheezing, breathlessness and allergies',
      'Chronic cough',
      'Asthma attacks',
      'COPD in smokers and former smokers',
      'Chest infections that keep coming back',
    ],
    care: [
      'Breathing assessment',
      'Choosing the right inhaler and teaching its use',
      'Action plan for flare-ups',
      'Vaccination advice',
    ],
  },
  {
    slug: 'fever-infection',
    number: '04',
    title: 'Infections, Fever & Anemia',
    telugu: 'జ్వరం & ఇన్ఫెక్షన్లు',
    image: ASSETS.stockLab,
    summary: 'Getting to the cause of fever, infection and tiredness.',
    overview:
      'Many fevers settle in a few days. A fever that lasts, keeps returning or has no clear cause (PUO) needs a careful history, examination and the right tests. Anemia is one possible cause of tiredness and is assessed individually.',
    includeUrgentNote: false,
    items: [],
    care: [
      'Detailed evaluation of prolonged fever',
      'Targeted blood and imaging tests',
      'Treatment of infections',
      'Finding and correcting the cause of anemia',
    ],
  },
  {
    slug: 'complex-care',
    number: '05',
    title: 'Complex & Autoimmune Conditions',
    telugu: 'క్లిష్టమైన వ్యాధులు',
    image: ASSETS.stockConsult,
    summary: 'When several organs are involved or the diagnosis is unclear.',
    overview:
      'Some illnesses involve many organs at once, or do not fit a clear pattern. Care includes evaluation, ongoing management and coordination with the relevant specialists when needed. Some autoimmune conditions are best managed together with a specialist, and referral is arranged when it is.',
    includeUrgentNote: true,
    items: [
      'Multi-systemic disease',
      'Autoimmune disorders',
      'Joint pain, arthritis and musculoskeletal problems',
      'Complex diagnostic cases',
      'Unexplained weight loss or symptoms',
    ],
    care: [
      'Comprehensive internal medicine evaluation',
      'Step-by-step diagnostic work-up',
      'Long-term management plans',
      'Coordination with other specialists',
    ],
  },
  {
    slug: 'geriatric-care',
    number: '06',
    title: 'Geriatric Care',
    telugu: 'వృద్ధుల సంరక్షణ',
    image: ASSETS.stockElderly,
    summary: 'Whole-person care for older adults and their families.',
    overview:
      'Older adults often live with several conditions and take many medicines. Care is planned around the whole person, with a review of all medicines and support for families and caregivers.',
    includeUrgentNote: true,
    items: [
      'Several long-term conditions together',
      'Many medicines (polypharmacy)',
      'Falls, weakness and poor balance',
      'Memory problems and confusion',
      'Poor appetite and weight loss',
    ],
    care: [
      'Comprehensive geriatric assessment',
      'Medicine review and simplification',
      'Assessment of falls and frailty risk',
      'Guidance for families and caregivers',
    ],
  },
];

export const COMMON_CONDITION_TILES = [
  { label: 'Diabetes', slug: 'diabetes-thyroid', icon: 'diabetes' as const },
  { label: 'Thyroid', slug: 'diabetes-thyroid', icon: 'thyroid' as const },
  { label: 'Hypertension', slug: 'bp-lifestyle', icon: 'heart' as const },
  { label: 'Asthma & COPD', slug: 'asthma-copd', icon: 'lungs' as const },
  { label: 'Fever & Infections', slug: 'fever-infection', icon: 'fever' as const },
  { label: 'Obesity', slug: 'bp-lifestyle', icon: 'weight' as const },
  { label: 'Elderly Care', slug: 'geriatric-care', icon: 'elderly' as const },
];

export const STATS = [
  { figure: '9', accent: '+', label: 'Years of medical practice' },
  { figure: '10', accent: 'K+', label: 'Patients treated' },
  { figure: '3', accent: '', label: 'Places to consult: DRDO, Karmanghat and LB Nagar' },
  { figure: '6', accent: '', label: 'Days a week, Monday to Saturday' },
];

export const CLINIC_LOCATIONS: ClinicLocation[] = [
  {
    number: '01',
    areaTag: 'Karmanghat',
    name: 'Padma Nursing Home',
    address: 'Karmanghat, Hyderabad',
    days: 'Monday – Saturday',
    timings: [
      { label: 'Morning', time: '9:30 AM – 10:30 AM' },
      { label: 'Evening', time: '5:30 PM – 7:00 PM' },
    ],
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Padma+Nursing+Home+Karmanghat+Hyderabad',
    mapEmbed: 'https://www.google.com/maps?q=Padma%20Nursing%20Home%20Karmanghat%20Hyderabad&z=15&output=embed',
  },
  {
    number: '02',
    areaTag: 'L.B. Nagar',
    name: 'Vaidyalaya Speciality Clinics',
    address: 'L.B. Nagar, Hyderabad',
    days: 'Monday – Saturday',
    timings: [
      { label: 'Morning', time: '10:30 AM – 11:30 AM' },
      { label: 'Evening', time: '7:00 PM – 9:00 PM' },
    ],
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Vaidyalaya+Speciality+Clinics+LB+Nagar+Hyderabad',
    mapEmbed: 'https://www.google.com/maps?q=Vaidyalaya%20Speciality%20Clinics%20LB%20Nagar%20Hyderabad&z=15&output=embed',
  },
  {
    number: '03',
    areaTag: 'Kanchanbagh',
    name: 'Apollo Hospitals',
    address: '1st Floor, DRDO Kanchanbagh, Hyderabad',
    days: 'Monday – Saturday',
    timings: [{ label: 'Daytime', time: '11:00 AM – 4:00 PM' }],
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Apollo+Hospitals+DRDO+Kanchanbagh+Hyderabad',
    mapEmbed: 'https://www.google.com/maps?q=Apollo%20Hospitals%20DRDO%20Kanchanbagh%20Hyderabad&z=15&output=embed',
  },
];

export const PREVIOUS_HOSPITALS: PreviousHospital[] = [
  { name: 'Yashoda Hospitals', area: 'Malakpet' },
  { name: 'Orange Hospitals', area: 'L.B. Nagar' },
  { name: 'Rushcare Hospitals', area: 'L.B. Nagar' },
  { name: 'Rakshita Hospital', area: 'Chaitanyapuri' },
  { name: 'Rajeshwari Nursing Home', area: 'Hayathnagar' },
  { name: 'People’s Multi Specialty Hospital', area: 'Mall – Yacharam' },
  { name: 'Mahonia Multi Specialty Hospital', area: 'Manneguda' },
  { name: 'Manogna Multi Speciality Hospital', area: 'Abdullapurmet' },
];

export const APPROACH_CARDS: ApproachCard[] = [
  {
    number: '01',
    title: 'Trained in diabetology',
    text: 'A fellowship in diabetology and CCEBDM training, alongside internal medicine.',
  },
  {
    number: '02',
    title: 'One doctor. The whole picture.',
    text: 'Diabetes, blood pressure, thyroid and lung conditions considered together by the same physician.',
  },
  {
    number: '03',
    title: 'Time to listen & explain',
    text: 'Patient education and counselling help you understand your condition and treatment.',
  },
  {
    number: '04',
    title: 'Follow-ups, wherever you are',
    text: 'Phone and video consultations for follow-ups and non-emergency concerns.',
  },
  {
    number: '05',
    title: 'Care for older adults',
    text: 'Training in integrated geriatric care (CCIGC), with support for patients and their families.',
  },
  {
    number: '06',
    title: 'Three convenient locations',
    text: 'Apollo Hospitals – DRDO, Padma Nursing Home – Karmanghat and Vaidyalaya Speciality Clinics – L.B. Nagar.',
  },
];

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    number: '01',
    title: 'Request an appointment',
    text: 'Call +91 93461 76484 or send a request through the Contact page.',
  },
  {
    number: '02',
    title: 'Attend your consultation',
    text: 'Bring previous prescriptions, recent reports and a list of your medicines.',
  },
  {
    number: '03',
    title: 'Discuss assessment and care plan',
    text: 'Your symptoms and test results are explained, and a care plan is agreed with you.',
  },
  {
    number: '04',
    title: 'Arrange follow-up if needed',
    text: 'Follow-up visits are planned when your condition needs them.',
  },
];

export const JOURNEY_FIGURES = [
  { image: ASSETS.stockConsult, label: 'Unhurried consultations' },
  { image: ASSETS.stockDiabetes, label: 'Diabetes review' },
  { image: ASSETS.stockSample, label: 'Tests when needed' },
  { image: ASSETS.stockDiet, label: 'Diet & lifestyle guidance' },
];

export const CONDITION_GROUPS: ConditionGroup[] = [
  {
    number: '01',
    title: 'Diabetes & Thyroid',
    slug: 'diabetes-thyroid',
    conditions: ['Diabetes', 'Thyroid'],
  },
  {
    number: '02',
    title: 'Blood Pressure, Weight & Lifestyle',
    slug: 'bp-lifestyle',
    conditions: ['Hypertension', 'Obesity', 'Lifestyle disorders', 'High cholesterol'],
  },
  {
    number: '03',
    title: 'Asthma & COPD',
    slug: 'asthma-copd',
    conditions: ['Asthma', 'COPD'],
  },
  {
    number: '04',
    title: 'Infections, Fever & Anemia',
    slug: 'fever-infection',
    conditions: [
      'Anemia',
      'Infection',
      'Fever without a cause (PUO)',
      'Dengue & malaria',
      'Hepatitis',
      'Snake bite & poisoning',
    ],
  },
  {
    number: '05',
    title: 'Complex & Autoimmune Conditions',
    slug: 'complex-care',
    conditions: ['Multi-systemic disease', 'Autoimmune disorders', 'Complex diagnostic cases', 'Arthritis'],
  },
  {
    number: '06',
    title: 'Geriatric Care',
    slug: 'geriatric-care',
    conditions: ['Geriatric care'],
  },
];

export const HEALTH_TIPS: HealthTip[] = [
  {
    number: '01',
    tag: 'Diabetes',
    title: 'Understanding your HbA1c levels',
    text: 'HbA1c reflects average blood glucose over roughly two to three months. Your doctor will recommend how often to test based on your treatment and glucose control.',
    linkLabel: 'Diabetes & Thyroid Care',
    slug: 'diabetes-thyroid',
  },
  {
    number: '02',
    tag: 'Blood pressure',
    title: 'Why regular blood pressure monitoring matters',
    text: 'High blood pressure often has no symptoms. Ask your doctor how often to check it based on your age, readings and risk factors. Do not stop prescribed medicines without medical advice.',
    linkLabel: 'Blood Pressure Care',
    slug: 'bp-lifestyle',
  },
  {
    number: '03',
    tag: 'Asthma & COPD',
    title: 'The importance of correct inhaler technique',
    text: 'Correct inhaler technique helps medicine reach the lungs. Bring your inhaler to your appointment so your technique can be reviewed.',
    linkLabel: 'Asthma & COPD Care',
    slug: 'asthma-copd',
  },
  {
    number: '04',
    tag: 'Fever',
    title: 'When to seek medical attention for fever',
    text: 'Seek medical advice for persistent or recurring fever. Seek urgent care for severe breathlessness, confusion, significant bleeding or rapidly worsening illness; do not wait three days.',
    linkLabel: 'Fever & Infection Care',
    slug: 'fever-infection',
  },
];

export const COMMUNITY = {
  quote:
    'Healthcare is not just a profession, it is a commitment to humanity. Every life we touch, every patient we heal, strengthens our resolve to serve.',
  quoteBy: 'Dr. Gautam Gorityala',
  items: [
    {
      icon: 'phone',
      title: 'Free telephonic consultations',
      text: 'Free medical advice over the phone for patients in need, so care reaches everyone.',
    },
    {
      icon: 'kit',
      title: 'COVID quarantine kits',
      text: 'Essential quarantine kits distributed to affected families during the pandemic.',
    },
    {
      icon: 'oxygen',
      figure: '50,000+ L',
      title: 'Oxygen supply',
      text: 'More than 50,000 litres of oxygen donated to critical patients during the COVID-19 crisis.',
    },
    {
      icon: 'hands',
      title: 'Migrant labourer support',
      text: 'Funds and essential supplies for migrant workers affected by the lockdowns.',
    },
  ] satisfies CommunityCard[],
};

export const TESTIMONIALS: Testimonial[] = [
  {
    initial: 'R',
    name: 'Ramesh Kumar',
    note: 'Verified patient',
    rating: 5,
    text: 'Dr. Gorityala is an exceptional physician. His detailed explanation of my diabetes condition and the personalized treatment plan has helped me manage my blood sugar levels effectively. He truly cares about his patients.',
  },
  {
    initial: 'L',
    name: 'Lakshmi Devi',
    note: 'Verified patient',
    rating: 5,
    text: 'I consulted Dr. Gorityala for my mother’s geriatric care. His patience and expertise in handling elderly patients is remarkable. He takes time to explain everything and never rushes through appointments.',
  },
  {
    initial: 'S',
    name: 'Suresh Reddy',
    note: 'Verified patient',
    rating: 5,
    text: 'During the COVID-19 pandemic, Dr. Gorityala provided excellent telephonic consultation when I couldn’t visit the hospital. His online monitoring package was thorough and reassuring during a difficult time.',
  },
  {
    initial: 'A',
    name: 'Anita Sharma',
    note: 'Verified patient',
    rating: 5,
    text: 'I was suffering from hypertension for years before consulting Dr. Gorityala. His systematic approach and lifestyle recommendations have brought my BP under control without excessive medication.',
  },
  {
    initial: 'M',
    name: 'Mohammad Ali',
    note: 'Verified patient',
    rating: 5,
    text: 'Dr. Gorityala treated my father for a complex infectious disease. His expertise and timely intervention made all the difference. We are forever grateful for his compassionate care.',
  },
  {
    initial: 'P',
    name: 'Priya Patel',
    note: 'Verified patient',
    rating: 5,
    text: 'The best general physician I have ever consulted. Dr. Gorityala’s thorough diagnostic approach and clear communication style makes you feel confident about your treatment. Highly recommended!',
  },
];

export const FAQS: FaqItem[] = [
  {
    number: '01',
    q: 'What are the consultation timings?',
    a: 'Monday to Saturday: Padma Nursing Home – Karmanghat: 9:30–10:30 AM and 5:30–7:00 PM; Vaidyalaya Speciality Clinics – LB Nagar: 10:30–11:30 AM and 7:00–9:00 PM; Apollo Hospitals – DRDO Kanchanbagh: 11:00 AM–4:00 PM. Sunday: by prior appointment only. See Contact Us for addresses and directions.',
  },
  {
    number: '02',
    q: 'How do I book an appointment?',
    a: 'Call +91 93461 76484, book online through the link on the Contact page, or send a request through the appointment form. For the Apollo DRDO OPD you can also call Apollo’s appointment line, 1860 258 1066. A request is not a confirmed appointment until the clinic calls you.',
  },
  {
    number: '03',
    q: 'Where does Dr Gautam consult?',
    a: 'At Apollo Hospitals – DRDO Kanchanbagh (1st floor), Padma Nursing Home – Karmanghat, and Vaidyalaya Speciality Clinics – LB Nagar.',
  },
  {
    number: '04',
    q: 'What should I bring to my first consultation?',
    a: 'Bring previous prescriptions, recent reports, a list of your medicines, and home glucose or BP records if available.',
  },
  {
    number: '05',
    q: 'Do I need to come fasting?',
    a: 'Fast only if instructed by your healthcare team. Ask about your medicines before fasting.',
  },
  {
    number: '06',
    q: 'Do you offer online or telephone consultations?',
    a: 'Please contact the clinic on +91 93461 76484 to ask whether a telephone or online consultation is available for your situation.',
  },
  {
    number: '07',
    q: 'Does the doctor provide care for elderly patients with multiple health conditions?',
    a: 'Yes. Dr Gautam provides adult medical care, including for older adults living with several long-term conditions, and reviews all the medicines they take.',
  },
  {
    number: '08',
    q: 'What is a physician (internal medicine specialist)?',
    a: 'A physician diagnoses and treats illnesses of adults without surgery, such as diabetes, BP, thyroid, infections, lung and multi-organ conditions, and coordinates with other specialists when needed.',
  },
  {
    number: '09',
    q: 'What should I do in an emergency?',
    a: 'For chest pain, severe breathing difficulty, fainting, seizures or other serious symptoms, seek emergency medical care immediately. Do not wait for a routine appointment or WhatsApp reply.',
  },
];

export const DOCTOR_PROFILE = {
  narrative: [
    {
      heading: 'Professional introduction',
      text: 'Dr Gautam Gorityala is a consultant physician and diabetologist in Hyderabad with more than nine years of medical practice. He cares for adults with diabetes, thyroid disorders, high blood pressure and other long-term conditions.',
    },
    {
      heading: 'Education & qualifications',
      text: 'He studied medicine (MBBS) at Rajiv Gandhi Institute of Medical Sciences (RIMS), Adilabad, and completed his DNB in General Medicine at Yashoda Super Speciality Hospital, Malakpet. He has also completed certificate courses in evidence-based diabetes management (CCEBDM), integrated geriatric care (CCIGC) and infection control (NHCA).',
    },
    {
      heading: 'Clinical experience',
      text: 'He currently consults at Apollo Hospitals – DRDO Kanchanbagh, Padma Nursing Home – Karmanghat and Vaidyalaya Speciality Clinics – LB Nagar. He has previously worked at several hospitals in Hyderabad, listed below.',
    },
    {
      heading: 'Approach to care',
      text: 'He takes time to explain each condition and its treatment, and plans care around your test results, daily routine and the other medicines you take. When a problem needs another specialist, he coordinates with them.',
    },
  ],
  qualifications: [
    { title: 'MBBS', text: 'Rajiv Gandhi Institute of Medical Sciences (RIMS), Adilabad' },
    { title: 'DNB (General Medicine)', text: 'Yashoda Super Speciality Hospital, Malakpet' },
    { title: 'Fellowship in Diabetology', text: 'Advanced training in diabetes care' },
    { title: 'CCEBDM', text: 'Certificate course in evidence-based diabetes management' },
    { title: 'CCIGC', text: 'Certificate course in integrated geriatric care' },
    { title: 'NHCA certification', text: 'Infection control and prevention management' },
  ],
  activities: [
    'Expert speaker on The Heart Talk with Huma Qureshi, a heart-health awareness podcast (patient education initiative by Ajanta Pharma)',
    'Diabetes, thyroid and blood pressure managed together, not in separate silos',
    'Unexplained fever and complex cases worked up step by step',
    'Older adults on many medicines reviewed as a whole',
    'Telephonic and video consultations for follow-ups',
  ],
};

export const CARE_APPROACH_ITEMS = [
  {
    number: '01',
    image: ASSETS.stockConsult,
    title: 'Unhurried consultation',
    text: 'Your history, current medicines and previous reports are gone through before anything new is advised.',
  },
  {
    number: '02',
    image: ASSETS.stockDiabetes,
    title: 'Diabetes review',
    text: 'Sugar readings and HbA1c are reviewed and treatment adjusted, with regular checks for complications.',
  },
  {
    number: '03',
    image: ASSETS.stockSample,
    title: 'Tests that are needed',
    text: 'Blood tests and scans are advised when they will change the treatment, and the results are explained to you.',
  },
  {
    number: '04',
    image: ASSETS.stockDiet,
    title: 'Diet and lifestyle',
    text: 'Practical advice on food, activity and sleep that fits an Indian home and a working day.',
  },
  {
    number: '05',
    image: ASSETS.stockElderly,
    title: 'Care for older adults',
    text: 'Medicine lists are simplified and falls, memory and nutrition are checked as part of routine care.',
  },
  {
    number: '06',
    image: ASSETS.stockCheckup,
    title: 'Regular follow-up',
    text: 'Long-term conditions need steady care. Follow-up visits are planned so nothing is missed.',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  { image: ASSETS.doctorPortrait, title: 'Dr Gautam Gorityala', category: 'Doctor' },
  { image: ASSETS.doctorScrubs, title: 'Dr Gautam Gorityala', category: 'Doctor' },
  { image: ASSETS.profileCard, title: 'Qualifications and consulting locations', category: 'Doctor' },
  { image: ASSETS.opdPoster, title: 'OPD at Apollo Hospitals, DRDO Kanchanbagh', category: 'Announcements' },
];

export const CREDITS: CreditItem[] = [
  {
    number: '01',
    subject: 'Blood sugar test',
    author: 'Reversing Your Diabetes Today',
    license: 'CC0',
    url: 'https://commons.wikimedia.org/wiki/File:Testing_Blood_Sugar_Levels.jpg',
  },
  {
    number: '02',
    subject: 'Blood pressure monitor',
    author: 'Shixart1985',
    license: 'CC BY 2.0',
    url: 'https://commons.wikimedia.org/wiki/File:A_female_doctor_who_measures_her_own_blood_pressure_with_a_digital_device.jpg',
  },
  {
    number: '03',
    subject: 'Blood pressure check',
    author: 'Bill Branson, National Cancer Institute',
    license: 'Public domain',
    url: 'https://commons.wikimedia.org/wiki/File:Doctor_takes_blood_pressure.jpg',
  },
  {
    number: '04',
    subject: 'Asthma inhaler',
    author: 'NIAID',
    license: 'CC BY 2.0',
    url: 'https://commons.wikimedia.org/wiki/File:Asthma_Inhaler_(29172634251).jpg',
  },
  {
    number: '05',
    subject: 'Blood sample',
    author: 'National Eye Institute',
    license: 'CC BY 2.0',
    url: 'https://commons.wikimedia.org/wiki/File:Checking_Blood_Sample_(9955279835).jpg',
  },
  {
    number: '06',
    subject: 'Stethoscope',
    author: 'Shixart1985',
    license: 'CC BY 2.0',
    url: 'https://commons.wikimedia.org/wiki/File:Close-up_of_a_stethoscope_chest_piece_in_a_womans_hand_with_a_blurry_background.jpg',
  },
  {
    number: '07',
    subject: 'Stethoscope on an apple',
    author: 'Shixart1985',
    license: 'CC BY 2.0',
    url: 'https://commons.wikimedia.org/wiki/File:Stethoscope_on_an_apple_closeup.jpg',
  },
  {
    number: '08',
    subject: 'Wellness assessment',
    author: 'Shixart1985',
    license: 'CC BY 2.0',
    url: 'https://commons.wikimedia.org/wiki/File:Health_monitoring_with_fresh_juice_and_a_stethoscope_during_a_wellness_assessment.jpg',
  },
  {
    number: '09',
    subject: 'Chest X-ray',
    author: 'Ptrump16',
    license: 'CC BY-SA 4.0',
    url: 'https://commons.wikimedia.org/wiki/File:Chest_X-ray.jpg',
  },
  {
    number: '10',
    subject: 'Examination',
    author: 'Shixart1985',
    license: 'CC BY 2.0',
    url: 'https://commons.wikimedia.org/wiki/File:Female_doctor_listens_to_the_patient_using_a_stethoscope_closeup.jpg',
  },
  {
    number: '11',
    subject: 'Blood sample tube',
    author: 'Dotodot',
    license: 'CC BY-SA 4.0',
    url: 'https://commons.wikimedia.org/wiki/File:Tube_with_blood_sample.jpg',
  },
  {
    number: '12',
    subject: 'Health check-up',
    author: 'Shixart1985',
    license: 'CC BY 2.0',
    url: 'https://commons.wikimedia.org/wiki/File:Health_checkup_in_a_cozy_room_with_a_stethoscope_and_a_patient_revealing_their_back_undefined.jpg',
  },
];

export const LEGAL_DOCUMENTS: Record<'privacy' | 'terms' | 'disclaimer', LegalDocument> = {
  privacy: {
    eyebrow: 'Privacy Policy',
    breadcrumb: 'Privacy Policy',
    title: 'How your information is handled.',
    updated: 'Last updated: December 2026',
    sections: [
      {
        heading: 'What we collect',
        paragraphs: [
          'When you use the appointment request forms on this website, you enter details such as the patient’s name, mobile number, preferred clinic, and optionally patient type, reason for consultation, preferred date, and preferred time.',
        ],
      },
      {
        heading: 'How we use it',
        paragraphs: [
          'Your entered details are formatted into a pre-filled WhatsApp message (or email fallback) on your device so you can send the appointment request directly to the clinic team to arrange or confirm a consultation slot.',
        ],
      },
      {
        heading: 'Who can see it',
        paragraphs: [
          'This website is hosted as a static site and does not store your form submissions on a web server database. Details are shared only with the clinic contact channel you choose to message or call.',
        ],
      },
      {
        heading: 'How it is protected',
        paragraphs: [
          'The site is served over HTTPS. Because appointment forms open WhatsApp or your email client directly, please avoid sharing sensitive medical documents or emergency details through routine enquiry forms.',
        ],
      },
      {
        heading: 'How long we keep it',
        paragraphs: [
          'This static website does not retain submitted appointment form entries after you send or clear them in your browser.',
        ],
      },
      {
        heading: 'Health tools',
        paragraphs: [
          'The Indian Diabetes Risk Score (IDRS) and BMI calculator on the Health tools page run purely in your browser. Your answers and measurements stay on your device and are not sent anywhere.',
        ],
      },
      {
        heading: 'Phone, WhatsApp and online booking',
        paragraphs: [
          'If you call the clinic, send a WhatsApp message, or book online through Prescrip (digiclinics.prescrip.in), those communications are governed by the respective service’s privacy terms and the clinic’s patient care practices.',
        ],
      },
      {
        heading: 'Your choices',
        paragraphs: [
          'Using the online request form is optional. You can also book an appointment directly by calling +91 93461 76484 or visiting the OPD in person.',
        ],
      },
      {
        heading: 'Questions about this page',
        paragraphs: [
          'If you have questions about how your information is handled, call +91 93461 76484 or email drgautamgorityala@gmail.com.',
        ],
      },
    ],
  },
  terms: {
    eyebrow: 'Terms of Use',
    breadcrumb: 'Terms of Use',
    title: 'Using this website.',
    updated: 'Last updated: December 2026',
    sections: [
      {
        heading: 'General information only',
        paragraphs: [
          'Content on this website is provided for general patient information about Dr Gautam Gorityala’s clinics, services, and common adult medical conditions. It is not medical advice and does not establish a doctor–patient relationship.',
        ],
      },
      {
        heading: 'Appointment requests',
        paragraphs: [
          'Submitting an appointment request is not a confirmed booking. Consultation timings and availability depend on the clinic schedule and are confirmed by the clinic team via phone or WhatsApp.',
        ],
      },
      {
        heading: 'Accuracy',
        paragraphs: [
          'Reasonable care is taken to keep clinic timings, locations, and medical information up to date, though OPD schedules may occasionally change on holidays or hospital duty days. Please call +91 93461 76484 to confirm before visiting.',
        ],
      },
      {
        heading: 'Links to other websites',
        paragraphs: [
          'Links to external services such as Google Maps, WhatsApp, Prescrip, and Wikimedia Commons are provided for convenience. We are not responsible for the content or availability of external sites.',
        ],
      },
      {
        heading: 'Content and images',
        paragraphs: [
          'Photographs of Dr Gautam Gorityala belong to the practice. Illustrative medical photographs are used under open licences and attributed on the Image credits page.',
        ],
      },
      {
        heading: 'Changes',
        paragraphs: [
          'These terms and the website content may be updated from time to time without prior notice.',
        ],
      },
      {
        heading: 'Questions about this page',
        paragraphs: [
          'For questions regarding this website, contact +91 93461 76484 or drgautamgorityala@gmail.com.',
        ],
      },
    ],
  },
  disclaimer: {
    eyebrow: 'Medical Disclaimer',
    breadcrumb: 'Medical Disclaimer',
    title: 'General information, not a diagnosis.',
    updated: 'Last updated: December 2026',
    sections: [
      {
        heading: 'Not a substitute for a consultation',
        paragraphs: [
          'Information on this website—including condition descriptions, health tips, FAQs, and service pages—is for general awareness only and does not replace an in-person medical evaluation, diagnosis, or personalised treatment plan.',
        ],
      },
      {
        heading: 'Emergencies',
        paragraphs: [
          'For chest pain, severe breathing difficulty, fainting, seizures, severe bleeding, or other medical emergencies, go to the nearest hospital emergency department immediately. Do not wait for a routine appointment form or WhatsApp reply.',
        ],
      },
      {
        heading: 'Individual care',
        paragraphs: [
          'Medical treatment, target blood sugar or blood pressure ranges, and medication choices vary from person to person. Never start, change, or stop prescribed medicines without consulting a qualified physician.',
        ],
      },
      {
        heading: 'Health tools',
        paragraphs: [
          'The Indian Diabetes Risk Score (IDRS) and BMI calculator are screening and educational measures, not a clinical diagnosis, and do not replace blood tests or a consultation.',
        ],
      },
      {
        heading: 'Images',
        paragraphs: [
          'Illustrative medical stock photographs on this website are sourced from Wikimedia Commons and do not depict Dr Gautam Gorityala’s patients.',
        ],
      },
      {
        heading: 'Questions about this page',
        paragraphs: [
          'If you have medical concerns or need an appointment, please call +91 93461 76484 or email drgautamgorityala@gmail.com.',
        ],
      },
    ],
  },
};

export interface AppointmentPayload {
  name: string;
  phone: string;
  clinic: string;
  concern?: string;
  date?: string;
  patientType?: string;
  time?: string;
}

export function buildAppointmentMessage(payload: AppointmentPayload): string {
  return [
    'Hello, I would like to request an appointment with Dr Gautam Gorityala.',
    `Patient name: ${payload.name.trim()}`,
    `Mobile: ${payload.phone.trim()}`,
    `Preferred clinic: ${payload.clinic}`,
    payload.patientType ? `Patient type: ${payload.patientType}` : '',
    payload.concern ? `Reason: ${payload.concern}` : '',
    payload.date ? `Preferred date: ${payload.date}` : '',
    payload.time && payload.time !== 'Any time' ? `Preferred time: ${payload.time}` : '',
  ]
    .filter(Boolean)
    .join('\n');
}

export function buildWhatsAppAppointmentUrl(payload: AppointmentPayload): string {
  return `https://wa.me/${CLINIC.whatsappNumber}?text=${encodeURIComponent(buildAppointmentMessage(payload))}`;
}

export function buildMailtoAppointmentUrl(payload: AppointmentPayload): string {
  const subject = `Appointment Request - ${payload.name.trim()}`;
  return `mailto:${CLINIC.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    buildAppointmentMessage(payload)
  )}`;
}
