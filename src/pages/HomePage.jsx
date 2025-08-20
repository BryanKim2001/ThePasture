import React from 'react';
import Hero from '../components/Hero';
import SectionHeader from '../components/SectionHeader';
import Card from '../components/Card';
import Stat from '../components/Stat';
import Button from '../components/Button';
import { Clock, MapPin, BookOpen } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function HomePage() {
  const navigate = useNavigate();
  return (
    <>
      <Hero onPlan={() => navigate('/connect#visit')} />

      <section className="mx-auto max-w-7xl px-4 md:px-6 py-16">
        <SectionHeader
          eyebrow="Welcome"
          title="Remember Christ, Reflect Christ, Rest in Christ"
          subtitle="Join us as we worship Jesus, grow together, and serve our community in Orange County."
        />
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="p-6">
            <Stat icon={Clock} label="Service Times" value="Sundays · 11:00 AM" />
            <p className="mt-3 text-sm text-slate-600">Education Hall · Fellowship after service</p>
          </Card>
          <Card className="p-6">
            <Stat icon={MapPin} label="Location" value="1234 Hope St, Irvine, CA" />
            <p className="mt-3 text-sm text-slate-600">Plenty of parking · Family-friendly</p>
          </Card>
          <Card className="p-6">
            <Stat icon={BookOpen} label="This Week" value="Ephesians 2:1–10" />
            <p className="mt-3 text-sm text-slate-600">Saved by grace, created for good works.</p>
          </Card>
        </div>
        <div className="mt-8 flex gap-3 justify-center">
          <Button onClick={() => navigate('/connect#visit')}>Plan Your Visit</Button>
          <Button onClick={() => navigate('/connect#contact')} className="bg-white text-indigo-700 ring-1 ring-indigo-200 hover:bg-indigo-50">Contact Us</Button>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 md:px-6 py-16">
        <SectionHeader eyebrow="Latest" title="Weekly Update" subtitle="Here’s what’s happening this week at The Pastures." />
        <Card className="p-6">
          <p className="text-slate-700 leading-relaxed">
            Community dinner on Friday at 6:30 PM · Men’s and Women’s Small Groups resume this week · Mission update from
            Thailand next Sunday.
          </p>
        </Card>
      </section>
    </>
  );
}