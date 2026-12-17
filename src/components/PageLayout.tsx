import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { FloatingActions } from './FloatingActions';

interface PageLayoutProps {
  title: string;
  hindiTitle?: string;
  subtitle?: string;
  breadcrumbLabel: string;
  children: React.ReactNode;
}

export const PageLayout: React.FC<PageLayoutProps> = ({
  title,
  hindiTitle,
  subtitle,
  breadcrumbLabel,
  children,
}) => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      {/* Consistent Subpage Banner */}
      <section className="bg-gradient-to-r from-hospital-navy via-[#133A79] to-hospital-blue text-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-3">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs font-medium text-blue-200"
          >
            <Link to="/" className="inline-flex items-center gap-1 hover:text-white transition-colors">
              <Home className="h-3.5 w-3.5" />
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-blue-300" />
            <span className="text-white font-semibold">{breadcrumbLabel}</span>
          </nav>

          <div className="space-y-1.5">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">{title}</h1>
            {hindiTitle && (
              <p className="text-base sm:text-lg font-semibold text-teal-200 font-devanagari">
                {hindiTitle}
              </p>
            )}
            {subtitle && (
              <p className="text-sm sm:text-base text-blue-100 max-w-2xl leading-relaxed pt-1">
                {subtitle}
              </p>
            )}
          </div>
        </div>
      </section>

      <main className="flex-1">{children}</main>

      <Footer />
      <FloatingActions />
    </div>
  );
};
