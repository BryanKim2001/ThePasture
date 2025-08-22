import React from 'react';
import cn from '../utils/cn';

export default function Button({ className = '', as: Comp = 'button', children, ...props }) {
  return (
    <Comp
      className={cn(
        'inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold shadow-soft',
        'bg-pasture-accent text-white hover:bg-pasture-accentDark active:bg-[#8C5E32]',
        'transition-transform duration-200 hover:-translate-y-0.5',
        className
      )}
      {...props}
    >
      {children}
    </Comp>
  );
}
