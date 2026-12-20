import React, { useState } from 'react';
import {
  Menu,
  X,
  Home,
  FileText,
  BarChart3,
  ShieldCheck,
  BookOpen,
  User,
  Sparkles,
  LogIn,
  ChevronRight,
  LogOut,
  Clock,
  Languages,
  Award,
  CheckCircle2,
} from 'lucide-react';
import BrandLogo from './common/BrandLogo';

const QUICK_EXAMS = [
  { id: 'cgl', label: 'SSC CGL' },
  { id: 'chsl', label: 'SSC CHSL' },
  { id: 'mts', label: 'SSC MTS' },
  { id: 'gd', label: 'SSC GD' },
  { id: 'cpo', label: 'SSC CPO' },
  { id: 'je', label: 'SSC JE' },
];

const WHY_US_POINTS = [
  {
    title: 'Real TCS CBT Simulation',
    desc: 'Live countdown timer, question palette, mark-for-review, and authentic negative marking.',
    icon: Clock,
  },
  {
    title: 'Bilingual Questions & Solutions',
    desc: 'Practice English and Hindi MCQs side-by-side with clear step-by-step explanations.',
    icon: Languages,
  },
  {
    title: 'Category-Wise Transparent Access',
    desc: 'Start with 5 free mocks per exam and unlock only the SSC category you need.',
    icon: CheckCircle2,
  },
  {
    title: 'Accuracy & Rank Analytics',
    desc: 'Track attempted vs. skipped questions, accuracy percentage, and scorecard history.',
    icon: Award,
  },
];

const SYLLABUS_DATA = {
  cgl: {
    label: 'SSC CGL',
    pattern: 'Tier-I: 100 Qs • 60 Min • -0.50 Negative | Tier-II: Sectioned CBT',
    subjects: ['General Intelligence & Reasoning', 'General Awareness', 'Quantitative Aptitude', 'English Comprehension'],
  },
  chsl: {
    label: 'SSC CHSL',
    pattern: 'Tier-I: 100 Qs • 60 Min • -0.50 Negative',
    subjects: ['English Language', 'General Intelligence', 'Quantitative Aptitude', 'General Awareness'],
  },
  mts: {
    label: 'SSC MTS',
    pattern: 'Session-I: No Negative | Session-II: GA & English (-1)',
    subjects: ['Numerical & Mathematical Ability', 'Reasoning Ability', 'General Awareness', 'English Language'],
  },
  gd: {
    label: 'SSC GD',
    pattern: '80 Qs • 60 Min • Bilingual CBT',
    subjects: ['General Intelligence & Reasoning', 'General Knowledge & Awareness', 'Elementary Mathematics', 'English / Hindi'],
  },
  cpo: {
    label: 'SSC CPO',
    pattern: 'Paper-I: 200 Qs • 2 Hours • -0.25 Negative',
    subjects: ['General Intelligence & Reasoning', 'General Knowledge', 'Quantitative Aptitude', 'English Comprehension'],
  },
  je: {
    label: 'SSC JE',
    pattern: 'Paper-I: 200 Qs • 2 Hours • Technical + Reasoning/GA',
    subjects: ['General Intelligence & Reasoning', 'General Awareness', 'Civil / Electrical / Mechanical Core'],
  },
};

export default function Navbar({
  activePage = 'home',
  onNavigate,
  onSelectExam,
  user = null,
  onLogout,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [infoModal, setInfoModal] = useState(null); // null | 'why-us' | 'syllabus'
  const [syllabusExamId, setSyllabusExamId] = useState('cgl');

  const handleNav = (page) => {
    setMenuOpen(false);
    if (page === 'why-us' || page === 'syllabus') {
      setInfoModal(page);
      return;
    }
    setInfoModal(null);
    if (typeof onNavigate === 'function') onNavigate(page);
  };

  const handleQuickExam = (exam) => {
    setMenuOpen(false);
    setInfoModal(null);
    if (typeof onSelectExam === 'function') {
      onSelectExam(exam);
    } else if (typeof onNavigate === 'function') {
      onNavigate('tests');
    }
  };

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'tests', label: 'Test Series', icon: FileText },
    { id: 'results', label: 'My Results', icon: BarChart3 },
    { id: 'why-us', label: 'Why Us', icon: ShieldCheck },
    { id: 'syllabus', label: 'Syllabus', icon: BookOpen },
  ];

  const userInitial = (user?.name || user?.email || 'S').charAt(0).toUpperCase();
  const unlockedCount = Array.isArray(user?.unlockedCategories)
    ? user.unlockedCategories.length
    : 0;

  const activeSyllabus = SYLLABUS_DATA[syllabusExamId] || SYLLABUS_DATA.cgl;

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b-2 border-[#0F172A] shadow-sm">
        {/* Top Accent Strip */}
        <div className="h-1 w-full bg-gradient-to-r from-[#0F172A] via-[#1D4ED8] to-[#F59E0B]" />

        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 h-16 sm:h-[74px] flex items-center justify-between gap-4">
          {/* Left: Brand Logo */}
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="flex items-center shrink-0 focus:outline-none group"
            aria-label="Pariksha Path Home"
          >
            <BrandLogo
              className="h-11 sm:h-12 w-auto transition-transform group-hover:scale-[1.01]"
              textClassName="text-lg sm:text-xl font-black tracking-tight text-[#0F172A]"
              subtitle="CBT Mock Tests"
            />
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-7 h-full">
            {navItems.map((item) => {
              const isActive = infoModal ? infoModal === item.id : activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`h-full px-1.5 text-xs font-black uppercase tracking-wider whitespace-nowrap rounded-none border-b-[3px] transition flex items-center cursor-pointer ${
                    isActive
                      ? 'text-[#1D4ED8] border-[#1D4ED8]'
                      : 'text-slate-700 border-transparent hover:text-[#0F172A]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right: Circular Account Button + Mobile 3-Line Menu */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => handleNav('auth')}
              className="hidden lg:inline-flex items-center gap-2.5 h-11 px-4 bg-[#0F172A] hover:bg-slate-800 text-white text-xs font-black uppercase tracking-wider whitespace-nowrap rounded-full transition cursor-pointer"
            >
              {user ? (
                <>
                  <span className="w-6 h-6 bg-[#F59E0B] text-[#0F172A] text-xs font-black flex items-center justify-center rounded-full">
                    {userInitial}
                  </span>
                  <span className="max-w-[120px] truncate">{user.name || 'Account'}</span>
                </>
              ) : (
                <>
                  <LogIn className="w-4 h-4 text-[#F59E0B]" />
                  <span>Account</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="lg:hidden h-11 w-11 flex items-center justify-center bg-slate-50 hover:bg-slate-100 text-[#0F172A] border-2 border-[#0F172A] rounded-none transition cursor-pointer"
              aria-label="Open menu"
            >
              <Menu className="w-6 h-6 stroke-[2.4]" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over 3-Line Menu Drawer */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-[90] lg:hidden bg-slate-950/70 backdrop-blur-[1px] flex justify-end"
          onClick={() => setMenuOpen(false)}
        >
          <aside
            className="w-[86%] max-w-sm max-h-dvh h-full bg-white shadow-2xl flex flex-col justify-between rounded-none border-l-2 border-[#0F172A]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col flex-1 overflow-y-auto">
              <div className="flex items-center justify-between px-4 h-16 border-b border-slate-200 bg-[#0F172A] text-white">
                <BrandLogo
                  className="h-9 w-auto"
                  textClassName="text-lg font-black text-white"
                />
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="w-9 h-9 flex items-center justify-center text-slate-200 hover:text-white border border-slate-700 rounded-none cursor-pointer"
                  aria-label="Close menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-3.5 border-b border-slate-200 bg-slate-50">
                <button
                  type="button"
                  onClick={() => handleNav('auth')}
                  className="w-full flex items-center justify-between gap-3 p-3 bg-white hover:bg-blue-50/60 border border-slate-300 rounded-none text-left transition cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {user?.photoURL ? (
                      <img
                        src={user.photoURL}
                        alt={user.name || 'Account'}
                        className="w-11 h-11 object-cover border border-[#1D4ED8] rounded-full shrink-0"
                      />
                    ) : (
                      <div className="w-11 h-11 bg-[#0F172A] text-[#F59E0B] font-black text-lg flex items-center justify-center rounded-full shrink-0">
                        {user ? userInitial : <User className="w-5 h-5" />}
                      </div>
                    )}
                    <div className="min-w-0">
                      <div className="text-base font-black text-slate-900 truncate">
                        {user ? user.name || 'Student Account' : 'Login / Sign Up'}
                      </div>
                      <div className="text-xs font-semibold text-slate-600 truncate">
                        {user
                          ? unlockedCount > 0
                            ? `${unlockedCount} Categories Unlocked`
                            : 'Student Account'
                          : 'Save ranks & unlock CBT tests'}
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
                </button>
              </div>

              <div className="px-3.5 py-3 border-b border-slate-200 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleNav('tests')}
                  className="flex items-center justify-between px-3 py-2.5 bg-[#0F172A] text-white rounded-none cursor-pointer"
                >
                  <span className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider">
                    <Sparkles className="w-4 h-4 text-[#F59E0B]" />
                    <span>Mocks</span>
                  </span>
                  <span className="px-1.5 py-0.5 bg-[#F59E0B] text-[#0F172A] text-[10px] font-black uppercase rounded-none">
                    FREE
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleNav('why-us')}
                  className="flex items-center justify-center gap-1.5 px-3 py-2.5 bg-[#1D4ED8] text-white text-xs font-extrabold uppercase tracking-wider rounded-none cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4 text-[#F59E0B]" />
                  <span>Why Us</span>
                </button>
              </div>

              <div className="p-2.5 space-y-1 border-b border-slate-200">
                <div className="px-3 py-1 text-xs font-black uppercase tracking-wider text-slate-400">
                  Navigation
                </div>
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = infoModal ? infoModal === item.id : activePage === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNav(item.id)}
                      className={`w-full flex items-center justify-between px-3.5 py-3 text-base font-bold rounded-none transition cursor-pointer ${
                        isActive
                          ? 'bg-blue-50 text-[#1D4ED8] border-l-4 border-[#1D4ED8]'
                          : 'text-slate-800 hover:bg-slate-50'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="w-5 h-5 shrink-0" />
                        <span>{item.label}</span>
                      </span>
                      <ChevronRight className="w-4 h-4 opacity-60" />
                    </button>
                  );
                })}
              </div>

              <div className="p-3.5 border-b border-slate-200">
                <div className="text-xs font-black uppercase tracking-wider text-slate-400 mb-2">
                  Quick SSC Exams
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {QUICK_EXAMS.map((ex) => (
                    <button
                      key={ex.id}
                      type="button"
                      onClick={() => handleQuickExam(ex)}
                      className="px-2 py-2 bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-[#1D4ED8] text-xs font-extrabold text-slate-800 rounded-none transition cursor-pointer"
                    >
                      {ex.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-2.5 space-y-1">
                <div className="px-3 py-1 text-xs font-black uppercase tracking-wider text-slate-400">
                  Features
                </div>
                <button
                  type="button"
                  onClick={() => handleNav('why-us')}
                  className="w-full flex items-center gap-3 px-3.5 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50 rounded-none cursor-pointer"
                >
                  <ShieldCheck className="w-4 h-4 text-[#1D4ED8] shrink-0" />
                  <span>Why Choose Pariksha Path</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleNav('syllabus')}
                  className="w-full flex items-center gap-3 px-3.5 py-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50 rounded-none cursor-pointer"
                >
                  <BookOpen className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Exam Pattern &amp; Syllabus</span>
                </button>
              </div>
            </div>

            <div className="p-3.5 border-t border-slate-200 bg-slate-50 space-y-2">
              <button
                type="button"
                onClick={() => handleNav('auth')}
                className="w-full flex items-center justify-center gap-2.5 px-4 py-3 bg-[#0F172A] hover:bg-slate-800 text-white text-sm font-extrabold uppercase tracking-wider rounded-full transition cursor-pointer"
              >
                <User className="w-4 h-4 shrink-0" />
                <span className="truncate">
                  {user ? user.name || 'My Account' : 'Account / Login'}
                </span>
              </button>

              {user && typeof onLogout === 'function' && (
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onLogout();
                  }}
                  className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-white hover:bg-rose-50 border border-rose-200 text-rose-600 text-xs font-black uppercase tracking-wider rounded-none transition cursor-pointer"
                >
                  <LogOut className="w-4 h-4 shrink-0" />
                  <span>Sign Out</span>
                </button>
              )}
            </div>
          </aside>
        </div>
      )}

      {/* WHY US & SYLLABUS MODAL */}
      {infoModal && (
        <div
          className="fixed inset-0 z-[95] bg-slate-950/75 flex items-center justify-center p-4"
          onClick={() => setInfoModal(null)}
        >
          <div
            className="bg-white border-2 border-[#0F172A] w-full max-w-2xl rounded-none overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#0F172A] text-white px-5 py-4 flex items-center justify-between border-b-4 border-[#1D4ED8]">
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-[#F59E0B]">
                  {infoModal === 'why-us' ? 'Platform Advantage' : 'Exam Blueprint'}
                </p>
                <h2 className="text-lg font-black">
                  {infoModal === 'why-us'
                    ? 'Why Choose Pariksha Path'
                    : 'SSC Exam Pattern & Syllabus'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setInfoModal(null)}
                className="text-slate-300 hover:text-white cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {infoModal === 'why-us' ? (
              <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {WHY_US_POINTS.map((pt) => {
                  const Icon = pt.icon;
                  return (
                    <div
                      key={pt.title}
                      className="border border-slate-200 bg-slate-50 p-4 space-y-1.5"
                    >
                      <div className="flex items-center gap-2 text-[#1D4ED8] font-black text-sm">
                        <Icon className="w-4 h-4 shrink-0" />
                        <span>{pt.title}</span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{pt.desc}</p>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="p-5 space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {Object.entries(SYLLABUS_DATA).map(([id, item]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setSyllabusExamId(id)}
                      className={`px-3 py-1.5 text-xs font-black uppercase border cursor-pointer ${
                        syllabusExamId === id
                          ? 'bg-[#0F172A] text-white border-[#0F172A]'
                          : 'bg-slate-50 text-slate-700 border-slate-300 hover:border-[#1D4ED8]'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                <div className="border border-slate-200 bg-slate-50 p-4 space-y-3">
                  <div className="text-xs font-extrabold text-[#1D4ED8] uppercase tracking-wider">
                    {activeSyllabus.pattern}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {activeSyllabus.subjects.map((sub) => (
                      <div
                        key={sub}
                        className="bg-white border border-slate-200 px-3 py-2 text-xs font-bold text-slate-800"
                      >
                        {sub}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div className="px-5 py-3.5 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => handleNav('tests')}
                className="px-4 py-2 bg-[#1D4ED8] hover:bg-blue-800 text-white text-xs font-black uppercase tracking-wider cursor-pointer"
              >
                Explore Mock Tests
              </button>
              <button
                type="button"
                onClick={() => setInfoModal(null)}
                className="px-4 py-2 border border-slate-300 bg-white text-slate-800 text-xs font-black uppercase cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
