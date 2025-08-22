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
          'url(https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=2400&auto=format&fit=crop)', // warm meadow
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Warm, sepia glaze */}
      <div className="absolute inset-0 bg-[rgba(120,85,50,0.25)] mix-blend-multiply" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[rgba(250,243,232,0.15)] to-pasture-sand/30" />

      <div className="mx-auto max-w-7xl px-4 md:px-6 py-28 relative">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-display text-4xl md:text-6xl font-semibold text-white drop-shadow"
        >
          REST YOUR SOUL
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-6 max-w-2xl text-lg md:text-xl text-white/90"
        >
          A place to rest, remember, and reflect Christ together.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-10 flex gap-4"
        >
          <Button onClick={onPlan} className="rounded-full px-7 py-3">Visit Us</Button>
          <Link to="/sermons">
            <Button className="bg-white text-pasture-ink hover:bg-[#F7ECDD] ring-1 ring-[#E7DCCB]">
              Watch Sermons
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
