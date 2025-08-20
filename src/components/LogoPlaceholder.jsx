import React from 'react';

export default function LogoPlaceholder() {
  return (
    <div className="h-16 w-16 rounded-2xl bg-white/70 ring-1 ring-slate-200 grid place-items-center overflow-hidden">
      <img src="https://dummyimage.com/120x120/ffffff/000000.png&text=Logo" alt="Logo Placeholder" className="object-contain" />
    </div>
  );
}