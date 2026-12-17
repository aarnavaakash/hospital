import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  MessageCircle,
  Phone,
  Send,
  User,
} from 'lucide-react';
import {
  HOSPITAL_CONFIG,
  formatTelHref,
  formatWhatsAppHref,
} from '../config/hospitalConfig';
import { useHospitalData } from '../context/HospitalDataContext';

interface AppointmentFormProps {
  preselectedDoctorId?: string;
}

export const AppointmentForm: React.FC<AppointmentFormProps> = ({ preselectedDoctorId }) => {
  const { doctors, addAppointmentInquiry } = useHospitalData();

  const [patientName, setPatientName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [doctorId, setDoctorId] = useState(preselectedDoctorId || doctors[0]?.id || '');
  const [preferredDate, setPreferredDate] = useState('');
  const [healthConcern, setHealthConcern] = useState('');

  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<{
    id: string;
    patientName: string;
    doctorName: string;
    preferredDate: string;
    whatsappHref: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedDoctorId) {
      setDoctorId(preselectedDoctorId);
    }
  }, [preselectedDoctorId]);

  const todayIso = new Date().toISOString().split('T')[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const cleanName = patientName.trim();
    const cleanPhone = mobileNumber.replace(/\D/g, '');
    const selectedDoc = doctors.find((d) => d.id === doctorId) || doctors[0];

    if (cleanName.length < 2) {
      setError('Please enter the patient full name.');
      return;
    }
    if (cleanPhone.length !== 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!selectedDoc) {
      setError('Please select a doctor.');
      return;
    }
    if (!preferredDate) {
      setError('Please select a preferred appointment date.');
      return;
    }
    if (healthConcern.trim().length < 4) {
      setError('Please briefly mention your health concern or reason for visit.');
      return;
    }

    setIsSubmitting(true);

    try {
      const saved = await addAppointmentInquiry({
        patientName: cleanName,
        mobileNumber: cleanPhone,
        doctorId: selectedDoc.id,
        doctorName: selectedDoc.name,
        preferredDate,
        healthConcern: healthConcern.trim(),
      });

      const waMessage = [
        `Namaste K.K. Hospital, Jiwdhara,`,
        `I would like to request an appointment inquiry:`,
        `Inquiry ID: ${saved.id}`,
        `Patient Name: ${cleanName}`,
        `Mobile: ${cleanPhone}`,
        `Doctor: ${selectedDoc.name} (${selectedDoc.specialization})`,
        `Preferred Date: ${preferredDate}`,
        `Concern: ${healthConcern.trim()}`,
        `Please confirm availability.`,
      ].join('\n');

      const targetPhone = HOSPITAL_CONFIG.contacts.inquiryPhone;

      setSubmittedRecord({
        id: saved.id,
        patientName: cleanName,
        doctorName: selectedDoc.name,
        preferredDate,
        whatsappHref: formatWhatsAppHref(targetPhone, waMessage),
      });

      setPatientName('');
      setMobileNumber('');
      setHealthConcern('');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="appointment" className="py-16 sm:py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-[#F2F7FF] shadow-soft">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Image Panel inspired by Image 3 */}
            <div className="relative lg:col-span-5 min-h-[300px] lg:min-h-[540px]">
              <img
                src="/images/appointment-care.jpg"
                alt="Compassionate care at K.K. Hospital Jiwdhara"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-hospital-navy/90 via-hospital-navy/45 to-hospital-navy/15" />

              <div className="absolute inset-0 flex flex-col justify-end p-7 sm:p-9 text-white space-y-4">
                <span className="inline-flex w-fit items-center rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
                  Appointment Inquiry Desk
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight">
                  Your Health, Scheduled
                </h2>
                <p className="text-sm text-blue-100 leading-relaxed">
                  अपॉइंटमेंट पूछताछ के लिए फॉर्म भरें। हमारी टीम समय की पुष्टि के लिए आपसे संपर्क करेगी।
                </p>

                <div className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur-md space-y-2 text-xs">
                  <div className="font-semibold text-teal-200">
                    Hospital &amp; Inquiry Contacts:
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={formatTelHref(HOSPITAL_CONFIG.contacts.hospitalPhone1)}
                      className="inline-flex items-center gap-1.5 font-bold text-white hover:text-teal-200"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      Director Desk: {HOSPITAL_CONFIG.contacts.hospitalPhone1}
                    </a>
                    <a
                      href={formatTelHref(HOSPITAL_CONFIG.contacts.inquiryPhone)}
                      className="inline-flex items-center gap-1.5 font-bold text-white hover:text-teal-200"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      {HOSPITAL_CONFIG.contacts.inquiryPerson}: {HOSPITAL_CONFIG.contacts.inquiryPhone}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Form Panel */}
            <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12">
              <div className="mb-6 space-y-1.5">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-hospital-navy">
                  Book An Appointment Inquiry
                </h3>
                <p className="text-sm text-slate-600">
                  {HOSPITAL_CONFIG.notices.appointmentDisclaimer}
                </p>
              </div>

              {submittedRecord ? (
                <div className="rounded-2xl border border-emerald-200 bg-white p-6 sm:p-8 shadow-sm space-y-5">
                  <div className="flex items-start gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-hospital-navy">
                        Appointment Inquiry Received ({submittedRecord.id})
                      </h4>
                      <p className="mt-1 text-sm text-slate-600">
                        Thank you, <strong>{submittedRecord.patientName}</strong>. Your inquiry for{' '}
                        <strong>{submittedRecord.doctorName}</strong> on{' '}
                        <strong>{submittedRecord.preferredDate}</strong> has been recorded as{' '}
                        <span className="font-semibold text-amber-700">Pending Confirmation</span>.
                        Hospital staff will confirm your slot by phone.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={submittedRecord.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-700 transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send Inquiry on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedRecord(null)}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  {error && (
                    <div
                      role="alert"
                      className="flex items-center gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700"
                    >
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="apt-patient-name"
                        className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600"
                      >
                        Patient Name *
                      </label>
                      <div className="relative">
                        <User className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                        <input
                          id="apt-patient-name"
                          type="text"
                          required
                          value={patientName}
                          onChange={(e) => setPatientName(e.target.value)}
                          placeholder="Enter patient full name"
                          className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-800 placeholder:text-slate-400 focus:border-hospital-blue focus:outline-none focus:ring-2 focus:ring-blue-100"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="apt-mobile"
                        className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600"
                      >
                        Mobile Number *
                      </label>
                      <div className="relative">
                        <Phone className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                        <input
                          id="apt-mobile"
                          type="tel"
                          required
                          maxLength={14}
                          value={mobileNumber}
                          onChange={(e) => setMobileNumber(e.target.value)}
                          placeholder="10-digit mobile number"
                          className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-800 placeholder:text-slate-400 focus:border-hospital-blue focus:outline-none focus:ring-2 focus:ring-blue-100"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="apt-doctor"
                        className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600"
                      >
                        Select Doctor *
                      </label>
                      <select
                        id="apt-doctor"
                        value={doctorId}
                        onChange={(e) => setDoctorId(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 focus:border-hospital-blue focus:outline-none focus:ring-2 focus:ring-blue-100"
                      >
                        {doctors.map((doc) => (
                          <option key={doc.id} value={doc.id}>
                            {doc.name} ({doc.specialization})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="apt-date"
                        className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600"
                      >
                        Preferred Appointment Date *
                      </label>
                      <div className="relative">
                        <Calendar className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                        <input
                          id="apt-date"
                          type="date"
                          required
                          min={todayIso}
                          value={preferredDate}
                          onChange={(e) => setPreferredDate(e.target.value)}
                          className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-800 focus:border-hospital-blue focus:outline-none focus:ring-2 focus:ring-blue-100"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="apt-concern"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600"
                    >
                      Message / Health Concern *
                    </label>
                    <textarea
                      id="apt-concern"
                      rows={4}
                      required
                      value={healthConcern}
                      onChange={(e) => setHealthConcern(e.target.value)}
                      placeholder="Write down symptoms, consultation requirement, or preferred timing..."
                      className="w-full rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-800 placeholder:text-slate-400 focus:border-hospital-blue focus:outline-none focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  <div className="pt-1 flex flex-col sm:flex-row gap-3">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-hospital-blue px-6 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-hospital-navy disabled:opacity-60 transition-colors"
                    >
                      <Send className="h-4 w-4" />
                      {isSubmitting ? 'Submitting Inquiry...' : 'Submit Inquiry'}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
