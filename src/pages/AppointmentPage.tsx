import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageLayout } from '../components/PageLayout';
import { AppointmentForm } from '../components/AppointmentForm';

export const AppointmentPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const preselectedDoctor = searchParams.get('doctor') || undefined;

  return (
    <PageLayout
      title="Book an Appointment"
      hindiTitle="अपॉइंटमेंट पूछताछ"
      subtitle="Submit an appointment inquiry for Dr. Sunny Kumar or Dr. Rashmi Kotoky. Hospital staff will contact you to confirm availability."
      breadcrumbLabel="Book Appointment"
    >
      <AppointmentForm preselectedDoctorId={preselectedDoctor} />
    </PageLayout>
  );
};
