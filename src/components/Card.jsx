import React from 'react';
import cn from '../utils/cn';

export default function Card({ className = '', children }) {
  return (
    <div
      className={cn(
        'rounded-xl2 bg-pasture-paper/90 backdrop-blur-sm shadow-soft border border-[#E7DCCB]',
        className
      )}
    >
      {children}
    </div>
  );
}
