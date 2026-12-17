import React, { createContext, useContext, useEffect, useState } from 'react';
import { INITIAL_DOCTORS } from '../config/hospitalConfig';
import type {
  AppointmentInquiry,
  AppointmentStatus,
  AuthUser,
  ContactInquiry,
  DeskAccountEntry,
  DoctorProfile,
  EmergencyLog,
  PatientRecord,
} from '../types/hospital';

interface HospitalDataContextValue {
  doctors: DoctorProfile[];
  appointments: AppointmentInquiry[];
  contactInquiries: ContactInquiry[];
  patients: PatientRecord[];
  emergencyLogs: EmergencyLog[];
  deskAccounts: DeskAccountEntry[];
  authUser: AuthUser | null;
  facilityNotes: Record<string, string>;
  addAppointmentInquiry: (
    data: Omit<AppointmentInquiry, 'id' | 'status' | 'createdAt'>
  ) => AppointmentInquiry;
  updateAppointmentStatus: (id: string, status: AppointmentStatus, staffNote?: string) => void;
  addContactInquiry: (data: Omit<ContactInquiry, 'id' | 'createdAt' | 'resolved'>) => ContactInquiry;
  toggleContactResolved: (id: string) => void;
  addDoctor: (doctor: Omit<DoctorProfile, 'id'>) => void;
  updateDoctorAvailability: (id: string, availabilityNote: string) => void;
  addPatient: (patient: Omit<PatientRecord, 'id'>) => PatientRecord;
  addEmergencyLog: (log: Omit<EmergencyLog, 'id' | 'timestamp'>) => void;
  toggleEmergencyStatus: (id: string) => void;
  addDeskAccountEntry: (entry: Omit<DeskAccountEntry, 'id'>) => void;
  updateFacilityNote: (facilityId: string, note: string) => void;
  loginAdmin: (email: string, password: string) => { ok: boolean; error?: string };
  loginPatient: (name: string, mobileNumber: string) => { ok: boolean; error?: string };
  logout: () => void;
}

const STORAGE_KEYS = {
  doctors: 'kk_hospital_doctors_v1',
  appointments: 'kk_hospital_appointments_v1',
  contacts: 'kk_hospital_contacts_v1',
  patients: 'kk_hospital_patients_v1',
  emergency: 'kk_hospital_emergency_v1',
  accounts: 'kk_hospital_accounts_v1',
  auth: 'kk_hospital_auth_v1',
  facilityNotes: 'kk_hospital_facility_notes_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

const HospitalDataContext = createContext<HospitalDataContextValue | undefined>(undefined);

export const HospitalDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [doctors, setDoctors] = useState<DoctorProfile[]>(() => {
    const stored = readStorage(STORAGE_KEYS.doctors, INITIAL_DOCTORS);
    return stored.map((doc) => {
      if (doc.id === 'dr-sunny-kumar') {
        return {
          ...doc,
          photoUrl: '/images/dr-sunny.jpg?v=2',
          isPlaceholderPhoto: false,
          availabilityNote: 'Contact hospital desk to confirm consultation schedule',
        };
      }
      if (doc.id === 'dr-rashmi-kotoky') {
        return {
          ...doc,
          photoUrl: '/images/dr-rashmi.jpg?v=2',
          isPlaceholderPhoto: false,
        };
      }
      return doc;
    });
  });
  const [appointments, setAppointments] = useState<AppointmentInquiry[]>(() =>
    readStorage(STORAGE_KEYS.appointments, [])
  );
  const [contactInquiries, setContactInquiries] = useState<ContactInquiry[]>(() =>
    readStorage(STORAGE_KEYS.contacts, [])
  );
  const [patients, setPatients] = useState<PatientRecord[]>(() =>
    readStorage(STORAGE_KEYS.patients, [])
  );
  const [emergencyLogs, setEmergencyLogs] = useState<EmergencyLog[]>(() =>
    readStorage(STORAGE_KEYS.emergency, [])
  );
  const [deskAccounts, setDeskAccounts] = useState<DeskAccountEntry[]>(() =>
    readStorage(STORAGE_KEYS.accounts, [])
  );
  const [facilityNotes, setFacilityNotes] = useState<Record<string, string>>(() =>
    readStorage(STORAGE_KEYS.facilityNotes, {})
  );
  const [authUser, setAuthUser] = useState<AuthUser | null>(() =>
    readStorage(STORAGE_KEYS.auth, null)
  );

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.doctors, JSON.stringify(doctors));
  }, [doctors]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.appointments, JSON.stringify(appointments));
  }, [appointments]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.contacts, JSON.stringify(contactInquiries));
  }, [contactInquiries]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.patients, JSON.stringify(patients));
  }, [patients]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.emergency, JSON.stringify(emergencyLogs));
  }, [emergencyLogs]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.accounts, JSON.stringify(deskAccounts));
  }, [deskAccounts]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.facilityNotes, JSON.stringify(facilityNotes));
  }, [facilityNotes]);

  useEffect(() => {
    if (authUser) {
      localStorage.setItem(STORAGE_KEYS.auth, JSON.stringify(authUser));
    } else {
      localStorage.removeItem(STORAGE_KEYS.auth);
    }
  }, [authUser]);

  const addAppointmentInquiry: HospitalDataContextValue['addAppointmentInquiry'] = (data) => {
    const newItem: AppointmentInquiry = {
      ...data,
      id: `APT-${Date.now().toString().slice(-6)}`,
      status: 'Pending Confirmation',
      createdAt: new Date().toISOString(),
    };
    setAppointments((prev) => [newItem, ...prev]);

    // Also ensure patient exists in directory if not already present by mobile number
    setPatients((prev) => {
      const exists = prev.some((p) => p.mobileNumber === data.mobileNumber);
      if (exists) return prev;
      const newPatient: PatientRecord = {
        id: `PAT-${Date.now().toString().slice(-6)}`,
        name: data.patientName,
        mobileNumber: data.mobileNumber,
        assignedDoctor: data.doctorName,
        lastVisitDate: data.preferredDate,
        notes: `Appointment inquiry: ${data.healthConcern}`,
      };
      return [newPatient, ...prev];
    });

    return newItem;
  };

  const updateAppointmentStatus: HospitalDataContextValue['updateAppointmentStatus'] = (
    id,
    status,
    staffNote
  ) => {
    setAppointments((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status,
              staffNote: staffNote !== undefined ? staffNote : item.staffNote,
            }
          : item
      )
    );
  };

  const addContactInquiry: HospitalDataContextValue['addContactInquiry'] = (data) => {
    const newContact: ContactInquiry = {
      ...data,
      id: `INQ-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString(),
      resolved: false,
    };
    setContactInquiries((prev) => [newContact, ...prev]);
    return newContact;
  };

  const toggleContactResolved = (id: string) => {
    setContactInquiries((prev) =>
      prev.map((item) => (item.id === id ? { ...item, resolved: !item.resolved } : item))
    );
  };

  const addDoctor: HospitalDataContextValue['addDoctor'] = (doctor) => {
    const newDoc: DoctorProfile = {
      ...doctor,
      id: `dr-${Date.now()}`,
    };
    setDoctors((prev) => [...prev, newDoc]);
  };

  const updateDoctorAvailability = (id: string, availabilityNote: string) => {
    setDoctors((prev) =>
      prev.map((doc) => (doc.id === id ? { ...doc, availabilityNote } : doc))
    );
  };

  const addPatient: HospitalDataContextValue['addPatient'] = (patient) => {
    const record: PatientRecord = {
      ...patient,
      id: `PAT-${Date.now().toString().slice(-6)}`,
    };
    setPatients((prev) => [record, ...prev]);
    return record;
  };

  const addEmergencyLog: HospitalDataContextValue['addEmergencyLog'] = (log) => {
    const entry: EmergencyLog = {
      ...log,
      id: `EMG-${Date.now().toString().slice(-6)}`,
      timestamp: new Date().toISOString(),
    };
    setEmergencyLogs((prev) => [entry, ...prev]);
  };

  const toggleEmergencyStatus = (id: string) => {
    setEmergencyLogs((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: item.status === 'Active' ? 'Attended' : 'Active' }
          : item
      )
    );
  };

  const addDeskAccountEntry: HospitalDataContextValue['addDeskAccountEntry'] = (entry) => {
    const item: DeskAccountEntry = {
      ...entry,
      id: `ACC-${Date.now().toString().slice(-6)}`,
    };
    setDeskAccounts((prev) => [item, ...prev]);
  };

  const updateFacilityNote = (facilityId: string, note: string) => {
    setFacilityNotes((prev) => ({ ...prev, [facilityId]: note }));
  };

  const loginAdmin: HospitalDataContextValue['loginAdmin'] = (email, password) => {
    const normalizedEmail = email.trim().toLowerCase();
    if (
      (normalizedEmail === 'admin@kkhospital.in' || normalizedEmail === 'dharmendra@kkhospital.in') &&
      password === 'kkadmin2026'
    ) {
      setAuthUser({
        role: 'admin',
        name:
          normalizedEmail === 'dharmendra@kkhospital.in'
            ? 'Dharmendra Kumar (Inquiry Desk)'
            : 'Kunal Kumar Patel (Director • JDU Leader)',
        identifier: normalizedEmail,
      });
      return { ok: true };
    }
    return {
      ok: false,
      error: 'Invalid staff credentials. Use the hospital admin email and passcode.',
    };
  };

  const loginPatient: HospitalDataContextValue['loginPatient'] = (name, mobileNumber) => {
    const cleanPhone = mobileNumber.replace(/\D/g, '');
    if (cleanPhone.length !== 10) {
      return { ok: false, error: 'Please enter a valid 10-digit mobile number.' };
    }
    const displayName = name.trim() || 'Patient Visitor';
    setAuthUser({
      role: 'patient',
      name: displayName,
      identifier: cleanPhone,
    });

    setPatients((prev) => {
      if (prev.some((p) => p.mobileNumber === cleanPhone)) return prev;
      return [
        {
          id: `PAT-${Date.now().toString().slice(-6)}`,
          name: displayName,
          mobileNumber: cleanPhone,
          notes: 'Registered via Patient Portal',
        },
        ...prev,
      ];
    });
    return { ok: true };
  };

  const logout = () => {
    setAuthUser(null);
  };

  return (
    <HospitalDataContext.Provider
      value={{
        doctors,
        appointments,
        contactInquiries,
        patients,
        emergencyLogs,
        deskAccounts,
        authUser,
        facilityNotes,
        addAppointmentInquiry,
        updateAppointmentStatus,
        addContactInquiry,
        toggleContactResolved,
        addDoctor,
        updateDoctorAvailability,
        addPatient,
        addEmergencyLog,
        toggleEmergencyStatus,
        addDeskAccountEntry,
        updateFacilityNote,
        loginAdmin,
        loginPatient,
        logout,
      }}
    >
      {children}
    </HospitalDataContext.Provider>
  );
};

export function useHospitalData() {
  const ctx = useContext(HospitalDataContext);
  if (!ctx) {
    throw new Error('useHospitalData must be used inside HospitalDataProvider');
  }
  return ctx;
}
