import React, { useState } from 'react';
import { X, Mail, Lock, User, ArrowRight, Eye, EyeOff } from 'lucide-react';
import BrandLogo from '../components/layout/common/BrandLogo';

export default function AuthPage({
  isOpen = true,
  onClose,
  onAuthSuccess,
  onLogin,
  onSignup,
  onGoogleLogin,
}) {
  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const completeAuth = (userData, isGoogle = false) => {
    try {
      localStorage.setItem('pariksha_path_user', JSON.stringify(userData));
    } catch {
      // ignore storage error
    }
    if (isGoogle && typeof onGoogleLogin === 'function') onGoogleLogin(userData);
    if (mode === 'login' && typeof onLogin === 'function') onLogin(userData);
    if (mode === 'signup' && typeof onSignup === 'function') onSignup(userData);
    if (typeof onAuthSuccess === 'function') onAuthSuccess(userData);
    if (typeof onClose === 'function') onClose();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Email aur password dono zaroori hain.');
      return;
    }
    if (mode === 'signup' && !name.trim()) {
      setError('Apna poora naam likhein.');
      return;
    }

    const userData = {
      name: mode === 'signup' ? name.trim() : email.split('@')[0],
      email: email.trim(),
      provider: 'email',
      loggedInAt: new Date().toISOString(),
    };

    completeAuth(userData, false);
  };

  const handleGoogleClick = () => {
    setError('');
    const googleUser = {
      name: 'Google User',
      email: 'student@gmail.com',
      provider: 'google',
      loggedInAt: new Date().toISOString(),
    };
    completeAuth(googleUser, true);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-[2px]"
      onClick={() => onClose && onClose()}
    >
      {/* Popup Card */}
      <div
        className="relative w-full max-w-md bg-white border border-slate-200 shadow-2xl rounded-none overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Clean Light Header with Extra-Large Centered Logo Only */}
        <div className="relative bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-center">
          <BrandLogo showText={false} className="w-32 h-32" />

          <button
            type="button"
            onClick={() => onClose && onClose()}
            className="absolute right-3 top-3 p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-none transition"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Tabs */}
        <div className="grid grid-cols-2 border-b border-slate-200 bg-slate-50">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError('');
            }}
            className={`py-3 text-xs font-extrabold uppercase tracking-wider rounded-none transition ${
              mode === 'login'
                ? 'bg-white text-[#1D4ED8] border-b-2 border-[#1D4ED8]'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('signup');
              setError('');
            }}
            className={`py-3 text-xs font-extrabold uppercase tracking-wider rounded-none transition ${
              mode === 'signup'
                ? 'bg-white text-[#1D4ED8] border-b-2 border-[#1D4ED8]'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Sign Up
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6">
          {/* Continue with Google Button */}
          <button
            type="button"
            onClick={handleGoogleClick}
            className="w-full h-11 bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 text-sm font-semibold flex items-center justify-center gap-2.5 rounded-none transition shadow-sm"
          >
            <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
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
            <span>Continue with Google</span>
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3 my-4">
            <div className="flex-1 h-px bg-slate-200" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              OR
            </span>
            <div className="flex-1 h-px bg-slate-200" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="p-2.5 text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200 rounded-none">
                {error}
              </div>
            )}

            {mode === 'signup' && (
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1 uppercase tracking-wide">
                  Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full h-10 pl-9 pr-3 border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:border-[#1D4ED8] rounded-none"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1 uppercase tracking-wide">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full h-10 pl-9 pr-3 border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:border-[#1D4ED8] rounded-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1 uppercase tracking-wide">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  className="w-full h-10 pl-9 pr-10 border border-slate-300 bg-white text-sm text-slate-900 focus:outline-none focus:border-[#1D4ED8] rounded-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPass((p) => !p)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full h-10 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-2 rounded-none transition"
            >
              <span>{mode === 'login' ? 'Login to Pariksha Path' : 'Create Free Account'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <p className="text-center text-xs text-slate-500 pt-1">
              {mode === 'login' ? 'Naya account banana hai? ' : 'Pehle se account hai? '}
              <button
                type="button"
                onClick={() => {
                  setMode(mode === 'login' ? 'signup' : 'login');
                  setError('');
                }}
                className="font-bold text-[#1D4ED8] hover:underline"
              >
                {mode === 'login' ? 'Sign Up' : 'Login'}
              </button>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
