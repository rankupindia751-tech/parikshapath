import React, { useState, useEffect } from 'react';
import { Clock, ChevronLeft, ChevronRight, CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import { SAMPLE_QUESTIONS } from '../../data/examsData';

export default function CbtTestEngine({ exam, onExit }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(600); // 10 min

  useEffect(() => {
    if (submitted) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setSubmitted(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [submitted]);

  const formatTime = (sec) => {
    const m = Math.floor(sec / 60).toString().padStart(2, '0');
    const s = (sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const q = SAMPLE_QUESTIONS[currentIdx];

  const handleSelect = (optIdx) => {
    setAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
  };

  const score = SAMPLE_QUESTIONS.reduce((acc, item) => {
    if (answers[item.id] === undefined) return acc;
    return answers[item.id] === item.correct ? acc + 2 : acc - 0.5;
  }, 0);

  const correctCount = SAMPLE_QUESTIONS.filter((item) => answers[item.id] === item.correct).length;
  const wrongCount = SAMPLE_QUESTIONS.filter(
    (item) => answers[item.id] !== undefined && answers[item.id] !== item.correct
  ).length;

  if (submitted) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="bg-white border border-slate-200 p-6 sm:p-8">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
            Test Completed
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            {exam?.name || 'SSC Mock Test'} — Result Summary
          </h2>

          <div className="grid grid-cols-3 gap-3 mt-6">
            <div className="bg-indigo-50 border border-indigo-200 p-4 text-center">
              <p className="text-xs font-semibold text-indigo-700">Score</p>
              <p className="text-2xl font-extrabold text-indigo-900 mt-1">
                {score} / {SAMPLE_QUESTIONS.length * 2}
              </p>
            </div>
            <div className="bg-emerald-50 border border-emerald-200 p-4 text-center">
              <p className="text-xs font-semibold text-emerald-700">Correct</p>
              <p className="text-2xl font-extrabold text-emerald-900 mt-1">{correctCount}</p>
            </div>
            <div className="bg-rose-50 border border-rose-200 p-4 text-center">
              <p className="text-xs font-semibold text-rose-700">Wrong</p>
              <p className="text-2xl font-extrabold text-rose-900 mt-1">{wrongCount}</p>
            </div>
          </div>

          <div className="mt-8 space-y-3">
            {SAMPLE_QUESTIONS.map((item, idx) => {
              const userAns = answers[item.id];
              const isCorrect = userAns === item.correct;
              return (
                <div key={item.id} className="border border-slate-200 p-4 bg-slate-50">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-semibold text-slate-900 text-sm sm:text-base">
                      Q{idx + 1}. {item.question}
                    </p>
                    {isCorrect ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    ) : (
                      <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                    )}
                  </div>
                  <p className="text-xs text-slate-600 mt-2">
                    Your Answer:{' '}
                    <span className="font-bold">
                      {userAns !== undefined ? item.options[userAns] : 'Not Attempted'}
                    </span>{' '}
                    | Correct Answer:{' '}
                    <span className="font-bold text-emerald-700">{item.options[item.correct]}</span>
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={() => {
                setAnswers({});
                setCurrentIdx(0);
                setSecondsLeft(600);
                setSubmitted(false);
              }}
              className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-5 py-2.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" /> Re-attempt
            </button>
            <button
              onClick={onExit}
              className="border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 font-bold px-5 py-2.5 cursor-pointer"
            >
              Back to Exams
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      {/* Top CBT Bar */}
      <div className="bg-slate-900 text-white px-4 py-3 flex items-center justify-between gap-3">
        <div>
          <h2 className="font-bold text-base sm:text-lg leading-tight">
            {exam?.name || 'SSC Mock Test'}
          </h2>
          <p className="text-xs text-slate-300">{q.subject}</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 bg-slate-800 px-3 py-1.5 text-sm font-mono font-bold text-amber-400">
            <Clock className="w-4 h-4" />
            {formatTime(secondsLeft)}
          </div>
          <button
            onClick={() => setSubmitted(true)}
            className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-bold px-4 py-1.5 cursor-pointer"
          >
            Submit
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 mt-4">
        {/* Question Box */}
        <div className="lg:col-span-3 bg-white border border-slate-200 p-5 sm:p-7 flex flex-col justify-between min-h-[380px]">
          <div>
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-5">
              <span className="text-sm font-extrabold text-slate-900">
                Question {currentIdx + 1} of {SAMPLE_QUESTIONS.length}
              </span>
              <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-1 border border-emerald-200">
                +2.0 / -0.5 Marks
              </span>
            </div>

            <p className="text-base sm:text-lg font-bold text-slate-900 leading-relaxed mb-6">
              {q.question}
            </p>

            <div className="space-y-3">
              {q.options.map((opt, idx) => {
                const selected = answers[q.id] === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => handleSelect(idx)}
                    className={`w-full text-left px-4 py-3.5 border text-sm sm:text-base font-medium flex items-center gap-3 cursor-pointer transition-colors ${
                      selected
                        ? 'bg-indigo-50 border-indigo-600 text-indigo-900 font-bold'
                        : 'bg-white border-slate-200 hover:border-slate-400 text-slate-800'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 flex items-center justify-center text-xs font-bold border shrink-0 ${
                        selected
                          ? 'bg-indigo-600 border-indigo-600 text-white'
                          : 'bg-slate-100 border-slate-300 text-slate-700'
                      }`}
                    >
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between pt-6 mt-6 border-t border-slate-200">
            <button
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1 border border-slate-300 px-4 py-2 text-sm font-bold text-slate-700 disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" /> Previous
            </button>

            <button
              onClick={() => {
                if (currentIdx < SAMPLE_QUESTIONS.length - 1) {
                  setCurrentIdx((i) => i + 1);
                } else {
                  setSubmitted(true);
                }
              }}
              className="inline-flex items-center gap-1 bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 text-sm font-bold cursor-pointer"
            >
              {currentIdx === SAMPLE_QUESTIONS.length - 1 ? 'Finish Test' : 'Save & Next'}{' '}
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Question Palette */}
        <div className="bg-white border border-slate-200 p-4 h-fit">
          <h3 className="font-bold text-sm text-slate-900 mb-3">Question Palette</h3>
          <div className="grid grid-cols-5 lg:grid-cols-4 gap-2">
            {SAMPLE_QUESTIONS.map((item, idx) => {
              const isAnswered = answers[item.id] !== undefined;
              const isCurrent = idx === currentIdx;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentIdx(idx)}
                  className={`h-10 text-sm font-bold border cursor-pointer ${
                    isCurrent
                      ? 'border-slate-900 ring-2 ring-slate-900'
                      : 'border-slate-200'
                  } ${
                    isAnswered
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
          <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 bg-emerald-600 inline-block" /> Answered
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 bg-slate-200 inline-block" /> Not Visited
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
