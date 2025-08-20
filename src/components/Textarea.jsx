import React from 'react';
import cn from '../utils/cn';

export default function Textarea({ className = '', ...props }) {
  return (
    <textarea
      className={cn(
        'w-full rounded-xl border border-slate-300 bg-white/90 px-4 py-3 text-slate-800',
        'placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500',
        className
      )}
      {...props}
    />
  );
}