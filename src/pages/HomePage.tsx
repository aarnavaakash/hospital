import React, { useState } from 'react';
import { Navbar } from '../components/Navbar';
import { HeroSection } from '../components/HeroSection';
import { AboutHospital } from '../components/AboutHospital';
import { DoctorProfiles } from '../components/DoctorProfiles';
import { ServicesSection } from '../components/ServicesSection';
import { FacilitiesSection } from '../components/FacilitiesSection';
import { AppointmentForm } from '../components/AppointmentForm';
import { ContactSection } from '../components/ContactSection';
import { Footer } from '../components/Footer';
import { FloatingActions } from '../components/FloatingActions';

export const HomePage: React.FC = () => {
  const [selectedDoctorId, setSelectedDoctorId] = useState<string | undefined>(undefined);

  const scrollToAppointment = (doctorId?: string) => {
    if (doctorId) {
      setSelectedDoctorId(doctorId);
    }
    const el = document.getElementById('appointment');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        <HeroSection onBookClick={() => scrollToAppointment()} />
        <AboutHospital />
        <DoctorProfiles onSelectDoctorForAppointment={(docId) => scrollToAppointment(docId)} />
        <ServicesSection />
        <FacilitiesSection />
        <AppointmentForm preselectedDoctorId={selectedDoctorId} />
        <ContactSection />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
};
