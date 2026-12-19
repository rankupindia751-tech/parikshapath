import React, { useState } from 'react';
import {
  Check,
  X,
  Zap,
  ShieldCheck,
  QrCode,
  ArrowRight,
  Clock,
  Award,
} from 'lucide-react';

const PLANS = [
  {
    id: 'free',
    name: 'Free Plan',
    duration: '1 Year',
    price: 0,
    originalPrice: null,
    badge: 'Free',
    highlight: false,
    description: 'Try selected free mock tests and explore the CBT interface.',
    features: [
      { label: 'Free Mock Tests in every SSC exam', included: true },
      { label: 'Exact TCS-Style CBT Interface', included: true },
      { label: 'Instant Scorecard & Negative Marking', included: true },
      { label: 'Paid Full-Length Mock Tests', included: false },
      { label: 'Previous Year Solved Papers (PYQs)', included: false },
      { label: 'Unlimited Re-attempts', included: false },
    ],
  },
  {
    id: 'starter49',
    name: 'Starter Pass',
    duration: '1 Year',
    price: 49,
    originalPrice: 149,
    badge: 'Budget',
    highlight: false,
    description: 'Great for daily practice on selected SSC mock tests.',
    features: [
      { label: 'All Free Mock Tests', included: true },
      { label: '50+ Paid Topic & Mini Mocks', included: true },
      { label: 'Bilingual (English + Hindi) Questions', included: true },
      { label: 'Instant Scorecard & Solutions', included: true },
      { label: 'All 280+ Full-Length Mock Tests', included: false },
      { label: 'Unlimited Re-attempts', included: false },
    ],
  },
  {
    id: 'plus199',
    name: 'SSC Plus Pass',
    duration: '1 Year',
    price: 199,
    originalPrice: 499,
    badge: 'Popular',
    highlight: true,
    description: 'Best balance for CGL, CHSL, MTS & GD aspirants.',
    features: [
      { label: 'All Free + 150+ Paid Mock Tests', included: true },
      { label: 'Exact TCS-Style CBT Interface', included: true },
      { label: 'Bilingual (English + Hindi) Questions', included: true },
      { label: 'Detailed Solutions & Accuracy Report', included: true },
      { label: 'Selected Previous Year Papers (PYQs)', included: true },
      { label: 'Unlimited Re-attempts', included: false },
    ],
  },
  {
    id: 'pro399',
    name: 'Pass Pro Max',
    duration: '1 Year',
    price: 399,
    originalPrice: 999,
    badge: 'Best Value',
    highlight: false,
    description: 'Complete access to every single free and paid test for 1 year.',
    features: [
      { label: 'All 280+ Free & Paid Full Mocks', included: true },
      { label: 'Exact TCS-Style CBT Interface', included: true },
      { label: 'Bilingual (English + Hindi) Questions', included: true },
      { label: 'Detailed Solutions & Accuracy Report', included: true },
      { label: 'All Previous Year Solved Papers (PYQs)', included: true },
      { label: 'Unlimited Re-attempts', included: true },
    ],
  },
];

export default function PricingPage({ onBack }) {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [utrNumber, setUtrNumber] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handlePlanClick = (plan) => {
    if (plan.price === 0) {
      if (onBack) onBack();
      return;
    }
    setSelectedPlan(plan);
  };

  const handleConfirmPayment = (e) => {
    e.preventDefault();
    if (!utrNumber.trim()) return;
    setSubmitted(true);
  };

  const closeModal = () => {
    setSelectedPlan(null);
    setUtrNumber('');
    setSubmitted(false);
  };

  return (
    <div className="w-full bg-slate-50 pb-16">
      {/* Header Banner */}
      <section className="w-full bg-slate-950 text-white border-b-4 border-indigo-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 text-center">
          <div className="inline-flex items-center gap-2 bg-amber-500/20 border border-amber-400 text-amber-300 text-xs font-extrabold uppercase tracking-wider px-3 py-1 mb-4">
            <Zap className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            1 Year Validity on All Plans
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            Choose Your <span className="text-indigo-400">SSC Pass</span>
          </h1>
          <p className="text-slate-300 text-sm sm:text-base mt-4 max-w-2xl mx-auto leading-relaxed">
            Start for Free or unlock paid full-length mock tests at ₹49, ₹199, or ₹399 for 1 full year.
          </p>
        </div>
      </section>

      {/* 4 Pricing Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`bg-white flex flex-col justify-between p-6 border-2 ${
                plan.highlight
                  ? 'border-indigo-600 shadow-lg'
                  : 'border-slate-300'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 border ${
                      plan.highlight
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-slate-100 text-slate-700 border-slate-300'
                    }`}
                  >
                    {plan.badge}
                  </span>
                  <span className="text-[11px] font-bold text-slate-500 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {plan.duration}
                  </span>
                </div>

                <h2 className="text-xl font-black text-slate-900">{plan.name}</h2>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  {plan.description}
                </p>

                <div className="mt-5 pb-5 border-b border-slate-200 flex items-baseline gap-2 flex-wrap">
                  <span className="text-3xl font-black text-slate-900">
                    {plan.price === 0 ? 'FREE' : `₹${plan.price}`}
                  </span>
                  {plan.originalPrice && (
                    <span className="text-sm font-bold text-slate-400 line-through">
                      ₹{plan.originalPrice}
                    </span>
                  )}
                  <span className="text-[11px] font-bold text-slate-500">
                    / 1 Year
                  </span>
                </div>

                <ul className="mt-5 space-y-2.5 text-xs">
                  {plan.features.map((feat) => (
                    <li key={feat.label} className="flex items-start gap-2">
                      {feat.included ? (
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      ) : (
                        <X className="w-4 h-4 text-slate-300 shrink-0 mt-0.5" />
                      )}
                      <span
                        className={
                          feat.included
                            ? 'text-slate-800 font-medium'
                            : 'text-slate-400 line-through'
                        }
                      >
                        {feat.label}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => handlePlanClick(plan)}
                className={`w-full mt-7 py-3 text-xs font-extrabold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-colors ${
                  plan.highlight
                    ? 'bg-indigo-600 hover:bg-indigo-700 text-white'
                    : plan.price === 0
                    ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                    : 'bg-slate-900 hover:bg-indigo-600 text-white'
                }`}
              >
                {plan.price === 0 ? 'Start Free' : `Buy ₹${plan.price}`}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        {/* Trust Strip */}
        <div className="mt-8 bg-white border border-slate-200 p-5 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm font-bold text-slate-700">
          <span className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            Direct UPI / PhonePe / GPay / Paytm Accepted
          </span>
          <span className="flex items-center gap-2">
            <Award className="w-5 h-5 text-indigo-600" />
            Instant Access After Verification
          </span>
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="text-indigo-600 hover:underline cursor-pointer"
            >
              ← Back to Exams
            </button>
          )}
        </div>
      </section>

      {/* Direct UPI QR Checkout Modal */}
      {selectedPlan && (
        <div className="fixed inset-0 z-50 bg-slate-950/75 flex items-center justify-center p-4">
          <div className="bg-white border-2 border-slate-900 w-full max-w-md p-6 relative">
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close"
              className="absolute top-4 right-4 w-8 h-8 border border-slate-300 flex items-center justify-center text-slate-700 hover:bg-slate-900 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="text-[11px] font-black uppercase tracking-widest text-indigo-600">
              UPI QR Checkout (1 Year)
            </span>
            <h3 className="text-xl font-black text-slate-900 mt-0.5">
              {selectedPlan.name} — ₹{selectedPlan.price}
            </h3>

            {submitted ? (
              <div className="mt-6 bg-emerald-50 border border-emerald-300 p-5 text-center space-y-2">
                <ShieldCheck className="w-8 h-8 text-emerald-600 mx-auto" />
                <p className="font-black text-emerald-900">
                  Payment Reference Submitted!
                </p>
                <p className="text-xs text-emerald-800">
                  UTR <span className="font-bold">{utrNumber}</span> received.
                  Your 1-year pass will activate shortly.
                </p>
                <button
                  type="button"
                  onClick={closeModal}
                  className="mt-3 bg-slate-900 text-white text-xs font-extrabold uppercase px-5 py-2.5 cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <div className="mt-5 border-2 border-dashed border-slate-300 bg-slate-50 p-6 flex flex-col items-center text-center">
                  <QrCode className="w-28 h-28 text-slate-900" />
                  <p className="text-xs font-bold text-slate-700 mt-3">
                    Scan with PhonePe, GPay, Paytm or BHIM
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Pay ₹{selectedPlan.price} for {selectedPlan.name}
                  </p>
                </div>

                <form onSubmit={handleConfirmPayment} className="mt-5 space-y-3">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      12-Digit UTR / Transaction ID
                    </label>
                    <input
                      type="text"
                      required
                      value={utrNumber}
                      onChange={(e) => setUtrNumber(e.target.value)}
                      placeholder="e.g. 435612349876"
                      className="w-full border border-slate-300 px-3.5 py-2.5 text-sm font-medium focus:outline-none focus:border-indigo-600"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-sm py-3 cursor-pointer transition-colors"
                  >
                    Submit Payment Confirmation
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
