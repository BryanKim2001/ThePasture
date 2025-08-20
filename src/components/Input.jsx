import React from 'react';
import cn from '../utils/cn';

export default function Input({ className = '', ...props }) {
  return (
    <input
      className={cn(
        'w-full rounded-xl border border-slate-300 bg-white/90 px-4 py-2 text-slate-800',
        'placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500',
        className
      )}
      {...props}
    />
  );
}