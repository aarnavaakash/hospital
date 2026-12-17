import React from 'react';
import { PageLayout } from '../components/PageLayout';
import { FacilitiesSection } from '../components/FacilitiesSection';

export const FacilitiesPage: React.FC = () => {
  return (
    <PageLayout
      title="Hospital Facilities"
      hindiTitle="अस्पताल की सुविधाएं"
      subtitle="Available clinical facilities including emergency medical assistance, normal & Caesarean delivery, ICU/NICU, oxygen support, nebulization, and operation facilities."
      breadcrumbLabel="Facilities"
    >
      <FacilitiesSection />
    </PageLayout>
  );
};
