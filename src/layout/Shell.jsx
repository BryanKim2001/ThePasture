import React from 'react';
import Header from './Header';
import Footer from './Footer';

export default function Shell({ children }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-pasture-sand via-pasture-paper to-pasture-sand text-pasture-ink">
      <Header />
      <main className="pb-20">{children}</main>
      <Footer />
    </div>
  );
}
