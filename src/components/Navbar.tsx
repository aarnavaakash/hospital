import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Phone, ShieldCheck, UserRound, X } from 'lucide-react';
import { HOSPITAL_CONFIG, formatTelHref } from '../config/hospitalConfig';
import { useHospitalData } from '../context/HospitalDataContext';
import { HospitalLogo } from './HospitalLogo';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Doctors', to: '/doctors' },
  { label: 'Services', to: '/services' },
  { label: 'Facilities', to: '/facilities' },
  { label: 'Contact Us', to: '/contact' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { authUser } = useHospitalData();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      {/* Top hospital helpline strip */}
      <div className="bg-hospital-navy text-white text-xs">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-blue-100">
            <span className="font-medium">
              {HOSPITAL_CONFIG.address.line1}, Bihar
            </span>
            <span className="hidden md:inline text-blue-300">|</span>
            <span className="hidden md:inline">
              Contact Person:{' '}
              <strong className="text-white">{HOSPITAL_CONFIG.contacts.inquiryPerson}</strong> (
              {HOSPITAL_CONFIG.contacts.inquiryPhone})
            </span>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={formatTelHref(HOSPITAL_CONFIG.contacts.hospitalPhone1)}
              className="inline-flex items-center gap-1 font-semibold text-white hover:text-teal-200 transition-colors"
            >
              <Phone className="h-3 w-3" />
              {HOSPITAL_CONFIG.contacts.hospitalPhone1}
            </a>
            <span className="text-blue-400">/</span>
            <a
              href={formatTelHref(HOSPITAL_CONFIG.contacts.hospitalPhone2)}
              className="font-semibold text-white hover:text-teal-200 transition-colors"
            >
              {HOSPITAL_CONFIG.contacts.hospitalPhone2}
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          aria-label="K.K. Hospital Home"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-hospital-blue/40 rounded-lg"
        >
          <HospitalLogo />
        </Link>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `rounded-lg px-3 py-2 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-hospital-blue/40 ${
                  isActive
                    ? 'bg-blue-50 text-hospital-blue'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-hospital-blue'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3">
          {authUser ? (
            <Link
              to={authUser.role === 'admin' ? '/admin' : '/patient'}
              className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-2 text-sm font-semibold text-hospital-blue hover:bg-blue-100 transition-colors"
            >
              {authUser.role === 'admin' ? (
                <ShieldCheck className="h-4 w-4" />
              ) : (
                <UserRound className="h-4 w-4" />
              )}
              {authUser.role === 'admin' ? 'Admin Panel' : 'Patient Portal'}
            </Link>
          ) : (
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-sm font-semibold text-slate-700 hover:border-hospital-blue hover:text-hospital-blue transition-colors"
            >
              <UserRound className="h-4 w-4" />
              Login
            </Link>
          )}
          <Link
            to="/appointment"
            className="inline-flex items-center gap-1.5 rounded-lg bg-hospital-blue px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-hospital-navy transition-colors"
          >
            Book Appointment <span aria-hidden="true">&raquo;</span>
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex lg:hidden items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-50"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-blue-800 bg-hospital-navy text-white shadow-xl">
          <div className="space-y-1 px-4 py-4">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block rounded-lg px-3 py-2.5 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-white/15 text-white font-bold'
                      : 'text-blue-50 hover:bg-white/10'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/appointment"
              onClick={() => setMobileOpen(false)}
              className="mt-2 block w-full rounded-lg bg-hospital-teal px-4 py-2.5 text-left text-base font-semibold text-white hover:bg-teal-600 transition-colors"
            >
              Book Appointment &raquo;
            </Link>
            <Link
              to={authUser ? (authUser.role === 'admin' ? '/admin' : '/patient') : '/login'}
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-base font-medium text-teal-200 hover:bg-white/10 transition-colors"
            >
              {authUser
                ? authUser.role === 'admin'
                  ? 'Go to Admin Panel'
                  : 'Go to Patient Portal'
                : 'Login (Patient / Admin)'}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
