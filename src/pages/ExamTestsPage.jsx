import React, { useMemo } from 'react';
import { ArrowLeft, Clock, FileText, Lock, Play, Inbox } from 'lucide-react';

function readAdminTests() {
  try {
    const raw = JSON.parse(localStorage.getItem('pariksha_path_admin_tests') || '[]');
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

export default function ExamTestsPage({
  exam,
  onBack,
  onStartTest,
  onUnlock,
}) {
  const examId = String(exam?.id || '').toLowerCase();

  const tests = useMemo(() => {
    const all = readAdminTests();
    if (!examId) return all;
    return all.filter((t) => String(t.examId || '').toLowerCase() === examId);
  }, [examId]);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-slate-900 pb-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 border-2 border-slate-900 bg-white hover:bg-slate-100 px-3.5 py-2 text-xs font-black uppercase cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
          <div>
            <p className="text-[11px] font-black uppercase tracking-widest text-indigo-600">
              CBT Mock Series
            </p>
            <h1 className="text-2xl font-black text-slate-900">
              {exam?.name || 'Exam'} Mock Tests ({tests.length})
            </h1>
          </div>
        </div>
      </div>

      {tests.length === 0 ? (
        <div className="bg-white border-2 border-slate-900 p-10 sm:p-14 text-center space-y-3">
          <div className="w-14 h-14 bg-slate-100 border border-slate-300 text-slate-500 flex items-center justify-center mx-auto">
            <Inbox className="w-7 h-7" />
          </div>
          <h2 className="text-xl font-black text-slate-900">
            0 Mock Tests Available
          </h2>
          <p className="text-sm text-slate-600 max-w-md mx-auto">
            {exam?.name || 'Is exam'} ke liye abhi koi mock test upload nahi hua hai. Admin Panel se test upload karte hi yahan show ho jayega.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <a
              href="/admin.html"
              className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-black uppercase tracking-wider px-5 py-3"
            >
              Upload in Admin Panel
            </a>
            <button
              type="button"
              onClick={onBack}
              className="border-2 border-slate-900 px-5 py-3 text-xs font-black uppercase tracking-wider cursor-pointer"
            >
              Back to Exams
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {tests.map((test) => {
            const qCount = Array.isArray(test.questionsBank)
              ? test.questionsBank.length
              : test.questions || 0;

            return (
              <div
                key={test.id}
                className="bg-white border-2 border-slate-900 p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-black uppercase tracking-widest bg-slate-900 text-white px-2.5 py-0.5">
                      {test.examName || (test.examId || '').toUpperCase()}
                    </span>
                    <span
                      className={`text-[10px] font-black uppercase px-2.5 py-0.5 border ${
                        test.isFree
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                          : 'bg-amber-50 text-amber-800 border-amber-300'
                      }`}
                    >
                      {test.isFree ? 'FREE' : 'PAID'}
                    </span>
                  </div>

                  <h3 className="text-lg font-black text-slate-900">
                    {test.title}
                  </h3>

                  <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-slate-600 pt-1">
                    <span className="inline-flex items-center gap-1">
                      <FileText className="w-3.5 h-3.5 text-indigo-600" />
                      {qCount} Questions
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-emerald-600" />
                      {test.duration || '60 Min'}
                    </span>
                    <span>
                      +{test.posMarks ?? 2} / -{test.negMarks ?? 0.5}
                    </span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200 flex items-center justify-end">
                  {test.isFree ? (
                    <button
                      type="button"
                      onClick={() => onStartTest?.({ ...exam, activeTest: test })}
                      className="inline-flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-black uppercase tracking-wider px-5 py-2.5 cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5" />
                      Start Test
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onUnlock?.()}
                      className="inline-flex items-center gap-1.5 bg-amber-400 hover:bg-amber-500 text-slate-950 text-xs font-black uppercase tracking-wider px-5 py-2.5 cursor-pointer"
                    >
                      <Lock className="w-3.5 h-3.5" />
                      Unlock Pass
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
