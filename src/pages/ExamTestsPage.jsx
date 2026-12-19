import React, { useMemo } from 'react';
import {
  ArrowLeft,
  Clock,
  FileText,
  HelpCircle,
  Play,
  Award,
  Layers,
} from 'lucide-react';

const KEY_TESTS = 'pariksha_path_admin_tests';

const SSC_EXAMS = [
  { id: 'cgl', name: 'SSC CGL', shortName: 'CGL' },
  { id: 'chsl', name: 'SSC CHSL', shortName: 'CHSL' },
  { id: 'mts', name: 'SSC MTS', shortName: 'MTS' },
  { id: 'gd', name: 'SSC GD Constable', shortName: 'GD' },
  { id: 'cpo', name: 'SSC CPO', shortName: 'CPO' },
  { id: 'je', name: 'SSC JE', shortName: 'JE' },
  { id: 'steno', name: 'SSC Stenographer', shortName: 'Steno' },
  { id: 'selection-post', name: 'Selection Post', shortName: 'Selection Post' },
  { id: 'jht', name: 'SSC JHT', shortName: 'JHT' },
];

function getAdminTests() {
  try {
    const raw = localStorage.getItem(KEY_TESTS);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function ExamTestsPage({
  exam = null,
  selectedExam = null,
  searchQuery = '',
  onBack,
  onStartTest,
  onSelectExam,
}) {
  const activeExam = selectedExam || exam;

  const mockTests = useMemo(() => {
    const all = getAdminTests();
    if (!activeExam) return all;
    const targetId = (activeExam.id || '').toLowerCase();
    return all.filter((t) => (t.examId || '').toLowerCase() === targetId);
  }, [activeExam]);

  const filteredTests = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return mockTests;
    return mockTests.filter(
      (t) =>
        (t.title || '').toLowerCase().includes(q) ||
        (t.examName || '').toLowerCase().includes(q)
    );
  }, [mockTests, searchQuery]);

  const handleLaunchTest = (test) => {
    if (typeof onStartTest === 'function') {
      onStartTest({
        ...test,
        questions: test.questionsBank || test.questions || [],
      });
    }
  };

  return (
    <section className="max-w-6xl mx-auto px-3 sm:px-6 py-6 sm:py-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-slate-200">
        <div>
          <button
            type="button"
            onClick={() => onBack && onBack()}
            className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#1D4ED8] hover:underline mb-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>

          <h1 className="text-xl sm:text-2xl font-black text-slate-900">
            {activeExam ? activeExam.name : 'All Uploaded Mock Tests'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
            Admin Panel se uploaded mock tests — apna test select karke Start Test dabayein.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#0F172A] text-white text-xs font-extrabold uppercase tracking-wider rounded-none">
          <Layers className="w-4 h-4 text-[#F59E0B]" />
          <span>{filteredTests.length} Available Tests</span>
        </div>
      </div>

      {/* Category Switcher Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-5">
        {SSC_EXAMS.map((item) => {
          const isSelected = activeExam?.id === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectExam && onSelectExam(item)}
              className={`px-3.5 py-2 text-xs font-extrabold uppercase tracking-wider whitespace-nowrap border rounded-none transition ${
                isSelected
                  ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]'
                  : 'bg-white text-slate-700 border-slate-300 hover:border-[#1D4ED8]'
              }`}
            >
              {item.shortName}
            </button>
          );
        })}
      </div>

      {/* Mock Tests List */}
      {filteredTests.length === 0 ? (
        <div className="bg-white border border-slate-200 p-8 text-center rounded-none">
          <FileText className="w-8 h-8 text-slate-400 mx-auto mb-2" />
          <p className="text-sm font-semibold text-slate-700">
            Is category mein abhi koi mock test upload nahi hua hai.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredTests.map((test, index) => {
            const qList = test.questionsBank || test.questions || [];
            const questionsCount = Array.isArray(qList) ? qList.length : 0;
            const posMarks = Number(test.posMarks ?? 2);
            const negMarks = Number(test.negMarks ?? 0.5);
            const totalMarks = questionsCount * posMarks;
            const durationText = test.duration || '60 Min';

            return (
              <div
                key={test.id || `${test.title}-${index}`}
                className="bg-white border border-slate-200 hover:border-[#1D4ED8] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-none transition shadow-sm"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span
                      className={`px-2 py-0.5 text-[10px] font-black uppercase tracking-wider border rounded-none ${
                        test.isFree === false
                          ? 'bg-amber-50 text-amber-800 border-amber-300'
                          : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      }`}
                    >
                      {test.isFree === false ? 'PAID' : 'FREE'}
                    </span>
                    <span className="px-2 py-0.5 bg-slate-100 text-slate-700 text-[10px] font-bold uppercase tracking-wider rounded-none">
                      {test.examName || activeExam?.name || 'SSC'}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
                    {test.title}
                  </h3>

                  <div className="flex flex-wrap items-center gap-4 mt-2.5 text-xs font-semibold text-slate-600">
                    <span className="inline-flex items-center gap-1">
                      <HelpCircle className="w-3.5 h-3.5 text-[#1D4ED8]" />
                      {questionsCount} MCQs
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#F59E0B]" />
                      {durationText}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Award className="w-3.5 h-3.5 text-emerald-600" />
                      {totalMarks} Marks (+{posMarks} / -{negMarks})
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleLaunchTest(test)}
                  className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-extrabold uppercase tracking-wider rounded-none transition"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Start Test</span>
                </button>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
