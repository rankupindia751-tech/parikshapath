import React, { useState } from 'react';
import {
  Search,
  Menu,
  X,
  BookOpen,
  Trophy,
  Zap,
  LogOut,
  User,
} from 'lucide-react';

const PARIKSHA_PATH_LOGO =
  'https://res.cloudinary.com/mqre1o3i/image/upload/v1797616012/Pariksha_Path_Academic_Emblem.png';

export default function Navbar({
  user,
  onLogout,
  onNavigate,
  searchQuery,
  setSearchQuery,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (page) => {
    setMenuOpen(false);
    onNavigate(page);
  };

  const userInitial = user
    ? (user.name || user.email || 'S').charAt(0).toUpperCase()
    : null;

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b-2 border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: Brand Logo */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-2.5 text-left cursor-pointer shrink-0"
        >
          <img
            src={PARIKSHA_PATH_LOGO}
            alt="Pariksha Path"
            className="h-9 sm:h-10 w-auto object-contain shrink-0"
            loading="eager"
          />
          <div className="leading-tight">
            <span className="block text-base sm:text-lg font-black tracking-tight text-slate-900">
              Pariksha Path
            </span>
            <span className="hidden sm:block text-[10px] font-bold uppercase tracking-widest text-indigo-600">
              CBT Mock Tests
            </span>
          </div>
        </button>

        {/* Center: Search Bar (Desktop) */}
        <div className="hidden lg:flex items-center flex-1 max-w-md relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3" />
          <input
            type="text"
            value={searchQuery || ''}
            onChange={(e) => setSearchQuery?.(e.target.value)}
            placeholder="Search SSC CGL, CHSL, MTS, GD..."
            className="w-full border border-slate-300 pl-9 pr-3 py-2 text-sm font-medium bg-slate-50 focus:bg-white focus:outline-none focus:border-indigo-600"
          />
        </div>

        {/* Right: Desktop Nav Links + Actions */}
        <div className="hidden md:flex items-center gap-5 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="text-xs font-extrabold uppercase tracking-wider text-slate-700 hover:text-indigo-600 cursor-pointer"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => handleNav('tests')}
            className="text-xs font-extrabold uppercase tracking-wider text-slate-700 hover:text-indigo-600 cursor-pointer"
          >
            Test Series
          </button>
          <button
            type="button"
            onClick={() => handleNav('analytics')}
            className="text-xs font-extrabold uppercase tracking-wider text-slate-700 hover:text-indigo-600 cursor-pointer"
          >
            My Results
          </button>
          <button
            type="button"
            onClick={() => handleNav('pricing')}
            className="inline-flex items-center gap-1.5 bg-amber-400 hover:bg-amber-500 text-slate-950 text-xs font-black uppercase tracking-wider px-3.5 py-2 cursor-pointer"
          >
            <Zap className="w-3.5 h-3.5" />
            Free Mocks
          </button>

          {user ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleNav('auth')}
                className="w-9 h-9 bg-slate-900 hover:bg-indigo-600 text-white font-black text-sm flex items-center justify-center cursor-pointer"
                title={user.name || user.email}
              >
                {userInitial}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onLogout?.();
                }}
                className="p-2 border border-slate-300 hover:border-rose-600 hover:text-rose-600 text-slate-600 cursor-pointer"
                title="Logout"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => handleNav('auth')}
              className="hidden md:inline-flex items-center gap-1.5 bg-slate-900 hover:bg-indigo-600 text-white text-xs font-black uppercase tracking-wider px-4 py-2 cursor-pointer"
            >
              <User className="w-3.5 h-3.5" />
              Login
            </button>
          )}
        </div>

        {/* Mobile Right: ONLY 3-Line Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 border-2 border-slate-900 text-slate-900 cursor-pointer"
          aria-label="Toggle Menu"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown Drawer */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t-2 border-slate-900 px-4 py-4 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery || ''}
              onChange={(e) => setSearchQuery?.(e.target.value)}
              placeholder="Search exams..."
              className="w-full border border-slate-300 pl-9 pr-3 py-2 text-sm bg-slate-50 focus:outline-none focus:border-indigo-600"
            />
          </div>

          <div className="flex flex-col divide-y divide-slate-200 border border-slate-200">
            <button
              type="button"
              onClick={() => handleNav('home')}
              className="px-4 py-3 text-left text-xs font-black uppercase tracking-wider text-slate-800 hover:bg-slate-50 cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleNav('tests')}
              className="px-4 py-3 text-left text-xs font-black uppercase tracking-wider text-slate-800 hover:bg-slate-50 flex items-center gap-2 cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-indigo-600" />
              Test Series
            </button>
            <button
              type="button"
              onClick={() => handleNav('analytics')}
              className="px-4 py-3 text-left text-xs font-black uppercase tracking-wider text-slate-800 hover:bg-slate-50 flex items-center gap-2 cursor-pointer"
            >
              <Trophy className="w-4 h-4 text-amber-500" />
              My Results
            </button>
            <button
              type="button"
              onClick={() => handleNav('pricing')}
              className="px-4 py-3 text-left text-xs font-black uppercase tracking-wider text-slate-800 hover:bg-slate-50 flex items-center gap-2 cursor-pointer"
            >
              <Zap className="w-4 h-4 text-emerald-600" />
              Pricing & Free Mocks
            </button>
          </div>

          {user ? (
            <div className="flex items-center justify-between bg-slate-100 border border-slate-300 p-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 bg-slate-900 text-white font-black text-sm flex items-center justify-center shrink-0">
                  {userInitial}
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-black text-slate-900 truncate">
                    {user.name}
                  </p>
                  <p className="text-[11px] text-slate-500 truncate">
                    {user.email}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onLogout?.();
                }}
                className="bg-rose-600 text-white text-[11px] font-bold px-3 py-1.5 cursor-pointer shrink-0"
              >
                Logout
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => handleNav('auth')}
              className="w-full bg-slate-900 hover:bg-indigo-600 text-white font-extrabold text-xs uppercase tracking-wider py-3 cursor-pointer"
            >
              Login / Sign Up
            </button>
          )}
        </div>
      )}
    </header>
  );
}
