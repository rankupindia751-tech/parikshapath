import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Clock,
  ChevronLeft,
  ChevronRight,
  Flag,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Award,
  ArrowLeft,
  RotateCcw,
} from 'lucide-react';

function parseDurationSeconds(test) {
  if (!test) return 60 * 60;

  if (typeof test.durationMinutes === 'number' && test.durationMinutes > 0) {
    return Math.round(test.durationMinutes * 60);
  }
  if (typeof test.duration === 'number' && test.duration > 0) {
    return Math.round(test.duration * 60);
  }
  if (typeof test.duration === 'string') {
    const match = test.duration.match(/(\d+(\.\d+)?)/);
    if (match) {
      const mins = parseFloat(match[1]);
      if (mins > 0) return Math.round(mins * 60);
    }
  }
  return 60 * 60; // Safe default: 60 minutes
}

function formatTime(totalSeconds) {
  const safe = Math.max(0, Math.floor(totalSeconds || 0));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function CbtTestEngine({ test, onExit, onComplete }) {
  const questions = useMemo(() => {
    const raw = test?.questionsBank || test?.questions || [];
    return Array.isArray(raw) ? raw : [];
  }, [test]);

  const initialSeconds = useMemo(() => parseDurationSeconds(test), [test]);
  const posMarks = Number(test?.posMarks ?? 2);
  const negMarks = Number(test?.negMarks ?? 0.5);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [marked, setMarked] = useState({});
  const [timeLeft, setTimeLeft] = useState(initialSeconds);
  const [submitted, setSubmitted] = useState(false);
  const [showHindi, setShowHindi] = useState(false);

  const timerReadyRef = useRef(false);

  // Sync timer when test changes
  useEffect(() => {
    setTimeLeft(initialSeconds);
    setSubmitted(false);
    setCurrentIndex(0);
    setAnswers({});
    setMarked({});
    timerReadyRef.current = true;
  }, [initialSeconds, test?.id]);

  // Countdown timer
  useEffect(() => {
    if (submitted || questions.length === 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [submitted, questions.length]);

  const calculateResult = () => {
    let correct = 0;
    let wrong = 0;
    let skipped = 0;

    questions.forEach((q, idx) => {
      const selected = answers[idx];
      if (selected === undefined || selected === null) {
        skipped += 1;
      } else if (Number(selected) === Number(q.correctIndex ?? q.answer ?? 0)) {
        correct += 1;
      } else {
        wrong += 1;
      }
    });

    const totalMarks = questions.length * posMarks;
    const score = Number((correct * posMarks - wrong * negMarks).toFixed(2));
    const attempted = correct + wrong;
    const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;

    return {
      testId: test?.id || 'ssc-test',
      testTitle: test?.title || 'SSC CBT Mock Test',
      totalQuestions: questions.length,
      correct,
      wrong,
      skipped,
      score,
      totalMarks,
      accuracy,
    };
  };

  const handleSubmit = () => {
    if (submitted) return;
    setSubmitted(true);
    const result = calculateResult();
    if (typeof onComplete === 'function') onComplete(result);
  };

  // Auto-submit ONLY when timer genuinely counts down to 0
  useEffect(() => {
    if (
      timerReadyRef.current &&
      !submitted &&
      questions.length > 0 &&
      initialSeconds > 0 &&
      timeLeft === 0
    ) {
      handleSubmit();
    }
  }, [timeLeft, submitted, questions.length, initialSeconds]);

  if (questions.length === 0) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center p-4">
        <div className="bg-white border-2 border-slate-900 p-8 max-w-md w-full text-center rounded-none">
          <AlertTriangle className="w-10 h-10 text-amber-500 mx-auto mb-3" />
          <h2 className="text-lg font-black text-slate-900">Is Mock Test mein Questions nahi hain</h2>
          <p className="text-xs text-slate-600 mt-1">
            Admin Panel mein jaakar is test mein MCQs add ya bulk upload karein.
          </p>
          <button
            type="button"
            onClick={() => onExit && onExit()}
            className="mt-5 px-5 py-2.5 bg-[#1D4ED8] text-white text-xs font-extrabold uppercase tracking-wider rounded-none"
          >
            Back to Tests
          </button>
        </div>
      </div>
    );
  }

  if (submitted) {
    const res = calculateResult();
    return (
      <div className="min-h-screen bg-[#F8FAFC] py-8 px-3 sm:px-6">
        <div className="max-w-3xl mx-auto bg-white border-2 border-slate-900 p-6 sm:p-8 rounded-none shadow-lg">
          <div className="flex items-center justify-between border-b border-slate-200 pb-4 mb-6">
            <div>
              <p className="text-[11px] font-black uppercase tracking-widest text-[#1D4ED8]">
                Test Submitted
              </p>
              <h1 className="text-xl sm:text-2xl font-black text-slate-900 mt-0.5">
                {res.testTitle}
              </h1>
            </div>
            <Award className="w-10 h-10 text-[#F59E0B] shrink-0" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            <div className="bg-slate-900 text-white p-4 text-center rounded-none">
              <div className="text-[10px] font-bold uppercase text-slate-300">Score</div>
              <div className="text-xl font-black mt-1">
                {res.score} / {res.totalMarks}
              </div>
            </div>
            <div className="bg-emerald-50 border border-emerald-200 p-4 text-center rounded-none">
              <div className="text-[10px] font-bold uppercase text-emerald-700">Correct</div>
              <div className="text-xl font-black text-emerald-800 mt-1">{res.correct}</div>
            </div>
            <div className="bg-rose-50 border border-rose-200 p-4 text-center rounded-none">
              <div className="text-[10px] font-bold uppercase text-rose-700">Wrong</div>
              <div className="text-xl font-black text-rose-800 mt-1">{res.wrong}</div>
            </div>
            <div className="bg-blue-50 border border-blue-200 p-4 text-center rounded-none">
              <div className="text-[10px] font-bold uppercase text-blue-700">Accuracy</div>
              <div className="text-xl font-black text-[#1D4ED8] mt-1">{res.accuracy}%</div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200">
            <button
              type="button"
              onClick={() => onExit && onExit()}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold uppercase tracking-wider rounded-none"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Tests
            </button>
            <button
              type="button"
              onClick={() => {
                setAnswers({});
                setMarked({});
                setCurrentIndex(0);
                setTimeLeft(initialSeconds);
                setSubmitted(false);
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-extrabold uppercase tracking-wider rounded-none"
            >
              <RotateCcw className="w-4 h-4" />
              Re-Attempt Test
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentQ = questions[currentIndex];
  const options = Array.isArray(currentQ?.options) ? currentQ.options : [];
  const selectedOpt = answers[currentIndex];
  const isMarked = Boolean(marked[currentIndex]);
  const isLowTime = timeLeft <= 300;

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col">
      {/* Top CBT Header */}
      <header className="bg-[#0F172A] text-white border-b-2 border-[#1D4ED8] sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h1 className="text-sm sm:text-base font-black truncate">
              {test?.title || 'SSC CBT Mock Test'}
            </h1>
            <p className="text-[10px] sm:text-xs text-slate-300">
              Q {currentIndex + 1} of {questions.length} • +{posMarks} / -{negMarks}
            </p>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setShowHindi((h) => !h)}
              className="px-2.5 py-1.5 border border-slate-600 text-[10px] sm:text-xs font-bold uppercase rounded-none hover:border-white"
            >
              {showHindi ? 'EN' : 'HI / EN'}
            </button>

            <div
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-sm sm:text-base font-black rounded-none border ${
                isLowTime
                  ? 'bg-rose-600 border-rose-400 text-white'
                  : 'bg-slate-800 border-slate-600 text-[#F59E0B]'
              }`}
            >
              <Clock className="w-4 h-4" />
              <span>{formatTime(timeLeft)}</span>
            </div>

            <button
              type="button"
              onClick={handleSubmit}
              className="hidden sm:inline-flex px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black uppercase tracking-wider rounded-none"
            >
              Submit
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Question Area */}
        <section className="lg:col-span-8 bg-white border border-slate-200 p-4 sm:p-6 flex flex-col justify-between rounded-none shadow-sm">
          <div>
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-4">
              <span className="text-xs font-black uppercase tracking-wider text-[#1D4ED8]">
                Question {currentIndex + 1}
              </span>
              <button
                type="button"
                onClick={() =>
                  setMarked((prev) => ({ ...prev, [currentIndex]: !prev[currentIndex] }))
                }
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-bold border rounded-none ${
                  isMarked
                    ? 'bg-amber-50 border-amber-400 text-amber-800'
                    : 'bg-white border-slate-300 text-slate-600'
                }`}
              >
                <Flag className="w-3.5 h-3.5" />
                {isMarked ? 'Marked' : 'Mark for Review'}
              </button>
            </div>

            <p className="text-sm sm:text-base font-bold text-slate-900 leading-relaxed">
              {currentQ?.question || currentQ?.q || 'Question text missing'}
            </p>

            {showHindi && currentQ?.questionHi && (
              <p className="text-sm sm:text-base font-semibold text-slate-700 mt-2.5 pt-2.5 border-t border-slate-100 leading-relaxed">
                {currentQ.questionHi}
              </p>
            )}

            <div className="space-y-2.5 mt-5">
              {options.map((opt, idx) => {
                const isSelected = selectedOpt === idx;
                const letter = ['A', 'B', 'C', 'D'][idx] || idx + 1;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setAnswers((prev) => ({ ...prev, [currentIndex]: idx }))}
                    className={`w-full text-left flex items-center gap-3 p-3.5 border transition rounded-none ${
                      isSelected
                        ? 'bg-blue-50 border-[#1D4ED8] text-slate-900'
                        : 'bg-white border-slate-300 hover:border-slate-500 text-slate-800'
                    }`}
                  >
                    <span
                      className={`w-7 h-7 shrink-0 flex items-center justify-center text-xs font-black border rounded-none ${
                        isSelected
                          ? 'bg-[#1D4ED8] border-[#1D4ED8] text-white'
                          : 'bg-slate-100 border-slate-300 text-slate-700'
                      }`}
                    >
                      {letter}
                    </span>
                    <span className="text-sm font-medium">{opt}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bottom Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-5 mt-6 border-t border-slate-200">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentIndex === 0}
                onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1 px-3.5 py-2 border border-slate-300 text-xs font-bold text-slate-700 disabled:opacity-40 rounded-none"
              >
                <ChevronLeft className="w-4 h-4" />
                Prev
              </button>
              <button
                type="button"
                onClick={() =>
                  setAnswers((prev) => {
                    const copy = { ...prev };
                    delete copy[currentIndex];
                    return copy;
                  })
                }
                className="px-3.5 py-2 border border-slate-300 text-xs font-bold text-slate-600 hover:bg-slate-50 rounded-none"
              >
                Clear
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (currentIndex < questions.length - 1) {
                    setCurrentIndex((i) => i + 1);
                  } else {
                    handleSubmit();
                  }
                }}
                className="inline-flex items-center gap-1 px-5 py-2 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-extrabold uppercase tracking-wider rounded-none"
              >
                <span>{currentIndex < questions.length - 1 ? 'Save & Next' : 'Finish Test'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </section>

        {/* Right Question Palette */}
        <aside className="lg:col-span-4 bg-white border border-slate-200 p-4 rounded-none shadow-sm h-fit">
          <h2 className="text-xs font-black uppercase tracking-wider text-slate-800 mb-3">
            Question Palette
          </h2>
          <div className="grid grid-cols-6 sm:grid-cols-8 lg:grid-cols-5 gap-2">
            {questions.map((_, idx) => {
              const answered = answers[idx] !== undefined;
              const active = idx === currentIndex;
              const mark = marked[idx];

              let cls = 'bg-slate-100 text-slate-700 border-slate-300';
              if (mark) cls = 'bg-amber-400 text-slate-900 border-amber-500';
              else if (answered) cls = 'bg-emerald-600 text-white border-emerald-700';

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-9 text-xs font-extrabold border rounded-none ${cls} ${
                    active ? 'ring-2 ring-[#1D4ED8] ring-offset-1' : ''
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="mt-5 pt-4 border-t border-slate-200 space-y-2 text-xs text-slate-600">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Answered
              </span>
              <strong>{Object.keys(answers).length}</strong>
            </div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5">
                <XCircle className="w-3.5 h-3.5 text-slate-400" /> Unanswered
              </span>
              <strong>{questions.length - Object.keys(answers).length}</strong>
            </div>
          </div>

          <button
            type="button"
            onClick={handleSubmit}
            className="w-full mt-5 py-3 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black uppercase tracking-wider rounded-none"
          >
            Submit Final Test
          </button>
        </aside>
      </main>
    </div>
  );
}
