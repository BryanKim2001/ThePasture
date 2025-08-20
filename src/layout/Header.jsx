import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Church } from 'lucide-react';
import MobileMenu from './MobileMenu';

function navClasses(isActive) {
  return (
    (isActive ? 'text-indigo-700 bg-indigo-50' : 'text-slate-700') +
    ' px-4 py-2 rounded-xl text-sm font-medium hover:text-indigo-700'
  );
}

export default function Header() {
  const nav = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About' },
    { to: '/sermons', label: 'Sermons' },
    { to: '/ministries', label: 'Ministries' },
    { to: '/connect', label: 'Connect' },
  ];
  return (
    <header className="sticky top-0 z-50 backdrop-blur bg-white/70 border-b border-white/40">
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="h-10 w-10 grid place-items-center rounded-xl bg-indigo-100 text-indigo-600 ring-1 ring-indigo-200 group-hover:rotate-6 transition"><Church size={22} /></div>
          <div className="leading-tight">
            <p className="font-extrabold text-slate-900">The Pastures</p>
            <p className="text-xs text-slate-500 -mt-0.5">Rest. Remember. Reflect.</p>
          </div>
        </Link>
        <nav className="hidden md:flex items-center gap-1">
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to} className={({ isActive }) => navClasses(isActive)}>
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="md:hidden">
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}