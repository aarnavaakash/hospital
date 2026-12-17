import React, { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Home,
  LogOut,
  MessageCircle,
  Phone,
  PlusCircle,
  UserRound,
} from 'lucide-react';
import {
  HOSPITAL_CONFIG,
  formatTelHref,
  formatWhatsAppHref,
} from '../config/hospitalConfig';
import { useHospitalData } from '../context/HospitalDataContext';
import { HospitalLogo } from '../components/HospitalLogo';

export const PatientPortal: React.FC = () => {
  const { authUser, doctors, appointments, addAppointmentInquiry, logout } = useHospitalData();

  const [doctorId, setDoctorId] = useState(doctors[0]?.id || '');
  const [preferredDate, setPreferredDate] = useState('');
  const [healthConcern, setHealthConcern] = useState('');
  const [createdId, setCreatedId] = useState('');

  if (!authUser || authUser.role !== 'patient') {
    return <Navigate to="/login" replace />;
  }

  const myAppointments = appointments.filter(
    (apt) => apt.mobileNumber === authUser.identifier
  );

  const todayIso = new Date().toISOString().split('T')[0];

  const handleQuickInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    const selectedDoc = doctors.find((d) => d.id === doctorId) || doctors[0];
    if (!selectedDoc || !preferredDate || healthConcern.trim().length < 3) return;

    const created = await addAppointmentInquiry({
      patientName: authUser.name,
      mobileNumber: authUser.identifier,
      doctorId: selectedDoc.id,
      doctorName: selectedDoc.name,
      preferredDate,
      healthConcern: healthConcern.trim(),
    });
    setCreatedId(created.id);
    setHealthConcern('');
  };

  const statusBadge = (status: string) => {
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

  return (
    <div className="min-h-screen bg-[#F4F7FB]">
      {/* Top Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <Link to="/">
            <HospitalLogo />
          </Link>
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Home className="h-4 w-4" />
              Website
            </Link>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-2 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-rose-50 hover:text-rose-700"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8">
        {/* Welcome Banner */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl bg-gradient-to-r from-hospital-navy to-hospital-blue p-6 text-white shadow-soft">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
              <UserRound className="h-6 w-6" />
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-teal-200">
                Patient Portal
              </div>
              <h1 className="text-xl sm:text-2xl font-extrabold">{authUser.name}</h1>
              <p className="text-xs sm:text-sm text-blue-100">Mobile: {authUser.identifier}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2.5">
            <a
              href={formatTelHref(HOSPITAL_CONFIG.contacts.hospitalPhone1)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white/15 px-4 py-2.5 text-xs font-bold hover:bg-white/25"
            >
              <Phone className="h-4 w-4" />
              Hospital Desk: {HOSPITAL_CONFIG.contacts.hospitalPhone1}
            </a>
            <a
              href={formatWhatsAppHref(
                HOSPITAL_CONFIG.contacts.inquiryPhone,
                `Namaste ${HOSPITAL_CONFIG.contacts.inquiryPerson}, this is ${authUser.name} (${authUser.identifier}) checking my appointment status at ${HOSPITAL_CONFIG.name}.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp {HOSPITAL_CONFIG.contacts.inquiryPerson}
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Appointment Inquiries List */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-hospital-navy">
                Your Appointment Inquiries ({myAppointments.length})
              </h2>
            </div>

            {myAppointments.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center space-y-2">
                <Clock className="mx-auto h-8 w-8 text-slate-400" />
                <h3 className="font-bold text-slate-700">No Appointment Inquiries Yet</h3>
                <p className="text-sm text-slate-500">
                  Submit a new inquiry on the right to request a consultation with Dr. Sunny Kumar or
                  Dr. Rashmi Kotoky.
                </p>
              </div>
            ) : (
              <div className="space-y-3.5">
                {myAppointments.map((apt) => (
                  <div
                    key={apt.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm space-y-3"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <span className="text-xs font-bold text-slate-400">{apt.id}</span>
                        <h3 className="text-base font-bold text-hospital-navy">{apt.doctorName}</h3>
                      </div>
                      <span
                        className={`rounded-full border px-3 py-1 text-xs font-bold ${statusBadge(
                          apt.status
                        )}`}
                      >
                        {apt.status}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
                      <span className="inline-flex items-center gap-1.5 font-semibold">
                        <Calendar className="h-3.5 w-3.5 text-hospital-blue" />
                        Preferred Date: {apt.preferredDate}
                      </span>
                    </div>

                    <p className="text-sm text-slate-600 bg-slate-50 rounded-xl p-3">
                      {apt.healthConcern}
                    </p>

                    {apt.staffNote && (
                      <div className="text-xs font-medium text-teal-800 bg-teal-50 border border-teal-100 rounded-xl p-3">
                        <strong>Hospital Desk Note:</strong> {apt.staffNote}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick New Inquiry Form */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
              <div className="flex items-center gap-2">
                <PlusCircle className="h-5 w-5 text-hospital-blue" />
                <h2 className="text-lg font-extrabold text-hospital-navy">
                  Request New Appointment
                </h2>
              </div>
              <p className="text-xs text-slate-500">
                {HOSPITAL_CONFIG.notices.appointmentDisclaimer}
              </p>

              {createdId && (
                <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-semibold text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  Inquiry {createdId} submitted! Hospital staff will confirm shortly.
                </div>
              )}

              <form onSubmit={handleQuickInquiry} className="space-y-3.5">
                <div>
                  <label htmlFor="portal-doctor" className="mb-1 block text-xs font-bold text-slate-600">
                    Select Doctor
                  </label>
                  <select
                    id="portal-doctor"
                    name="doctorId"
                    value={doctorId}
                    onChange={(e) => setDoctorId(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-hospital-blue focus:outline-none"
                  >
                    {doctors.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name} ({d.specialization})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="portal-date" className="mb-1 block text-xs font-bold text-slate-600">
                    Preferred Date
                  </label>
                  <input
                    id="portal-date"
                    name="preferredDate"
                    type="date"
                    required
                    min={todayIso}
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-hospital-blue focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="portal-concern" className="mb-1 block text-xs font-bold text-slate-600">
                    Health Concern
                  </label>
                  <textarea
                    id="portal-concern"
                    name="healthConcern"
                    rows={3}
                    required
                    value={healthConcern}
                    onChange={(e) => setHealthConcern(e.target.value)}
                    placeholder="Briefly describe your consultation reason..."
                    className="w-full rounded-xl border border-slate-200 p-3 text-sm focus:border-hospital-blue focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-hospital-blue py-3 text-sm font-bold text-white hover:bg-hospital-navy transition-colors"
                >
                  Submit Appointment Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
