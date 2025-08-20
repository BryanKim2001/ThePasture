import React from 'react';

export default function SectionHeader({ eyebrow, title, subtitle }) {
  return (
    <div className="mx-auto max-w-3xl text-center mb-10">
      {eyebrow && (
        <p className="text-xs uppercase tracking-[0.2em] text-indigo-600/90 mb-2">{eyebrow}</p>
      )}
      <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3">{title}</h2>
      {subtitle && <p className="text-slate-600 leading-relaxed">{subtitle}</p>}
    </div>
  );
}