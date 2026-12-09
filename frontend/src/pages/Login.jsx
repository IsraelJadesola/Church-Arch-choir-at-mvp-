import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';
import {
  Music,
  Music2,
  Headphones,
  Mic2,
  Disc3,
  Radio,
  Mail,
  Lock,
  User,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle2,
  ArrowLeft,
  ArrowRight
} from 'lucide-react';

export default function Login() {
  const { login, register } = useAuth();
  const [view, setView] = useState('login');
  const [error, setError] = useState('');
  const [msg, setMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [voicePart, setVoicePart] = useState('Soprano');

  const switchView = (nextView) => {
    setView(nextView);
    setError('');
    setMsg('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMsg('');
    setLoading(true);

    try {
      if (view === 'login') {
        await login(email, password);
      } else if (view === 'register') {
        const res = await register(name, email, password, voicePart);
        setView('login');
        setPassword('');
        setMsg(
          res?.message ||
            'Registration successful! Please check your email to verify your account before Director approval.'
        );
      } else if (view === 'forgot') {
        const res = await api('/auth/forgot-password', { method: 'POST', body: { email } });
        setMsg(res.message);
      }
    } catch (err) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const eqBars = [
    { h: 'h-16', d: '0s' },
    { h: 'h-24', d: '0.2s' },
    { h: 'h-12', d: '0.4s' },
    { h: 'h-32', d: '0.1s' },
    { h: 'h-20', d: '0.6s' },
    { h: 'h-28', d: '0.3s' },
    { h: 'h-14', d: '0.7s' },
    { h: 'h-36', d: '0.15s' },
    { h: 'h-20', d: '0.5s' },
    { h: 'h-24', d: '0.25s' },
    { h: 'h-16', d: '0.8s' },
    { h: 'h-28', d: '0.35s' },
    { h: 'h-14', d: '0.65s' },
    { h: 'h-32', d: '0.05s' },
    { h: 'h-20', d: '0.45s' },
    { h: 'h-24', d: '0.75s' },
    { h: 'h-12', d: '0.3s' },
    { h: 'h-28', d: '0.55s' },
    { h: 'h-16', d: '0.2s' },
    { h: 'h-24', d: '0.6s' }
  ];

  return (
    <div className="min-h-screen relative overflow-hidden flex items-center justify-center bg-[#060B19] p-4">
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '48px 48px'
        }}
      />

      <div className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-amber-400/20 blur-[110px] animate-blob pointer-events-none" />
      <div className="absolute top-1/3 -right-28 w-[460px] h-[460px] rounded-full bg-indigo-500/25 blur-[120px] animate-blob-delayed pointer-events-none" />
      <div className="absolute -bottom-32 left-1/3 w-[440px] h-[440px] rounded-full bg-sky-400/20 blur-[120px] animate-blob-slow pointer-events-none" />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <Music
          className="w-16 h-16 text-amber-300/20 absolute top-[12%] left-[10%] animate-note"
          style={{ animationDelay: '0s', animationDuration: '8s' }}
        />
        <Headphones
          className="w-20 h-20 text-sky-300/15 absolute top-[20%] right-[12%] animate-note"
          style={{ animationDelay: '1.5s', animationDuration: '10s' }}
        />
        <Mic2
          className="w-14 h-14 text-amber-400/20 absolute bottom-[22%] left-[14%] animate-note"
          style={{ animationDelay: '2.5s', animationDuration: '9s' }}
        />
        <Disc3
          className="w-24 h-24 text-indigo-300/15 absolute bottom-[18%] right-[10%] animate-note"
          style={{ animationDelay: '0.8s', animationDuration: '11s' }}
        />
        <Music2
          className="w-12 h-12 text-amber-200/20 absolute top-[52%] left-[6%] animate-note"
          style={{ animationDelay: '3s', animationDuration: '7.5s' }}
        />
        <Radio
          className="w-14 h-14 text-sky-200/15 absolute top-[60%] right-[18%] animate-note"
          style={{ animationDelay: '2s', animationDuration: '9.5s' }}
        />
      </div>

      <div className="absolute bottom-0 left-0 right-0 flex items-end justify-around gap-2 px-6 opacity-25 pointer-events-none">
        {eqBars.map((bar, idx) => (
          <div
            key={idx}
            className={`w-2 sm:w-3 ${bar.h} rounded-t-full bg-gradient-to-t from-amber-500/80 via-amber-300/60 to-transparent animate-eq`}
            style={{ animationDelay: bar.d }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-md w-full rounded-3xl bg-white/[0.07] backdrop-blur-2xl border border-white/15 shadow-[0_20px_70px_rgba(0,0,0,0.6)] overflow-hidden">
        <div className="h-1 w-full bg-gradient-to-r from-transparent via-amber-400 to-transparent opacity-80" />

        <div className="px-8 pt-8 pb-6 text-center border-b border-white/10">
          <div className="w-14 h-14 rounded-2xl bg-amber-400/15 border border-amber-400/35 text-amber-400 flex items-center justify-center mx-auto mb-3.5 shadow-[0_0_25px_rgba(251,191,36,0.2)]">
            <Music className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-white">Choir App</h1>
          <p className="text-[11px] text-amber-300/90 font-semibold uppercase tracking-[0.2em] mt-1">
            Rehearsal & Music Portal
          </p>
        </div>

        <div className="p-7 sm:p-8">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-white">
              {view === 'login'
                ? 'Welcome back'
                : view === 'register'
                ? 'Join the choir'
                : 'Reset password'}
            </h2>
            <p className="text-sm text-slate-300/80 mt-1">
              {view === 'login'
                ? 'Sign in to access your schedule and practice tracks.'
                : view === 'register'
                ? 'Create your account to request choir membership.'
                : 'Enter your email and we will send you a reset link.'}
            </p>
          </div>

          {error && (
            <div className="mb-5 p-3.5 rounded-xl bg-rose-500/15 border border-rose-400/30 text-rose-200 text-sm flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
              <span>{error}</span>
            </div>
          )}

          {msg && (
            <div className="mb-5 p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-200 text-sm flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
              <span>{msg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {view === 'register' && (
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                  Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Nelson Ayo"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-slate-400 border border-white/15 rounded-xl bg-white/[0.06] focus:bg-white/10 focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400/60 transition-all"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-slate-400 border border-white/15 rounded-xl bg-white/[0.06] focus:bg-white/10 focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400/60 transition-all"
                />
              </div>
            </div>

            {view !== 'forgot' && (
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
                    Password
                  </label>
                  {view === 'login' && (
                    <button
                      type="button"
                      onClick={() => switchView('forgot')}
                      className="text-xs font-semibold text-amber-400 hover:text-amber-300 transition-colors cursor-pointer"
                    >
                      Forgot password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-10 pr-10 py-2.5 text-sm text-white placeholder:text-slate-400 border border-white/15 rounded-xl bg-white/[0.06] focus:bg-white/10 focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400/60 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-amber-300 transition-colors cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            )}

            {view === 'register' && (
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300 mb-1.5">
                  Voice Part
                </label>
                <select
                  value={voicePart}
                  onChange={(e) => setVoicePart(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm text-white border border-white/15 rounded-xl bg-[#0F1A36] focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400/60 transition-all cursor-pointer"
                >
                  <option value="Soprano">Soprano</option>
                  <option value="Alto">Alto</option>
                  <option value="Tenor">Tenor</option>
                  <option value="Bass">Bass</option>
                </select>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-[#0B132B] py-3 rounded-xl text-sm font-extrabold shadow-[0_0_25px_rgba(251,191,36,0.3)] disabled:opacity-50 transition-all mt-2 cursor-pointer"
            >
              <span>
                {loading
                  ? 'Please wait...'
                  : view === 'login'
                  ? 'Sign In'
                  : view === 'register'
                  ? 'Create Account'
                  : 'Send Reset Link'}
              </span>
              {!loading && <ArrowRight className="w-4 h-4" />}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-white/10 text-center">
            {view === 'login' ? (
              <p className="text-sm text-slate-300">
                Don&apos;t have an account?{' '}
                <button
                  type="button"
                  onClick={() => switchView('register')}
                  className="text-amber-400 hover:text-amber-300 font-bold cursor-pointer"
                >
                  Sign up
                </button>
              </p>
            ) : (
              <button
                type="button"
                onClick={() => switchView('login')}
                className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-300 hover:text-amber-300 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Sign In
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}