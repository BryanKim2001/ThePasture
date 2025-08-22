import React from 'react';
import { Link } from 'react-router-dom';
import { Church } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-[#E7DCCB] bg-pasture-paper/80 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-10 grid md:grid-cols-3 gap-8 items-center">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 grid place-items-center rounded-xl bg-[#F2E6D6] text-pasture-accent ring-1 ring-[#E7DCCB]">
            <Church size={22} />
          </div>
          <div>
            <p className="font-display font-semibold text-pasture-ink">The Pastures</p>
            <p className="text-sm text-pasture-ink/70">A place to rest in Christ.</p>
          </div>
        </div>
        <div className="text-sm text-pasture-ink/80">
          <p>1234 Hope Street, Irvine, CA 92618</p>
          <p>Sunday Service: 11:00 AM · Education Hall</p>
        </div>
        <div className="flex gap-3 md:justify-end">
          <Link className="underline text-pasture-ink/80 hover:text-pasture-accent" to="/connect#give">Give</Link>
          <Link className="underline text-pasture-ink/80 hover:text-pasture-accent" to="/connect#contact">Contact</Link>
          <Link className="underline text-pasture-ink/80 hover:text-pasture-accent" to="/sermons">Sermons</Link>
        </div>
      </div>
      <div className="text-center text-xs text-pasture-ink/60 py-4">
        © {new Date().getFullYear()} The Pastures. All rights reserved.
      </div>
    </footer>
  );
}
