import React from 'react';
import SectionHeader from '../components/SectionHeader';
import Card from '../components/Card';
import { Church, Users, Heart, BookOpen } from 'lucide-react';

export default function MinistriesPage() {
  const ministries = [
    {
      name: 'English Ministry (EM)',
      img: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1600&auto=format&fit=crop',
      desc:
        'Our primary gathering for worship and teaching in English. All ages welcome—come as you are and meet Jesus here.',
      icon: Church,
    },
    {
      name: 'Men’s Small Group',
      img: 'https://images.unsplash.com/photo-1511988617509-a57c8a288659?q=80&w=1600&auto=format&fit=crop',
      desc:
        'Brotherhood around Scripture and prayer. We pursue integrity, accountability, and servant leadership together.',
      icon: Users,
    },
    {
      name: 'Women’s Small Group',
      img: 'https://images.unsplash.com/photo-1516542076529-1ea3854896e1?q=80&w=1600&auto=format&fit=crop',
      desc:
        'A safe, encouraging space to share life, study the Word, and pray for one another through every season.',
      icon: Heart,
    },
    {
      name: 'Missions',
      img: 'https://images.unsplash.com/photo-1525161494435-0f4d6e6ac0b3?q=80&w=1600&auto=format&fit=crop',
      desc:
        'We partner locally and globally—including Thailand—to proclaim the gospel, serve the vulnerable, and make disciples.',
      icon: BookOpen,
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 md:px-6 py-16">
      <SectionHeader eyebrow="Ministries" title="Find Your Place to Grow" subtitle="Four ministries, one mission: to follow Jesus together." />
      <div className="grid md:grid-cols-2 gap-8">
        {ministries.map((m, i) => (
          <Card key={i} className="overflow-hidden">
            <div className="grid md:grid-cols-5">
              <div className="md:col-span-2 h-52 md:h-full">
                <img src={m.img} alt={m.name} className="h-full w-full object-cover" />
              </div>
              <div className="md:col-span-3 p-6">
                <div className="flex items-center gap-2 text-indigo-700">
                  <m.icon size={20} />
                  <h3 className="text-xl font-bold">{m.name}</h3>
                </div>
                <p className="mt-3 text-slate-700 leading-relaxed">{m.desc}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}