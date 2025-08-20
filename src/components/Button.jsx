import React from 'react';
import cn from '../utils/cn';

export default function Button({ className = '', as: Comp = 'button', children, ...props }) {
  return (
    <Comp
      className={cn(
        'inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold shadow-sm',
        'bg-indigo-600 text-white hover:bg-indigo-500 active:bg-indigo-700',
        'transition-transform duration-200 hover:-translate-y-0.5',
        className
      )}
      {...props}
    >
      {children}
    </Comp>
  );
}