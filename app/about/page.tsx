import React from 'react';
import Link from 'next/link';
import { Smile, ShieldCheck, MapPin, Truck, ArrowRight, Phone, Mail } from 'lucide-react';

export const metadata = {
  title: 'About Us | Zovion Tech',
  description:
    'Zovion Tech brings expressive, autonomous desk robots to workspaces across Bangladesh, with cash on delivery and a 7-day replacement guarantee.',
};

const HIGHLIGHTS = [
  {
    icon: Smile,
    title: 'Expressive OLED Faces',
    text: 'Emotions, reactions and mini-games on bright animated screens.',
  },
  {
    icon: ShieldCheck,
    title: 'Cliff-Safe Sensors',
    text: 'Infrared edge sensors keep every robot safely on your desk.',
  },
  {
    icon: MapPin,
    title: 'Based in Dhaka',
    text: 'Checked and dispatched from our hub in Uttara, Dhaka.',
  },
  {
    icon: Truck,
    title: 'Fast Delivery',
    text: '2–4 business days. Free shipping on orders ৳150+.',
  },
];

const WHATSAPP_URL =
  "https://wa.me/8801904482088?text=Hi%20Zovion%20Tech!%20I'd%20like%20help%20choosing%20a%20desk%20robot.";

export default function AboutPage() {
  return (
    <div className="relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute -top-32 right-0 w-[520px] h-[420px] rounded-full blur-[140px] bg-indigo-600/10 pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[420px] h-[320px] rounded-full blur-[140px] bg-violet-600/10 pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-14 sm:space-y-16">
        {/* Hero */}
        <section className="max-w-2xl space-y-4">
          <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-indigo-400">
            Our Story
          </span>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white">
            About Zumi{' '}
            <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-violet-500 bg-clip-text text-transparent">
              1.0
            </span>
          </h1>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Zovion Tech brings autonomous desk robots to workspaces across Bangladesh. Each companion roams
            your desk, shows emotions on its OLED face, plays mini-games and keeps you company while you
            work, study or create.
          </p>
          <div className="h-px w-16 bg-gradient-to-r from-indigo-400 to-transparent" />
        </section>

        {/* Highlights */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {HIGHLIGHTS.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="relative p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-3"
            >
              <div className="absolute top-0 left-4 right-4 h-px bg-gradient-to-r from-indigo-400/70 via-violet-400/40 to-transparent" />
              <div className="h-9 w-9 rounded-lg flex items-center justify-center border border-indigo-500/30 bg-indigo-500/10 text-indigo-400">
                <Icon className="h-4 w-4" />
              </div>
              <h3 className="text-sm font-bold text-white">{title}</h3>
              <p className="text-xs text-slate-400 leading-relaxed">{text}</p>
            </div>
          ))}
        </section>

        {/* Story + CTA */}
        <section className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <p className="max-w-2xl text-sm text-slate-300 leading-loose">
            From Vector and Eilik to Deskimon, EMO and Loona, our robots add a little personality to
            desks, study tables and workstations. Every unit is checked at our Uttara hub before
            dispatch, paid for with cash on delivery, and covered by our 7-day replacement guarantee.
          </p>
          <Link
            href="/#robots"
            className="self-start md:self-auto shrink-0 px-5 py-3 rounded-full text-xs font-bold uppercase tracking-wider bg-gradient-to-r from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-500/25 hover:brightness-110 transition-all flex items-center gap-2 always-white"
          >
            <span>Explore Robots</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </section>

        {/* Contact card */}
        <section className="relative rounded-3xl p-6 sm:p-10 border border-indigo-800/40 bg-slate-900/60 overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="absolute -bottom-20 -right-10 w-72 h-56 rounded-full blur-[100px] bg-indigo-500/10 pointer-events-none" />
          <div className="relative space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-indigo-400">
              Questions?
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              We&apos;re happy to help you choose.
            </h2>
            <p className="text-xs text-slate-400">
              Message us on WhatsApp or send an email. We usually reply the same day.
            </p>
          </div>

          <div className="relative flex flex-col gap-3 shrink-0">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-xl border border-slate-700 bg-slate-950/60 text-xs text-slate-200 hover:border-indigo-500/50 transition-colors flex items-center gap-2.5"
            >
              <Phone className="h-3.5 w-3.5 text-indigo-400" />
              <span>+880 1904-482088</span>
            </a>
            <a
              href="mailto:support@zoviontech.com"
              className="px-4 py-2.5 rounded-xl border border-slate-700 bg-slate-950/60 text-xs text-slate-200 hover:border-indigo-500/50 transition-colors flex items-center gap-2.5"
            >
              <Mail className="h-3.5 w-3.5 text-indigo-400" />
              <span>support@zoviontech.com</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
