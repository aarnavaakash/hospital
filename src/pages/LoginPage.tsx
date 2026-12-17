import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
  User,
  UserRound,
} from 'lucide-react';
import { HOSPITAL_CONFIG } from '../config/hospitalConfig';
import { useHospitalData } from '../context/HospitalDataContext';
import { HospitalLogo } from '../components/HospitalLogo';

export const LoginPage: React.FC = () => {
  const [mode, setMode] = useState<'patient' | 'admin'>('patient');
  const [patientName, setPatientName] = useState('');
  const [patientMobile, setPatientMobile] = useState('');

  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [error, setError] = useState('');
  const { loginAdmin, loginPatient } = useHospitalData();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (mode === 'admin') {
      const res = await loginAdmin(adminEmail, adminPassword);
      if (!res.ok) {
        setError(res.error || 'Login failed.');
        return;
      }
      navigate('/admin');
    } else {
      const res = await loginPatient(patientName, patientMobile);
      if (!res.ok) {
        setError(res.error || 'Login failed.');
        return;
      }
      navigate('/patient');
    }
  };

  const fillDemoAdmin = () => {
    setMode('admin');
    setAdminEmail('admin@kkhospital.in');
    setAdminPassword('kkadmin2026');
    setError('');
  };

  const fillDemoPatient = () => {
    setMode('patient');
    setPatientName('Rahul Sharma');
    setPatientMobile('9876543210');
    setError('');
  };

  return (
    <div className="min-h-screen bg-[#F4F7FB] flex flex-col">
      {/* Top Bar inspired by Image 4 */}
      <header className="bg-hospital-navy text-white border-b border-blue-900">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <Link to="/" aria-label="Return to K.K. Hospital Website">
            <HospitalLogo darkText={false} />
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-white/20 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Website
          </Link>
        </div>
      </header>

      {/* Centered Card matching Image 4 */}
      <main className="flex-1 flex items-center justify-center p-4 sm:p-6">
        <div className="w-full max-w-md space-y-5">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-7 sm:p-8 shadow-soft">
            <div className="text-center space-y-1.5 mb-6">
              <h1 className="text-2xl font-extrabold text-slate-900">Welcome Back</h1>
              <p className="text-sm text-slate-500">Sign in to your {HOSPITAL_CONFIG.name} account</p>
            </div>

            {/* Role Toggle Tabs */}
            <div className="grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100 p-1 mb-6">
              <button
                type="button"
                onClick={() => {
                  setMode('patient');
                  setError('');
                }}
                className={`flex items-center justify-center gap-1.5 rounded-lg py-2.5 text-xs sm:text-sm font-bold transition-all ${
                  mode === 'patient'
                    ? 'bg-white text-hospital-blue shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <UserRound className="h-4 w-4" />
                Patient Login
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('admin');
                  setError('');
                }}
                className={`flex items-center justify-center gap-1.5 rounded-lg py-2.5 text-xs sm:text-sm font-bold transition-all ${
                  mode === 'admin'
                    ? 'bg-white text-hospital-blue shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <ShieldCheck className="h-4 w-4" />
                Admin Panel
              </button>
            </div>

            {error && (
              <div
                role="alert"
                className="mb-4 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700"
              >
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'patient' ? (
                <>
                  <div className="relative">
                    <User className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                    <input
                      id="login-patient-name"
                      name="patientName"
                      type="text"
                      autoComplete="name"
                      aria-label="Patient Full Name"
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      placeholder="Patient Full Name"
                      required
                      className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                  <div className="relative">
                    <Phone className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                    <input
                      id="login-patient-mobile"
                      name="patientMobile"
                      type="tel"
                      autoComplete="tel"
                      aria-label="10-digit Mobile Number"
                      value={patientMobile}
                      onChange={(e) => setPatientMobile(e.target.value)}
                      placeholder="10-digit Mobile Number"
                      required
                      maxLength={14}
                      className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                  <p className="text-[11px] text-slate-500">
                    Enter the mobile number used during your appointment inquiry to check status or
                    send a new request.
                  </p>
                </>
              ) : (
                <>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                    <input
                      id="login-admin-email"
                      name="email"
                      type="email"
                      autoComplete="username"
                      aria-label="Admin Email address"
                      value={adminEmail}
                      onChange={(e) => setAdminEmail(e.target.value)}
                      placeholder="Email address"
                      required
                      className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                    <input
                      id="login-admin-password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      aria-label="Admin Password"
                      value={adminPassword}
                      onChange={(e) => setAdminPassword(e.target.value)}
                      placeholder="Password"
                      required
                      className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-11 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-100"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute right-3 top-3 text-slate-400 hover:text-slate-600"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </>
              )}

              <button
                type="submit"
                className="w-full rounded-xl bg-[#1D63ED] py-3 text-sm font-bold text-white shadow-sm hover:bg-hospital-blue transition-colors"
              >
                Sign In
              </button>
            </form>

            {/* Quick Demo Helper Box */}
            <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-600 space-y-2">
              <div className="font-bold text-slate-700">Quick Portal Access (Demo):</div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={fillDemoPatient}
                  className="rounded-lg border border-blue-200 bg-white px-2.5 py-1.5 font-semibold text-hospital-blue hover:bg-blue-50"
                >
                  Fill Patient Demo
                </button>
                <button
                  type="button"
                  onClick={fillDemoAdmin}
                  className="rounded-lg border border-teal-200 bg-white px-2.5 py-1.5 font-semibold text-hospital-teal hover:bg-teal-50"
                >
                  Fill Admin Demo
                </button>
              </div>
              {mode === 'admin' && (
                <div className="text-[11px] text-slate-500">
                  Admin Email: <code>admin@kkhospital.in</code> | Passcode: <code>kkadmin2026</code>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
