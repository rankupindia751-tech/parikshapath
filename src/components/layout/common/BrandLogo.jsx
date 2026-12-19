import React from 'react';

export const PARIKSHA_PATH_LOGO =
  'https://res.cloudinary.com/mqre1o3i/image/upload/v1797616012/Pariksha_Path_Academic_Emblem.png';

export default function BrandLogo({
  showText = true,
  className = 'h-9 w-auto',
  textClassName = 'text-base sm:text-lg font-black tracking-tight text-slate-900',
  subtitle = 'CBT Mock Tests',
}) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <img
        src={PARIKSHA_PATH_LOGO}
        alt="Pariksha Path"
        className={`${className} object-contain shrink-0`}
        loading="eager"
      />
      {showText && (
        <span className="leading-tight text-left">
          <span className={`block ${textClassName}`}>Pariksha Path</span>
          {subtitle && (
            <span className="hidden sm:block text-[10px] font-bold uppercase tracking-widest text-indigo-600">
              {subtitle}
            </span>
          )}
        </span>
      )}
    </span>
  );
}
