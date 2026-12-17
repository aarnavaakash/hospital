import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, X } from 'lucide-react';
import { HOSPITAL_CONFIG, formatTelHref } from '../config/hospitalConfig';
import { HospitalLogo } from './HospitalLogo';

type PolicyType = 'privacy' | 'disclaimer' | null;

export const Footer: React.FC = () => {
  const [activeModal, setActiveModal] = useState<PolicyType>(null);

  return (
    <footer className="bg-hospital-navy text-blue-100">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Branding */}
          <div className="space-y-4">
            <HospitalLogo darkText={false} />
            <p className="text-sm text-blue-200 leading-relaxed">
              {HOSPITAL_CONFIG.supportingText}
            </p>
            <div className="text-xs text-teal-300 font-semibold space-y-0.5">
              <div>Hospital Director: {HOSPITAL_CONFIG.director}</div>
              <div className="text-blue-200 font-medium">{HOSPITAL_CONFIG.directorRole}</div>
            </div>
          </div>

          {/* Important Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/doctors" className="hover:text-white transition-colors">
                  Our Doctors
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  Medical Services
                </Link>
              </li>
              <li>
                <Link to="/facilities" className="hover:text-white transition-colors">
                  Hospital Facilities
                </Link>
              </li>
              <li>
                <Link to="/appointment" className="hover:text-white transition-colors">
                  Book Appointment
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/login" className="text-teal-300 font-semibold hover:text-teal-200">
                  Patient &amp; Admin Portal Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Doctors */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Our Doctors
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <div className="font-semibold text-white">Dr. Sunny Kumar</div>
                <div className="text-xs text-blue-200">
                  MBBS, Lucknow • General Physician (Reg: 65930 BCMR)
                </div>
              </li>
              <li>
                <div className="font-semibold text-white">Dr. Rashmi Kotoky</div>
                <div className="text-xs text-blue-200">
                  MBBS, MD (EH), FGO (London, UK) • Obstetrics &amp; Gynaecology
                </div>
              </li>
              <li className="pt-1">
                <Link
                  to="/appointment"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-300 hover:text-teal-200"
                >
                  Submit Appointment Inquiry &raquo;
                </Link>
              </li>
            </ul>
          </div>

          {/* Hospital Contact & Address */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Hospital Address &amp; Desk
            </h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-teal-300 shrink-0 mt-1" />
                <span className="text-blue-200 leading-relaxed">
                  {HOSPITAL_CONFIG.address.full}
                </span>
              </div>
              <div className="space-y-1 text-xs">
                <div>
                  Hospital Numbers:{' '}
                  <a
                    href={formatTelHref(HOSPITAL_CONFIG.contacts.hospitalPhone1)}
                    className="font-bold text-white hover:underline"
                  >
                    {HOSPITAL_CONFIG.contacts.hospitalPhone1}
                  </a>
                  ,{' '}
                  <a
                    href={formatTelHref(HOSPITAL_CONFIG.contacts.hospitalPhone2)}
                    className="font-bold text-white hover:underline"
                  >
                    {HOSPITAL_CONFIG.contacts.hospitalPhone2}
                  </a>
                </div>
                <div>
                  Contact Person: <strong className="text-white">{HOSPITAL_CONFIG.contacts.inquiryPerson}</strong> —{' '}
                  <a
                    href={formatTelHref(HOSPITAL_CONFIG.contacts.inquiryPhone)}
                    className="font-bold text-teal-300 hover:underline"
                  >
                    {HOSPITAL_CONFIG.contacts.inquiryPhone}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-blue-800/80 pt-6 text-xs text-blue-300">
          <p>
            &copy; {new Date().getFullYear()} {HOSPITAL_CONFIG.fullTitle}, Jiwdhara, Bihar. All
            rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setActiveModal('privacy')}
              className="hover:text-white underline-offset-4 hover:underline"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setActiveModal('disclaimer')}
              className="hover:text-white underline-offset-4 hover:underline"
            >
              Disclaimer
            </button>
          </div>
        </div>
      </div>

      {/* Privacy Policy / Disclaimer Modal */}
      {activeModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 text-slate-800 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-lg font-extrabold text-hospital-navy">
                {activeModal === 'privacy' ? 'Privacy Policy' : 'Medical & Website Disclaimer'}
              </h3>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                aria-label="Close dialog"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {activeModal === 'privacy' ? (
              <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
                <p>
                  {HOSPITAL_CONFIG.name} collects only basic contact details (patient name, mobile
                  number, preferred date, and general visit inquiry note) solely to coordinate
                  appointment inquiries with our reception desk.
                </p>
                <p>
                  We do not collect sensitive financial data or sell visitor contact details to third
                  parties. Please avoid entering confidential diagnostic reports in public inquiry
                  forms.
                </p>
              </div>
            ) : (
              <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
                <p>{HOSPITAL_CONFIG.notices.medicalDisclaimer}</p>
                <p>{HOSPITAL_CONFIG.notices.appointmentDisclaimer}</p>
                <p>{HOSPITAL_CONFIG.notices.serviceAvailability}</p>
              </div>
            )}

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                className="rounded-xl bg-hospital-blue px-5 py-2 text-sm font-bold text-white hover:bg-hospital-navy"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
