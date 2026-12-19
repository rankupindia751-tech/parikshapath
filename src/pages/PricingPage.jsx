import React, { useState } from 'react';
import { Check, Crown, ShieldCheck, X, CheckCircle2, QrCode } from 'lucide-react';

export const PAYMENT_QR_URL =
  'https://res.cloudinary.com/mqre1o3i/image/upload/v1797690285/qr.jpg';

const KEY_PAYMENTS = 'pariksha_path_payments';

const PLANS = [
  {
    id: 'free',
    name: 'Free Starter',
    price: 0,
    period: 'Lifetime',
    badge: 'FREE',
    features: [
      'Access to free CBT mock tests',
      'Live countdown timer & palette',
      'Instant score & accuracy card',
    ],
    buttonText: 'Current Plan',
    isFree: true,
  },
  {
    id: 'basic',
    name: 'SSC Lite Pass',
    price: 49,
    period: '1 Year',
    badge: 'VALUE',
    features: [
      'All free + selected paid SSC mocks',
      'Bilingual Hindi / English mode',
      'Detailed scorecard & solutions',
    ],
    buttonText: 'Buy Lite Pass',
  },
  {
    id: 'plus',
    name: 'SSC Plus Pass',
    price: 199,
    period: '1 Year',
    badge: 'POPULAR',
    highlight: true,
    features: [
      'Full access to CGL, CHSL, MTS & GD mocks',
      'Unlimited re-attempts',
      'All 2026–2027 TCS pattern tests',
    ],
    buttonText: 'Buy Plus Pass',
  },
  {
    id: 'pro',
    name: 'Pass Pro Max',
    price: 399,
    period: '1 Year',
    badge: 'ALL EXAMS',
    features: [
      'All 9 SSC exam categories unlocked',
      'Priority test updates & solutions',
      'Full analytics & unlimited attempts',
    ],
    buttonText: 'Buy Pro Max',
  },
];

export default function PricingPage({ user = null, onNavigate, onOpenAuth }) {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [studentName, setStudentName] = useState(user?.name || '');
  const [utr, setUtr] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSelectPlan = (plan) => {
    if (plan.isFree) {
      if (typeof onNavigate === 'function') onNavigate('tests');
      return;
    }
    setStudentName(user?.name || '');
    setUtr('');
    setSubmitted(false);
    setSelectedPlan(plan);
  };

  const handleConfirmPayment = (e) => {
    e.preventDefault();
    if (!utr.trim()) return;

    const entry = {
      id: `pay-${Date.now()}`,
      student: studentName.trim() || user?.name || 'Student',
      plan: `${selectedPlan.name} (₹${selectedPlan.price}/yr)`,
      utr: utr.trim(),
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };

    try {
      const existing = JSON.parse(localStorage.getItem(KEY_PAYMENTS) || '[]');
      const list = Array.isArray(existing) ? existing : [];
      localStorage.setItem(KEY_PAYMENTS, JSON.stringify([entry, ...list]));
    } catch {
      // ignore storage error
    }

    setSubmitted(true);
  };

  return (
    <section className="max-w-7xl mx-auto px-3 sm:px-6 py-8 sm:py-10">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 border border-blue-200 text-[#1D4ED8] text-[11px] font-black uppercase tracking-widest rounded-none mb-2">
          <Crown className="w-3.5 h-3.5 text-[#F59E0B]" />
          <span>Pariksha Path Pass</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
          Simple Annual Plans for SSC Aspirants
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 mt-2">
          Direct UPI / PhonePe QR se pay karein aur apna UTR submit karein — instant admin verification.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {PLANS.map((plan) => (
          <div
            key={plan.id}
            className={`bg-white border-2 flex flex-col justify-between p-5 rounded-none shadow-sm ${
              plan.highlight ? 'border-[#1D4ED8] shadow-md' : 'border-slate-200'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span
                  className={`px-2 py-0.5 text-[10px] font-black uppercase tracking-wider rounded-none ${
                    plan.highlight
                      ? 'bg-[#F59E0B] text-[#0F172A]'
                      : 'bg-slate-900 text-white'
                  }`}
                >
                  {plan.badge}
                </span>
                <span className="text-[11px] font-bold text-slate-500">{plan.period}</span>
              </div>

              <h2 className="text-lg font-black text-slate-900">{plan.name}</h2>
              <div className="mt-2 mb-4">
                <span className="text-3xl font-black text-slate-900">₹{plan.price}</span>
                {plan.price > 0 && (
                  <span className="text-xs font-semibold text-slate-500"> / year</span>
                )}
              </div>

              <ul className="space-y-2.5 text-xs font-semibold text-slate-700 border-t border-slate-100 pt-4">
                {plan.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => handleSelectPlan(plan)}
              className={`w-full mt-6 py-3 text-xs font-black uppercase tracking-wider rounded-none transition ${
                plan.highlight
                  ? 'bg-[#1D4ED8] hover:bg-[#1E40AF] text-white'
                  : plan.isFree
                  ? 'bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300'
                  : 'bg-[#0F172A] hover:bg-slate-800 text-white'
              }`}
            >
              {plan.buttonText}
            </button>
          </div>
        ))}
      </div>

      {/* UPI QR Payment Modal */}
      {selectedPlan && (
        <div
          className="fixed inset-0 z-[100] bg-slate-900/70 backdrop-blur-[2px] flex items-center justify-center p-4"
          onClick={() => setSelectedPlan(null)}
        >
          <div
            className="bg-white border-2 border-slate-900 w-full max-w-md shadow-2xl rounded-none overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-[#0F172A] text-white px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <QrCode className="w-5 h-5 text-[#F59E0B]" />
                <div>
                  <h3 className="text-sm font-black uppercase tracking-wider">
                    Pay ₹{selectedPlan.price} via UPI
                  </h3>
                  <p className="text-[11px] text-slate-300">{selectedPlan.name}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedPlan(null)}
                className="p-1 text-slate-300 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5">
              {submitted ? (
                <div className="text-center py-6 space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h4 className="text-lg font-black text-slate-900">Payment Submitted!</h4>
                  <p className="text-xs text-slate-600">
                    Aapka UTR <strong>{utr}</strong> verification ke liye Admin Panel mein bhej diya gaya hai.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedPlan(null)}
                    className="mt-2 px-6 py-2.5 bg-[#1D4ED8] text-white text-xs font-extrabold uppercase tracking-wider rounded-none"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleConfirmPayment} className="space-y-4">
                  <div className="bg-slate-50 border border-slate-200 p-3 flex flex-col items-center">
                    <img
                      src={PAYMENT_QR_URL}
                      alt="Pariksha Path UPI QR Code"
                      className="w-52 h-52 object-contain bg-white border border-slate-200 p-1"
                    />
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-600 mt-2">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                      Scan with PhonePe / GPay / Paytm
                    </span>
                  </div>

                  <div>
                    <label className="block text-[11px] font-black uppercase text-slate-700 mb-1">
                      Student Name
                    </label>
                    <input
                      type="text"
                      required
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      placeholder="Apna naam likhein"
                      className="w-full h-10 px-3 border border-slate-300 text-sm rounded-none focus:outline-none focus:border-[#1D4ED8]"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-black uppercase text-slate-700 mb-1">
                      UPI Transaction / UTR Number
                    </label>
                    <input
                      type="text"
                      required
                      value={utr}
                      onChange={(e) => setUtr(e.target.value)}
                      placeholder="12-digit UTR number daalein"
                      className="w-full h-10 px-3 border border-slate-300 text-sm rounded-none focus:outline-none focus:border-[#1D4ED8]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-black uppercase tracking-wider rounded-none transition"
                  >
                    Submit Payment Details
                  </button>

                  {!user && typeof onOpenAuth === 'function' && (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedPlan(null);
                        onOpenAuth();
                      }}
                      className="w-full text-[11px] font-bold text-[#1D4ED8] hover:underline"
                    >
                      Pehle Login / Sign Up karna chahte hain?
                    </button>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
