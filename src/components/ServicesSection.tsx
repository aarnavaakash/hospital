import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  Baby,
  ClipboardCheck,
  Heart,
  HeartHandshake,
  HeartPulse,
  Info,
  Microscope,
  Phone,
  Pill,
  ShieldPlus,
  Stethoscope,
  Thermometer,
  Wind,
} from 'lucide-react';
import { HOSPITAL_CONFIG, HOSPITAL_SERVICES, formatTelHref } from '../config/hospitalConfig';
import type { HospitalService } from '../types/hospital';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  HeartHandshake,
  Baby,
  Stethoscope,
  Wind,
  Activity,
  HeartPulse,
  ShieldPlus,
  ClipboardCheck,
  Thermometer,
  Pill,
  Heart,
  Microscope,
};

const CATEGORIES: Array<'All' | HospitalService['category']> = [
  'All',
  'Women & Maternity',
  'General Medicine',
  'Critical & Surgical',
  'Diagnostics & Support',
];

export const ServicesSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | HospitalService['category']>('All');

  const filteredServices =
    selectedCategory === 'All'
      ? HOSPITAL_SERVICES
      : HOSPITAL_SERVICES.filter((service) => service.category === selectedCategory);

  return (
    <section id="services" className="py-16 sm:py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center space-y-3 mb-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-hospital-teal">
            <Stethoscope className="h-4 w-4" />
            Our Medical Services
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-hospital-navy">
            Comprehensive Healthcare &amp; Medical Services
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Medical consultation, women&apos;s healthcare, maternity care, and inpatient treatment
            services available at K.K. Hospital, Jiwdhara.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
                selectedCategory === category
                  ? 'bg-hospital-blue text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service, idx) => {
            const IconComponent = ICON_MAP[service.iconName] || Stethoscope;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: (idx % 6) * 0.04 }}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/85 bg-white p-6 shadow-card hover:border-blue-200 hover:-translate-y-0.5 hover:shadow-soft transition-all"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-50 to-teal-50 text-hospital-blue group-hover:from-hospital-blue group-hover:to-hospital-teal group-hover:text-white transition-colors">
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <span className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
                      {service.category}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-hospital-navy">{service.title}</h3>
                  {service.titleHindi && (
                    <div className="mt-1 text-xs font-semibold text-hospital-teal font-devanagari">
                      {service.titleHindi}
                    </div>
                  )}
                  <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Availability Confirmation Notice */}
        <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-2xl border border-blue-200 bg-blue-50/70 p-5">
          <div className="flex items-start gap-3">
            <Info className="h-5 w-5 text-hospital-blue shrink-0 mt-0.5" />
            <p className="text-sm text-slate-700 leading-relaxed">
              <strong className="text-hospital-navy">Service Availability Note:</strong>{' '}
              {HOSPITAL_CONFIG.notices.serviceAvailability}
            </p>
          </div>
          <a
            href={formatTelHref(HOSPITAL_CONFIG.contacts.hospitalPhone1)}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-hospital-blue border border-blue-200 hover:bg-hospital-blue hover:text-white transition-colors"
          >
            <Phone className="h-4 w-4" />
            Confirm: {HOSPITAL_CONFIG.contacts.hospitalPhone1}
          </a>
        </div>
      </div>
    </section>
  );
};
