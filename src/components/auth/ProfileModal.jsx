import React from 'react';
import { X, User, Mail, ShieldCheck, LogOut, Award } from 'lucide-react';

export default function ProfileModal({ user, resultsCount = 0, onClose, onLogout, onOpenResults }) {
  if (!user) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-slate-950/75 backdrop-blur-[2px] flex items-center justify-center p-4"
      onClick={() => onClose && onClose()}
    >
      <div
        className="bg-white border-2 border-slate-900 w-full max-w-md shadow-2xl rounded-none overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#0F172A] text-white px-5 py-4 flex items-center justify-between border-b-2 border-[#1D4ED8]">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#F59E0B]" />
            <span className="text-xs font-black uppercase tracking-widest">
              Student Profile
            </span>
          </div>
          <button
            type="button"
            onClick={() => onClose && onClose()}
            className="text-slate-300 hover:text-white p-1"
            aria-label="Close profile"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4 overflow-y-auto flex-1">
          <div className="flex items-center gap-4 border border-slate-200 bg-slate-50 p-4">
            {user.photoURL ? (
              <img
                src={user.photoURL}
                alt={user.name || 'Student'}
                className="w-14 h-14 object-cover border-2 border-[#0F172A] shrink-0"
              />
            ) : (
              <div className="w-14 h-14 bg-[#0F172A] text-white flex items-center justify-center text-xl font-black shrink-0">
                {(user.name || 'S').charAt(0).toUpperCase()}
              </div>
            )}
            <div className="min-w-0">
              <h2 className="text-lg font-black text-slate-900 truncate">
                {user.name || 'Student'}
              </h2>
              <p className="text-xs text-slate-500 flex items-center gap-1.5 truncate mt-0.5">
                <Mail className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{user.email || 'No email'}</span>
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="border border-slate-200 p-3">
              <div className="text-[10px] font-black uppercase text-slate-400">
                Login Type
              </div>
              <div className="text-sm font-extrabold text-slate-800 mt-1 flex items-center gap-1.5">
                <User className="w-4 h-4 text-[#1D4ED8]" />
                <span>{user.isGoogle ? 'Google Auth' : 'Email Account'}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose && onClose();
                onOpenResults && onOpenResults();
              }}
              className="border border-slate-200 hover:border-[#1D4ED8] p-3 text-left transition"
            >
              <div className="text-[10px] font-black uppercase text-slate-400">
                Tests Attempted
              </div>
              <div className="text-sm font-extrabold text-[#1D4ED8] mt-1 flex items-center gap-1.5">
                <Award className="w-4 h-4" />
                <span>{resultsCount} Results</span>
              </div>
            </button>
          </div>
        </div>

        {/* Bottom Logout */}
        <div className="p-4 border-t-2 border-slate-200 bg-slate-50">
          <button
            type="button"
            onClick={() => {
              onClose && onClose();
              onLogout && onLogout();
            }}
            className="w-full py-3 bg-red-600 hover:bg-red-700 text-white text-xs font-black uppercase tracking-wider inline-flex items-center justify-center gap-2 rounded-none transition"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </div>
  );
}
