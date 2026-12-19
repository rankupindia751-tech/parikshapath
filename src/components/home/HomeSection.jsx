import React, { useMemo } from 'react';
import { ArrowRight, CheckCircle2, Clock, Award, ShieldCheck, Layers } from 'lucide-react';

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
  tests = [],
  thumbnails = {},
}) {
  const localTests = useMemo(() => getLocalTests(), []);
  const localThumbs = useMemo(() => getLocalThumbnails(), []);

  const activeTests = Array.isArray(tests) && tests.length > 0 ? tests : localTests;
  const activeThumbs = useMemo(
    () => ({ ...localThumbs, ...(thumbnails && typeof thumbnails === 'object' ? thumbnails : {}) }),
    [localThumbs, thumbnails]
  );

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

  const handleCategoryClick = (exam) => {
    if (typeof onSelectExam === 'function') {
      onSelectExam(exam);
    }
  };

  return (
    <div className="w-full">
      {/* Hero Banner */}
      <section className="bg-[#0F172A] text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-8 sm:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#1D4ED8]/25 border border-blue-400/30 text-[#F59E0B] text-[11px] font-extrabold uppercase tracking-wider rounded-none">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>CBT Test Series • 2026–2027</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.1]">
                Crack SSC Exams With{' '}
                <span className="text-[#F59E0B]">Real CBT Mocks</span>
              </h1>

              <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
                Full-length computer-based mock tests for SSC CGL, CHSL, MTS, GD, CPO &amp; JE with
                negative marking, live countdown timer, and instant scorecards.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate && onNavigate('tests')}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#F59E0B] hover:bg-amber-400 text-[#0F172A] text-xs font-black uppercase tracking-wider rounded-none transition"
                >
                  <span>Start Free Mock Test</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate && onNavigate('pricing')}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#1D4ED8] hover:bg-[#1E40AF] border border-blue-400/30 text-white text-xs font-extrabold uppercase tracking-wider rounded-none transition"
                >
                  <span>Explore All Plans</span>
                </button>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-3 max-w-lg text-[11px] sm:text-xs font-semibold text-slate-300">
                <div className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#F59E0B] shrink-0" />
                  <span>TCS CBT Timer</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Detailed Solutions</span>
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
      <section className="max-w-7xl mx-auto px-3 sm:px-6 py-8 sm:py-10">
        <div className="flex flex-wrap items-end justify-between gap-2 mb-5">
          <div>
            <div className="text-[11px] font-extrabold uppercase tracking-widest text-[#1D4ED8]">
              Choose Your Target
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 mt-0.5">
              SSC Exam Categories
            </h2>
          </div>
          <span className="text-xs font-bold text-slate-500">
            Showing {filteredExams.length} categories
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filteredExams.map((exam) => {
            const thumb = activeThumbs[exam.id] || null;
            const testCount = activeTests.filter(
              (t) => (t.examId || '').toLowerCase() === exam.id
            ).length;

            return (
              <button
                key={exam.id}
                type="button"
                onClick={() => handleCategoryClick(exam)}
                className="group text-left bg-white border border-slate-200 hover:border-[#1D4ED8] shadow-sm hover:shadow-md transition flex flex-col overflow-hidden rounded-none focus:outline-none"
              >
                {/* 16:9 Thumbnail from Firestore / Admin Panel */}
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
                      <span className="px-2.5 py-0.5 bg-[#F59E0B] text-[#0F172A] text-[10px] font-black uppercase tracking-wider mb-2">
                        CBT Series
                      </span>
                      <span className="text-xl sm:text-2xl font-black text-white tracking-tight">
                        {exam.name}
                      </span>
                      <span className="text-xs font-semibold text-blue-100 mt-1">
                        Mock Test Series
                      </span>
                    </div>
                  )}
                </div>

                {/* Card Info */}
                <div className="p-4 flex-1 flex flex-col justify-between w-full">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-wider text-[#1D4ED8] mb-1">
                      <span>CBT Series</span>
                      <span className="inline-flex items-center gap-1 text-slate-600">
                        <Layers className="w-3.5 h-3.5" />
                        {testCount} {testCount === 1 ? 'Test' : 'Tests'}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-extrabold text-slate-900 group-hover:text-[#1D4ED8] transition">
                      {exam.name}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 line-clamp-2">{exam.subtitle}</p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-[#0F172A] group-hover:text-[#1D4ED8]">
                    <span>View Mock Tests</span>
                    <ArrowRight className="w-4 h-4 transition group-hover:translate-x-0.5" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
