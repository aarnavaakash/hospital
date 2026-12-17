import React, { useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  PhoneCall,
  Send,
  UserCheck,
} from 'lucide-react';
import {
  HOSPITAL_CONFIG,
  formatTelHref,
  formatWhatsAppHref,
} from '../config/hospitalConfig';
import { useHospitalData } from '../context/HospitalDataContext';

export const ContactSection: React.FC = () => {
  const { addContactInquiry } = useHospitalData();

  const [name, setName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const digits = mobileNumber.replace(/\D/g, '');
    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (digits.length !== 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (message.trim().length < 4) {
      setError('Please enter your inquiry message.');
      return;
    }

    await addContactInquiry({
      name: name.trim(),
      mobileNumber: digits,
      subject: subject.trim() || 'General Hospital Inquiry',
      message: message.trim(),
    });

    setSubmitted(true);
    setName('');
    setMobileNumber('');
    setSubject('');
    setMessage('');
  };

  const whatsappDirectHref = formatWhatsAppHref(
    HOSPITAL_CONFIG.contacts.inquiryPhone,
    `Namaste ${HOSPITAL_CONFIG.contacts.inquiryPerson}, I have an inquiry regarding ${HOSPITAL_CONFIG.name}, Jiwdhara.`
  );

  return (
    <section id="contact" className="py-16 sm:py-20 bg-[#F8FAFC] border-t border-slate-200/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-100/70 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-hospital-blue">
            <MapPin className="h-4 w-4" />
            Contact &amp; Location
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-hospital-navy">
            Visit or Contact {HOSPITAL_CONFIG.name}
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Reach our hospital reception, appointment desk, or inquiry coordinator directly by phone
            or WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Location & Verified Contacts Card */}
          <div className="lg:col-span-6 space-y-6">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-card space-y-6">
              <div>
                <h3 className="text-xl font-extrabold text-hospital-navy">
                  {HOSPITAL_CONFIG.fullTitle}
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Hospital Director:{' '}
                  <strong className="text-slate-700">{HOSPITAL_CONFIG.director}</strong>
                </p>
                <p className="text-xs font-semibold text-hospital-teal">
                  {HOSPITAL_CONFIG.directorRole}
                </p>
              </div>

              {/* Address */}
              <div className="flex items-start gap-3.5 rounded-2xl bg-slate-50 p-4 border border-slate-100">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-hospital-blue">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-bold uppercase tracking-wide text-slate-500">
                    Hospital Address
                  </div>
                  <p className="mt-0.5 text-sm font-semibold text-hospital-navy leading-relaxed">
                    {HOSPITAL_CONFIG.address.full}
                  </p>
                  <p className="mt-1 text-xs text-slate-500 font-medium">
                    GPS: {HOSPITAL_CONFIG.address.coordinatesDms}
                  </p>
                  <a
                    href={HOSPITAL_CONFIG.address.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-hospital-blue hover:underline"
                  >
                    Open in Google Maps <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              {/* Phone Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <a
                  href={formatTelHref(HOSPITAL_CONFIG.contacts.hospitalPhone1)}
                  className="flex items-center gap-3 rounded-2xl border border-slate-200 p-4 hover:border-hospital-blue hover:bg-blue-50/40 transition-colors"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-hospital-blue">
                    <PhoneCall className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 font-medium">Hospital Phone 1</div>
                    <div className="text-base font-extrabold text-hospital-navy">
                      {HOSPITAL_CONFIG.contacts.hospitalPhone1}
                    </div>
                  </div>
                </a>

                <a
                  href={formatTelHref(HOSPITAL_CONFIG.contacts.hospitalPhone2)}
                  className="flex items-center gap-3 rounded-2xl border border-slate-200 p-4 hover:border-hospital-blue hover:bg-blue-50/40 transition-colors"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-hospital-blue">
                    <PhoneCall className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 font-medium">Hospital Phone 2</div>
                    <div className="text-base font-extrabold text-hospital-navy">
                      {HOSPITAL_CONFIG.contacts.hospitalPhone2}
                    </div>
                  </div>
                </a>

                <div className="flex items-center gap-3 rounded-2xl border border-slate-200 p-4 bg-slate-50/50">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-hospital-teal">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 font-medium">Hospital Director</div>
                    <div className="text-base font-extrabold text-hospital-navy">
                      {HOSPITAL_CONFIG.director}
                    </div>
                    <div className="text-xs font-semibold text-hospital-teal">
                      {HOSPITAL_CONFIG.directorRole}
                    </div>
                  </div>
                </div>

                <a
                  href={formatTelHref(HOSPITAL_CONFIG.contacts.inquiryPhone)}
                  className="flex items-center gap-3 rounded-2xl border border-slate-200 p-4 hover:border-emerald-300 hover:bg-emerald-50/40 transition-colors"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                    <UserCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 font-medium">
                      Contact Person: {HOSPITAL_CONFIG.contacts.inquiryPerson}
                    </div>
                    <div className="text-base font-extrabold text-hospital-navy">
                      {HOSPITAL_CONFIG.contacts.inquiryPhone}
                    </div>
                  </div>
                </a>
              </div>

              {/* WhatsApp Inquiry CTA */}
              <a
                href={whatsappDirectHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-emerald-700 transition-colors"
              >
                <MessageCircle className="h-5 w-5" />
                WhatsApp Inquiry ({HOSPITAL_CONFIG.contacts.inquiryPerson})
              </a>
            </div>

            {/* Embedded Google Map */}
            <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-card">
              <iframe
                title="K.K. Hospital Jiwdhara Location Map"
                src={HOSPITAL_CONFIG.address.mapsEmbedUrl}
                className="h-64 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right: General Contact Form */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 shadow-card h-full flex flex-col justify-between">
              <div className="space-y-2 mb-6">
                <h3 className="text-2xl font-extrabold text-hospital-navy">
                  Send Us a Message
                </h3>
                <p className="text-sm text-slate-600">
                  Have a question about services, maternity care, or visiting hours? Send a message
                  to our inquiry desk (Contact Person: {HOSPITAL_CONFIG.contacts.inquiryPerson}).
                </p>
              </div>

              {submitted ? (
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 space-y-4 my-auto">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-6 w-6 text-emerald-700 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-bold text-hospital-navy">Inquiry Sent Successfully</h4>
                      <p className="mt-1 text-sm text-slate-600">
                        Your message has been logged with our hospital inquiry desk. For urgent
                        questions, please call{' '}
                        <a
                          href={formatTelHref(HOSPITAL_CONFIG.contacts.inquiryPhone)}
                          className="font-bold text-hospital-blue underline"
                        >
                          {HOSPITAL_CONFIG.contacts.inquiryPhone}
                        </a>
                        .
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="rounded-xl bg-white border border-slate-200 px-4 py-2 text-sm font-bold text-hospital-navy hover:bg-slate-50"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4 flex-1 flex flex-col">
                  {error && (
                    <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700">
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600"
                      >
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full name"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm focus:border-hospital-blue focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600"
                      >
                        Mobile Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        required
                        value={mobileNumber}
                        onChange={(e) => setMobileNumber(e.target.value)}
                        placeholder="10-digit mobile number"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm focus:border-hospital-blue focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="e.g., Maternity Care Inquiry, Doctor Timing"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm focus:border-hospital-blue focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  <div className="flex-1">
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-slate-600"
                    >
                      Your Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="How can K.K. Hospital assist you?"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/50 p-4 text-sm focus:border-hospital-blue focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-hospital-navy px-6 py-3.5 text-sm font-bold text-white hover:bg-hospital-blue transition-colors"
                  >
                    <Send className="h-4 w-4" />
                    Send Inquiry Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
