import React from 'react';
import { Award, CheckCircle2, XCircle, MinusCircle, ArrowRight, BarChart3 } from 'lucide-react';

export default function ResultsPage({ results = [], onNavigate }) {
  const list = Array.isArray(results) ? results : [];

  return (
    <section className="max-w-6xl mx-auto px-3 sm:px-6 py-6 sm:py-8">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-200">
        <div>
          <p className="text-[11px] font-black uppercase tracking-widest text-[#1D4ED8]">
            Performance History
          </p>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 mt-0.5">
            My Mock Test Results
          </h1>
        </div>

        <button
          type="button"
          onClick={() => onNavigate && onNavigate('tests')}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-extrabold uppercase tracking-wider rounded-none transition"
        >
          <span>Attempt More Tests</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {list.length === 0 ? (
        <div className="bg-white border-2 border-slate-200 p-10 text-center rounded-none">
          <BarChart3 className="w-10 h-10 text-slate-400 mx-auto mb-3" />
          <h2 className="text-lg font-black text-slate-900">Abhi koi result saved nahi hai</h2>
          <p className="text-xs text-slate-600 mt-1">
            Jaise hi aap koi mock test submit karoge, uska score aur accuracy yahan dikhega.
          </p>
          <button
            type="button"
            onClick={() => onNavigate && onNavigate('home')}
            className="mt-5 px-5 py-2.5 bg-[#0F172A] hover:bg-slate-800 text-white text-xs font-extrabold uppercase tracking-wider rounded-none"
          >
            Explore SSC Exams
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {list.map((res, idx) => (
            <div
              key={res.id || idx}
              className="bg-white border border-slate-200 hover:border-[#1D4ED8] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-none shadow-sm"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="px-2 py-0.5 bg-[#0F172A] text-[#F59E0B] text-[10px] font-black uppercase tracking-wider rounded-none">
                    Attempt #{list.length - idx}
                  </span>
                  {res.completedAt && (
                    <span className="text-[11px] font-semibold text-slate-500">
                      {new Date(res.completedAt).toLocaleString()}
                    </span>
                  )}
                </div>

                <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                  {res.testTitle || 'SSC CBT Mock Test'}
                </h3>

                <div className="flex flex-wrap items-center gap-4 mt-2.5 text-xs font-semibold text-slate-600">
                  <span className="inline-flex items-center gap-1 text-emerald-700">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {res.correct ?? 0} Correct
                  </span>
                  <span className="inline-flex items-center gap-1 text-rose-700">
                    <XCircle className="w-3.5 h-3.5" />
                    {res.wrong ?? 0} Wrong
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-500">
                    <MinusCircle className="w-3.5 h-3.5" />
                    {res.skipped ?? 0} Skipped
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-4 shrink-0 border-t sm:border-t-0 sm:border-l border-slate-200 pt-3 sm:pt-0 sm:pl-5">
                <div className="text-left sm:text-right">
                  <div className="text-[10px] font-bold uppercase text-slate-500">Score</div>
                  <div className="text-lg font-black text-slate-900">
                    {res.score ?? 0} / {res.totalMarks ?? 0}
                  </div>
                </div>
                <div className="bg-blue-50 border border-blue-200 px-3 py-2 text-center rounded-none">
                  <div className="text-[10px] font-bold uppercase text-[#1D4ED8]">Accuracy</div>
                  <div className="text-base font-black text-[#1D4ED8] flex items-center gap-1">
                    <Award className="w-3.5 h-3.5 text-[#F59E0B]" />
                    {res.accuracy ?? 0}%
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
