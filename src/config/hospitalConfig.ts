import type { DoctorProfile, HospitalFacility, HospitalService } from '../types/hospital';

/**
 * Central configuration file for K.K. Hospital, Jiwdhara, Bihar.
 * Update contact numbers, address, doctors, services, and facilities here.
 */
export const HOSPITAL_CONFIG = {
  name: 'K.K. Hospital',
  hindiName: 'के. के. हॉस्पिटल',
  fullTitle: 'K.K. Hospital | के. के. हॉस्पिटल',
  tagline: 'Your Health, Our Priority.',
  hindiTagline: 'आपके स्वास्थ्य और बेहतर जीवन के लिए समर्पित।',
  supportingText:
    'Quality healthcare, experienced doctors, and compassionate patient care at K.K. Hospital, Jiwdhara.',
  director: 'Kunal Kumar Patel',
  directorRole: 'JDU Leader',
  address: {
    line1: 'At Jiwdhara, Near State Bank of India, NH-28',
    line2: 'Jiwdhara, Bihar, India',
    full: 'At Jiwdhara, Near State Bank of India, NH-28, Jiwdhara, Bihar, India.',
    coordinatesDms: '26°34\'54.0"N 84°54\'34.1"E',
    coordinatesDecimal: '26.581667,84.909472',
    mapsQuery: '26.581667,84.909472',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=26.581667,84.909472',
    mapsEmbedUrl: 'https://maps.google.com/maps?q=26.581667,84.909472&hl=en&z=16&output=embed',
  },
  contacts: {
    primaryPhones: ['8969953401', '9097908139'],
    hospitalPhone1: '8969953401',
    hospitalPhone2: '9097908139',
    inquiryPerson: 'Dharmendra Kumar',
    inquiryPhone: '7366821503',
    whatsappCountryCode: '91',
  },
  notices: {
    serviceAvailability:
      'Please contact K.K. Hospital before visiting to confirm doctor availability and specific medical service timings.',
    appointmentDisclaimer:
      'Submitting this form sends an appointment inquiry. Appointments are confirmed only after verification by our hospital staff.',
    medicalDisclaimer:
      'Information provided on this website is for general healthcare awareness and hospital service details only. In case of urgent medical need, please call our hospital contact numbers immediately.',
  },
} as const;

export const INITIAL_DOCTORS: DoctorProfile[] = [
  {
    id: 'dr-sunny-kumar',
    name: 'Dr. Sunny Kumar',
    hindiTitle: 'डॉ. सनी कुमार',
    qualification: 'MBBS, Lucknow',
    registrationNumber: '65930 BCMR',
    specialization: 'General Physician',
    specializationHindi: 'सामान्य चिकित्सक (जनरल फिजिशियन)',
    experienceDetails: [
      'MBBS, Lucknow',
      'Registration Number: 65930 BCMR',
      'Medical consultation & treatment for general illnesses, fever, infections, blood pressure, and pain management',
    ],
    photoUrl: '/images/dr-sunny.jpg?v=2',
    isPlaceholderPhoto: false,
    department: 'General Medicine',
    availabilityNote: 'Contact hospital desk to confirm consultation schedule',
  },
  {
    id: 'dr-rashmi-kotoky',
    name: 'Dr. Rashmi Kotoky',
    hindiTitle: 'डॉ. रश्मि कोटोकी',
    qualification: 'MBBS (AMC, Guwahati), MD (EH), FGO (London, UK)',
    specialization: 'Obstetrics & Gynaecology',
    specializationHindi: 'स्त्री एवं प्रसूति रोग विशेषज्ञ',
    experienceDetails: [
      'Former Senior Resident, Obstetrics & Gynaecology — GLM Maternity Hospital, Government of Delhi',
      'Senior Medical Officer, Gynaecology — Tata Research Hospital, Dibrugarh, Assam',
      'Specialist in women’s healthcare, pregnancy care, normal & Caesarean delivery, and gynaecological treatment',
    ],
    photoUrl: '/images/dr-rashmi.jpg?v=2',
    isPlaceholderPhoto: false,
    department: 'Obstetrics & Gynaecology',
    availabilityNote: 'Contact hospital desk to confirm OPD & maternity schedule',
  },
];

export const HOSPITAL_SERVICES: HospitalService[] = [
  {
    id: 'womens-health',
    title: "Women's Health Treatment",
    titleHindi: 'महिला स्वास्थ्य एवं स्त्री रोग उपचार',
    description:
      'Dedicated medical consultation and treatment for various women’s health-related conditions and gynaecological care.',
    iconName: 'HeartHandshake',
    category: 'Women & Maternity',
  },
  {
    id: 'delivery-care',
    title: 'Normal & Caesarean Delivery',
    titleHindi: 'नॉर्मल एवं सिजेरियन डिलीवरी सुविधा',
    description:
      'Maternity care supporting both normal delivery and Caesarean delivery under qualified specialist supervision.',
    iconName: 'Baby',
    category: 'Women & Maternity',
  },
  {
    id: 'medical-consultation',
    title: 'Medical Consultation & Treatment',
    titleHindi: 'चिकित्सीय परामर्श एवं उपचार',
    description:
      'Comprehensive outpatient medical evaluation, diagnosis, and ongoing treatment plans for patients.',
    iconName: 'Stethoscope',
    category: 'General Medicine',
  },
  {
    id: 'nebulization',
    title: 'Nebulization Facility',
    titleHindi: 'नेबुलाइजेशन सुविधा',
    description:
      'Respiratory support through nebulization therapy for breathing difficulty, asthma, and airway congestion.',
    iconName: 'Wind',
    category: 'Diagnostics & Support',
  },
  {
    id: 'oxygen-facility',
    title: 'Oxygen Facility',
    titleHindi: 'ऑक्सीजन सुविधा',
    description:
      'Medical oxygen support facility available for patients requiring respiratory stabilization and care.',
    iconName: 'Activity',
    category: 'Critical & Surgical',
  },
  {
    id: 'icu-nicu',
    title: 'ICU / NICU Facility',
    titleHindi: 'आईसीयू / एनआईसीयू सुविधा',
    description:
      'Intensive Care Unit (ICU) and Neonatal Intensive Care Unit (NICU) support for closely monitored patient and newborn care.',
    iconName: 'HeartPulse',
    category: 'Critical & Surgical',
  },
  {
    id: 'operation-facilities',
    title: 'Operation Facilities',
    titleHindi: 'ऑपरेशन सुविधा',
    description:
      'Surgical operation theatre support for gynaecological and general surgical procedures.',
    iconName: 'ShieldPlus',
    category: 'Critical & Surgical',
  },
  {
    id: 'surgical-patient-care',
    title: 'Special Surgical Patient Care',
    titleHindi: 'शल्य चिकित्सा मरीजों के लिए विशेष सुविधा',
    description:
      'Dedicated pre-operative and post-operative care facilities for patients requiring surgical treatment.',
    iconName: 'ClipboardCheck',
    category: 'Critical & Surgical',
  },
  {
    id: 'pain-management',
    title: 'Pain Treatment',
    titleHindi: 'विभिन्न प्रकार के दर्द का उपचार',
    description:
      'Evaluation and treatment for different types of acute and chronic body pain.',
    iconName: 'Thermometer',
    category: 'General Medicine',
  },
  {
    id: 'liver-kidney',
    title: 'Liver & Kidney Treatment',
    titleHindi: 'लिवर एवं किडनी से संबंधित उपचार',
    description:
      'Medical consultation and management for liver and kidney-related health conditions.',
    iconName: 'Pill',
    category: 'General Medicine',
  },
  {
    id: 'bp-chest-back',
    title: 'BP, Chest Pain & Back Pain',
    titleHindi: 'ब्लड प्रेशर, सीने और कमर दर्द का उपचार',
    description:
      'Focused medical care for blood pressure management, chest discomfort, and back pain evaluation.',
    iconName: 'Heart',
    category: 'General Medicine',
  },
  {
    id: 'fever-infections',
    title: 'Cold, Cough, Fever, Dengue, Malaria & Typhoid',
    titleHindi: 'सर्दी, खांसी, बुखार, डेंगू, मलेरिया एवं टाइफाइड',
    description:
      'Diagnosis and medical treatment for seasonal illnesses, viral fever, dengue, malaria, and typhoid.',
    iconName: 'Microscope',
    category: 'General Medicine',
  },
];

export const HOSPITAL_FACILITIES: HospitalFacility[] = [
  {
    id: 'emergency-assistance',
    number: '01',
    title: 'Emergency Medical Assistance',
    titleHindi: 'आपातकालीन चिकित्सा सहायता',
    description:
      'Prompt initial medical attention and stabilization support. Please call our hospital phone numbers prior to arrival for immediate coordination.',
    imageUrl: '/images/facility-opd.jpg',
    statusNote: 'Call 8969953401 / 9097908139 to confirm',
  },
  {
    id: 'normal-caesarean-delivery',
    number: '02',
    title: 'Normal and Caesarean Delivery',
    titleHindi: 'नॉर्मल एवं सिजेरियन प्रसव सुविधा',
    description:
      'Maternity and delivery care managed under Obstetrics & Gynaecology guidance for safe childbirth.',
    imageUrl: '/images/appointment-care.jpg',
    statusNote: 'Specialist Gynaecology Support',
  },
  {
    id: 'icu-nicu-facility',
    number: '03',
    title: 'ICU / NICU',
    titleHindi: 'आईसीयू / एनआईसीयू सुविधा',
    description:
      'Dedicated intensive care and neonatal care monitoring unit for patients needing close clinical observation.',
    imageUrl: '/images/facility-icu.jpg',
    statusNote: 'Contact hospital desk for availability',
  },
  {
    id: 'oxygen-support',
    number: '04',
    title: 'Oxygen Support',
    titleHindi: 'ऑक्सीजन सपोर्ट',
    description:
      'Medical oxygen administration support for respiratory distress and inpatient stabilization.',
    imageUrl: '/images/facility-icu.jpg',
    statusNote: 'Available on clinical assessment',
  },
  {
    id: 'nebulization-facility',
    number: '05',
    title: 'Nebulization',
    titleHindi: 'नेबुलाइजेशन सुविधा',
    description:
      'Clean outpatient and inpatient nebulization support for cough, wheezing, and respiratory relief.',
    imageUrl: '/images/facility-opd.jpg',
    statusNote: 'OPD & Inpatient Support',
  },
  {
    id: 'operation-facilities',
    number: '06',
    title: 'Operation Facilities',
    titleHindi: 'ऑपरेशन सुविधाएं',
    description:
      'Equipped surgical facilities for Caesarean procedures and patients requiring surgical care.',
    imageUrl: '/images/facility-ot.jpg',
    statusNote: 'Scheduled & Clinical Surgical Care',
  },
];

export function formatTelHref(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  return `tel:+91${digits}`;
}

export function formatWhatsAppHref(phone: string, message: string): string {
  const digits = phone.replace(/\D/g, '');
  const fullNumber = digits.startsWith('91') ? digits : `91${digits}`;
  return `https://wa.me/${fullNumber}?text=${encodeURIComponent(message)}`;
}
