import React from 'react';
import { Link } from 'react-router-dom';
import { Church } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/40 bg-white/70 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-10 grid md:grid-cols-3 gap-8 items-center">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 grid place-items-center rounded-xl bg-indigo-100 text-indigo-600 ring-1 ring-indigo-200"><Church size={22} /></div>
          <div>
            <p className="font-semibold">The Pastures</p>
            <p className="text-sm text-slate-500">A place to rest in Christ.</p>
          </div>
        </div>
        <div className="text-sm text-slate-500">
          <p>1234 Hope Street, Irvine, CA 92618</p>
          <p>Sunday Service: 11:00 AM · Education Hall</p>
        </div>
        <div className="flex gap-3 md:justify-end">
          <Link className="underline text-slate-600 hover:text-indigo-700" to="/connect#give">Give</Link>
          <Link className="underline text-slate-600 hover:text-indigo-700" to="/connect#contact">Contact</Link>
          <Link className="underline text-slate-600 hover:text-indigo-700" to="/sermons">Sermons</Link>
        </div>
      </div>
      <div className="text-center text-xs text-slate-400 py-4">© {new Date().getFullYear()} The Pastures. All rights reserved.</div>
    </footer>
  );
}