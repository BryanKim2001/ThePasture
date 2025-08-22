import React from 'react';

export default function SectionHeader({ eyebrow, title, subtitle }) {
  return (
    <div className="mx-auto max-w-3xl text-center mb-10">
      {eyebrow && (
        <p className="text-xs uppercase tracking-[0.2em] text-pasture-accent mb-2">{eyebrow}</p>
      )}
      <h2 className="font-display text-3xl md:text-4xl font-semibold text-pasture-ink mb-3">
        {title}
      </h2>
      {subtitle && <p className="text-[15px] leading-relaxed text-pasture-ink/80">{subtitle}</p>}
    </div>
  );
}
