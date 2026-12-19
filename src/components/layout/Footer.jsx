import React, { useState } from 'react';
import { Mail, MapPin, Smartphone, CheckCircle2 } from 'lucide-react';

const PARIKSHA_PATH_LOGO =
  'https://res.cloudinary.com/mqre1o3i/image/upload/v1797616012/Pariksha_Path_Academic_Emblem.png';

export default function Footer({ onNavigate }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  const handleNav = (page) => {
    if (onNavigate) {
      onNavigate(page);
    }
  };

  return (
    <footer className="bg-slate-950 text-slate-300 border-t-4 border-indigo-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Top Row: Brand Logo + Newsletter */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 pb-10 border-b border-slate-800">
          <div className="max-w-md">
            <button
              type="button"
              onClick={() => handleNav('home')}
              className="inline-flex items-center gap-3 text-left cursor-pointer"
            >
              <img
                src={PARIKSHA_PATH_LOGO}
                alt="Pariksha Path"
                className="h-11 w-auto object-contain shrink-0"
              />
              <div className="leading-tight">
                <span className="block text-xl font-black tracking-tight text-white">
                  Pariksha Path
                </span>
                <span className="block text-[10px] font-bold uppercase tracking-widest text-indigo-400">
                  CBT Mock Test Platform
                </span>
              </div>
            </button>
            <p className="text-sm text-slate-400 mt-3 leading-relaxed">
              Full-length computer-based mock tests for SSC CGL, CHSL, MTS, GD,
              CPO, JE &amp; Stenographer with instant scorecards and solutions.
            </p>
          </div>

          <div className="w-full lg:max-w-md">
            <p className="text-[11px] font-black uppercase tracking-widest text-slate-300 mb-2">
              Get Free Exam Alerts
            </p>
            {subscribed ? (
              <div className="flex items-center gap-2 bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 px-4 py-3 text-xs font-bold">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                Subscribed! Free mock test updates aapko milte rahenge.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 bg-slate-900 border border-slate-700 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-black uppercase tracking-wider px-5 py-2.5 cursor-pointer shrink-0 transition-colors"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-10">
          <div>
            <h3 className="text-xs font-black uppercase tracking-widest text-white mb-4">
              SSC Exams
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('tests')}
                  className="hover:text-white cursor-pointer"
                >
                  SSC CGL
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('tests')}
                  className="hover:text-white cursor-pointer"
                >
                  SSC CHSL
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('tests')}
                  className="hover:text-white cursor-pointer"
                >
                  SSC MTS
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('tests')}
                  className="hover:text-white cursor-pointer"
                >
                  SSC GD Constable
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('tests')}
                  className="hover:text-white cursor-pointer"
                >
                  SSC CPO &amp; JE
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-black uppercase tracking-widest text-white mb-4">
              Platform
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('tests')}
                  className="hover:text-white cursor-pointer"
                >
                  Free Mock Tests
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('home')}
                  className="hover:text-white cursor-pointer"
                >
                  CBT Interface
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('analytics')}
                  className="hover:text-white cursor-pointer"
                >
                  Result Dashboard
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('auth')}
                  className="hover:text-white cursor-pointer"
                >
                  Student Login
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-black uppercase tracking-widest text-white mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('home')}
                  className="hover:text-white cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNav('pricing')}
                  className="hover:text-white cursor-pointer"
                >
                  Pricing &amp; Pass
                </button>
              </li>
              <li>
                <span className="text-slate-500">Privacy Policy</span>
              </li>
              <li>
                <span className="text-slate-500">Terms of Use</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-black uppercase tracking-widest text-white mb-4">
              Connect
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-indigo-400 shrink-0" />
                <a
                  href="mailto:contact@parikshapath.in"
                  className="hover:text-white truncate"
                >
                  contact@parikshapath.in
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>New Delhi, India</span>
              </li>
              <li className="pt-1">
                <div className="inline-flex items-center gap-2.5 bg-slate-900 border border-slate-700 px-3.5 py-2">
                  <Smartphone className="w-4 h-4 text-emerald-400 shrink-0" />
                  <div className="leading-tight">
                    <span className="block text-[9px] font-bold uppercase tracking-wider text-slate-400">
                      Android App
                    </span>
                    <span className="block text-xs font-black text-white">
                      Coming Soon
                    </span>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Pariksha Path. All rights reserved.</p>
          <p className="font-semibold text-slate-400">
            Built for Indian Competitive Exam Aspirants
          </p>
        </div>
      </div>
    </footer>
  );
}
