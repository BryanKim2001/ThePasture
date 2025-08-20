import React from 'react';
import SectionHeader from '../components/SectionHeader';
import Card from '../components/Card';
import Stat from '../components/Stat';
import Button from '../components/Button';
import Input from '../components/Input';
import Textarea from '../components/Textarea';
import { MapPin, Clock, Phone, Send, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ConnectPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 md:px-6 py-16">
      <SectionHeader eyebrow="Connect" title="Take Your Next Step" subtitle="Plan a visit, request prayer, explore membership and baptism, give, or contact us." />

      {/* Plan Your Visit */}
      <div id="visit" className="scroll-mt-24">
        <Card className="p-6">
          <h3 className="text-2xl font-bold">Plan Your Visit</h3>
          <div className="grid md:grid-cols-3 gap-6 mt-4">
            <div className="space-y-3">
              <Stat icon={MapPin} label="Location" value="1234 Hope St, Irvine, CA" />
              <Stat icon={Clock} label="Times" value="Sundays · 11:00 AM" />
              <Stat icon={Phone} label="Pastor" value="(949) 555-0199" />
            </div>
            <div className="md:col-span-2">
              <div className="aspect-video rounded-xl overflow-hidden ring-1 ring-slate-200">
                <iframe
                  className="w-full h-full"
                  src="https://www.google.com/maps?q=Irvine%20CA&output=embed"
                  title="Map"
                  loading="lazy"
                />
              </div>
              <p className="text-sm text-slate-600 mt-3">Parking available on-site. Greeters will meet you at the entrance.</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Prayer Request */}
      <div id="prayer" className="mt-12 scroll-mt-24">
        <Card className="p-6">
          <h3 className="text-2xl font-bold">Prayer Request</h3>
          <p className="text-slate-600">We’d be honored to pray for you. Share as much as you’re comfortable with.</p>
          <form className="mt-4 grid md:grid-cols-2 gap-4" onSubmit={(e) => e.preventDefault()}>
            <Input placeholder="Your Name (optional)" />
            <Input type="email" placeholder="Email (optional)" />
            <div className="md:col-span-2"><Textarea rows={4} placeholder="How can we pray for you?" /></div>
            <div className="md:col-span-2"><Button type="submit"><Send size={16}/> Submit Request</Button></div>
          </form>
        </Card>
      </div>

      {/* Membership & Baptism */}
      <div id="membership" className="mt-12 scroll-mt-24">
        <Card className="p-6">
          <h3 className="text-2xl font-bold">Membership & Baptism</h3>
          <p className="text-slate-700 leading-relaxed mt-2">
            Interested in becoming a member or learning about baptism? Our two-week class covers our beliefs, church
            vision, and the meaning of covenant membership. Sign up and we’ll follow up with dates and details.
          </p>
          <div className="mt-4 flex gap-3 flex-wrap">
            <Button as={Link} to="#contact">Ask About Membership</Button>
            <Button as={Link} to="#contact" className="bg-white text-indigo-700 ring-1 ring-indigo-200 hover:bg-indigo-50">Ask About Baptism</Button>
          </div>
        </Card>
      </div>

      {/* Give */}
      <div id="give" className="mt-12 scroll-mt-24">
        <Card className="p-6">
          <h3 className="text-2xl font-bold">Give</h3>
          <p className="text-slate-700 leading-relaxed mt-2">
            We give as an act of worship and trust in God’s provision. Use the link below to give securely online.
          </p>
          <Button as={Link} to="#" onClick={(e)=>e.preventDefault()} className="mt-4">Open Giving Portal</Button>
        </Card>
      </div>

      {/* Contact */}
      <div id="contact" className="mt-12 scroll-mt-24">
        <Card className="p-6">
          <h3 className="text-2xl font-bold">Contact Us</h3>
          <form className="mt-4 grid md:grid-cols-2 gap-4" onSubmit={(e) => e.preventDefault()}>
            <Input placeholder="Full Name" required />
            <Input type="email" placeholder="Email" required />
            <Input placeholder="Phone (optional)" />
            <Input placeholder="Subject" />
            <div className="md:col-span-2"><Textarea rows={5} placeholder="Message" required /></div>
            <div className="md:col-span-2 flex items-center gap-3">
              <Button type="submit"><Mail size={16}/> Send Message</Button>
              <p className="text-xs text-slate-500">We typically reply within 24–48 hours.</p>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}