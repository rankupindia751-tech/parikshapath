import React, { useState } from 'react';
import {
  Search,
  Menu,
  X,
  Home,
  FileText,
  BarChart3,
  Crown,
  User,
  Sparkles,
  LogIn,
} from 'lucide-react';
import BrandLogo from './common/BrandLogo';

export default function Navbar({
  activePage = 'home',
  onNavigate,
  searchQuery = '',
  onSearchChange,
  user = null,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (page) => {
    setMenuOpen(false);
    if (typeof onNavigate === 'function') onNavigate(page);
  };

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'tests', label: 'Test Series', icon: FileText },
    { id: 'results', label: 'My Results', icon: BarChart3 },
    { id: 'pricing', label: 'Pass Pro', icon: Crown },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-3">
          {/* Left: Larger Brand Logo */}
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="flex items-center shrink-0 focus:outline-none"
            aria-label="Pariksha Path Home"
          >
            <BrandLogo
              className="h-11 sm:h-12 w-auto"
              textClassName="text-base sm:text-xl font-black tracking-tight text-slate-900"
              subtitle="CBT Mock Tests"
            />
          </button>

          {/* Desktop Search Bar */}
          <div className="hidden lg:flex flex-1 max-w-md mx-4 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
              placeholder="Search SSC CGL, CHSL, MTS, GD, CPO..."
              className="w-full h-10 pl-9 pr-3 bg-slate-50 border border-slate-300 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#1D4ED8] focus:bg-white rounded-none"
            />
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`px-3 py-2 text-xs font-extrabold uppercase tracking-wider rounded-none transition ${
                    isActive
                      ? 'text-[#1D4ED8] border-b-2 border-[#1D4ED8]'
                      : 'text-slate-700 hover:text-[#1D4ED8]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right: Desktop Account + Mobile 3-Line Menu (Opposite to Logo) */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Desktop Account Button */}
            <button
              type="button"
              onClick={() => handleNav('auth')}
              className="hidden lg:inline-flex items-center gap-2 h-10 px-4 bg-[#0F172A] hover:bg-slate-800 text-white text-xs font-extrabold uppercase tracking-wider rounded-none transition"
            >
              {user ? (
                <>
                  <User className="w-4 h-4" />
                  <span className="max-w-[110px] truncate">{user.name || 'Account'}</span>
                </>
              ) : (
                <>
                  <LogIn className="w-4 h-4" />
                  <span>Account</span>
                </>
              )}
            </button>

            {/* Mobile 3-Line Menu Button (Right Corner, Opposite to Logo) */}
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="lg:hidden p-2 text-slate-800 hover:bg-slate-100 border border-slate-200 rounded-none"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over 3-Line Menu Drawer */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-[90] lg:hidden bg-slate-900/60 backdrop-blur-[1px] flex justify-end"
          onClick={() => setMenuOpen(false)}
        >
          <aside
            className="w-[82%] max-w-xs h-full bg-white shadow-2xl flex flex-col justify-between rounded-none"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top: Drawer Header & Links */}
            <div className="flex flex-col flex-1 overflow-y-auto">
              <div className="flex items-center justify-between px-4 h-16 border-b border-slate-200">
                <BrandLogo className="h-10 w-auto" textClassName="text-base font-black text-slate-900" />
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-none"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* FREE Badge & Offer (Moved Inside 3-Line Menu) */}
              <div className="p-4 border-b border-slate-100">
                <button
                  type="button"
                  onClick={() => handleNav('tests')}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 bg-[#0F172A] text-white rounded-none"
                >
                  <span className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider">
                    <Sparkles className="w-4 h-4 text-[#F59E0B]" />
                    Free Mock Tests
                  </span>
                  <span className="px-2 py-0.5 bg-[#F59E0B] text-[#0F172A] text-[10px] font-black uppercase tracking-wider rounded-none">
                    FREE
                  </span>
                </button>
              </div>

              {/* Navigation Links */}
              <div className="p-2 space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activePage === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNav(item.id)}
                      className={`w-full flex items-center gap-3 px-3.5 py-3 text-sm font-bold rounded-none transition ${
                        isActive
                          ? 'bg-blue-50 text-[#1D4ED8] border-l-4 border-[#1D4ED8]'
                          : 'text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Bottom: Account Option */}
            <div className="p-4 border-t border-slate-200 bg-slate-50">
              <button
                type="button"
                onClick={() => handleNav('auth')}
                className="w-full flex items-center gap-3 px-4 py-3 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-sm font-extrabold uppercase tracking-wider rounded-none transition"
              >
                <User className="w-4 h-4 shrink-0" />
                <span className="truncate">
                  {user ? user.name || 'My Account' : 'Account / Login'}
                </span>
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
