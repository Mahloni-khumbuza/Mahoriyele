"use client";

import { Flame, Droplets, Waves, Wrench } from "lucide-react";
import Link from "next/link";

const services = [
  {
    id: "chisanyama",
    icon: Flame,
    color: "from-orange-600 to-red-700",
    glow: "hover:shadow-orange-600/30",
    badge: "bg-orange-500/20 text-orange-300",
    title: "Shisanyama",
    tagline: "Authentic Braai & BBQ",
    desc: "Savour freshly grilled meats seasoned with traditional spices. Our open-fire grill delivers that unmistakable smoky flavour every time.",
    highlights: ["Free-range beef & chicken", "Traditional peri-peri", "Live grill station"],
    href: "#chisanyama",
  },
  {
    id: "carwash",
    icon: Droplets,
    color: "from-blue-600 to-cyan-700",
    glow: "hover:shadow-blue-600/30",
    badge: "bg-blue-500/20 text-blue-300",
    title: "Car Wash",
    tagline: "Showroom Shine",
    desc: "From a quick exterior rinse to a full valet detail — our trained team uses premium products to leave your vehicle spotlessly clean.",
    highlights: ["Full interior valet", "Foam & wax treatment", "Express 20-min wash"],
    href: "#carwash",
  },
  {
    id: "pool",
    icon: Waves,
    color: "from-teal-500 to-emerald-700",
    glow: "hover:shadow-teal-500/30",
    badge: "bg-teal-500/20 text-teal-300",
    title: "Swimming Pool",
    tagline: "Relax & Unwind",
    desc: "Dive into our crystal-clear pool. Enjoy cocktails poolside, lounge in the sun, or host your next event in our private pool area.",
    highlights: ["Heated year-round", "Private cabanas", "Kids splash zone"],
    href: "#pool",
  },
  {
    id: "carservice",
    icon: Wrench,
    color: "from-purple-600 to-violet-800",
    glow: "hover:shadow-purple-600/30",
    badge: "bg-purple-500/20 text-purple-300",
    title: "Car Services",
    tagline: "Expert Mechanics",
    desc: "Our certified technicians handle everything from oil changes and tyre rotations to diagnostics and full mechanical repairs.",
    highlights: ["Oil & filter change", "Tyre & brake service", "Full diagnostics"],
    href: "#carservice",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* Section header */}
      <div className="text-center mb-16">
        <p className="text-brand-400 font-semibold text-sm tracking-widest uppercase mb-3">
          Everything You Need
        </p>
        <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">
          Our <span className="gradient-text">Services</span>
        </h2>
        <p className="text-stone-400 max-w-xl mx-auto text-base">
          Four world-class experiences brought together for your convenience and pleasure.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((s) => {
          const Icon = s.icon;
          return (
            <Link
              key={s.id}
              href={s.href}
              className={`group relative glass rounded-3xl p-6 flex flex-col transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${s.glow}`}
            >
              {/* Icon */}
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                <Icon size={26} className="text-white" />
              </div>

              {/* Badge */}
              <span className={`text-xs font-semibold px-3 py-1 rounded-full self-start mb-3 ${s.badge}`}>
                {s.tagline}
              </span>

              <h3 className="font-display text-xl font-bold text-white mb-2">{s.title}</h3>
              <p className="text-stone-400 text-sm leading-relaxed mb-5 flex-1">{s.desc}</p>

              <ul className="space-y-1.5">
                {s.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2 text-xs text-stone-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-400 flex-shrink-0" />
                    {h}
                  </li>
                ))}
              </ul>

              <div className="mt-5 text-brand-400 text-xs font-semibold group-hover:text-brand-300 transition-colors">
                Learn more →
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
