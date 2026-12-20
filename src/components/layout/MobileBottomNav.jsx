import React from 'react';
import { Home, FileText, BarChart3, User } from 'lucide-react';

export default function MobileBottomNav({ activePage = 'home', onNavigate }) {
  const tabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'tests', label: 'Tests', icon: FileText },
    { id: 'results', label: 'Results', icon: BarChart3 },
    { id: 'auth', label: 'Account', icon: User },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t-2 border-[#0F172A] min-h-[76px] pb-[env(safe-area-inset-bottom)] px-1.5 flex items-stretch justify-around shadow-[0_-4px_14px_rgba(15,23,42,0.08)]"
    >
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const active = activePage === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onNavigate && onNavigate(tab.id)}
            className={`relative flex-1 h-[76px] flex flex-col items-center justify-center gap-1.5 transition rounded-none cursor-pointer ${
              active ? 'text-[#1D4ED8] bg-blue-50/50' : 'text-slate-700 hover:text-[#0F172A]'
            }`}
          >
            {active && (
              <span className="absolute top-0 left-3 right-3 h-[3px] bg-[#1D4ED8]" />
            )}
            <Icon className={`w-7 h-7 ${active ? 'stroke-[2.6]' : 'stroke-[2]'}`} />
            <span
              className={`text-[13px] leading-none tracking-tight ${
                active ? 'font-black' : 'font-bold'
              }`}
            >
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
