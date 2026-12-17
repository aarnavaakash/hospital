import React from 'react';
import { motion } from 'framer-motion';
import { HeartHandshake, MapPin, Phone, ShieldCheck, Stethoscope, Users } from 'lucide-react';
import { HOSPITAL_CONFIG, formatTelHref } from '../config/hospitalConfig';

const HIGHLIGHTS = [
  {
    icon: Users,
    title: 'Experienced Medical Professionals',
    hindi: 'अनुभवी चिकित्सक',
    description:
      'Qualified consultation in General Medicine and Obstetrics & Gynaecology tailored to community healthcare needs.',
    accent: 'bg-blue-50 text-hospital-blue',
  },
  {
    icon: HeartHandshake,
    title: 'Patient-Focused Care',
    hindi: 'रोगी-केंद्रित देखभाल',
    description:
      'Respectful, compassionate communication in English and Hindi so patients and families feel supported at every step.',
    accent: 'bg-teal-50 text-hospital-teal',
  },
  {
    icon: Stethoscope,
    title: 'Multiple Healthcare Services',
    hindi: 'विविध चिकित्सा सेवाएं',
    description:
      'Outpatient consultation, women’s healthcare, delivery care, oxygen, nebulization, ICU / NICU, and surgical facilities.',
    accent: 'bg-emerald-50 text-hospital-emerald',
  },
  {
    icon: MapPin,
    title: 'Convenient Location at Jiwdhara',
    hindi: 'जीवधारा में सुगम स्थान',
    description:
      'Easily reachable on NH-28, Near State Bank of India, Jiwdhara, Bihar, serving patients across nearby communities.',
    accent: 'bg-indigo-50 text-indigo-700',
  },
];

export const AboutHospital: React.FC = () => {
  return (
    <section id="about" className="py-16 sm:py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 space-y-5"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-hospital-blue">
              <ShieldCheck className="h-4 w-4" />
              About K.K. Hospital
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-hospital-navy">
              Welcome to {HOSPITAL_CONFIG.name}
            </h2>
            <p className="text-base font-semibold text-hospital-teal font-devanagari">
              {HOSPITAL_CONFIG.hindiName} में आपका स्वागत है
            </p>

            <p className="text-slate-600 leading-relaxed">
              {HOSPITAL_CONFIG.name} is a healthcare facility located at Jiwdhara on NH-28, near
              State Bank of India, offering general medical consultation, women&apos;s healthcare,
              maternity and delivery services, and supportive inpatient and surgical care.
            </p>
            <p className="text-slate-600 leading-relaxed">
              Patients and families can connect directly with our medical desk to inquire about
              consultations, maternity care, and listed treatment facilities before visiting.
            </p>

            {/* Hospital Director & Inquiry Contact Info Card */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
                <div className="flex items-center gap-3">
                  <img
                    src="/images/director-kunal.jpg?v=2"
                    alt={`Hospital Director ${HOSPITAL_CONFIG.director}`}
                    className="h-12 w-12 rounded-xl object-cover object-top border border-slate-200"
                  />
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Hospital Director
                    </span>
                    <div className="text-base font-bold text-hospital-navy">
                      {HOSPITAL_CONFIG.director}
                    </div>
                    <div className="text-xs font-semibold text-hospital-teal">
                      {HOSPITAL_CONFIG.directorRole}
                    </div>
                  </div>
                </div>
                <span className="rounded-lg bg-white px-3 py-1 text-xs font-semibold text-hospital-blue border border-blue-100">
                  Jiwdhara, Bihar
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Contact Person: {HOSPITAL_CONFIG.contacts.inquiryPerson}
                  </div>
                  <div className="text-sm text-slate-600">For hospital &amp; service inquiries</div>
                </div>
                <a
                  href={formatTelHref(HOSPITAL_CONFIG.contacts.inquiryPhone)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-hospital-teal px-3.5 py-2 text-sm font-bold text-white hover:bg-teal-700 transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  {HOSPITAL_CONFIG.contacts.inquiryPhone}
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Highlight Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {HIGHLIGHTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-card hover:border-blue-200 hover:shadow-soft transition-all"
                >
                  <div
                    className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl ${item.accent}`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-hospital-navy">{item.title}</h3>
                  <div className="text-xs font-semibold text-hospital-teal font-devanagari mt-0.5 mb-2">
                    {item.hindi}
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
