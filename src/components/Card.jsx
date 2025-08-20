import React from 'react';
import cn from '../utils/cn';

export default function Card({ className = '', children }) {
  return (
    <div className={cn('rounded-2xl bg-white/70 backdrop-blur shadow-lg border border-white/40', className)}>
      {children}
    </div>
  );
}