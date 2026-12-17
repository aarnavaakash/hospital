import React, { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import {
  Activity,
  AlertTriangle,
  Bell,
  CalendarCheck,
  CheckCircle2,
  CreditCard,
  Database,
  Filter,
  Home,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageCircle,
  Phone,
  Plus,
  Receipt,
  Scissors,
  Search,
  Stethoscope,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import {
  HOSPITAL_CONFIG,
  HOSPITAL_FACILITIES,
  formatTelHref,
  formatWhatsAppHref,
} from '../config/hospitalConfig';
import { useHospitalData } from '../context/HospitalDataContext';
import type { AppointmentStatus, DoctorProfile } from '../types/hospital';
import { HospitalLogo } from '../components/HospitalLogo';

type AdminTab =
  | 'dashboard'
  | 'patient'
  | 'doctors'
  | 'appointments'
  | 'emergency'
  | 'operation'
  | 'accounts'
  | 'expense';

export const AdminPanel: React.FC = () => {
  const {
    authUser,
    doctors,
    appointments,
    contactInquiries,
    patients,
    emergencyLogs,
    deskAccounts,
    facilityNotes,
    storageMode,
    updateAppointmentStatus,
    toggleContactResolved,
    addDoctor,
    updateDoctorAvailability,
    addPatient,
    addEmergencyLog,
    toggleEmergencyStatus,
    addDeskAccountEntry,
    updateFacilityNote,
    logout,
  } = useHospitalData();

  const [activeTab, setActiveTab] = useState<AdminTab>('doctors');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Doctor modals & filter
  const [deptFilter, setDeptFilter] = useState<string>('All');
  const [selectedDoctor, setSelectedDoctor] = useState<DoctorProfile | null>(null);
  const [editAvailNote, setEditAvailNote] = useState('');
  const [showAddDoctorModal, setShowAddDoctorModal] = useState(false);
  const [newDocName, setNewDocName] = useState('');
  const [newDocQual, setNewDocQual] = useState('');
  const [newDocSpec, setNewDocSpec] = useState('');
  const [newDocDept, setNewDocDept] = useState('General Medicine');

  // Add Patient modal
  const [showAddPatientModal, setShowAddPatientModal] = useState(false);
  const [patName, setPatName] = useState('');
  const [patPhone, setPatPhone] = useState('');
  const [patGender, setPatGender] = useState<'Male' | 'Female' | 'Other'>('Female');
  const [patAge, setPatAge] = useState('');
  const [patNotes, setPatNotes] = useState('');

  // Emergency form
  const [emgName, setEmgName] = useState('');
  const [emgPhone, setEmgPhone] = useState('');
  const [emgConcern, setEmgConcern] = useState('');

  // Account / Expense form
  const [accTitle, setAccTitle] = useState('');
  const [accAmount, setAccAmount] = useState('');
  const [accNote, setAccNote] = useState('');

  if (!authUser || authUser.role !== 'admin') {
    return <Navigate to="/login" replace />;
  }

  const pendingAppointmentsCount = appointments.filter(
    (a) => a.status === 'Pending Confirmation'
  ).length;
  const unresolvedContactsCount = contactInquiries.filter((c) => !c.resolved).length;
  const totalNotifications = pendingAppointmentsCount + unresolvedContactsCount;

  const q = searchQuery.trim().toLowerCase();

  const filteredDoctors = doctors.filter((doc) => {
    const matchesDept = deptFilter === 'All' || doc.department === deptFilter;
    const matchesSearch =
      !q ||
      doc.name.toLowerCase().includes(q) ||
      doc.specialization.toLowerCase().includes(q) ||
      doc.qualification.toLowerCase().includes(q);
    return matchesDept && matchesSearch;
  });

  const filteredPatients = patients.filter(
    (p) =>
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.mobileNumber.includes(q) ||
      (p.notes && p.notes.toLowerCase().includes(q))
  );

  const filteredAppointments = appointments.filter(
    (a) =>
      !q ||
      a.patientName.toLowerCase().includes(q) ||
      a.mobileNumber.includes(q) ||
      a.doctorName.toLowerCase().includes(q)
  );

  const sidebarItems: Array<{
    id: AdminTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
  }> = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'patient', label: 'Patient', icon: Users },
    { id: 'doctors', label: 'Doctors', icon: Stethoscope },
    {
      id: 'appointments',
      label: 'Appointments',
      icon: CalendarCheck,
      badge: pendingAppointmentsCount || undefined,
    },
    { id: 'emergency', label: 'Emergency', icon: AlertTriangle },
    { id: 'operation', label: 'Operation', icon: Scissors },
    { id: 'accounts', label: 'Accounts', icon: CreditCard },
    { id: 'expense', label: 'Expense', icon: Receipt },
  ];

  const handleCreatePatient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patName.trim() || patPhone.replace(/\D/g, '').length !== 10) return;
    addPatient({
      name: patName.trim(),
      mobileNumber: patPhone.replace(/\D/g, ''),
      gender: patGender,
      age: patAge.trim() || undefined,
      notes: patNotes.trim() || undefined,
      lastVisitDate: new Date().toISOString().split('T')[0],
    });
    setPatName('');
    setPatPhone('');
    setPatAge('');
    setPatNotes('');
    setShowAddPatientModal(false);
    setActiveTab('patient');
  };

  const handleCreateDoctor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDocName.trim() || !newDocQual.trim() || !newDocSpec.trim()) return;
    addDoctor({
      name: newDocName.trim(),
      qualification: newDocQual.trim(),
      specialization: newDocSpec.trim(),
      department: newDocDept,
      experienceDetails: [newDocQual.trim(), newDocSpec.trim()],
      photoUrl: '/images/hero-doctor.jpg',
      isPlaceholderPhoto: true,
      availabilityNote: 'Contact hospital desk to confirm timings',
    });
    setNewDocName('');
    setNewDocQual('');
    setNewDocSpec('');
    setShowAddDoctorModal(false);
  };

  const handleCreateEmergency = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emgName.trim() || !emgConcern.trim()) return;
    addEmergencyLog({
      callerName: emgName.trim(),
      mobileNumber: emgPhone.trim() || 'Walk-in',
      concern: emgConcern.trim(),
      handledBy: authUser.name,
      status: 'Active',
    });
    setEmgName('');
    setEmgPhone('');
    setEmgConcern('');
  };

  const handleCreateLedger = (type: 'Income' | 'Expense', e: React.FormEvent) => {
    e.preventDefault();
    const numeric = Number(accAmount);
    if (!accTitle.trim() || Number.isNaN(numeric) || numeric <= 0) return;
    addDeskAccountEntry({
      date: new Date().toISOString().split('T')[0],
      patientOrTitle: accTitle.trim(),
      category: type === 'Income' ? 'Consultation' : 'Hospital Expense',
      type,
      amountInr: numeric,
      note: accNote.trim() || undefined,
    });
    setAccTitle('');
    setAccAmount('');
    setAccNote('');
  };

  const statusPill = (status: AppointmentStatus) => {
    switch (status) {
      case 'Confirmed':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Completed':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Cancelled':
        return 'bg-rose-50 text-rose-700 border-rose-200';
      default:
        return 'bg-amber-50 text-amber-700 border-amber-200';
    }
  };

  const incomeEntries = deskAccounts.filter((e) => e.type === 'Income');
  const expenseEntries = deskAccounts.filter((e) => e.type === 'Expense');

  return (
    <div className="min-h-screen bg-[#F5F8FD] flex">
      {/* Sidebar (inspired by Image 2 MediSys) */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 border-r border-slate-200/80 bg-[#F8FAFF] flex flex-col justify-between transition-transform lg:static lg:translate-x-0 ${
          mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div>
          <div className="flex items-center justify-between px-5 py-5 border-b border-slate-200/60">
            <Link to="/">
              <HospitalLogo compact />
            </Link>
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(false)}
              className="lg:hidden rounded-lg p-1 text-slate-500 hover:bg-slate-200"
              aria-label="Close sidebar"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="p-3 space-y-1" aria-label="Admin navigation">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileSidebarOpen(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-white text-hospital-navy shadow-sm border border-slate-200/80'
                      : 'text-slate-500 hover:bg-white/70 hover:text-hospital-navy'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon
                      className={`h-4 w-4 ${
                        isActive ? 'text-hospital-blue' : 'text-slate-400'
                      }`}
                    />
                    {item.label}
                  </span>
                  {item.badge !== undefined && (
                    <span className="rounded-full bg-hospital-blue px-2 py-0.5 text-[10px] font-bold text-white">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-slate-200/70 space-y-2">
          <div className="rounded-xl bg-white p-3 border border-slate-200/70 text-xs">
            <div className="font-bold text-hospital-navy truncate">{authUser.name}</div>
            <div className="text-slate-500 truncate">{authUser.identifier}</div>
          </div>
          <Link
            to="/"
            className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold text-slate-600 hover:bg-white hover:text-hospital-blue"
          >
            <Home className="h-4 w-4" />
            Public Hospital Website
          </Link>
          <button
            type="button"
            onClick={logout}
            className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold text-rose-600 hover:bg-rose-50"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar matching Image 2 */}
        <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white px-4 py-3.5 sm:px-8">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 flex-1 max-w-md">
              <button
                type="button"
                onClick={() => setMobileSidebarOpen(true)}
                className="lg:hidden rounded-lg border border-slate-200 p-2 text-slate-600"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-2.5 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search patients, doctors, inquiries..."
                  className="w-full rounded-full border border-slate-200 bg-slate-50/70 py-2 pl-10 pr-4 text-sm text-slate-800 placeholder:text-slate-400 focus:border-hospital-blue focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span
                className={`hidden md:inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-bold ${
                  storageMode === 'mongodb'
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                    : 'border-amber-200 bg-amber-50 text-amber-700'
                }`}
                title={
                  storageMode === 'mongodb'
                    ? 'Data is persisted permanently in MongoDB'
                    : 'Set MONGODB_URI in Vercel Environment Variables to enable cloud persistence'
                }
              >
                <Database className="h-3.5 w-3.5" />
                {storageMode === 'mongodb' ? 'MongoDB Connected' : 'Local Mode'}
              </span>

              <button
                type="button"
                onClick={() => setShowAddPatientModal(true)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0A2E7A] px-4 py-2 text-xs sm:text-sm font-bold text-white hover:bg-hospital-navy transition-colors"
              >
                <Plus className="h-4 w-4" />
                <span className="hidden sm:inline">Add New Patient</span>
                <span className="sm:hidden">Patient</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('appointments')}
                className="relative rounded-full border border-slate-200 p-2 text-slate-600 hover:bg-slate-50"
                aria-label="Pending notifications"
              >
                <Bell className="h-5 w-5" />
                {totalNotifications > 0 && (
                  <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white">
                    {totalNotifications}
                  </span>
                )}
              </button>
            </div>
          </div>
        </header>

        {/* Workspace Area */}
        <main className="flex-1 p-4 sm:p-8 space-y-6">
          {/* DOCTORS TAB (Matches Image 2 layout faithfully without fake ratings) */}
          {activeTab === 'doctors' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h1 className="text-2xl font-extrabold text-hospital-navy">Doctors</h1>

                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700">
                    <Filter className="h-3.5 w-3.5 text-slate-500" />
                    <select
                      value={deptFilter}
                      onChange={(e) => setDeptFilter(e.target.value)}
                      className="bg-transparent focus:outline-none"
                      aria-label="Filter doctors by department"
                    >
                      <option value="All">All Departments</option>
                      <option value="General Medicine">General Medicine</option>
                      <option value="Obstetrics & Gynaecology">Obstetrics &amp; Gynaecology</option>
                    </select>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowAddDoctorModal(true)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0A2E7A] px-4 py-2 text-xs sm:text-sm font-bold text-white hover:bg-hospital-navy transition-colors"
                  >
                    <Plus className="h-4 w-4" />
                    Add New Doctor
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
                {filteredDoctors.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex flex-col sm:flex-row gap-5 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-card"
                  >
                    <div className="sm:w-44 shrink-0 overflow-hidden rounded-xl bg-blue-50">
                      <img
                        src={doc.photoUrl}
                        alt={doc.name}
                        className="h-52 sm:h-full w-full object-cover object-top"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between space-y-3">
                      <div className="space-y-1.5">
                        <h2 className="text-lg font-extrabold text-hospital-navy">{doc.name}</h2>
                        <div className="text-xs font-semibold text-hospital-teal">
                          {doc.specialization}
                        </div>
                        <div className="text-xs font-medium text-slate-500">
                          {doc.qualification}
                        </div>
                        {doc.registrationNumber && (
                          <div className="inline-block rounded bg-blue-50 px-2 py-0.5 text-[11px] font-bold text-hospital-blue">
                            Reg No: {doc.registrationNumber}
                          </div>
                        )}
                        <p className="text-xs text-slate-600 leading-relaxed pt-1">
                          {doc.availabilityNote}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setSelectedDoctor(doc);
                          setEditAvailNote(doc.availabilityNote);
                        }}
                        className="w-full rounded-xl bg-[#0A2E7A] py-2.5 text-sm font-bold text-white hover:bg-hospital-navy transition-colors"
                      >
                        View Profile
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* DASHBOARD TAB */}
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <div>
                <h1 className="text-2xl font-extrabold text-hospital-navy">
                  Hospital Operations Dashboard
                </h1>
                <p className="text-sm text-slate-500">
                  Live overview of K.K. Hospital inquiries, patients, and specialists.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="text-xs font-bold uppercase text-slate-400">
                    Appointment Inquiries
                  </div>
                  <div className="mt-2 text-3xl font-extrabold text-hospital-navy">
                    {appointments.length}
                  </div>
                  <div className="mt-1 text-xs font-semibold text-amber-600">
                    {pendingAppointmentsCount} pending confirmation
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="text-xs font-bold uppercase text-slate-400">
                    Registered Patients
                  </div>
                  <div className="mt-2 text-3xl font-extrabold text-hospital-navy">
                    {patients.length}
                  </div>
                  <div className="mt-1 text-xs text-slate-500">Directory records</div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="text-xs font-bold uppercase text-slate-400">
                    Medical Specialists
                  </div>
                  <div className="mt-2 text-3xl font-extrabold text-hospital-navy">
                    {doctors.length}
                  </div>
                  <div className="mt-1 text-xs text-hospital-teal font-semibold">
                    General Physician &amp; OB-GYN
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                  <div className="text-xs font-bold uppercase text-slate-400">
                    Contact Messages
                  </div>
                  <div className="mt-2 text-3xl font-extrabold text-hospital-navy">
                    {contactInquiries.length}
                  </div>
                  <div className="mt-1 text-xs text-slate-500">
                    {unresolvedContactsCount} open inquiries
                  </div>
                </div>
              </div>

              {/* Recent Inquiries & Hospital Info */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-extrabold text-hospital-navy">
                      Recent Appointment Inquiries
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('appointments')}
                      className="text-xs font-bold text-hospital-blue hover:underline"
                    >
                      Manage All
                    </button>
                  </div>
                  {appointments.length === 0 ? (
                    <p className="text-sm text-slate-500 py-4">
                      No appointment inquiries submitted yet. Inquiries submitted from the website
                      will appear here immediately.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {appointments.slice(0, 5).map((apt) => (
                        <div
                          key={apt.id}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-100 bg-slate-50/70 p-3.5"
                        >
                          <div>
                            <div className="text-sm font-bold text-hospital-navy">
                              {apt.patientName}{' '}
                              <span className="text-xs font-normal text-slate-500">
                                ({apt.mobileNumber})
                              </span>
                            </div>
                            <div className="text-xs text-slate-500">
                              {apt.doctorName} • {apt.preferredDate}
                            </div>
                          </div>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${statusPill(
                              apt.status
                            )}`}
                          >
                            {apt.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-3">
                  <h2 className="font-extrabold text-hospital-navy">Hospital Desk Reference</h2>
                  <div className="text-xs space-y-2 text-slate-600">
                    <div>
                      <strong>Director:</strong> {HOSPITAL_CONFIG.director}
                      <div className="text-[11px] font-semibold text-hospital-teal">
                        {HOSPITAL_CONFIG.directorRole}
                      </div>
                    </div>
                    <div>
                      <strong>Address:</strong> {HOSPITAL_CONFIG.address.full}
                    </div>
                    <div>
                      <strong>Hospital Phones:</strong> {HOSPITAL_CONFIG.contacts.hospitalPhone1},{' '}
                      {HOSPITAL_CONFIG.contacts.hospitalPhone2}
                    </div>
                    <div>
                      <strong>Inquiry Contact:</strong> {HOSPITAL_CONFIG.contacts.inquiryPerson} (
                      {HOSPITAL_CONFIG.contacts.inquiryPhone})
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* APPOINTMENTS TAB */}
          {activeTab === 'appointments' && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h1 className="text-2xl font-extrabold text-hospital-navy">
                  Appointment Inquiries ({filteredAppointments.length})
                </h1>
              </div>

              {filteredAppointments.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
                  No appointment inquiries match your current view.
                </div>
              ) : (
                <div className="space-y-3.5">
                  {filteredAppointments.map((apt) => (
                    <div
                      key={apt.id}
                      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="text-xs font-bold text-slate-400">
                            {apt.id} • Submitted {new Date(apt.createdAt).toLocaleDateString()}
                          </div>
                          <h3 className="text-lg font-extrabold text-hospital-navy">
                            {apt.patientName} —{' '}
                            <a
                              href={formatTelHref(apt.mobileNumber)}
                              className="text-hospital-blue hover:underline"
                            >
                              {apt.mobileNumber}
                            </a>
                          </h3>
                          <div className="text-xs font-semibold text-hospital-teal">
                            Doctor: {apt.doctorName} | Preferred Date: {apt.preferredDate}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <select
                            value={apt.status}
                            onChange={(e) =>
                              updateAppointmentStatus(
                                apt.id,
                                e.target.value as AppointmentStatus
                              )
                            }
                            aria-label={`Update status for ${apt.patientName}`}
                            className={`rounded-lg border px-3 py-1.5 text-xs font-bold ${statusPill(
                              apt.status
                            )}`}
                          >
                            <option value="Pending Confirmation">Pending Confirmation</option>
                            <option value="Confirmed">Confirmed</option>
                            <option value="Completed">Completed</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>

                          <a
                            href={formatWhatsAppHref(
                              apt.mobileNumber,
                              `Namaste ${apt.patientName}, this is K.K. Hospital Jiwdhara regarding your appointment inquiry (${apt.id}) with ${apt.doctorName} for ${apt.preferredDate}. Current status: ${apt.status}.`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            WhatsApp Patient
                          </a>
                        </div>
                      </div>

                      <p className="rounded-xl bg-slate-50 p-3 text-sm text-slate-700">
                        <strong>Health Concern:</strong> {apt.healthConcern}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* General Contact Form Inquiries */}
              <div className="pt-4 space-y-3">
                <h2 className="text-lg font-extrabold text-hospital-navy">
                  General Contact Form Inquiries ({contactInquiries.length})
                </h2>
                {contactInquiries.length === 0 ? (
                  <p className="text-sm text-slate-500">No contact messages submitted yet.</p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {contactInquiries.map((inq) => (
                      <div
                        key={inq.id}
                        className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-hospital-blue">{inq.subject}</span>
                          <button
                            type="button"
                            onClick={() => toggleContactResolved(inq.id)}
                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                              inq.resolved
                                ? 'bg-emerald-50 text-emerald-700'
                                : 'bg-amber-50 text-amber-700'
                            }`}
                          >
                            {inq.resolved ? 'Resolved' : 'Mark Resolved'}
                          </button>
                        </div>
                        <div className="text-sm font-bold text-hospital-navy">
                          {inq.name} ({inq.mobileNumber})
                        </div>
                        <p className="text-xs text-slate-600">{inq.message}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* PATIENT DIRECTORY TAB */}
          {activeTab === 'patient' && (
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <h1 className="text-2xl font-extrabold text-hospital-navy">
                  Patient Directory ({filteredPatients.length})
                </h1>
                <button
                  type="button"
                  onClick={() => setShowAddPatientModal(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0A2E7A] px-4 py-2 text-xs font-bold text-white"
                >
                  <UserPlus className="h-4 w-4" />
                  Add Patient
                </button>
              </div>

              {filteredPatients.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
                  No patient records yet. Patients are added automatically when they submit an
                  appointment inquiry, or you can click &quot;Add New Patient&quot;.
                </div>
              ) : (
                <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase text-slate-500">
                      <tr>
                        <th className="px-5 py-3.5">ID</th>
                        <th className="px-5 py-3.5">Patient Name</th>
                        <th className="px-5 py-3.5">Mobile</th>
                        <th className="px-5 py-3.5">Assigned / Inquiry</th>
                        <th className="px-5 py-3.5">Notes</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredPatients.map((pat) => (
                        <tr key={pat.id} className="hover:bg-slate-50/60">
                          <td className="px-5 py-3.5 font-semibold text-slate-500">{pat.id}</td>
                          <td className="px-5 py-3.5 font-bold text-hospital-navy">
                            {pat.name}
                            {pat.age && (
                              <span className="ml-2 text-xs font-normal text-slate-500">
                                ({pat.age} yrs {pat.gender || ''})
                              </span>
                            )}
                          </td>
                          <td className="px-5 py-3.5">
                            <a
                              href={formatTelHref(pat.mobileNumber)}
                              className="font-semibold text-hospital-blue hover:underline"
                            >
                              {pat.mobileNumber}
                            </a>
                          </td>
                          <td className="px-5 py-3.5 text-xs text-slate-600">
                            {pat.assignedDoctor || 'General Desk'}
                          </td>
                          <td className="px-5 py-3.5 text-xs text-slate-500 max-w-xs truncate">
                            {pat.notes || '—'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* EMERGENCY TAB */}
          {activeTab === 'emergency' && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h1 className="text-2xl font-extrabold text-hospital-navy">
                    Emergency Assistance Log
                  </h1>
                  <p className="text-sm text-slate-500">
                    Track urgent walk-in or phone emergency calls received on{' '}
                    {HOSPITAL_CONFIG.contacts.hospitalPhone1} /{' '}
                    {HOSPITAL_CONFIG.contacts.hospitalPhone2}.
                  </p>
                </div>
                <div className="flex gap-2">
                  <a
                    href={formatTelHref(HOSPITAL_CONFIG.contacts.hospitalPhone1)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white"
                  >
                    <Phone className="h-4 w-4" />
                    Call {HOSPITAL_CONFIG.contacts.hospitalPhone1}
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <form
                  onSubmit={handleCreateEmergency}
                  className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 space-y-3.5 h-fit"
                >
                  <h2 className="font-bold text-hospital-navy">Log Emergency Case / Call</h2>
                  <input
                    type="text"
                    required
                    value={emgName}
                    onChange={(e) => setEmgName(e.target.value)}
                    placeholder="Patient / Caller Name"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  />
                  <input
                    type="tel"
                    value={emgPhone}
                    onChange={(e) => setEmgPhone(e.target.value)}
                    placeholder="Contact Phone (optional for walk-in)"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  />
                  <textarea
                    rows={3}
                    required
                    value={emgConcern}
                    onChange={(e) => setEmgConcern(e.target.value)}
                    placeholder="Emergency nature (e.g., Oxygen required, chest pain, delivery case)"
                    className="w-full rounded-xl border border-slate-200 p-3 text-sm"
                  />
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-rose-600 py-2.5 text-sm font-bold text-white hover:bg-rose-700"
                  >
                    Record Emergency Entry
                  </button>
                </form>

                <div className="lg:col-span-7 space-y-3">
                  {emergencyLogs.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
                      No emergency entries logged yet.
                    </div>
                  ) : (
                    emergencyLogs.map((log) => (
                      <div
                        key={log.id}
                        className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4"
                      >
                        <div>
                          <div className="text-sm font-bold text-hospital-navy">
                            {log.callerName} ({log.mobileNumber})
                          </div>
                          <div className="text-xs text-slate-600 mt-0.5">{log.concern}</div>
                          <div className="text-[11px] text-slate-400 mt-1">
                            Logged by {log.handledBy} • {new Date(log.timestamp).toLocaleString()}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleEmergencyStatus(log.id)}
                          className={`rounded-full px-3 py-1 text-xs font-bold ${
                            log.status === 'Active'
                              ? 'bg-rose-50 text-rose-700 border border-rose-200'
                              : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          }`}
                        >
                          {log.status}
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}

          {/* OPERATION & FACILITIES STATUS TAB */}
          {activeTab === 'operation' && (
            <div className="space-y-5">
              <div>
                <h1 className="text-2xl font-extrabold text-hospital-navy">
                  Operation &amp; Facilities Status
                </h1>
                <p className="text-sm text-slate-500">
                  Update public status notes shown on the hospital&apos;s Facilities cards.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {HOSPITAL_FACILITIES.map((fac) => (
                  <div
                    key={fac.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <h2 className="font-bold text-hospital-navy">
                        {fac.number}. {fac.title}
                      </h2>
                      <Activity className="h-4 w-4 text-hospital-teal" />
                    </div>
                    <p className="text-xs text-slate-500">{fac.description}</p>
                    <div>
                      <label className="block text-[11px] font-bold uppercase text-slate-500 mb-1">
                        Displayed Availability Note
                      </label>
                      <input
                        type="text"
                        value={facilityNotes[fac.id] ?? fac.statusNote}
                        onChange={(e) => updateFacilityNote(fac.id, e.target.value)}
                        className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-hospital-blue"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ACCOUNTS & EXPENSE TABS */}
          {(activeTab === 'accounts' || activeTab === 'expense') && (
            <div className="space-y-6">
              <h1 className="text-2xl font-extrabold text-hospital-navy">
                {activeTab === 'accounts' ? 'Reception Accounts' : 'Hospital Expenses'}
              </h1>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <form
                  onSubmit={(e) =>
                    handleCreateLedger(activeTab === 'accounts' ? 'Income' : 'Expense', e)
                  }
                  className="lg:col-span-4 rounded-2xl border border-slate-200 bg-white p-6 space-y-3.5 h-fit"
                >
                  <h2 className="font-bold text-hospital-navy">
                    {activeTab === 'accounts' ? 'Add Desk Receipt' : 'Add Expense Entry'}
                  </h2>
                  <input
                    type="text"
                    required
                    value={accTitle}
                    onChange={(e) => setAccTitle(e.target.value)}
                    placeholder={
                      activeTab === 'accounts'
                        ? 'Patient Name / Consultation'
                        : 'Expense Item (e.g., Medical Supply)'
                    }
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  />
                  <input
                    type="number"
                    required
                    min="1"
                    value={accAmount}
                    onChange={(e) => setAccAmount(e.target.value)}
                    placeholder="Amount (INR)"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  />
                  <input
                    type="text"
                    value={accNote}
                    onChange={(e) => setAccNote(e.target.value)}
                    placeholder="Optional note"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
                  />
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-[#0A2E7A] py-2.5 text-sm font-bold text-white hover:bg-hospital-navy"
                  >
                    Save Entry
                  </button>
                </form>

                <div className="lg:col-span-8 rounded-2xl border border-slate-200 bg-white p-6">
                  <h2 className="font-bold text-hospital-navy mb-4">
                    {activeTab === 'accounts' ? 'Recorded Receipts' : 'Recorded Expenses'}
                  </h2>
                  {(activeTab === 'accounts' ? incomeEntries : expenseEntries).length === 0 ? (
                    <p className="text-sm text-slate-500">No entries recorded yet.</p>
                  ) : (
                    <div className="divide-y divide-slate-100">
                      {(activeTab === 'accounts' ? incomeEntries : expenseEntries).map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between py-3 text-sm"
                        >
                          <div>
                            <div className="font-bold text-hospital-navy">
                              {item.patientOrTitle}
                            </div>
                            <div className="text-xs text-slate-500">
                              {item.date} {item.note ? `• ${item.note}` : ''}
                            </div>
                          </div>
                          <div
                            className={`font-extrabold ${
                              item.type === 'Income' ? 'text-emerald-700' : 'text-rose-700'
                            }`}
                          >
                            ₹{item.amountInr.toLocaleString('en-IN')}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* View / Edit Doctor Profile Modal */}
      {selectedDoctor && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl space-y-4">
            <div className="flex items-start justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-xl font-extrabold text-hospital-navy">
                  {selectedDoctor.name}
                </h3>
                <div className="text-xs font-semibold text-hospital-teal">
                  {selectedDoctor.specialization}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedDoctor(null)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-2 text-sm text-slate-600">
              <div>
                <strong>Qualification:</strong> {selectedDoctor.qualification}
              </div>
              {selectedDoctor.registrationNumber && (
                <div>
                  <strong>Registration No:</strong> {selectedDoctor.registrationNumber}
                </div>
              )}
              <div>
                <strong>Department:</strong> {selectedDoctor.department}
              </div>
              <ul className="list-disc pl-5 space-y-1 text-xs pt-1">
                {selectedDoctor.experienceDetails.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>

            <div className="pt-2 space-y-2">
              <label className="block text-xs font-bold uppercase text-slate-500">
                Availability / Schedule Note
              </label>
              <input
                type="text"
                value={editAvailNote}
                onChange={(e) => setEditAvailNote(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setSelectedDoctor(null)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  updateDoctorAvailability(selectedDoctor.id, editAvailNote);
                  setSelectedDoctor(null);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-hospital-blue px-4 py-2 text-sm font-bold text-white"
              >
                <CheckCircle2 className="h-4 w-4" />
                Save Availability
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add New Patient Modal */}
      {showAddPatientModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleCreatePatient}
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-lg font-extrabold text-hospital-navy">Add New Patient</h3>
              <button
                type="button"
                onClick={() => setShowAddPatientModal(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <input
              type="text"
              required
              value={patName}
              onChange={(e) => setPatName(e.target.value)}
              placeholder="Patient Full Name *"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
            <input
              type="tel"
              required
              value={patPhone}
              onChange={(e) => setPatPhone(e.target.value)}
              placeholder="10-digit Mobile Number *"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                value={patAge}
                onChange={(e) => setPatAge(e.target.value)}
                placeholder="Age"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              />
              <select
                value={patGender}
                onChange={(e) => setPatGender(e.target.value as 'Male' | 'Female' | 'Other')}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
              >
                <option value="Female">Female</option>
                <option value="Male">Male</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <textarea
              rows={2}
              value={patNotes}
              onChange={(e) => setPatNotes(e.target.value)}
              placeholder="Visit / Consultation Note"
              className="w-full rounded-xl border border-slate-200 p-3 text-sm"
            />

            <button
              type="submit"
              className="w-full rounded-xl bg-[#0A2E7A] py-2.5 text-sm font-bold text-white hover:bg-hospital-navy"
            >
              Register Patient
            </button>
          </form>
        </div>
      )}

      {/* Add New Doctor Modal */}
      {showAddDoctorModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <form
            onSubmit={handleCreateDoctor}
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl space-y-4"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-lg font-extrabold text-hospital-navy">Add Doctor Profile</h3>
              <button
                type="button"
                onClick={() => setShowAddDoctorModal(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <input
              type="text"
              required
              value={newDocName}
              onChange={(e) => setNewDocName(e.target.value)}
              placeholder="Doctor Full Name *"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
            <input
              type="text"
              required
              value={newDocQual}
              onChange={(e) => setNewDocQual(e.target.value)}
              placeholder="Verified Qualification (e.g., MBBS, MD) *"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
            <input
              type="text"
              required
              value={newDocSpec}
              onChange={(e) => setNewDocSpec(e.target.value)}
              placeholder="Specialization *"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            />
            <select
              value={newDocDept}
              onChange={(e) => setNewDocDept(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm"
            >
              <option value="General Medicine">General Medicine</option>
              <option value="Obstetrics & Gynaecology">Obstetrics &amp; Gynaecology</option>
              <option value="Surgical Care">Surgical Care</option>
            </select>

            <button
              type="submit"
              className="w-full rounded-xl bg-[#0A2E7A] py-2.5 text-sm font-bold text-white hover:bg-hospital-navy"
            >
              Save Doctor Profile
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
