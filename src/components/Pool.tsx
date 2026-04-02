"use client";

import Image from "next/image";
import { Waves, Sun, Music, Shield } from "lucide-react";

const perks = [
  {
    icon: Sun,
    title: "Poolside Bar",
    desc: "Enjoy cocktails, mocktails, and refreshments without leaving your sunlounge.",
  },
{
    icon: Music,
    title: "Lounge Vibes",
    desc: "Curated music sets and a relaxed atmosphere every day of the week.",
  },
  {
    icon: Shield,
    title: "Safety First",
    desc: "Trained lifeguards on duty during all operating hours for your peace of mind.",
  },
];

const tickets = [
  { name: "Swimming Pool", price: "R50", note: "per person" },
];

export default function Pool() {
  return (
    <section id="pool" className="py-24 bg-gradient-to-b from-dark-950 to-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-teal-400 font-semibold text-sm tracking-widest uppercase mb-3">
            Dive In
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">
            Swimming <span className="text-teal-400">Pool</span>
          </h2>
          <p className="text-stone-400 max-w-xl mx-auto text-lg">
            Escape the heat and unwind in our beautiful pool complex — perfect for
            families, couples, and social events.
          </p>
        </div>

        {/* Hero image */}
        <div className="relative h-72 sm:h-96 rounded-3xl overflow-hidden mb-16">
          <Image
            src="/pool.jpg"
            alt="Mahoriyele swimming pool"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-950/80 via-transparent" />
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center">
            <span className="glass px-6 py-2 rounded-full text-teal-300 font-bold text-sm">
              Open Daily 8AM – 7PM
            </span>
          </div>
        </div>

        {/* Perks */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {perks.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="glass rounded-2xl p-6 text-center hover:-translate-y-1 transition-transform">
              <div className="w-12 h-12 rounded-2xl bg-teal-500/20 flex items-center justify-center mx-auto mb-4">
                <Icon size={22} className="text-teal-400" />
              </div>
              <h4 className="font-bold text-white mb-2">{title}</h4>
              <p className="text-stone-400 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        {/* Pricing */}
        <div className="max-w-2xl mx-auto glass rounded-3xl p-8">
          <h3 className="font-display text-2xl font-bold text-white text-center mb-6">
            Pool <span className="text-teal-400">Pricing</span>
          </h3>
          <div className="space-y-3">
            {tickets.map((t) => (
              <div key={t.name} className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
                <div>
                  <p className="text-white font-medium text-sm">{t.name}</p>
                  <p className="text-stone-500 text-xs">{t.note}</p>
                </div>
                <span className="text-teal-400 font-bold">{t.price}</span>
              </div>
            ))}
          </div>
          <a
            href="#booking"
            className="mt-6 block text-center bg-teal-600 hover:bg-teal-500 text-white font-semibold py-3 rounded-full transition-all hover:scale-105"
          >
            Reserve Pool Access
          </a>
        </div>
      </div>
    </section>
  );
}
