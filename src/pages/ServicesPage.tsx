import React from 'react';
import { PageLayout } from '../components/PageLayout';
import { ServicesSection } from '../components/ServicesSection';

export const ServicesPage: React.FC = () => {
  return (
    <PageLayout
      title="Medical Services"
      hindiTitle="चिकित्सा सेवाएं"
      subtitle="Explore the full list of general medicine, women's healthcare, maternity, and inpatient services at K.K. Hospital."
      breadcrumbLabel="Services"
    >
      <ServicesSection />
    </PageLayout>
  );
};
