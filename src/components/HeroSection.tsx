import React from 'react';
import { motion } from 'framer-motion';
import { CalendarCheck, MapPin, PhoneCall, ShieldAlert } from 'lucide-react';
import { HOSPITAL_CONFIG, formatTelHref } from '../config/hospitalConfig';

interface HeroSectionProps {
  onBookClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onBookClick }) => {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-[#F2F7FF] via-white to-[#EEFBF7] pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      {/* Subtle decorative clinical rings */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-blue-100/50 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-teal-100/40 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Core Messaging & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/90 px-4 py-1.5 text-xs sm:text-sm font-semibold text-hospital-blue shadow-sm">
              <MapPin className="h-4 w-4 text-hospital-teal shrink-0" />
              <span>Jiwdhara, Near SBI, NH-28, Bihar</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight text-hospital-navy leading-[1.12]">
                {HOSPITAL_CONFIG.tagline}
              </h1>
              <p className="text-lg sm:text-2xl font-bold text-hospital-teal font-devanagari">
                {HOSPITAL_CONFIG.hindiTagline}
              </p>
              <p className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed">
                {HOSPITAL_CONFIG.supportingText}
              </p>
            </div>

            {/* Primary CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-hospital-blue px-6 py-3.5 text-sm sm:text-base font-bold text-white shadow-soft hover:bg-hospital-navy transition-all"
              >
                <CalendarCheck className="h-5 w-5" />
                Book an Appointment <span aria-hidden="true">&raquo;</span>
              </button>

              <a
                href={formatTelHref(HOSPITAL_CONFIG.contacts.hospitalPhone1)}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-hospital-blue/25 bg-white px-5 py-3.5 text-sm sm:text-base font-bold text-hospital-navy shadow-sm hover:border-hospital-blue hover:bg-blue-50 transition-all"
              >
                <PhoneCall className="h-5 w-5 text-hospital-blue" />
                Call Now
              </a>

              <a
                href={formatTelHref(HOSPITAL_CONFIG.contacts.hospitalPhone2)}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-5 py-3.5 text-sm sm:text-base font-bold text-rose-700 hover:bg-rose-100 transition-all"
              >
                <ShieldAlert className="h-5 w-5 text-rose-600" />
                Emergency Contact
              </a>
            </div>

            {/* Quick Verified Desk Contacts */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 max-w-xl">
              <a
                href={formatTelHref(HOSPITAL_CONFIG.contacts.hospitalPhone1)}
                className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-white/90 p-3.5 shadow-sm hover:border-blue-300 transition-colors"
              >
                <img
                  src="/images/director-kunal.jpg?v=2"
                  alt={`Director ${HOSPITAL_CONFIG.director}`}
                  className="h-10 w-10 shrink-0 rounded-lg object-cover object-top border border-blue-100"
                />
                <div>
                  <div className="text-xs font-medium text-slate-500">
                    Director: {HOSPITAL_CONFIG.director}
                  </div>
                  <div className="text-[11px] font-semibold text-hospital-teal">
                    {HOSPITAL_CONFIG.directorRole}
                  </div>
                  <div className="text-sm font-bold text-hospital-navy">
                    {HOSPITAL_CONFIG.contacts.hospitalPhone1}
                  </div>
                </div>
              </a>

              <a
                href={formatTelHref(HOSPITAL_CONFIG.contacts.inquiryPhone)}
                className="flex items-center gap-3 rounded-xl border border-slate-200/80 bg-white/90 p-3.5 shadow-sm hover:border-teal-300 transition-colors"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-hospital-teal">
                  <PhoneCall className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-xs font-medium text-slate-500">
                    Contact Person: {HOSPITAL_CONFIG.contacts.inquiryPerson}
                  </div>
                  <div className="text-sm font-bold text-hospital-navy">
                    {HOSPITAL_CONFIG.contacts.inquiryPhone}
                  </div>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Hero Healthcare Showcase (inspired by Param Hospital reference) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-6 relative flex justify-center"
          >
            <div className="relative w-full max-w-lg">
              <div className="relative overflow-hidden rounded-3xl border-4 border-white bg-white shadow-soft">
                <img
                  src="/images/director-kunal.jpg?v=2"
                  alt={`Director ${HOSPITAL_CONFIG.director} - ${HOSPITAL_CONFIG.name}, Jiwdhara`}
                  className="aspect-[1280/1229] w-full object-cover object-top"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
