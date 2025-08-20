import React from 'react';
import Button from '../components/Button';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-4 md:px-6 py-24 text-center">
      <h2 className="text-3xl font-extrabold">Page not found</h2>
      <p className="text-slate-600 mt-2">The page you are looking for does not exist.</p>
      <div className="mt-6">
        <Button as={Link} to="/">Go Home</Button>
      </div>
    </div>
  );
}