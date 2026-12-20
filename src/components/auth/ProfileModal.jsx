import React from 'react';
import {
  X,
  Trophy,
  Crown,
  LogOut,
  ChevronRight,
  CheckCircle2,
  User,
  FileText,
  Sparkles,
} from 'lucide-react';

export default function ProfileModal({
  user,
  resultsCount = 0,
  onClose,
  onLogout,
  onOpenResults,
  onOpenTests,
  onOpenPricing,
}) {
  if (!user) return null;

  const displayName = user.name || 'Student';
  const initial = displayName.charAt(0).toUpperCase();
  const activePlan = user.plan || 'Free Starter';
  const isPro = activePlan.toLowerCase().includes('pro') || activePlan.toLowerCase().includes('pass');

  return (
    <div
      className="fixed inset-0 z-[130] bg-slate-950/75 backdrop-blur-[2px] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white border-2 border-slate-900 shadow-2xl rounded-none overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header / Student Identity */}
        <div className="bg-[#0F172A] text-white px-5 py-5 relative border-b-2 border-[#1D4ED8]">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile"
            className="absolute right-4 top-4 w-9 h-9 flex items-center justify-center border border-slate-700 text-slate-300 hover:text-white rounded-none"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-4 pr-10">
            {user.photoURL ? (
              <img
                src={user.photoURL}
                alt={displayName}
                className="w-16 h-16 object-cover border-2 border-[#F59E0B] rounded-none shrink-0"
              />
            ) : (
              <div className="w-16 h-16 bg-[#1D4ED8] text-white text-2xl font-black flex items-center justify-center border-2 border-[#F59E0B] rounded-none shrink-0">
                {initial || <User className="w-8 h-8" />}
              </div>
            )}

            <div className="min-w-0">
              <div className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#F59E0B] text-[#0F172A] text-[10px] font-black uppercase tracking-wider rounded-none mb-1">
                <Crown className="w-3 h-3" />
                <span>{activePlan}</span>
              </div>
              <h2 className="text-xl font-black text-white truncate">
                {displayName}
              </h2>
              {user.email && (
                <p className="text-sm font-medium text-slate-300 truncate mt-0.5">
                  {user.email}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4">
          {/* Performance & Status Summary */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-slate-50 border border-slate-200 p-3.5">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                Tests Attempted
              </div>
              <div className="text-2xl font-black text-slate-900 mt-1">
                {resultsCount}
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 p-3.5">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                Account Status
              </div>
              <div className="text-sm font-black text-emerald-700 mt-2 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Active</span>
              </div>
            </div>
          </div>

          {/* Upgrade Strip (Sirf Free users ke liye) */}
          {!isPro && (
            <button
              type="button"
              onClick={() => {
                onClose();
                if (typeof onOpenPricing === 'function') onOpenPricing();
              }}
              className="w-full p-3.5 bg-amber-50 hover:bg-amber-100 border border-amber-300 flex items-center justify-between gap-3 text-left transition rounded-none"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 bg-[#F59E0B] text-[#0F172A] flex items-center justify-center rounded-none shrink-0">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-black text-slate-900">
                    Upgrade to Pass Pro
                  </div>
                  <div className="text-xs font-semibold text-slate-700 truncate">
                    Unlock all SSC mock tests starting ₹49/year
                  </div>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-600 shrink-0" />
            </button>
          )}

          {/* Quick Account Actions */}
          <div className="border border-slate-200 divide-y divide-slate-200">
            <button
              type="button"
              onClick={() => {
                onClose();
                if (typeof onOpenResults === 'function') onOpenResults();
              }}
              className="w-full px-4 py-3.5 flex items-center justify-between text-sm font-extrabold text-slate-900 hover:bg-slate-50 transition"
            >
              <span className="flex items-center gap-3">
                <Trophy className="w-5 h-5 text-[#F59E0B]" />
                <span>My Results &amp; Scorecards</span>
              </span>
              <ChevronRight className="w-5 h-5 text-slate-400" />
            </button>

            <button
              type="button"
              onClick={() => {
                onClose();
                if (typeof onOpenTests === 'function') onOpenTests();
              }}
              className="w-full px-4 py-3.5 flex items-center justify-between text-sm font-extrabold text-slate-900 hover:bg-slate-50 transition"
            >
              <span className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-[#1D4ED8]" />
                <span>Continue Mock Tests</span>
              </span>
              <ChevronRight className="w-5 h-5 text-slate-400" />
            </button>
          </div>

          {/* Sign Out */}
          <button
            type="button"
            onClick={onLogout}
            className="w-full py-3 bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 text-sm font-black uppercase tracking-wider flex items-center justify-center gap-2 rounded-none transition"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </div>
  );
}
