import React, { useEffect, useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  CheckCircle2,
  XCircle,
  Menu,
  X,
  RotateCcw,
  AlertTriangle,
} from 'lucide-react';

// Fallback demo questions (agar kisi test mein questions khali hon)
const FALLBACK_QUESTIONS = [
  {
    id: 'fallback-1',
    subject: 'General Intelligence',
    question: 'Choose the odd one out from the given alternatives.',
    questionHi: 'दिए गए विकल्पों में से विषम शब्द चुनिए।',
    options: ['Apple', 'Mango', 'Banana', 'Potato'],
    correctIndex: 3,
    solution: 'Potato is a vegetable, while the others are fruits.',
  },
];

// Har question ko safe format mein convert karta hai taaki kabhi crash na ho
function normalizeQuestions(test) {
  const rawList =
    (Array.isArray(test?.questionsBank) && test.questionsBank.length > 0 && test.questionsBank) ||
    (Array.isArray(test?.questions) && test.questions.length > 0 && test.questions) ||
    [];

  if (rawList.length === 0) return [];

  return rawList.map((item, idx) => {
    const rawOptions = Array.isArray(item?.options) && item.options.length > 0
      ? item.options
      : [
          item?.optionA ?? item?.a ?? 'Option A',
          item?.optionB ?? item?.b ?? 'Option B',
          item?.optionC ?? item?.c ?? 'Option C',
          item?.optionD ?? item?.d ?? 'Option D',
        ];

    const parsedCorrect =
      typeof item?.correctIndex === 'number'
        ? item.correctIndex
        : typeof item?.answerIndex === 'number'
          ? item.answerIndex
          : typeof item?.correct === 'number'
            ? item.correct
            : 0;

    return {
      id: item?.id ?? `q-${idx + 1}`,
      subject: item?.subject || item?.section || test?.subject || test?.examName || 'General',
      question: item?.question || item?.q || item?.text || `Question ${idx + 1}`,
      questionHi: item?.questionHi || item?.q_hi || item?.hindi || '',
      options: rawOptions.map((opt) => (typeof opt === 'string' ? opt : String(opt ?? ''))),
      correctIndex: Math.min(Math.max(parsedCorrect, 0), rawOptions.length - 1),
      solution: item?.solution || item?.explanation || '',
    };
  });
}

function formatTime(totalSeconds) {
  const safe = Math.max(0, Number(totalSeconds) || 0);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function CbtTestEngine({ test, onExit, onSubmit, onComplete }) {
  const questions = useMemo(() => {
    const normalized = normalizeQuestions(test);
    return normalized.length > 0 ? normalized : [];
  }, [test]);

  const durationMinutes = Number(test?.duration || test?.durationMinutes || 60);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [marked, setMarked] = useState({});
  const [visited, setVisited] = useState({ 0: true });
  const [timeLeft, setTimeLeft] = useState(durationMinutes * 60);
  const [language, setLanguage] = useState('en');
  const [showPalette, setShowPalette] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Test change hone par state reset
  useEffect(() => {
    setCurrentIndex(0);
    setAnswers({});
    setMarked({});
    setVisited({ 0: true });
    setTimeLeft(durationMinutes * 60);
    setSubmitted(false);
  }, [test?.id, durationMinutes]);

  // Countdown timer
  useEffect(() => {
    if (submitted || questions.length === 0) return;
    if (timeLeft <= 0) {
      handleFinalSubmit();
      return;
    }
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft, submitted, questions.length]);

  const safeIndex = Math.min(Math.max(currentIndex, 0), Math.max(questions.length - 1, 0));
  const currentQuestion = questions[safeIndex];

  const handleGoTo = (idx) => {
    if (idx < 0 || idx >= questions.length) return;
    setCurrentIndex(idx);
    setVisited((prev) => ({ ...prev, [idx]: true }));
    setShowPalette(false);
  };

  const handleSelectOption = (optIdx) => {
    if (!currentQuestion) return;
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optIdx,
    }));
  };

  const handleClearResponse = () => {
    if (!currentQuestion) return;
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[currentQuestion.id];
      return next;
    });
  };

  const handleToggleMark = () => {
    if (!currentQuestion) return;
    setMarked((prev) => ({
      ...prev,
      [currentQuestion.id]: !prev[currentQuestion.id],
    }));
  };

  const calculateResult = () => {
    let correct = 0;
    let wrong = 0;
    let skipped = 0;

    questions.forEach((q) => {
      const chosen = answers[q.id];
      if (chosen === undefined) {
        skipped += 1;
      } else if (chosen === q.correctIndex) {
        correct += 1;
      } else {
        wrong += 1;
      }
    });

    const marksPerQ = Number(test?.marksPerQuestion || 2);
    const negativeMarks = Number(test?.negativeMarks ?? 0.5);
    const score = Number((correct * marksPerQ - wrong * negativeMarks).toFixed(2));
    const totalMarks = questions.length * marksPerQ;
    const accuracy = correct + wrong > 0 ? Math.round((correct / (correct + wrong)) * 100) : 0;

    return {
      testId: test?.id,
      testTitle: test?.title || test?.name || 'Mock Test',
      totalQuestions: questions.length,
      correct,
      wrong,
      skipped,
      score,
      totalMarks,
      accuracy,
      timeTaken: durationMinutes * 60 - timeLeft,
      answers,
      questions,
    };
  };

  const handleFinalSubmit = () => {
    if (submitted) return;
    const result = calculateResult();
    setSubmitted(true);
    if (typeof onSubmit === 'function') onSubmit(result);
    if (typeof onComplete === 'function') onComplete(result);
  };

  // ✅ Empty questions guard (White screen crash se bachane ke liye)
  if (!currentQuestion || questions.length === 0) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white border border-slate-200 p-6 text-center shadow-sm">
          <div className="w-12 h-12 mx-auto mb-3 bg-amber-100 text-amber-600 flex items-center justify-center">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-bold text-slate-900">
            Is Mock Test mein Questions nahi mile
          </h2>
          <p className="text-sm text-slate-600 mt-2">
            Admin panel se is test ({test?.title || test?.name || 'Untitled'}) mein valid questions upload karke dobara try karein.
          </p>
          <button
            type="button"
            onClick={() => onExit && onExit()}
            className="mt-5 px-5 py-2.5 bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition"
          >
            Back to Tests
          </button>
        </div>
      </div>
    );
  }

  // Result view (agar parent component alag result screen nahi dikhata)
  if (submitted) {
    const res = calculateResult();
    return (
      <div className="min-h-screen bg-slate-50 p-4 md:p-8">
        <div className="max-w-2xl mx-auto bg-white border border-slate-200 p-6 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900">Test Submitted</h2>
          <p className="text-sm text-slate-600 mt-1">{res.testTitle}</p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">
            <div className="border border-slate-200 p-3 text-center">
              <div className="text-xs text-slate-500">Score</div>
              <div className="text-lg font-bold text-slate-900">
                {res.score} / {res.totalMarks}
              </div>
            </div>
            <div className="border border-emerald-200 bg-emerald-50 p-3 text-center">
              <div className="text-xs text-emerald-700 flex items-center justify-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Correct
              </div>
              <div className="text-lg font-bold text-emerald-700">{res.correct}</div>
            </div>
            <div className="border border-rose-200 bg-rose-50 p-3 text-center">
              <div className="text-xs text-rose-700 flex items-center justify-center gap-1">
                <XCircle className="w-3.5 h-3.5" /> Wrong
              </div>
              <div className="text-lg font-bold text-rose-700">{res.wrong}</div>
            </div>
            <div className="border border-slate-200 p-3 text-center">
              <div className="text-xs text-slate-500">Accuracy</div>
              <div className="text-lg font-bold text-slate-900">{res.accuracy}%</div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onExit && onExit()}
              className="px-5 py-2.5 bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800"
            >
              Back to Exams
            </button>
          </div>
        </div>
      </div>
    );
  }

  const selectedOption = answers[currentQuestion.id];
  const isMarked = !!marked[currentQuestion.id];
  const answeredCount = Object.keys(answers).length;
  const markedCount = Object.values(marked).filter(Boolean).length;

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      {/* Top Bar */}
      <header className="bg-slate-900 text-white px-4 py-3 flex items-center justify-between gap-3 sticky top-0 z-30">
        <div className="min-w-0">
          <h1 className="text-sm sm:text-base font-bold truncate">
            {test?.title || test?.name || 'Pariksha Path CBT Mock Test'}
          </h1>
          <p className="text-xs text-slate-300 truncate">
            {currentQuestion?.subject || test?.subject || 'General'} • Q {safeIndex + 1} / {questions.length}
          </p>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div className="flex items-center gap-1.5 bg-slate-800 px-3 py-1.5 text-xs sm:text-sm font-mono font-semibold border border-slate-700">
            <Clock className="w-4 h-4 text-amber-400" />
            <span>{formatTime(timeLeft)}</span>
          </div>

          <button
            type="button"
            onClick={() => setLanguage((prev) => (prev === 'en' ? 'hi' : 'en'))}
            className="hidden sm:inline-flex px-2.5 py-1.5 text-xs font-semibold border border-slate-600 hover:bg-slate-800"
          >
            {language === 'en' ? 'हिन्दी' : 'EN'}
          </button>

          <button
            type="button"
            onClick={() => setShowPalette((prev) => !prev)}
            className="lg:hidden p-1.5 border border-slate-600 hover:bg-slate-800"
            aria-label="Toggle question palette"
          >
            {showPalette ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <button
            type="button"
            onClick={handleFinalSubmit}
            className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-xs sm:text-sm font-semibold"
          >
            Submit
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex relative">
        {/* Question Area */}
        <main className="flex-1 p-4 sm:p-6 flex flex-col max-w-4xl mx-auto w-full">
          <div className="bg-white border border-slate-200 p-4 sm:p-6 shadow-sm flex-1 flex flex-col">
            <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-slate-200">
              <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 bg-indigo-50 text-indigo-700 border border-indigo-200">
                {currentQuestion?.subject || 'General'}
              </span>
              <span className="text-xs text-slate-500 font-medium">
                Question {safeIndex + 1} of {questions.length}
              </span>
            </div>

            <div className="text-base sm:text-lg font-medium text-slate-900 leading-relaxed whitespace-pre-line">
              {language === 'hi' && currentQuestion.questionHi
                ? currentQuestion.questionHi
                : currentQuestion.question}
            </div>

            {/* Options */}
            <div className="mt-6 space-y-3">
              {currentQuestion.options.map((opt, idx) => {
                const isSelected = selectedOption === idx;
                const letter = String.fromCharCode(65 + idx);
                return (
                  <button
                    key={`${currentQuestion.id}-opt-${idx}`}
                    type="button"
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full text-left p-3.5 border transition flex items-start gap-3 ${
                      isSelected
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-900'
                        : 'border-slate-200 hover:border-slate-400 bg-white text-slate-800'
                    }`}
                  >
                    <span
                      className={`w-6 h-6 shrink-0 flex items-center justify-center text-xs font-bold border ${
                        isSelected
                          ? 'bg-indigo-600 text-white border-indigo-600'
                          : 'bg-slate-100 text-slate-700 border-slate-300'
                      }`}
                    >
                      {letter}
                    </span>
                    <span className="text-sm sm:text-base">{opt}</span>
                  </button>
                );
              })}
            </div>

            {/* Bottom Controls */}
            <div className="mt-auto pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleToggleMark}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-semibold border ${
                    isMarked
                      ? 'bg-purple-600 text-white border-purple-600'
                      : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <Flag className="w-4 h-4" />
                  {isMarked ? 'Marked' : 'Mark Review'}
                </button>

                <button
                  type="button"
                  onClick={handleClearResponse}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-semibold border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                >
                  <RotateCcw className="w-4 h-4" />
                  Clear
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleGoTo(safeIndex - 1)}
                  disabled={safeIndex === 0}
                  className="inline-flex items-center gap-1 px-3 py-2 text-xs sm:text-sm font-semibold border border-slate-300 bg-white text-slate-700 disabled:opacity-40"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Prev
                </button>

                {safeIndex < questions.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => handleGoTo(safeIndex + 1)}
                    className="inline-flex items-center gap-1 px-4 py-2 text-xs sm:text-sm font-semibold bg-indigo-600 text-white hover:bg-indigo-700"
                  >
                    Next
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleFinalSubmit}
                    className="inline-flex items-center gap-1 px-4 py-2 text-xs sm:text-sm font-semibold bg-emerald-600 text-white hover:bg-emerald-700"
                  >
                    Finish Test
                  </button>
                )}
              </div>
            </div>
          </div>
        </main>

        {/* Question Palette Sidebar */}
        <aside
          className={`${
            showPalette ? 'fixed inset-y-0 right-0 z-40 flex' : 'hidden'
          } lg:flex flex-col w-72 bg-white border-l border-slate-200 p-4 shadow-lg lg:shadow-none`}
        >
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-slate-900">Question Palette</h3>
            <button
              type="button"
              onClick={() => setShowPalette(false)}
              className="lg:hidden p-1 text-slate-500 hover:text-slate-900"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 mb-4">
            <div>Answered: <strong>{answeredCount}</strong></div>
            <div>Marked: <strong>{markedCount}</strong></div>
          </div>

          <div className="grid grid-cols-5 gap-2 overflow-y-auto flex-1 content-start">
            {questions.map((q, idx) => {
              const isCurrent = idx === safeIndex;
              const isAns = answers[q.id] !== undefined;
              const isMrk = !!marked[q.id];
              const isVis = !!visited[idx];

              let style = 'bg-slate-100 text-slate-700 border-slate-300';
              if (isMrk) style = 'bg-purple-600 text-white border-purple-600';
              else if (isAns) style = 'bg-emerald-600 text-white border-emerald-600';
              else if (isVis) style = 'bg-amber-100 text-amber-800 border-amber-300';

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => handleGoTo(idx)}
                  className={`h-9 text-xs font-bold border transition ${style} ${
                    isCurrent ? 'ring-2 ring-indigo-600 ring-offset-1' : ''
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => onExit && onExit()}
            className="mt-4 w-full py-2 text-xs font-semibold border border-slate-300 text-slate-700 hover:bg-slate-50"
          >
            Exit Test
          </button>
        </aside>
      </div>
    </div>
  );
}
