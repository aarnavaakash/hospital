import type { Db } from 'mongodb';
import { COLLECTIONS } from './mongo.js';

export const DEFAULT_DOCTORS = [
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

export async function ensureSeededDoctors(db: Db) {
  const col = db.collection(COLLECTIONS.doctors);
  const count = await col.countDocuments();
  if (count === 0) {
    await col.insertMany(DEFAULT_DOCTORS.map((d) => ({ ...d })));
  }
  const docs = await col.find({}, { projection: { _id: 0 } }).toArray();
  return docs;
}
