export interface DoctorProfile {
  id: string;
  name: string;
  hindiTitle?: string;
  qualification: string;
  registrationNumber?: string;
  specialization: string;
  specializationHindi?: string;
  experienceDetails: string[];
  photoUrl: string;
  isPlaceholderPhoto: boolean;
  department: string;
  availabilityNote: string;
}

export interface HospitalService {
  id: string;
  title: string;
  titleHindi?: string;
  description: string;
  iconName: string;
  category: 'Women & Maternity' | 'General Medicine' | 'Critical & Surgical' | 'Diagnostics & Support';
}

export interface HospitalFacility {
  id: string;
  number: string;
  title: string;
  titleHindi?: string;
  description: string;
  imageUrl: string;
  statusNote: string;
}

export type AppointmentStatus = 'Pending Confirmation' | 'Confirmed' | 'Completed' | 'Cancelled';

export interface AppointmentInquiry {
  id: string;
  patientName: string;
  mobileNumber: string;
  doctorId: string;
  doctorName: string;
  preferredDate: string;
  healthConcern: string;
  status: AppointmentStatus;
  createdAt: string;
  staffNote?: string;
}

export interface ContactInquiry {
  id: string;
  name: string;
  mobileNumber: string;
  subject: string;
  message: string;
  createdAt: string;
  resolved: boolean;
}

export interface PatientRecord {
  id: string;
  name: string;
  mobileNumber: string;
  age?: string;
  gender?: 'Male' | 'Female' | 'Other';
  address?: string;
  lastVisitDate?: string;
  assignedDoctor?: string;
  notes?: string;
}

export interface EmergencyLog {
  id: string;
  callerName: string;
  mobileNumber: string;
  concern: string;
  timestamp: string;
  handledBy: string;
  status: 'Active' | 'Attended';
}

export interface DeskAccountEntry {
  id: string;
  date: string;
  patientOrTitle: string;
  category: 'Consultation' | 'Procedure' | 'Hospital Expense' | 'Medicine / Supply';
  type: 'Income' | 'Expense';
  amountInr: number;
  note?: string;
}

export interface AuthUser {
  role: 'admin' | 'patient';
  name: string;
  identifier: string; // email for admin, mobile for patient
}
