import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Church } from 'lucide-react';

function navClasses(isActive) {
  return (
    (isActive ? 'text-pasture-accent' : 'text-pasture-ink/80 hover:text-pasture-ink') +
    ' px-4 py-2 rounded-xl text-sm font-medium'
  );
}

export default function Header() {
  const nav = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/sermons', label: 'Sermons' },
    { to: '/ministries', label: 'Get Connected' },
    { to: '/connect', label: 'Contact Us' },
  ];
  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-pasture-paper/70 border-b border-[#E7DCCB]">
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="h-10 w-10 grid place-items-center rounded-xl bg-[#F2E6D6] text-pasture-accent ring-1 ring-[#E7DCCB] group-hover:rotate-6 transition">
            <Church size={22} />
          </div>
          <div className="leading-tight">
            <p className="font-display text-xl font-semibold text-pasture-ink">The Pastures</p>
            <p className="text-xs text-pasture-ink/60 -mt-0.5">Rest · Remember · Reflect</p>
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-1">
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to} className={({ isActive }) => navClasses(isActive)}>
              {n.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
