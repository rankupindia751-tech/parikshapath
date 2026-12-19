import React from 'react';
import { Home, FileText, BarChart3, Crown, User } from 'lucide-react';

export default function MobileBottomNav({ activePage = 'home', onNavigate }) {
  const tabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'tests', label: 'Tests', icon: FileText },
    { id: 'results', label: 'Results', icon: BarChart3 },
    { id: 'pricing', label: 'Pass Pro', icon: Crown },
    { id: 'auth', label: 'Account', icon: User },
  ];

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-200 h-16 px-1 flex items-center justify-around shadow-[0_-2px_10px_rgba(0,0,0,0.05)]">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const active = activePage === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onNavigate && onNavigate(tab.id)}
            className={`flex-1 h-full flex flex-col items-center justify-center gap-1 transition rounded-none ${
              active ? 'text-[#1D4ED8]' : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <Icon className={`w-5 h-5 ${active ? 'stroke-[2.5]' : 'stroke-[1.75]'}`} />
            <span className={`text-[10px] leading-none ${active ? 'font-bold' : 'font-medium'}`}>
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
