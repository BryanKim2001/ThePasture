import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';
import { Link } from 'react-router-dom';

export default function Hero({ onPlan }) {
  return (
    <section
      className="relative overflow-hidden"
      style={{
        backgroundImage:
          'url(https://images.unsplash.com/photo-1477414348463-c0eb7f1359b6?q=80&w=2400&auto=format&fit=crop)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900/70 via-slate-900/50 to-indigo-900/60" />
      <div className="mx-auto max-w-7xl px-4 md:px-6 py-28 relative">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-extrabold text-white drop-shadow"
        >
          Remember Christ,
          <br /> Reflect Christ,
          <br /> Rest in Christ
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-6 max-w-2xl text-lg md:text-xl text-white/85"
        >
          A gospel-centered community in Orange County. You’re invited to worship with us this Sunday.
        </motion.p>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mt-10 flex gap-4">
          <Button onClick={onPlan}>Plan Your Visit</Button>
          <Link to="/sermons">
            <Button className="bg-white text-indigo-700 ring-1 ring-indigo-200 hover:bg-indigo-50">Watch Sermons</Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}