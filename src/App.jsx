import React, { useEffect, useState } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import Navbar from './components/layout/Navbar';
import MobileBottomNav from './components/layout/MobileBottomNav';
import Footer from './components/layout/Footer';
import HomeSection from './components/home/HomeSection';
import ExamTestsPage from './pages/ExamTestsPage';
import PricingPage from './pages/PricingPage';
import ResultsPage from './pages/ResultsPage';
import CbtTestEngine from './components/cbt/CbtTestEngine';
import AuthModal from './components/auth/AuthModal';
import ProfileModal from './components/auth/ProfileModal';
import { auth, db, initAnalytics } from './firebase';
import * as sscExamsModule from './data/sscExams';
import {
  buildPathForState,
  findExamBySlug,
  parseLocationPath,
  syncSeoTags,
} from './utils/seoRoutes';
import {
  subscribeTests,
  subscribeThumbnails,
  subscribePayments,
  subscribeUserResults,
  saveResultToCloud,
  saveUserProfileToCloud,
  submitPaymentUTR,
} from './services/parikshaSync';

export default function App() {
  const [activePage, setActivePage] = useState('home'); // 'home' | 'tests' | 'results' | 'pricing'
  const [selectedExam, setSelectedExam] = useState(null);
  const [activeTest, setActiveTest] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [authOpen, setAuthOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const [user, setUser] = useState(null);
  const [results, setResults] = useState([]);
  const [tests, setTests] = useState([]);
  const [thumbnails, setThumbnails] = useState({});
  const [payments, setPayments] = useState([]);
  const [unlockedCategories, setUnlockedCategories] = useState([]);

  useEffect(() => {
    initAnalytics();

    const unsubTests = subscribeTests(setTests);
    const unsubThumbs = subscribeThumbnails(setThumbnails);
    const unsubPayments = subscribePayments(setPayments);

    const unsubAuth = onAuthStateChanged(auth, (fbUser) => {
      if (!fbUser) {
        setUser(null);
        setResults([]);
        setUnlockedCategories([]);
        setProfileOpen(false);
        return;
      }

      const baseUser = {
        uid: fbUser.uid,
        name: fbUser.displayName || fbUser.email?.split('@')[0] || 'Student',
        email: fbUser.email || '',
        photoURL: fbUser.photoURL || '',
        isGoogle:
          fbUser.providerData?.some((p) => p.providerId === 'google.com') ||
          false,
      };

      setUser(baseUser);

      getDoc(doc(db, 'users', fbUser.uid))
        .then((snap) => {
          if (snap.exists()) {
            const data = snap.data() || {};
            setUser((prev) =>
              prev?.uid === fbUser.uid ? { ...baseUser, ...data } : prev
            );
            setUnlockedCategories(
              Array.isArray(data.unlockedCategories) ? data.unlockedCategories : []
            );
          } else {
            setUnlockedCategories([]);
          }
        })
        .catch(() => setUnlockedCategories([]));
    });

    return () => {
      unsubTests();
      unsubThumbs();
      unsubPayments();
      unsubAuth();
    };
  }, []);

  useEffect(() => {
    const examList = Array.isArray(sscExamsModule.sscExams)
      ? sscExamsModule.sscExams
      : Array.isArray(sscExamsModule.SSC_EXAMS)
        ? sscExamsModule.SSC_EXAMS
        : Array.isArray(sscExamsModule.default)
          ? sscExamsModule.default
          : [];

    const applyUrl = () => {
      const parsed = parseLocationPath(window.location.pathname);
      setActiveTest(null);
      setActivePage(parsed.page);
      if (parsed.page === 'tests') {
        setSelectedExam(
          parsed.examSlug ? findExamBySlug(examList, parsed.examSlug) : null
        );
      } else {
        setSelectedExam(null);
      }
    };

    applyUrl();
    window.addEventListener('popstate', applyUrl);
    return () => window.removeEventListener('popstate', applyUrl);
  }, []);

  useEffect(() => {
    syncSeoTags(activePage, selectedExam);
  }, [activePage, selectedExam]);

  useEffect(() => {
    const uid = user?.uid || user?.id;
    if (!uid) {
      setResults([]);
      return;
    }
    return subscribeUserResults(uid, setResults);
  }, [user]);

  const pushRoute = (page, exam = null) => {
    const targetPath = buildPathForState(page, exam);
    if (window.location.pathname !== targetPath) {
      window.history.pushState(
        { page, examId: exam?.id || null },
        '',
        targetPath
      );
    }
  };

  const handleNavigate = (page) => {
    if (page === 'auth' || page === 'login' || page === 'signup' || page === 'profile') {
      if (user) setProfileOpen(true);
      else setAuthOpen(true);
      return;
    }
    setActiveTest(null);
    setActivePage(page);
    if (page === 'home') {
      setSelectedExam(null);
      pushRoute('home', null);
    } else {
      pushRoute(page, selectedExam);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectExam = (exam) => {
    setActiveTest(null);
    setSelectedExam(exam);
    setActivePage('tests');
    pushRoute('tests', exam);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartTest = (test) => {
    setActiveTest(test);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExitTest = () => {
    setActiveTest(null);
    setActivePage('tests');
    pushRoute('tests', selectedExam);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCompleteTest = async (result) => {
    const entry = {
      ...result,
      id: `res-${Date.now()}`,
      completedAt: new Date().toISOString(),
    };
    setResults((prev) => [entry, ...prev]);

    const uid = user?.uid || user?.id;
    if (uid) {
      saveResultToCloud(uid, entry).catch(() => {});
    }
  };

  const handleSubmitUtr = async (payload) => {
    const email = (user?.email || payload.userEmail || '').trim();
    if (!email) {
      setAuthOpen(true);
      throw new Error('UTR submit karne ke liye pehle login karein.');
    }

    const id = `pay-${Date.now()}`;
    const docPayload = {
      id,
      student: payload.student || user?.name || email,
      userEmail: email,
      userId: user?.uid || '',
      categoryId: payload.categoryId || '',
      categoryName: payload.categoryName || '',
      amount: payload.amount ?? null,
      plan: payload.plan || 'Category Pass',
      utr: String(payload.utr || '').trim(),
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };

    await setDoc(doc(db, 'payments', id), docPayload);
    return docPayload;
  };

  const handleAuthSuccess = (userData) => {
    setUser(userData);
    setAuthOpen(false);
    saveUserProfileToCloud(userData).catch(() => {});
  };

  const handleLogout = async () => {
    setProfileOpen(false);
    setUser(null);
    setResults([]);
    setUnlockedCategories([]);
    try {
      await signOut(auth);
    } catch {
      // ignore signout error
    }
  };

  if (activeTest) {
    return (
      <div className="w-full min-h-screen bg-[#F8FAFC] desktop-zoom-fit">
        <CbtTestEngine
          test={activeTest}
          onExit={handleExitTest}
          onComplete={handleCompleteTest}
        />
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900 desktop-zoom-fit">
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        user={user}
        onOpenAuth={() => setAuthOpen(true)}
        onOpenProfile={() => setProfileOpen(true)}
        onLogout={handleLogout}
      />

      <main className="w-full flex-1 pb-16 md:pb-0">
        {activePage === 'home' && (
          <HomeSection
            searchQuery={searchQuery}
            onNavigate={handleNavigate}
            onSelectExam={handleSelectExam}
            onStartTest={handleStartTest}
            onSubmitUtr={handleSubmitUtr}
            currentUser={user}
            tests={tests}
            thumbnails={thumbnails}
            unlockedCategories={unlockedCategories}
          />
        )}

        {activePage === 'tests' && (
          <ExamTestsPage
            exam={selectedExam}
            selectedExam={selectedExam}
            searchQuery={searchQuery}
            onBack={() => handleNavigate('home')}
            onSelectExam={handleSelectExam}
            onStartTest={handleStartTest}
            tests={tests}
            thumbnails={thumbnails}
            unlockedCategories={unlockedCategories}
          />
        )}

        {activePage === 'results' && (
          <ResultsPage
            results={results}
            onNavigate={handleNavigate}
          />
        )}

        {activePage === 'pricing' && (
          <PricingPage
            user={user}
            payments={payments}
            onNavigate={handleNavigate}
            onOpenAuth={() => setAuthOpen(true)}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      <MobileBottomNav
        activePage={activePage}
        onNavigate={handleNavigate}
        user={user}
        onOpenAuth={() => setAuthOpen(true)}
        onOpenProfile={() => setProfileOpen(true)}
      />

      {authOpen && (
        <AuthModal
          onClose={() => setAuthOpen(false)}
          onSuccess={handleAuthSuccess}
        />
      )}

      {profileOpen && user && (
        <ProfileModal
          user={user}
          resultsCount={results.length}
          onClose={() => setProfileOpen(false)}
          onLogout={handleLogout}
          onOpenResults={() => handleNavigate('results')}
        />
      )}
    </div>
  );
}
