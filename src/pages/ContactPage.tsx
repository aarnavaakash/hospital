import React from 'react';
import { PageLayout } from '../components/PageLayout';
import { ContactSection } from '../components/ContactSection';

export const ContactPage: React.FC = () => {
  return (
    <PageLayout
      title="Contact Us"
      hindiTitle="संपर्क एवं पता"
      subtitle="At Jiwdhara, Near State Bank of India, NH-28, Jiwdhara, Bihar. Reach our reception, appointment desk, or inquiry coordinator directly."
      breadcrumbLabel="Contact Us"
    >
      <ContactSection />
    </PageLayout>
  );
};
