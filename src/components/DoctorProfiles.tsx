import React from 'react';
import { motion } from 'framer-motion';
import { Award, CalendarPlus, CheckCircle2, Stethoscope } from 'lucide-react';
import { useHospitalData } from '../context/HospitalDataContext';

interface DoctorProfilesProps {
  onSelectDoctorForAppointment: (doctorId: string) => void;
}

export const DoctorProfiles: React.FC<DoctorProfilesProps> = ({
  onSelectDoctorForAppointment,
}) => {
  const { doctors } = useHospitalData();

  return (
    <section id="doctors" className="py-16 sm:py-20 bg-gradient-to-b from-[#F5F9FF] to-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-100/70 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-hospital-blue">
            <Stethoscope className="h-4 w-4" />
            Our Medical Specialists
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-hospital-navy">
            Meet Our Qualified Doctors
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Dedicated medical consultation in General Medicine and Women&apos;s Healthcare &amp;
            Maternity at K.K. Hospital, Jiwdhara.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {doctors.map((doctor, index) => {
            const isObGyn = doctor.department.toLowerCase().includes('gynaec') || doctor.id.includes('rashmi');
            return (
              <motion.article
                key={doctor.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                className="flex flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-card hover:shadow-soft transition-shadow"
              >
                {/* Top Header Strip */}
                <div
                  className={`px-6 py-3 flex items-center justify-between text-xs font-bold uppercase tracking-wider ${
                    isObGyn
                      ? 'bg-gradient-to-r from-teal-700 to-hospital-teal text-white'
                      : 'bg-gradient-to-r from-hospital-navy to-hospital-blue text-white'
                  }`}
                >
                  <span>{doctor.department}</span>
                  {doctor.registrationNumber && (
                    <span className="rounded-md bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold">
                      Reg. No: {doctor.registrationNumber}
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col sm:flex-row gap-6 p-6 sm:p-7">
                  {/* Photo Frame */}
                  <div className="sm:w-44 shrink-0 flex flex-col items-center">
                    <div className="relative w-full aspect-[3/4] max-w-[190px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
                      <img
                        src={doctor.photoUrl}
                        alt={`${doctor.name} - ${doctor.specialization}`}
                        className="h-full w-full object-cover object-top"
                      />
                      {doctor.isPlaceholderPhoto && (
                        <span className="absolute bottom-2 left-2 right-2 rounded-md bg-slate-900/75 px-2 py-0.5 text-center text-[10px] font-medium text-white backdrop-blur-sm">
                          Representative Portrait
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Profile Body */}
                  <div className="flex flex-1 flex-col justify-between space-y-4">
                    <div className="space-y-2.5">
                      <div>
                        <h3 className="text-2xl font-extrabold text-hospital-navy">
                          {doctor.name}
                        </h3>
                        {doctor.hindiTitle && (
                          <div className="text-sm font-semibold text-slate-500 font-devanagari">
                            {doctor.hindiTitle}
                          </div>
                        )}
                      </div>

                      <div className="inline-flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-bold ${
                            isObGyn
                              ? 'bg-teal-50 text-teal-800 border border-teal-200'
                              : 'bg-blue-50 text-hospital-blue border border-blue-200'
                          }`}
                        >
                          {doctor.specialization}
                        </span>
                        {doctor.specializationHindi && (
                          <span className="text-xs font-semibold text-hospital-teal font-devanagari">
                            ({doctor.specializationHindi})
                          </span>
                        )}
                      </div>

                      <div className="flex items-start gap-2 rounded-xl bg-slate-50 p-3 text-sm font-semibold text-slate-700 border border-slate-100">
                        <Award className="h-4 w-4 text-hospital-blue shrink-0 mt-0.5" />
                        <span>{doctor.qualification}</span>
                      </div>

                      <ul className="space-y-2 pt-1">
                        {doctor.experienceDetails.map((detail) => (
                          <li
                            key={detail}
                            className="flex items-start gap-2 text-sm text-slate-600 leading-snug"
                          >
                            <CheckCircle2 className="h-4 w-4 text-hospital-teal shrink-0 mt-0.5" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-2 border-t border-slate-100 space-y-3">
                      <div className="text-xs font-medium text-slate-500">
                        {doctor.availabilityNote}
                      </div>

                      <div className="pt-1">
                        <button
                          type="button"
                          onClick={() => onSelectDoctorForAppointment(doctor.id)}
                          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-hospital-blue px-4 py-2.5 text-sm font-bold text-white hover:bg-hospital-navy transition-colors"
                        >
                          <CalendarPlus className="h-4 w-4" />
                          Book Inquiry
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
