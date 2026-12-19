import React, { useState } from 'react';
import {
  Mail,
  Lock,
  User,
  ArrowRight,
  Eye,
  EyeOff,
  CheckCircle2,
  LogOut,
} from 'lucide-react';

const PARIKSHA_PATH_LOGO =
  'https://res.cloudinary.com/mqre1o3i/image/upload/v1797616012/Pariksha_Path_Academic_Emblem.png';

const USERS_KEY = 'pariksha_path_local_users';
const SESSION_KEY = 'pariksha_path_user';

function getLocalUsers() {
  try {
    const parsed = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function AuthPage({ user, onAuthSuccess, onLogout, onBack }) {
  const [mode, setMode] = useState('login'); // 'login' | 'signup' | 'forgot'
  const [showPassword, setShowPassword] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [resetSent, setResetSent] = useState(false);

  const finishAuth = (sessionUser) => {
    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser));
    } catch {
      // ignore storage quota errors
    }
    onAuthSuccess?.(sessionUser);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail) {
      setError('Email address daalna zaroori hai.');
      return;
    }

    if (mode === 'forgot') {
      setResetSent(true);
      return;
    }

    if (password.length < 6) {
      setError('Password kam se kam 6 characters ka hona chahiye.');
      return;
    }

    const users = getLocalUsers();
    const existing = users.find((u) => u.email === cleanEmail);

    if (mode === 'signup') {
      if (existing) {
        setError('Is email se account pehle se bana hai. Login tab par click karein.');
        return;
      }
      const newUser = {
        uid: `local-${Date.now()}`,
        name: fullName.trim() || cleanEmail.split('@')[0],
        email: cleanEmail,
        password,
        provider: 'email',
        loggedInAt: Date.now(),
      };
      try {
        localStorage.setItem(USERS_KEY, JSON.stringify([newUser, ...users]));
      } catch {
        setError('Browser storage full hai. Kuch purana data clear karein.');
        return;
      }
      finishAuth({
        uid: newUser.uid,
        name: newUser.name,
        email: newUser.email,
        provider: newUser.provider,
        loggedInAt: newUser.loggedInAt,
      });
      return;
    }

    if (!existing) {
      setError('Is email ka account nahi mila. Pehle Sign Up tab se account banayein.');
      return;
    }
    if (existing.password !== password) {
      setError('Password galat hai. Dobara try karein ya Forgot Password use karein.');
      return;
    }

    finishAuth({
      uid: existing.uid,
      name: existing.name,
      email: existing.email,
      provider: existing.provider || 'email',
      loggedInAt: Date.now(),
    });
  };

  const handleGoogleDemo = () => {
    const cleanEmail = (email.trim() || 'student.google@parikshapath.in').toLowerCase();
    finishAuth({
      uid: `google-${Date.now()}`,
      name: fullName.trim() || 'Student (Google)',
      email: cleanEmail,
      provider: 'google',
      loggedInAt: Date.now(),
    });
  };

  if (user) {
    return (
      <section className="max-w-md mx-auto px-4 py-12">
        <div className="bg-white border-2 border-slate-900 p-6 sm:p-8 text-center">
          <div className="w-14 h-14 bg-slate-900 text-white font-black text-xl flex items-center justify-center mx-auto mb-3">
            {(user.name || 'S').charAt(0).toUpperCase()}
          </div>
          <h2 className="text-xl font-black text-slate-900">{user.name}</h2>
          <p className="text-xs text-slate-600 mt-1">{user.email}</p>
          <div className="mt-6 flex gap-3">
            <button
              type="button"
              onClick={onBack}
              className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs uppercase py-3 cursor-pointer"
            >
              Go to Mock Tests
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center justify-center gap-1.5 border-2 border-slate-900 px-4 py-3 text-xs font-extrabold uppercase cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-md mx-auto px-4 py-12">
      <div className="bg-white border-2 border-slate-900 p-6 sm:p-8">
        <div className="flex items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-2">
            <img
              src={PARIKSHA_PATH_LOGO}
              alt="Pariksha Path"
              className="h-8 w-auto object-contain"
            />
            <span className="text-[11px] font-black uppercase tracking-widest text-indigo-600">
              Pariksha Path Portal
            </span>
          </div>
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="text-[11px] font-bold text-slate-500 hover:text-slate-900 cursor-pointer"
            >
              ← Back
            </button>
          )}
        </div>

        {mode === 'forgot' ? (
          <div>
            <h1 className="text-2xl font-black text-slate-900">Reset Password</h1>
            <p className="text-xs text-slate-600 mt-1">
              Apna registered email address daalein.
            </p>

            {resetSent ? (
              <div className="mt-6 space-y-4">
                <div className="bg-emerald-50 border border-emerald-300 text-emerald-800 p-4 text-xs font-bold flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    Password reset link <strong className="font-black">{email}</strong> par bhej diya gaya hai.
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setMode('login');
                    setResetSent(false);
                  }}
                  className="w-full bg-slate-900 hover:bg-indigo-600 text-white font-extrabold text-sm uppercase py-3 cursor-pointer"
                >
                  Back to Login
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@example.com"
                    className="w-full border border-slate-300 pl-10 pr-3.5 py-2.5 text-sm font-medium focus:outline-none focus:border-indigo-600"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-sm uppercase py-3 cursor-pointer"
                >
                  Send Reset Link
                </button>
                <button
                  type="button"
                  onClick={() => setMode('login')}
                  className="w-full text-xs font-bold text-slate-600 hover:text-slate-900 py-1 cursor-pointer"
                >
                  ← Back to Login
                </button>
              </form>
            )}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-2 border-2 border-slate-900 mb-6">
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setError('');
                }}
                className={`py-2.5 text-xs font-black uppercase tracking-wider cursor-pointer ${
                  mode === 'login'
                    ? 'bg-slate-900 text-white'
                    : 'bg-white text-slate-700 hover:bg-slate-100'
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
                className={`py-2.5 text-xs font-black uppercase tracking-wider cursor-pointer ${
                  mode === 'signup'
                    ? 'bg-slate-900 text-white'
                    : 'bg-white text-slate-700 hover:bg-slate-100'
                }`}
              >
                Sign Up
              </button>
            </div>

            <h1 className="text-2xl font-black text-slate-900">
              {mode === 'login' ? 'Welcome Back' : 'Create Student Account'}
            </h1>
            <p className="text-xs text-slate-600 mt-1">
              {mode === 'login'
                ? 'Mock tests attempt karne ke liye login karein.'
                : 'Account banakar sabhi free & paid mocks unlock karein.'}
            </p>

            <button
              type="button"
              onClick={handleGoogleDemo}
              className="w-full mt-5 border-2 border-slate-900 bg-white hover:bg-slate-50 text-slate-900 font-extrabold text-sm py-3 flex items-center justify-center gap-2.5 cursor-pointer"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.7-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-9.4z" />
                <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-3l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.2 0-5.9-2.1-6.8-5H1.2v3.1C3.2 21.3 7.3 24 12 24z" />
                <path fill="#FBBC05" d="M5.2 14.2c-.2-.7-.4-1.4-.4-2.2s.2-1.5.4-2.2V6.7H1.2C.4 8.3 0 10.1 0 12s.4 3.7 1.2 5.3l4-3.1z" />
                <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4C18 1.2 15.2 0 12 0 7.3 0 3.2 2.7 1.2 6.7l4 3.1c.9-2.9 3.6-5 6.8-5z" />
              </svg>
              Continue with Google
            </button>

            <div className="my-5 flex items-center gap-3 text-[11px] font-bold uppercase text-slate-400">
              <span className="h-px bg-slate-200 flex-1" />
              or with email
              <span className="h-px bg-slate-200 flex-1" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'signup' && (
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full border border-slate-300 pl-10 pr-3.5 py-2.5 text-sm font-medium focus:outline-none focus:border-indigo-600"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@example.com"
                    className="w-full border border-slate-300 pl-10 pr-3.5 py-2.5 text-sm font-medium focus:outline-none focus:border-indigo-600"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Password
                  </label>
                  {mode === 'login' && (
                    <button
                      type="button"
                      onClick={() => {
                        setMode('forgot');
                        setResetSent(false);
                      }}
                      className="text-[11px] font-bold text-indigo-600 hover:underline cursor-pointer"
                    >
                      Forgot Password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 6 characters"
                    className="w-full border border-slate-300 pl-10 pr-10 py-2.5 text-sm font-medium focus:outline-none focus:border-indigo-600"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-slate-400 hover:text-slate-700 absolute right-3 top-2.5 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {error && (
                <p className="text-xs font-bold text-rose-600 bg-rose-50 border border-rose-200 px-3 py-2">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full bg-slate-900 hover:bg-indigo-600 text-white font-extrabold text-sm uppercase tracking-wider py-3 flex items-center justify-center gap-2 cursor-pointer"
              >
                {mode === 'login' ? 'Login with Email' : 'Create Account'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </>
        )}
      </div>
    </section>
  );
}
