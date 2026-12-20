import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Award,
  ShieldCheck,
  Layers,
  X,
  PlayCircle,
} from 'lucide-react';
import UpiScannerModal from './UpiScannerModal';

export const HERO_BANNER_IMAGE =
  'https://res.cloudinary.com/mqre1o3i/image/upload/v1797618054/Pariksha_Path_SSC_Success_Banner.png';

const KEY_TESTS = 'pariksha_path_admin_tests';
const KEY_THUMBS = 'pariksha_path_exam_thumbnails';

const SSC_EXAMS = [
  { id: 'cgl', name: 'SSC CGL', shortName: 'CGL', subtitle: 'Combined Graduate Level Tier-I & II CBT Mocks' },
  { id: 'chsl', name: 'SSC CHSL', shortName: 'CHSL', subtitle: 'Tier-I & Tier-II CBT mock tests on latest TCS pattern' },
  { id: 'mts', name: 'SSC MTS', shortName: 'MTS', subtitle: 'Session-I & Session-II bilingual CBT mock tests' },
  { id: 'gd', name: 'SSC GD Constable', shortName: 'GD', subtitle: 'CAPFs, SSF & Rifleman full-length CBT mocks' },
  { id: 'cpo', name: 'SSC CPO', shortName: 'CPO', subtitle: 'Delhi Police & CAPF SI CBT mock test series' },
  { id: 'je', name: 'SSC JE', shortName: 'JE', subtitle: 'Civil, Electrical & Mechanical CBT mock tests' },
  { id: 'steno', name: 'SSC Stenographer', shortName: 'Steno', subtitle: 'Grade C & D Reasoning, GK & English CBT mocks' },
  { id: 'selection-post', name: 'Selection Post', shortName: 'Selection Post', subtitle: 'Matric, 10+2 & Graduate level CBT mock tests' },
  { id: 'jht', name: 'SSC JHT', shortName: 'JHT', subtitle: 'Junior Hindi Translator CBT practice mock tests' },
];

function getLocalTests() {
  try {
    const raw = localStorage.getItem(KEY_TESTS);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function getLocalThumbnails() {
  try {
    const raw = localStorage.getItem(KEY_THUMBS);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export default function HomeSection({
  searchQuery = '',
  onNavigate,
  onSelectExam,
  onStartTest,
  onSubmitUtr,
  currentUser = null,
  tests = [],
  thumbnails = {},
  unlockedCategories = [],
}) {
  const localTests = useMemo(() => getLocalTests(), []);
  const localThumbs = useMemo(() => getLocalThumbnails(), []);

  const activeTests = Array.isArray(tests) && tests.length > 0 ? tests : localTests;
  const activeThumbs = useMemo(
    () => ({ ...localThumbs, ...(thumbnails && typeof thumbnails === 'object' ? thumbnails : {}) }),
    [localThumbs, thumbnails]
  );

  const [freeListExam, setFreeListExam] = useState(null);
  const [buyExam, setBuyExam] = useState(null);

  const filteredExams = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return SSC_EXAMS;
    return SSC_EXAMS.filter(
      (exam) =>
        exam.name.toLowerCase().includes(q) ||
        exam.shortName.toLowerCase().includes(q) ||
        exam.id.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const freeTestsForModal = useMemo(() => {
    if (!freeListExam) return [];
    const byExam = activeTests.filter(
      (t) => (t.examId || '').toLowerCase() === freeListExam.id
    );
    const freeOnly = byExam.filter((t) => t.isFree !== false);
    return (freeOnly.length > 0 ? freeOnly : byExam).slice(0, 5);
  }, [freeListExam, activeTests]);

  return (
    <div className="w-full">
      {/* Hero Banner */}
      <section className="bg-[#0F172A] text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 py-7 sm:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-7 space-y-3.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#1D4ED8]/25 border border-blue-400/30 text-[#F59E0B] text-[12px] sm:text-xs font-extrabold uppercase tracking-wider rounded-none">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>CBT Test Series • 2026–2027</span>
              </div>

              <h1 className="text-[28px] sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.12]">
                Crack SSC Exams With{' '}
                <span className="text-[#F59E0B]">Real CBT Mocks</span>
              </h1>

              <p className="text-[15px] sm:text-base text-slate-300 max-w-2xl leading-relaxed">
                Full-length computer-based mock tests for SSC CGL, CHSL, MTS, GD, CPO &amp; JE with
                negative marking, live countdown timer, and instant scorecards.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate && onNavigate('tests')}
                  className="inline-flex items-center gap-2 px-5 py-3 sm:px-6 sm:py-3.5 bg-[#F59E0B] hover:bg-amber-400 text-[#0F172A] text-[13px] sm:text-sm font-black uppercase tracking-wider rounded-none transition cursor-pointer"
                >
                  <span>Start Free Mock Test</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2.5 sm:gap-3 pt-2.5 max-w-lg text-[12px] sm:text-xs font-semibold text-slate-300">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#F59E0B] shrink-0" />
                  <span>TCS CBT Timer</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Solutions</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>Instant Rank</span>
                </div>
              </div>
            </div>

            {/* Right Banner Image */}
            <div className="lg:col-span-5">
              <div className="bg-[#1E293B] border border-slate-700 overflow-hidden rounded-none shadow-xl">
                <img
                  src={HERO_BANNER_IMAGE}
                  alt="Pariksha Path SSC Success Banner"
                  className="w-full aspect-video object-cover block"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SSC Exam Categories Grid */}
      <section className="max-w-7xl mx-auto px-3.5 sm:px-6 py-7 sm:py-10">
        <div className="flex flex-wrap items-end justify-between gap-2 mb-5">
          <div>
            <div className="text-[12px] sm:text-xs font-extrabold uppercase tracking-widest text-[#1D4ED8]">
              Choose Your Target
            </div>
            <h2 className="text-[22px] sm:text-2xl font-black text-slate-900 mt-0.5">
              SSC Exam Categories
            </h2>
          </div>
          <span className="text-[13px] sm:text-xs font-bold text-slate-500">
            Showing {filteredExams.length} categories
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filteredExams.map((exam) => {
            const thumbEntry = activeThumbs[exam.id];
            const thumb =
              typeof thumbEntry === 'string'
                ? thumbEntry
                : thumbEntry?.src || thumbEntry?.url || null;

            const rawPrice = typeof thumbEntry === 'object' ? Number(thumbEntry?.price) : NaN;
            const rawStrike =
              typeof thumbEntry === 'object' ? Number(thumbEntry?.strikePrice) : NaN;

            const livePrice = Number.isFinite(rawPrice) && rawPrice > 0 ? rawPrice : null;
            const liveStrike = Number.isFinite(rawStrike) && rawStrike > 0 ? rawStrike : null;

            const offPct =
              livePrice && liveStrike && liveStrike > livePrice
                ? Math.round(((liveStrike - livePrice) / liveStrike) * 100)
                : 0;

            const isUnlocked =
              Array.isArray(unlockedCategories) &&
              (unlockedCategories.includes('all') || unlockedCategories.includes(exam.id));

            const testCount = activeTests.filter(
              (t) => (t.examId || '').toLowerCase() === exam.id
            ).length;

            return (
              <div
                key={exam.id}
                className="group text-left bg-white border border-slate-200 hover:border-slate-900 shadow-sm transition flex flex-col overflow-hidden rounded-none"
              >
                <button
                  type="button"
                  onClick={() => onSelectExam && onSelectExam(exam)}
                  className="text-left flex-1 flex flex-col focus:outline-none cursor-pointer"
                >
                  {/* 16:9 Thumbnail */}
                  <div className="relative w-full aspect-video bg-[#0F172A] overflow-hidden border-b border-slate-200">
                    {thumb ? (
                      <img
                        src={thumb}
                        alt={exam.name}
                        className="w-full h-full object-cover group-hover:scale-[1.02] transition duration-300"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-[#0F172A] to-[#1D4ED8]">
                        <span className="px-2.5 py-0.5 bg-[#F59E0B] text-[#0F172A] text-[11px] font-black uppercase tracking-wider mb-2">
                          CBT Series
                        </span>
                        <span className="text-[22px] sm:text-2xl font-black text-white tracking-tight">
                          {exam.name}
                        </span>
                        <span className="text-[13px] sm:text-xs font-semibold text-blue-100 mt-1">
                          Mock Test Series
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Card Info */}
                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between w-full">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-[12px] sm:text-xs font-bold uppercase tracking-wider text-[#1D4ED8] mb-1">
                        <span>CBT Series</span>
                        <span className="inline-flex items-center gap-1 text-slate-600">
                          <Layers className="w-3.5 h-3.5" />
                          {testCount} {testCount === 1 ? 'Test' : 'Tests'}
                        </span>
                      </div>

                      <h3 className="text-[18px] sm:text-xl font-extrabold text-slate-900 group-hover:text-[#1D4ED8] transition">
                        {exam.name}
                      </h3>
                      <p className="text-[14px] sm:text-sm text-slate-600 mt-1 leading-snug line-clamp-2">
                        {exam.subtitle}
                      </p>
                    </div>
                  </div>
                </button>

                {/* Clean EdTech Footer */}
                <div className="px-3.5 sm:px-5 py-3 sm:py-4 border-t border-slate-200 bg-white flex flex-col gap-2.5 sm:gap-3">
                  <div className="flex items-center justify-between gap-2 min-h-[26px]">
                    <div className="flex items-baseline gap-1.5 flex-wrap">
                      {isUnlocked ? (
                        <span className="text-[13px] sm:text-sm font-black uppercase text-emerald-700">
                          Unlocked
                        </span>
                      ) : livePrice ? (
                        <>
                          <span className="text-[20px] sm:text-xl font-black text-slate-900">
                            ₹{livePrice}
                          </span>
                          {liveStrike && liveStrike > livePrice && (
                            <span className="text-[13px] sm:text-sm font-bold text-slate-400 line-through">
                              ₹{liveStrike}
                            </span>
                          )}
                          {offPct > 0 && (
                            <span className="text-[11px] font-extrabold uppercase text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5">
                              {offPct}% OFF
                            </span>
                          )}
                        </>
                      ) : (
                        <span className="text-[13px] sm:text-xs font-bold text-slate-400">
                          Price Not Set
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 sm:gap-2.5 w-full">
                    <button
                      type="button"
                      onClick={() => setFreeListExam(exam)}
                      className={`w-full py-2.5 sm:py-3.5 px-3 sm:px-4 bg-white hover:bg-emerald-50 text-emerald-800 border border-emerald-600 text-[13px] sm:text-sm font-black uppercase tracking-wider rounded-none transition cursor-pointer whitespace-nowrap ${
                        isUnlocked ? 'col-span-2' : ''
                      }`}
                    >
                      5 Free Test
                    </button>

                    {!isUnlocked && (
                      <button
                        type="button"
                        onClick={() =>
                          setBuyExam({ ...exam, price: livePrice, strikePrice: liveStrike })
                        }
                        className="w-full py-2.5 sm:py-3.5 px-3 sm:px-4 bg-[#7F1D1D] hover:bg-[#450A0A] text-white border border-[#450A0A] text-[13px] sm:text-sm font-black uppercase tracking-wider rounded-none transition cursor-pointer whitespace-nowrap"
                      >
                        Buy Now
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5 FREE TEST LIST MODAL */}
      {freeListExam && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 flex items-center justify-center p-4">
          <div className="bg-white border-2 border-slate-900 w-full max-w-lg rounded-none overflow-hidden">
            <div className="bg-slate-950 text-white px-5 py-4 flex items-center justify-between border-b-4 border-emerald-600">
              <div>
                <p className="text-[11px] font-black uppercase tracking-widest text-emerald-400">
                  5 Free Mock Tests
                </p>
                <h3 className="text-lg font-black">{freeListExam.name}</h3>
              </div>
              <button
                type="button"
                onClick={() => setFreeListExam(null)}
                className="text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-2.5 max-h-[65vh] overflow-y-auto">
              {freeTestsForModal.length > 0 ? (
                freeTestsForModal.map((test, idx) => (
                  <div
                    key={test.id || idx}
                    className="border border-slate-200 p-3.5 flex items-center justify-between gap-3 bg-slate-50"
                  >
                    <div className="min-w-0">
                      <div className="text-[11px] font-black text-emerald-700 uppercase">
                        Free Test #{idx + 1}
                      </div>
                      <div className="text-[15px] sm:text-sm font-extrabold text-slate-900 truncate">
                        {test.title || `${freeListExam.name} Free Mock ${idx + 1}`}
                      </div>
                      <div className="text-[12px] sm:text-xs text-slate-500">
                        {test.durationMinutes || 60} Min •{' '}
                        {Array.isArray(test.questions) ? test.questions.length : 0} Qs
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const chosen = test;
                        setFreeListExam(null);
                        if (typeof onStartTest === 'function') {
                          onStartTest(chosen);
                        } else if (typeof onSelectExam === 'function') {
                          onSelectExam(freeListExam);
                        }
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 sm:px-4 sm:py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white text-[12px] sm:text-sm font-black uppercase rounded-none shrink-0 cursor-pointer"
                    >
                      <PlayCircle className="w-4 h-4" />
                      <span>Start</span>
                    </button>
                  </div>
                ))
              ) : (
                <div className="text-center py-6 space-y-3">
                  <p className="text-sm font-bold text-slate-600">
                    Is category ke free tests abhi upload nahi hue hain.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      const ex = freeListExam;
                      setFreeListExam(null);
                      onSelectExam && onSelectExam(ex);
                    }}
                    className="px-4 py-2 bg-slate-900 text-white text-xs font-black uppercase rounded-none cursor-pointer"
                  >
                    Browse Category
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ISOLATED UPI SCANNER MODAL */}
      <UpiScannerModal
        exam={buyExam}
        currentUser={currentUser}
        onClose={() => setBuyExam(null)}
        onSubmitUtr={onSubmitUtr}
      />
    </div>
  );
}
