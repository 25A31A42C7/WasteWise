import { useState } from 'react';
import {
  ArrowLeft,
  Mail,
  Lock,
  User,
  Phone,
  MapPin,
  Loader2,
  Home,
  Truck,
  Shield,
  Leaf,
} from 'lucide-react';
import type { UserRole } from '../types';
import Logo from '../components/Logo';
import { useApp } from '../context/AppContext';
import { FOREST_HERO_BG } from '../data/seedData';

export default function AuthPage() {
  const { login, register, quickLoginByRole, setActivePage } = useApp();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState<{
    name: string;
    email: string;
    phone: string;
    address: string;
    password: string;
    role: UserRole;
  }>({
    name: '',
    email: '',
    phone: '',
    address: '',
    password: '',
    role: 'household',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (mode === 'register') {
      if (
        !form.name.trim() ||
        !form.email.trim() ||
        !form.phone.trim() ||
        !form.address.trim()
      ) {
        setError('Please fill in all required account fields.');
        return;
      }
      if (form.password.length < 6) {
        setError('Password must be at least 6 characters long.');
        return;
      }
    }

    setLoading(true);
    window.setTimeout(() => {
      const result = mode === 'login' ? login(form.email, form.password) : register(form);
      if (!result.ok && result.error) {
        setError(result.error);
      }
      setLoading(false);
    }, 300);
  };

  return (
    <div className="min-h-screen relative flex flex-col justify-center py-10 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
        <img
          src={FOREST_HERO_BG}
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 ww-forest-overlay-hero" />
      </div>

      <div className="relative z-10 max-w-md w-full mx-auto">
        <div className="flex items-center justify-between mb-5 ww-glass rounded-2xl px-4 py-3">
          <Logo onClick={() => setActivePage('landing')} />
          <button
            type="button"
            onClick={() => setActivePage('landing')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#14532D] hover:text-[#15803D] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back Home</span>
          </button>
        </div>

        <div className="ww-glass-strong rounded-3xl p-6 sm:p-8">
          {/* Interactive Mode Switcher */}
          <div className="grid grid-cols-2 gap-1 p-1 bg-[#E8F5E9]/90 rounded-xl border border-white mb-6">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError('');
              }}
              className={`py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                mode === 'login'
                  ? 'bg-white text-[#14532D] shadow-xs'
                  : 'text-[#4B5563] hover:text-[#14532D]'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setError('');
              }}
              className={`py-2 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                mode === 'register'
                  ? 'bg-white text-[#14532D] shadow-xs'
                  : 'text-[#4B5563] hover:text-[#14532D]'
              }`}
            >
              Create Account
            </button>
          </div>

          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#15803D] mb-1">
            <Leaf className="w-3.5 h-3.5 text-[#22C55E]" />
            <span>WasteWise Eco Portal</span>
          </div>
          <h2 className="text-2xl font-bold text-[#14532D]">
            {mode === 'login' ? 'Sign in to WasteWise' : 'Create your account'}
          </h2>
          <p className="text-sm text-[#6B7280] mt-1 mb-5">
            {mode === 'login'
              ? 'Access your household, collector, or administrator workspace.'
              : 'Register as a household member or verified waste collector.'}
          </p>

          {error && (
            <div
              role="alert"
              className="mb-4 p-3 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-sm text-[#B91C1C]"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-[#1F2937] mb-1.5">
                    Account Role
                  </label>
                  <div className="grid grid-cols-2 gap-2.5">
                    {(
                      [
                        { value: 'household', label: 'Household', icon: Home },
                        { value: 'collector', label: 'Collector', icon: Truck },
                      ] as const
                    ).map((opt) => {
                      const Icon = opt.icon;
                      const selected = form.role === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setForm({ ...form, role: opt.value })}
                          className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg border text-sm font-semibold transition-colors cursor-pointer ${
                            selected
                              ? 'bg-[#F1F8F1] border-[#15803D] text-[#15803D]'
                              : 'bg-white border-[#E5E7EB] text-[#6B7280] hover:bg-[#F1F8F1]/40'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                          <span>{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="auth-name"
                    className="block text-xs font-semibold text-[#1F2937] mb-1"
                  >
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#6B7280] absolute left-3 top-2.5" />
                    <input
                      id="auth-name"
                      type="text"
                      required
                      placeholder="Aarav Sharma"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full pl-9 pr-3.5 py-2 rounded-lg border border-[#E5E7EB] text-sm focus:border-[#15803D] focus:outline-none"
                    />
                  </div>
                </div>
              </>
            )}

            <div>
              <label
                htmlFor="auth-email"
                className="block text-xs font-semibold text-[#1F2937] mb-1"
              >
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-[#6B7280] absolute left-3 top-2.5" />
                <input
                  id="auth-email"
                  type="email"
                  required
                  placeholder="household@wastewise.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full pl-9 pr-3.5 py-2 rounded-lg border border-[#E5E7EB] text-sm focus:border-[#15803D] focus:outline-none"
                />
              </div>
            </div>

            {mode === 'register' && (
              <>
                <div>
                  <label
                    htmlFor="auth-phone"
                    className="block text-xs font-semibold text-[#1F2937] mb-1"
                  >
                    Phone Number
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-[#6B7280] absolute left-3 top-2.5" />
                    <input
                      id="auth-phone"
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full pl-9 pr-3.5 py-2 rounded-lg border border-[#E5E7EB] text-sm focus:border-[#15803D] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="auth-address"
                    className="block text-xs font-semibold text-[#1F2937] mb-1"
                  >
                    Pickup / Service Address
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-[#6B7280] absolute left-3 top-2.5" />
                    <input
                      id="auth-address"
                      type="text"
                      required
                      placeholder="42 Green Park Avenue, Bengaluru"
                      value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })}
                      className="w-full pl-9 pr-3.5 py-2 rounded-lg border border-[#E5E7EB] text-sm focus:border-[#15803D] focus:outline-none"
                    />
                  </div>
                </div>
              </>
            )}

            <div>
              <label
                htmlFor="auth-password"
                className="block text-xs font-semibold text-[#1F2937] mb-1"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#6B7280] absolute left-3 top-2.5" />
                <input
                  id="auth-password"
                  type="password"
                  required
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                  className="w-full pl-9 pr-3.5 py-2 rounded-lg border border-[#E5E7EB] text-sm focus:border-[#15803D] focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-lg bg-[#15803D] hover:bg-[#166534] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors disabled:opacity-70 cursor-pointer"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>{mode === 'login' ? 'Sign In' : 'Create Account'}</span>
            </button>
          </form>

          {/* 1-Click Demo Role Access */}
          <div className="mt-6 pt-5 border-t border-[#E5E7EB]">
            <p className="text-xs font-medium text-[#6B7280] text-center mb-3">
              Explore instantly with a demo account
            </p>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => quickLoginByRole('household')}
                className="flex flex-col items-center gap-1.5 py-2.5 px-2 rounded-lg bg-[#F1F8F1] hover:bg-[#DCFCE7] border border-[#E5E7EB] text-[#15803D] text-xs font-semibold transition-colors cursor-pointer"
              >
                <Home className="w-4 h-4" />
                <span>Household</span>
              </button>
              <button
                type="button"
                onClick={() => quickLoginByRole('collector')}
                className="flex flex-col items-center gap-1.5 py-2.5 px-2 rounded-lg bg-[#F1F8F1] hover:bg-[#DCFCE7] border border-[#E5E7EB] text-[#15803D] text-xs font-semibold transition-colors cursor-pointer"
              >
                <Truck className="w-4 h-4" />
                <span>Collector</span>
              </button>
              <button
                type="button"
                onClick={() => quickLoginByRole('admin')}
                className="flex flex-col items-center gap-1.5 py-2.5 px-2 rounded-lg bg-[#F1F8F1] hover:bg-[#DCFCE7] border border-[#E5E7EB] text-[#15803D] text-xs font-semibold transition-colors cursor-pointer"
              >
                <Shield className="w-4 h-4" />
                <span>Admin</span>
              </button>
            </div>
            <p className="text-[11px] text-[#6B7280] text-center mt-2.5">
              Demo password: <span className="font-mono text-[#1F2937]">password123</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
