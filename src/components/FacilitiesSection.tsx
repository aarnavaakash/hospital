import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, PhoneCall } from 'lucide-react';
import { HOSPITAL_CONFIG, HOSPITAL_FACILITIES, formatTelHref } from '../config/hospitalConfig';
import { useHospitalData } from '../context/HospitalDataContext';

export const FacilitiesSection: React.FC = () => {
  const [pageIndex, setPageIndex] = useState(0);
  const [showAll, setShowAll] = useState(true);
  const { facilityNotes } = useHospitalData();

  const itemsPerPage = 3;
  const totalPages = Math.ceil(HOSPITAL_FACILITIES.length / itemsPerPage);
  const visibleFacilities = showAll
    ? HOSPITAL_FACILITIES
    : HOSPITAL_FACILITIES.slice(pageIndex * itemsPerPage, pageIndex * itemsPerPage + itemsPerPage);

  const handlePrev = () => {
    setShowAll(false);
    setPageIndex((prev) => (prev === 0 ? totalPages - 1 : prev - 1));
  };

  const handleNext = () => {
    setShowAll(false);
    setPageIndex((prev) => (prev === totalPages - 1 ? 0 : prev + 1));
  };

  return (
    <section id="facilities" className="py-16 sm:py-20 bg-[#F5F8FD]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header matching Image 1 layout */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div className="space-y-2">
            <div className="text-sm font-bold text-hospital-blue">{HOSPITAL_CONFIG.name}</div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-hospital-navy">
              Our Facilities
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
              Available medical care facilities at {HOSPITAL_CONFIG.name}. Contact our hospital
              desk to verify current availability before arrival.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-hospital-navy hover:border-hospital-blue transition-colors"
            >
              {showAll ? '3-Card Carousel View' : 'Show All 6 Facilities'}
            </button>
            <button
              type="button"
              onClick={handlePrev}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white text-hospital-navy hover:border-hospital-blue hover:bg-blue-50 transition-colors"
              aria-label="Previous facilities"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white text-hospital-navy hover:border-hospital-blue hover:bg-blue-50 transition-colors"
              aria-label="Next facilities"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Cards Grid inspired by Image 1 */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleFacilities.map((facility, idx) => {
            const customNote = facilityNotes[facility.id] || facility.statusNote;
            return (
              <motion.div
                key={facility.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-card hover:shadow-soft transition-all"
              >
                <div className="h-52 w-full overflow-hidden bg-slate-100">
                  <img
                    src={facility.imageUrl}
                    alt={facility.title}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="relative flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="text-xl font-bold text-hospital-navy">{facility.title}</h3>
                    {facility.titleHindi && (
                      <div className="text-xs font-semibold text-hospital-teal font-devanagari mt-0.5">
                        {facility.titleHindi}
                      </div>
                    )}
                    <p className="mt-3 text-sm text-slate-600 leading-relaxed pr-6">
                      {facility.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between pt-3 border-t border-slate-100">
                    <a
                      href={formatTelHref(HOSPITAL_CONFIG.contacts.hospitalPhone1)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-hospital-blue hover:text-hospital-navy transition-colors"
                    >
                      <PhoneCall className="h-3.5 w-3.5" />
                      {customNote}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </a>

                    {/* Large subtle watermark number like reference image */}
                    <span
                      className="text-3xl font-extrabold text-slate-200/80 select-none leading-none"
                      aria-hidden="true"
                    >
                      {facility.number}
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
