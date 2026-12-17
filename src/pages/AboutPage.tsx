import React from 'react';
import { PageLayout } from '../components/PageLayout';
import { AboutHospital } from '../components/AboutHospital';

export const AboutPage: React.FC = () => {
  return (
    <PageLayout
      title="About K.K. Hospital"
      hindiTitle="के. के. हॉस्पिटल, जीवधारा के बारे में"
      subtitle="Serving Jiwdhara and nearby communities on NH-28 with general medical consultation, women's healthcare, maternity care, and inpatient support."
      breadcrumbLabel="About Us"
    >
      <AboutHospital />
    </PageLayout>
  );
};
