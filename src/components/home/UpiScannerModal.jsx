import React, { useEffect, useState } from 'react';
import {
  X,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
} from 'lucide-react';

export const UPI_QR_IMAGE =
  'https://res.cloudinary.com/mqre1o3i/image/upload/v1797690285/qr.jpg';

// Optional: Add your UPI ID to enable one-click copy
export const OFFICIAL_UPI_ID = '';

function PhonePeBadge() {
  return (
    <span className="inline-flex items-center px-2 py-0.5 bg-[#5F259F] text-white text-[10px] font-bold tracking-tight rounded-none select-none">
      PhonePe
    </span>
  );
}

function GPayBadge() {
  return (
    <span className="inline-flex items-center px-2 py-0.5 bg-white text-slate-900 border border-slate-300 text-[10px] font-bold tracking-tight rounded-none select-none">
      <span
        className="font-black bg-clip-text text-transparent"
        style={{
          backgroundImage:
            'conic-gradient(from -45deg, #EA4335 0deg 95deg, #FBBC05 95deg 185deg, #34A853 185deg 275deg, #4285F4 275deg 360deg)',
        }}
      >
        G
      </span>
      <span className="text-slate-800 ml-0.5">Pay</span>
    </span>
  );
}

function PaytmBadge() {
  return (
    <span className="inline-flex items-center px-2 py-0.5 bg-[#002970] text-white text-[10px] font-bold tracking-tight rounded-none select-none">
      Pay<span className="text-[#00BAF2]">tm</span>
    </span>
  );
}

export default function UpiScannerModal({
  exam,
  currentUser = null,
  onClose,
  onSubmitUtr,
}) {
  const [studentName, setStudentName] = useState(
    currentUser?.name || currentUser?.displayName || ''
  );
  const [utrValue, setUtrValue] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitMsg, setSubmitMsg] = useState('');
  const [submitErr, setSubmitErr] = useState('');
  const [copiedUpi, setCopiedUpi] = useState(false);

  useEffect(() => {
    setStudentName(currentUser?.name || currentUser?.displayName || '');
    setUtrValue('');
    setSubmitMsg('');
    setSubmitErr('');
    setCopiedUpi(false);
  }, [exam?.id, currentUser]);

  useEffect(() => {
    if (!exam) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && !submitting) {
        onClose && onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [exam, submitting, onClose]);

  if (!exam) return null;

  const hasPrice = typeof exam.price === 'number' && exam.price > 0;
  const hasStrike =
    hasPrice && typeof exam.strikePrice === 'number' && exam.strikePrice > exam.price;

  const handleCopyUpi = async () => {
    if (!OFFICIAL_UPI_ID) return;
    try {
      await navigator.clipboard.writeText(OFFICIAL_UPI_ID);
      setCopiedUpi(true);
      setTimeout(() => setCopiedUpi(false), 1800);
    } catch {
      setCopiedUpi(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanName = studentName.trim();
    const cleanUtr = utrValue.replace(/\s+/g, '').trim();

    if (!cleanName) {
      setSubmitErr('Please enter your full name.');
      return;
    }
    if (!cleanUtr) {
      setSubmitErr('Please enter your UTR / Transaction ID.');
      return;
    }
    if (!/^[A-Za-z0-9]{8,24}$/.test(cleanUtr)) {
      setSubmitErr('Please enter a valid UTR / Transaction ID.');
      return;
    }

    setSubmitting(true);
    setSubmitErr('');
    setSubmitMsg('');

    const payload = {
      student: cleanName,
      userEmail: currentUser?.email || '',
      userId: currentUser?.uid || '',
      categoryId: exam.id,
      categoryName: exam.name,
      plan: `${exam.name} Pass${hasPrice ? ` (₹${exam.price})` : ''}`,
      amount: hasPrice ? exam.price : null,
      utr: cleanUtr,
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };

    try {
      if (typeof onSubmitUtr === 'function') {
        await onSubmitUtr(payload);
      } else {
        const existing = JSON.parse(
          localStorage.getItem('pariksha_path_pending_utrs') || '[]'
        );
        localStorage.setItem(
          'pariksha_path_pending_utrs',
          JSON.stringify([payload, ...(Array.isArray(existing) ? existing : [])])
        );
      }
      setSubmitMsg(
        'UTR submitted successfully. Access will be unlocked after admin verification.'
      );
      setUtrValue('');
    } catch (err) {
      setSubmitErr(err?.message || 'Failed to submit UTR. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/65 flex items-center justify-center p-3"
      onClick={() => !submitting && onClose && onClose()}
      role="dialog"
      aria-modal="true"
      aria-label={`${exam.name} Checkout`}
    >
      <div
        className="w-full max-w-xl bg-white border border-slate-300 shadow-2xl overflow-hidden max-h-[92vh] flex flex-col rounded-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#0F172A] text-white px-4 py-3 flex items-center justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-300">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>UPI Checkout</span>
            </div>
            <div className="flex items-baseline gap-2 truncate">
              <h3 className="text-sm sm:text-base font-extrabold truncate">{exam.name}</h3>
              {hasPrice && (
                <span className="text-sm font-black text-amber-400">₹{exam.price}</span>
              )}
              {hasStrike && (
                <span className="text-[11px] text-slate-400 line-through">
                  ₹{exam.strikePrice}
                </span>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => !submitting && onClose && onClose()}
            className="w-7 h-7 flex items-center justify-center text-slate-300 hover:text-white border border-slate-700 hover:border-slate-500 transition cursor-pointer shrink-0 rounded-none"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto grid grid-cols-1 sm:grid-cols-12">
          {/* Left: Compact QR */}
          <div className="sm:col-span-5 bg-slate-50 p-4 flex flex-col items-center justify-center border-b sm:border-b-0 sm:border-r border-slate-200 gap-2.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
              Scan to Pay
            </span>

            <div className="bg-white border border-slate-200 p-2">
              <img
                src={UPI_QR_IMAGE}
                alt={`${exam.name} UPI QR Code`}
                className="w-36 h-36 sm:w-40 sm:h-40 object-contain block"
              />
            </div>

            <div className="flex items-center justify-center gap-1.5">
              <PhonePeBadge />
              <GPayBadge />
              <PaytmBadge />
            </div>

            {hasPrice && (
              <p className="text-[11px] font-semibold text-slate-600 text-center">
                Amount to pay: <span className="font-black text-slate-900">₹{exam.price}</span>
              </p>
            )}

            {OFFICIAL_UPI_ID && (
              <button
                type="button"
                onClick={handleCopyUpi}
                className="w-full py-1.5 px-2.5 bg-white hover:bg-slate-100 border border-slate-300 text-[11px] font-mono text-slate-700 flex items-center justify-between gap-2 cursor-pointer rounded-none"
              >
                <span className="truncate">{OFFICIAL_UPI_ID}</span>
                <span className="inline-flex items-center gap-1 text-[#1D4ED8] font-sans font-bold shrink-0">
                  {copiedUpi ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  {copiedUpi ? 'Copied' : 'Copy'}
                </span>
              </button>
            )}
          </div>

          {/* Right: Compact Form */}
          <form onSubmit={handleSubmit} className="sm:col-span-7 p-4 space-y-3 bg-white">
            <div>
              <label
                htmlFor="upi-student-name"
                className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1"
              >
                Full Name
              </label>
              <input
                id="upi-student-name"
                type="text"
                required
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full border border-slate-300 px-3 py-2 text-xs sm:text-sm font-medium text-slate-900 focus:outline-none focus:border-[#1D4ED8] rounded-none"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label
                  htmlFor="upi-utr-input"
                  className="block text-[11px] font-bold uppercase tracking-wider text-slate-700"
                >
                  UTR / Reference ID
                </label>
                <span className="text-[10px] font-mono text-slate-400">
                  {utrValue.replace(/\s+/g, '').length}/12
                </span>
              </div>
              <input
                id="upi-utr-input"
                type="text"
                required
                value={utrValue}
                onChange={(e) => setUtrValue(e.target.value)}
                placeholder="12-digit UTR number"
                className="w-full border border-slate-300 px-3 py-2 text-xs sm:text-sm font-mono font-semibold text-slate-900 focus:outline-none focus:border-[#1D4ED8] rounded-none"
              />
              <p className="text-[10px] text-slate-500 mt-1">
                Find the 12-digit UTR in your PhonePe, GPay, or Paytm receipt.
              </p>
            </div>

            {submitErr && (
              <div className="flex items-start gap-2 border border-rose-200 bg-rose-50 px-3 py-2 text-[11px] font-semibold text-rose-700">
                <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                <span>{submitErr}</span>
              </div>
            )}

            {submitMsg && (
              <div className="flex items-start gap-2 border border-emerald-200 bg-emerald-50 px-3 py-2 text-[11px] font-semibold text-emerald-700">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                <span>{submitMsg}</span>
              </div>
            )}

            <div className="pt-1 flex items-center gap-2">
              <button
                type="button"
                disabled={submitting}
                onClick={() => onClose && onClose()}
                className="px-4 py-2.5 border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-bold uppercase tracking-wider cursor-pointer rounded-none"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="flex-1 py-2.5 bg-[#1D4ED8] hover:bg-blue-800 disabled:opacity-60 text-white text-xs font-bold uppercase tracking-wider cursor-pointer rounded-none transition"
              >
                {submitting ? 'Submitting...' : 'Submit UTR'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
