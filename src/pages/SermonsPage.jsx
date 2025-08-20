import React from 'react';
import SectionHeader from '../components/SectionHeader';
import Card from '../components/Card';
import YouTubeClickToPlay from '../components/YoutubeClickToPlay';

export default function SermonsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 md:px-6 py-16">
      <SectionHeader eyebrow="Sermons" title="Weekly Messages" subtitle="Catch up on the latest sermon or browse the archive." />

      <Card className="p-6">
        <div className="grid lg:grid-cols-2 gap-6">
          <div>
            <YouTubeClickToPlay
              videoId="dQw4w9WgXcQ"
              thumbnail="/images/pasture_logo.png" // ← your custom thumbnail
              title="Sermon Title Placeholder"
            />
          </div>

          <div>
            <h3 className="text-2xl font-bold">Remember</h3>
            <h4 className="text-2x1 font-bold">8/10/2025</h4>
            <p className="text-slate-600 mt-1">Passage: Jonah 2</p>
            <p className="text-slate-700 leading-relaxed mt-4">
              Abiding in Christ bears lasting fruit. This week we explore what it means to remain in Jesus and experience
              His joy.
            </p>
            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              <Card className="p-4"><p className="text-sm text-slate-600">Preacher: Pastor Issac Oh</p></Card>
              <Card className="p-4"><p className="text-sm text-slate-600">Series: Jonah</p></Card>
            </div>
          </div>
        </div>
      </Card>

      <div className="mt-10">
        <SectionHeader eyebrow="Update" title="This Week at The Pastures" />
        <Card className="p-6">
          <ul className="list-disc pl-6 text-slate-700 space-y-2">
            <li>Prayer night Friday @ 7:30 PM</li>
            <li>Men’s & Women’s small groups Thursday 7:00 PM</li>
            <li>Missions interest meeting Sunday after service</li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
