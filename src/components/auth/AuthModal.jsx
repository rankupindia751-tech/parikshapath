import React, { useState } from 'react';
import { X, Mail, Lock, User, ArrowRight, ShieldCheck } from 'lucide-react';

const LOGO_URL =
  'https://res.cloudinary.com/mqre1o3i/image/upload/v1797616012/Pariksha_Path_Academic_Emblem.png';

function GoogleIcon() {
  return (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

export default function AuthModal({ onClose, onSuccess }) {
  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;

    const userData = {
      name:
        mode === 'signup' && name.trim()
          ? name.trim()
          : email.split('@')[0] || 'Student',
      email: email.trim(),
      isGoogle: false,
      joinedAt: new Date().toISOString(),
    };

    if (typeof onSuccess === 'function') onSuccess(userData);
  };

  const handleGoogleLogin = () => {
    const userData = {
      name: 'Google User',
      email: 'student@parikshapath.in',
      isGoogle: true,
      joinedAt: new Date().toISOString(),
    };

    if (typeof onSuccess === 'function') onSuccess(userData);
  };

  return (
    <div
      className="fixed inset-0 z-[100] bg-slate-950/75 backdrop-blur-[2px] flex items-center justify-center p-4"
      onClick={() => onClose && onClose()}
    >
      <div
        className="bg-white border-2 border-slate-900 w-full max-w-md shadow-2xl rounded-none overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#0F172A] text-white px-5 py-4 flex items-center justify-between border-b-2 border-[#1D4ED8]">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#F59E0B]" />
            <span className="text-xs font-black uppercase tracking-widest">
              {mode === 'login' ? 'Student Login' : 'Create Free Account'}
            </span>
          </div>
          <button
            type="button"
            onClick={() => onClose && onClose()}
            className="text-slate-300 hover:text-white p-1"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6">
          <div className="flex flex-col items-center text-center mb-5">
            <img
              src={LOGO_URL}
              alt="Pariksha Path"
              className="h-16 w-auto object-contain mb-2"
            />
            <h2 className="text-xl font-black text-slate-900">
              {mode === 'login' ? 'Welcome Back' : 'Join Pariksha Path'}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              SSC CBT mock tests aur results save karne ke liye sign in karein.
            </p>
          </div>

          <div className="grid grid-cols-2 border border-slate-300 mb-5">
            <button
              type="button"
              onClick={() => setMode('login')}
              className={`py-2 text-xs font-black uppercase tracking-wider transition ${
                mode === 'login'
                  ? 'bg-[#0F172A] text-white'
                  : 'bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => setMode('signup')}
              className={`py-2 text-xs font-black uppercase tracking-wider transition ${
                mode === 'signup'
                  ? 'bg-[#0F172A] text-white'
                  : 'bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              Sign Up
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5">
            {mode === 'signup' && (
              <div>
                <label className="block text-[11px] font-black uppercase text-slate-700 mb-1">
                  Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Apna naam likhein"
                    className="w-full h-10 pl-9 pr-3 border border-slate-300 text-sm rounded-none focus:outline-none focus:border-[#1D4ED8]"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-[11px] font-black uppercase text-slate-700 mb-1">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="student@example.com"
                  className="w-full h-10 pl-9 pr-3 border border-slate-300 text-sm rounded-none focus:outline-none focus:border-[#1D4ED8]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-black uppercase text-slate-700 mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full h-10 pl-9 pr-3 border border-slate-300 text-sm rounded-none focus:outline-none focus:border-[#1D4ED8]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-black uppercase tracking-wider inline-flex items-center justify-center gap-2 rounded-none transition"
            >
              <span>{mode === 'login' ? 'Login Now' : 'Create Account'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="my-4 flex items-center gap-3 text-[11px] font-bold text-slate-400 uppercase">
            <div className="flex-1 h-px bg-slate-200" />
            <span>OR</span>
            <div className="flex-1 h-px bg-slate-200" />
          </div>

          <button
            type="button"
            onClick={handleGoogleLogin}
            className="w-full py-2.5 bg-white hover:bg-slate-50 border-2 border-slate-300 text-slate-800 text-xs font-extrabold uppercase tracking-wider inline-flex items-center justify-center gap-2.5 rounded-none transition"
          >
            <GoogleIcon />
            <span>Continue with Google</span>
          </button>
        </div>
      </div>
    </div>
  );
}
