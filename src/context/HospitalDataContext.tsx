import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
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
  storageMode: 'mongodb' | 'local';
  isSyncing: boolean;
  addAppointmentInquiry: (
    data: Omit<AppointmentInquiry, 'id' | 'status' | 'createdAt'>
  ) => Promise<AppointmentInquiry>;
  updateAppointmentStatus: (id: string, status: AppointmentStatus, staffNote?: string) => void;
  addContactInquiry: (
    data: Omit<ContactInquiry, 'id' | 'createdAt' | 'resolved'>
  ) => Promise<ContactInquiry>;
  toggleContactResolved: (id: string) => void;
  addDoctor: (doctor: Omit<DoctorProfile, 'id'>) => void;
  updateDoctorAvailability: (id: string, availabilityNote: string) => void;
  addPatient: (patient: Omit<PatientRecord, 'id'>) => PatientRecord;
  addEmergencyLog: (log: Omit<EmergencyLog, 'id' | 'timestamp'>) => void;
  toggleEmergencyStatus: (id: string) => void;
  addDeskAccountEntry: (entry: Omit<DeskAccountEntry, 'id'>) => void;
  updateFacilityNote: (facilityId: string, note: string) => void;
  loginAdmin: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  loginPatient: (name: string, mobileNumber: string) => Promise<{ ok: boolean; error?: string }>;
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
  token: 'kk_hospital_token_v1',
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

async function apiJson<T>(
  url: string,
  options: RequestInit = {},
  token?: string | null
): Promise<{ ok: boolean; status: number; data?: T; error?: string }> {
  try {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...((options.headers as Record<string, string>) || {}),
    };
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
    const res = await fetch(url, { ...options, headers });
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return { ok: false, status: res.status, error: 'API unavailable' };
    }
    const data = (await res.json()) as T & { error?: string };
    if (!res.ok) {
      return { ok: false, status: res.status, error: data.error || 'Request failed' };
    }
    return { ok: true, status: res.status, data };
  } catch {
    return { ok: false, status: 0, error: 'Network error' };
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
  const [authToken, setAuthToken] = useState<string | null>(() =>
    localStorage.getItem(STORAGE_KEYS.token)
  );
  const [storageMode, setStorageMode] = useState<'mongodb' | 'local'>('local');
  const [isSyncing, setIsSyncing] = useState<boolean>(false);

  // Persist local cache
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

  useEffect(() => {
    if (authToken) {
      localStorage.setItem(STORAGE_KEYS.token, authToken);
    } else {
      localStorage.removeItem(STORAGE_KEYS.token);
    }
  }, [authToken]);

  const syncFromMongo = useCallback(async (token: string | null, user: AuthUser | null) => {
    setIsSyncing(true);
    try {
      const publicRes = await apiJson<{
        configured: boolean;
        doctors: DoctorProfile[];
        facilityNotes: Record<string, string>;
      }>('/api/public-data');

      if (!publicRes.ok || !publicRes.data?.configured) {
        setStorageMode('local');
        return;
      }

      setStorageMode('mongodb');
      if (publicRes.data.doctors?.length) {
        setDoctors(publicRes.data.doctors);
      }
      if (publicRes.data.facilityNotes) {
        setFacilityNotes(publicRes.data.facilityNotes);
      }

      if (!token || !user) return;

      const aptRes = await apiJson<{ appointments: AppointmentInquiry[] }>(
        '/api/appointments',
        {},
        token
      );
      if (aptRes.ok && aptRes.data?.appointments) {
        setAppointments(aptRes.data.appointments);
      }

      if (user.role === 'admin') {
        const adminRes = await apiJson<{
          patients: PatientRecord[];
          contactInquiries: ContactInquiry[];
          emergencyLogs: EmergencyLog[];
          deskAccounts: DeskAccountEntry[];
          doctors: DoctorProfile[];
        }>('/api/admin-records?resource=all', {}, token);

        if (adminRes.ok && adminRes.data) {
          setPatients(adminRes.data.patients || []);
          setContactInquiries(adminRes.data.contactInquiries || []);
          setEmergencyLogs(adminRes.data.emergencyLogs || []);
          setDeskAccounts(adminRes.data.deskAccounts || []);
          if (adminRes.data.doctors?.length) {
            setDoctors(adminRes.data.doctors);
          }
        }
      }
    } finally {
      setIsSyncing(false);
    }
  }, []);

  useEffect(() => {
    void syncFromMongo(authToken, authUser);
  }, [authToken, authUser, syncFromMongo]);

  const addAppointmentInquiry: HospitalDataContextValue['addAppointmentInquiry'] = async (
    data
  ) => {
    if (storageMode === 'mongodb') {
      const res = await apiJson<{ appointment: AppointmentInquiry }>('/api/appointments', {
        method: 'POST',
        body: JSON.stringify(data),
      });
      if (res.ok && res.data?.appointment) {
        const saved = res.data.appointment;
        setAppointments((prev) => [saved, ...prev]);
        return saved;
      }
    }

    const fallbackItem: AppointmentInquiry = {
      ...data,
      id: `APT-${Date.now().toString().slice(-6)}`,
      status: 'Pending Confirmation',
      createdAt: new Date().toISOString(),
    };
    setAppointments((prev) => [fallbackItem, ...prev]);
    setPatients((prev) => {
      if (prev.some((p) => p.mobileNumber === data.mobileNumber)) return prev;
      return [
        {
          id: `PAT-${Date.now().toString().slice(-6)}`,
          name: data.patientName,
          mobileNumber: data.mobileNumber,
          assignedDoctor: data.doctorName,
          lastVisitDate: data.preferredDate,
          notes: `Appointment inquiry: ${data.healthConcern}`,
        },
        ...prev,
      ];
    });
    return fallbackItem;
  };

  const updateAppointmentStatus: HospitalDataContextValue['updateAppointmentStatus'] = (
    id,
    status,
    staffNote
  ) => {
    setAppointments((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status, staffNote: staffNote !== undefined ? staffNote : item.staffNote }
          : item
      )
    );
    if (storageMode === 'mongodb' && authToken) {
      void apiJson(
        '/api/appointments',
        { method: 'PATCH', body: JSON.stringify({ id, status, staffNote }) },
        authToken
      );
    }
  };

  const addContactInquiry: HospitalDataContextValue['addContactInquiry'] = async (data) => {
    if (storageMode === 'mongodb') {
      const res = await apiJson<{ contactInquiry: ContactInquiry }>(
        '/api/admin-records?resource=contacts',
        { method: 'POST', body: JSON.stringify(data) }
      );
      if (res.ok && res.data?.contactInquiry) {
        const saved = res.data.contactInquiry;
        setContactInquiries((prev) => [saved, ...prev]);
        return saved;
      }
    }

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
    let nextResolved = false;
    setContactInquiries((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          nextResolved = !item.resolved;
          return { ...item, resolved: nextResolved };
        }
        return item;
      })
    );
    if (storageMode === 'mongodb' && authToken) {
      void apiJson(
        '/api/admin-records?resource=contacts',
        { method: 'PATCH', body: JSON.stringify({ id, resolved: nextResolved }) },
        authToken
      );
    }
  };

  const addDoctor: HospitalDataContextValue['addDoctor'] = (doctor) => {
    const newDoc: DoctorProfile = { ...doctor, id: `dr-${Date.now()}` };
    setDoctors((prev) => [...prev, newDoc]);
    if (storageMode === 'mongodb' && authToken) {
      void apiJson(
        '/api/admin-records?resource=doctors',
        { method: 'POST', body: JSON.stringify(doctor) },
        authToken
      );
    }
  };

  const updateDoctorAvailability = (id: string, availabilityNote: string) => {
    setDoctors((prev) =>
      prev.map((doc) => (doc.id === id ? { ...doc, availabilityNote } : doc))
    );
    if (storageMode === 'mongodb' && authToken) {
      void apiJson(
        '/api/admin-records?resource=doctors',
        { method: 'PATCH', body: JSON.stringify({ id, availabilityNote }) },
        authToken
      );
    }
  };

  const addPatient: HospitalDataContextValue['addPatient'] = (patient) => {
    const record: PatientRecord = {
      ...patient,
      id: `PAT-${Date.now().toString().slice(-6)}`,
    };
    setPatients((prev) => [record, ...prev]);
    if (storageMode === 'mongodb' && authToken) {
      void apiJson(
        '/api/admin-records?resource=patients',
        { method: 'POST', body: JSON.stringify(patient) },
        authToken
      );
    }
    return record;
  };

  const addEmergencyLog: HospitalDataContextValue['addEmergencyLog'] = (log) => {
    const entry: EmergencyLog = {
      ...log,
      id: `EMG-${Date.now().toString().slice(-6)}`,
      timestamp: new Date().toISOString(),
    };
    setEmergencyLogs((prev) => [entry, ...prev]);
    if (storageMode === 'mongodb' && authToken) {
      void apiJson(
        '/api/admin-records?resource=emergency',
        { method: 'POST', body: JSON.stringify(log) },
        authToken
      );
    }
  };

  const toggleEmergencyStatus = (id: string) => {
    let nextStatus: 'Active' | 'Attended' = 'Attended';
    setEmergencyLogs((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          nextStatus = item.status === 'Active' ? 'Attended' : 'Active';
          return { ...item, status: nextStatus };
        }
        return item;
      })
    );
    if (storageMode === 'mongodb' && authToken) {
      void apiJson(
        '/api/admin-records?resource=emergency',
        { method: 'PATCH', body: JSON.stringify({ id, status: nextStatus }) },
        authToken
      );
    }
  };

  const addDeskAccountEntry: HospitalDataContextValue['addDeskAccountEntry'] = (entry) => {
    const item: DeskAccountEntry = {
      ...entry,
      id: `ACC-${Date.now().toString().slice(-6)}`,
    };
    setDeskAccounts((prev) => [item, ...prev]);
    if (storageMode === 'mongodb' && authToken) {
      void apiJson(
        '/api/admin-records?resource=accounts',
        { method: 'POST', body: JSON.stringify(entry) },
        authToken
      );
    }
  };

  const updateFacilityNote = (facilityId: string, note: string) => {
    setFacilityNotes((prev) => ({ ...prev, [facilityId]: note }));
    if (storageMode === 'mongodb' && authToken) {
      void apiJson(
        '/api/admin-records?resource=facilities',
        { method: 'PUT', body: JSON.stringify({ facilityId, note }) },
        authToken
      );
    }
  };

  const loginAdmin: HospitalDataContextValue['loginAdmin'] = async (email, password) => {
    const apiRes = await apiJson<{ user: AuthUser; token: string }>('/api/auth', {
      method: 'POST',
      body: JSON.stringify({ mode: 'admin', email, password }),
    });

    if (apiRes.ok && apiRes.data) {
      setAuthToken(apiRes.data.token);
      setAuthUser(apiRes.data.user);
      return { ok: true };
    }

    if (apiRes.status === 401) {
      return { ok: false, error: apiRes.error };
    }

    // Local fallback when API is not running
    const normalizedEmail = email.trim().toLowerCase();
    if (
      (normalizedEmail === 'admin@kkhospital.in' ||
        normalizedEmail === 'dharmendra@kkhospital.in') &&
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

  const loginPatient: HospitalDataContextValue['loginPatient'] = async (name, mobileNumber) => {
    const cleanPhone = mobileNumber.replace(/\D/g, '');
    if (cleanPhone.length !== 10) {
      return { ok: false, error: 'Please enter a valid 10-digit mobile number.' };
    }

    const apiRes = await apiJson<{ user: AuthUser; token: string }>('/api/auth', {
      method: 'POST',
      body: JSON.stringify({ mode: 'patient', name, mobileNumber: cleanPhone }),
    });

    if (apiRes.ok && apiRes.data) {
      setAuthToken(apiRes.data.token);
      setAuthUser(apiRes.data.user);
      return { ok: true };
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
    setAuthToken(null);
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
        storageMode,
        isSyncing,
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
