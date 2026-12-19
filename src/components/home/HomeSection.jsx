import React, { useMemo } from 'react';
import {
  ArrowRight,
  Clock,
  FileCheck2,
  ShieldCheck,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import { SSC_EXAMS } from '../../data/examsData';

const HERO_BANNER_URL =
  'https://res.cloudinary.com/mqre1o3i/image/upload/v1797618054/Pariksha_Path_SSC_Success_Banner.png';

function isHeroBanner(url) {
  return typeof url === 'string' && url.includes('Pariksha_Path_SSC_Success_Banner');
}

function readSavedThumbnails() {
  try {
    const raw = JSON.parse(localStorage.getItem('pariksha_path_exam_thumbnails') || '{}');
    if (!raw || typeof raw !== 'object') return {};
    const cleaned = {};
    Object.keys(raw).forEach((key) => {
      if (!isHeroBanner(raw[key])) {
        cleaned[key] = raw[key];
      }
    });
    return cleaned;
  } catch {
    return {};
  }
}

function readAdminTests() {
  try {
    const raw = JSON.parse(localStorage.getItem('pariksha_path_admin_tests') || '[]');
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

export default function HomeSection({
  searchQuery = '',
  onStartTest,
  onBrowseTests,
}) {
  const savedThumbs = useMemo(() => readSavedThumbnails(), []);
  const adminTests = useMemo(() => readAdminTests(), []);

  const exams = Array.isArray(SSC_EXAMS) ? SSC_EXAMS : [];
  const filteredExams = useMemo(() => {
    const q = String(searchQuery || '').trim().toLowerCase();
    if (!q) return exams;
    return exams.filter((exam) =>
      `${exam?.name || ''} ${exam?.fullName || ''} ${exam?.description || ''}`
        .toLowerCase()
        .includes(q)
    );
  }, [exams, searchQuery]);

  const getExamTestCount = (exam) =>
    adminTests.filter(
      (t) => String(t?.examId || '').toLowerCase() === String(exam?.id || '').toLowerCase()
    ).length;

  return (
    <div className="space-y-12 pb-12">
      <section className="bg-slate-950 text-white border-b-4 border-indigo-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 bg-indigo-600/20 border border-indigo-400/40 text-indigo-200 px-3 py-1 text-[11px] font-black uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              Bilingual CBT Test Series • 2026–2027
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.1]">
              Crack SSC Exams With{' '}
              <span className="text-amber-400">Real CBT Mocks</span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
              Full-length computer-based mock tests for SSC CGL, CHSL, MTS, GD,
              CPO &amp; JE with negative marking, instant scorecards, and Hindi–English
              solutions.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onStartTest?.(exams[0] || null)}
                className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-500 text-slate-950 font-black text-xs sm:text-sm uppercase tracking-wider px-6 py-3.5 cursor-pointer transition-colors"
              >
                Start Free Mock Test
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onBrowseTests?.()}
                className="inline-flex items-center gap-2 border-2 border-white/80 hover:bg-white hover:text-slate-950 text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider px-5 py-3.5 cursor-pointer transition-colors"
              >
                Explore All Exams
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-3 border-t border-slate-800">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-xs font-bold text-slate-200">
                  TCS CBT Timer
                </span>
              </div>
              <div className="flex items-center gap-2">
                <FileCheck2 className="w-4 h-4 text-indigo-400 shrink-0" />
                <span className="text-xs font-bold text-slate-200">
                  Detailed Solutions
                </span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="text-xs font-bold text-slate-200">
                  Latest Pattern
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="border-2 border-slate-700 bg-slate-900 overflow-hidden aspect-video w-full">
              <img
                src={HERO_BANNER_URL}
                alt="Pariksha Path SSC Success Banner"
                className="w-full h-full object-cover"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-slate-900 pb-3">
          <div>
            <p className="text-[11px] font-black uppercase tracking-widest text-indigo-600">
              Choose Your Target
            </p>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              SSC Exam Categories
            </h2>
          </div>
          <p className="text-xs font-bold text-slate-500">
            Showing {filteredExams.length} of {exams.length} categories
          </p>
        </div>

        {filteredExams.length === 0 ? (
          <div className="bg-white border-2 border-slate-200 p-10 text-center">
            <BookOpen className="w-8 h-8 text-slate-400 mx-auto mb-2" />
            <p className="text-sm font-bold text-slate-700">
              &ldquo;{searchQuery}&rdquo; ke liye koi exam category nahi mili.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredExams.map((exam) => {
              const rawThumb = savedThumbs[exam.id] || exam.thumbnail || '';
              const thumbSrc = isHeroBanner(rawThumb) ? '' : rawThumb;
              const testCount = getExamTestCount(exam);

              return (
                <article
                  key={exam.id}
                  onClick={() => onStartTest?.(exam)}
                  className="bg-white border-2 border-slate-900 flex flex-col justify-between cursor-pointer group hover:border-indigo-600 transition-colors"
                >
                  <div className="aspect-video w-full bg-slate-900 border-b-2 border-slate-900 overflow-hidden flex items-center justify-center">
                    {thumbSrc ? (
                      <img
                        src={thumbSrc}
                        alt={exam.name}
                        className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                      />
                    ) : (
                      <div className="text-center px-4">
                        <span className="block text-xl font-black tracking-tight text-white">
                          {exam.name}
                        </span>
                        <span className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-1">
                          Upload thumbnail in Admin
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-black uppercase tracking-widest bg-indigo-50 text-indigo-700 border border-indigo-200 px-2 py-0.5">
                          CBT Series
                        </span>
                        <span className="text-xs font-extrabold text-slate-500">
                          {testCount} Tests
                        </span>
                      </div>
                      <h3 className="text-lg font-black text-slate-900 mt-2">
                        {exam.name}
                      </h3>
                      <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                        {exam.description || exam.fullName}
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-slate-200">
                      <span className="text-xs font-black uppercase tracking-wider text-indigo-600 group-hover:underline">
                        View Mock Tests
                      </span>
                      <ArrowRight className="w-4 h-4 text-indigo-600" />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
