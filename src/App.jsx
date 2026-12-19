import React, { useState, useEffect } from 'react';
import { Trophy } from 'lucide-react';
import Navbar from './components/layout/Navbar';
import MobileBottomNav from './components/layout/MobileBottomNav';
import Footer from './components/layout/Footer';
import HomeSection from './components/home/HomeSection';
import CbtTestEngine from './components/cbt/CbtTestEngine';
import PricingPage from './pages/PricingPage';
import ExamTestsPage from './pages/ExamTestsPage';
import AuthPage from './pages/AuthPage';
import { SSC_EXAMS } from './data/examsData';

const USER_KEY = 'pariksha_path_user';

function readUser() {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function getInitialPage() {
  const path = window.location.pathname.toLowerCase();
  if (path === '/admin' || path === '/admin/') {
    window.location.href = '/admin.html';
    return 'home';
  }
  if (path === '/pricing') return 'pricing';
  if (path === '/auth' || path === '/login' || path === '/signup') return 'auth';
  return 'home';
}

export default function App() {
  const [page, setPage] = useState(getInitialPage);
  const [user, setUser] = useState(readUser);
  const [selectedExam, setSelectedExam] = useState(null);
  const [pendingExam, setPendingExam] = useState(null);
  const [pendingAction, setPendingAction] = useState(null); // 'examTests' | 'cbt'
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const handlePopState = () => {
      setPage(getInitialPage());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (p) => {
    if (p === 'admin') {
      window.location.href = '/admin.html';
      return;
    }
    setPage(p);
    if (p === 'pricing') {
      window.history.pushState({}, '', '/pricing');
    } else if (p === 'auth') {
      window.history.pushState({}, '', '/auth');
    } else {
      window.history.pushState({}, '', '/');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Agar user logged in nahi hai to pehle AuthPage par bhejo
  const requireAuthThen = (exam, action) => {
    if (!user) {
      setPendingExam(exam);
      setPendingAction(action);
      navigate('auth');
      return false;
    }
    return true;
  };

  const openExamTests = (exam) => {
    if (!requireAuthThen(exam, 'examTests')) return;
    setSelectedExam(exam);
    setPage('examTests');
    window.history.pushState({}, '', '/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startTest = (exam) => {
    if (!requireAuthThen(exam, 'cbt')) return;
    setSelectedExam(exam);
    setPage('cbt');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAuthSuccess = (loggedInUser) => {
    setUser(loggedInUser);
    localStorage.setItem(USER_KEY, JSON.stringify(loggedInUser));

    if (pendingExam && pendingAction) {
      setSelectedExam(pendingExam);
      setPage(pendingAction);
      setPendingExam(null);
      setPendingAction(null);
      window.history.pushState({}, '', '/');
    } else {
      navigate('home');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem(USER_KEY);
    navigate('home');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar
        user={user}
        onLogout={handleLogout}
        onNavigate={navigate}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      <main className="flex-1">
        {page === 'cbt' && (
          <CbtTestEngine
            exam={selectedExam}
            onExit={() => navigate('examTests')}
          />
        )}

        {(page === 'home' || page === 'tests') && (
          <HomeSection
            searchQuery={searchQuery}
            onStartTest={openExamTests}
            onBrowseTests={() => navigate('tests')}
          />
        )}

        {page === 'examTests' && (
          <ExamTestsPage
            exam={selectedExam}
            onBack={() => navigate('home')}
            onStartTest={startTest}
            onUnlock={() => navigate('pricing')}
          />
        )}

        {page === 'pricing' && (
          <PricingPage onBack={() => navigate('home')} />
        )}

        {page === 'analytics' && (
          <section className="max-w-3xl mx-auto px-4 py-14">
            <div className="bg-white border-2 border-slate-900 p-8 sm:p-10 text-center">
              <div className="w-14 h-14 bg-indigo-50 border border-indigo-200 text-indigo-600 flex items-center justify-center mx-auto mb-4">
                <Trophy className="w-7 h-7" />
              </div>
              <h2 className="text-2xl font-black text-slate-900">
                Your Result Dashboard
              </h2>
              <p className="text-slate-600 mt-2 max-w-md mx-auto">
                Complete any mock test to unlock your accuracy score, time taken,
                and question-wise solutions.
              </p>
              <button
                type="button"
                onClick={() => openExamTests(SSC_EXAMS[0])}
                className="mt-6 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold px-7 py-3 cursor-pointer transition-colors"
              >
                Explore SSC CGL Mock Tests
              </button>
            </div>
          </section>
        )}

        {page === 'auth' && (
          <AuthPage
            user={user}
            onAuthSuccess={handleAuthSuccess}
            onLogout={handleLogout}
            onBack={() => navigate('home')}
          />
        )}
      </main>

      {page !== 'cbt' && <Footer onNavigate={navigate} />}
      <MobileBottomNav activeTab={page} onNavigate={navigate} />
    </div>
  );
}
