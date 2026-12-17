import React from 'react';
import { useNavigate } from 'react-router-dom';
import { PageLayout } from '../components/PageLayout';
import { DoctorProfiles } from '../components/DoctorProfiles';

export const DoctorsPage: React.FC = () => {
  const navigate = useNavigate();

  const handleSelectDoctor = (doctorId: string) => {
    navigate(`/appointment?doctor=${encodeURIComponent(doctorId)}`);
  };

  return (
    <PageLayout
      title="Our Doctors"
      hindiTitle="हमारे विशेषज्ञ चिकित्सक"
      subtitle="Qualified medical consultation in General Medicine and Obstetrics & Gynaecology at K.K. Hospital, Jiwdhara."
      breadcrumbLabel="Our Doctors"
    >
      <DoctorProfiles onSelectDoctorForAppointment={handleSelectDoctor} />
    </PageLayout>
  );
};
