import React from 'react';
import { MessageCircle, PhoneCall } from 'lucide-react';
import {
  HOSPITAL_CONFIG,
  formatTelHref,
  formatWhatsAppHref,
} from '../config/hospitalConfig';

export const FloatingActions: React.FC = () => {
  const waHref = formatWhatsAppHref(
    HOSPITAL_CONFIG.contacts.inquiryPhone,
    `Namaste ${HOSPITAL_CONFIG.name}, I would like to inquire about a doctor appointment or hospital service.`
  );

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Inquiry to K.K. Hospital"
        title="WhatsApp Inquiry"
        className="group flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg hover:bg-emerald-700 hover:scale-105 transition-all"
      >
        <MessageCircle className="h-6 w-6" />
      </a>
      <a
        href={formatTelHref(HOSPITAL_CONFIG.contacts.hospitalPhone1)}
        aria-label="Call K.K. Hospital"
        title={`Call ${HOSPITAL_CONFIG.contacts.hospitalPhone1}`}
        className="group flex h-12 w-12 items-center justify-center rounded-full bg-hospital-blue text-white shadow-lg hover:bg-hospital-navy hover:scale-105 transition-all"
      >
        <PhoneCall className="h-5 w-5" />
      </a>
    </div>
  );
};
