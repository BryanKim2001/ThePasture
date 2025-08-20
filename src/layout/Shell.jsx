import React from 'react';
import Header from './Header';
import Footer from './Footer';

export default function Shell({ children }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-indigo-50 text-slate-800">
      <Header />
      <main className="pb-20">{children}</main>
      <Footer />
    </div>
  );
}