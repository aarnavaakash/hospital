import React from 'react';
import { HOSPITAL_CONFIG } from '../config/hospitalConfig';

interface HospitalLogoProps {
  compact?: boolean;
  darkText?: boolean;
}

export const HospitalLogo: React.FC<HospitalLogoProps> = ({
  compact = false,
  darkText = true,
}) => {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-white shadow-sm ring-1 ring-slate-200/80">
        <img
          src="/images/kk-logo.jpg?v=2"
          alt={`${HOSPITAL_CONFIG.name} official logo`}
          className="h-full w-full rounded-full object-cover"
        />
      </div>
      <div className="leading-tight">
        <div
          className={`text-base sm:text-lg font-extrabold tracking-tight ${
            darkText ? 'text-hospital-navy' : 'text-white'
          }`}
        >
          {HOSPITAL_CONFIG.name}
        </div>
        {!compact && (
          <div
            className={`text-[11px] font-medium font-devanagari ${
              darkText ? 'text-hospital-teal' : 'text-blue-100'
            }`}
          >
            {HOSPITAL_CONFIG.hindiName} • Jiwdhara
          </div>
        )}
      </div>
    </div>
  );
};
