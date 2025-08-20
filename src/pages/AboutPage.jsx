import React from 'react';
import SectionHeader from '../components/SectionHeader';
import Card from '../components/Card';

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 md:px-6 py-16">
      <SectionHeader eyebrow="About Us" title="Who We Are" subtitle="A Christ-centered church family in Orange County." />

      <div className="grid md:grid-cols-2 gap-8 items-start">
        <Card className="p-6">
          <h3 className="text-xl font-bold mb-2">Our Beliefs</h3>
          <p className="text-slate-700 leading-relaxed">
            We believe the Bible is the inspired and authoritative Word of God. Salvation is by grace alone through faith
            in Jesus Christ. We exist to glorify God by remembering the gospel, reflecting His character, and resting in
            His finished work.
          </p>
        </Card>
        <Card className="p-6">
          <h3 className="text-xl font-bold mb-2">Who We Are</h3>
          <p className="text-slate-700 leading-relaxed">
            The Pastures is a warm, multi-generational community. We gather for worship, grow in small groups, and serve
            our neighbors. Whether new to faith or a long-time believer, there’s a place for you here.
          </p>
        </Card>
      </div>

      <div className="mt-10 grid md:grid-cols-3 gap-6">
        {[
          {
            title: 'Pastor / Staff',
            body:
              'Our leadership team shepherds the church through prayer, teaching, and care. We aim to model humility and servant leadership.',
          },
          {
            title: 'Elders & Deacons',
            body:
              'Elders provide spiritual oversight while deacons lead practical service. Together they equip the church for ministry.',
          },
          {
            title: 'Ministry Leads',
            body:
              'Faithful volunteers coordinate worship, small groups, missions, and hospitality so our community can flourish.',
          },
        ].map((s, i) => (
          <Card key={i} className="p-6">
            <h4 className="font-semibold text-lg">{s.title}</h4>
            <p className="mt-2 text-slate-700 leading-relaxed">{s.body}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}