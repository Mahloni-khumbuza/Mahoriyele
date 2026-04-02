"use client";

import { MessageCircle, Flame, Droplets, Waves, Wrench } from "lucide-react";

const WHATSAPP_NUMBER = "27604441771";

const services = [
  {
    icon: Flame,
    title: "Shisanyama",
    desc: "Book a table or order braai",
    color: "from-orange-600 to-red-700",
    message: "Hi Mahoriyele! I'd like to book a table at the Shisanyama.",
  },
  {
    icon: Droplets,
    title: "Car Wash",
    desc: "Normal R70 · Taxi R80 · Truck R150",
    color: "from-blue-600 to-cyan-700",
    message: "Hi Mahoriyele! I'd like to book a car wash.",
  },
  {
    icon: Waves,
    title: "Swimming Pool",
    desc: "R50 per person",
    color: "from-teal-500 to-emerald-700",
    message: "Hi Mahoriyele! I'd like to book the swimming pool.",
  },
  {
    icon: Wrench,
    title: "Car Services",
    desc: "Oil change, tyres, brakes & more",
    color: "from-purple-600 to-violet-800",
    message: "Hi Mahoriyele! I'd like to book a car service.",
  },
];

export default function Booking() {
  const openWhatsApp = (message: string) => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <section id="booking" className="py-24 bg-dark-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-brand-400 font-semibold text-sm tracking-widest uppercase mb-3">
            Reservations
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">
            Book via <span className="gradient-text">WhatsApp</span>
          </h2>
          <p className="text-stone-400 max-w-md mx-auto">
            Choose a service below and we&apos;ll open a WhatsApp chat directly with us.
          </p>
        </div>

        {/* Service cards */}
        <div className="grid sm:grid-cols-2 gap-5 mb-10">
          {services.map((s) => {
            const Icon = s.icon;
            return (
              <button
                key={s.title}
                onClick={() => openWhatsApp(s.message)}
                className="group glass rounded-3xl p-6 text-left flex items-center gap-5 border border-white/5 hover:border-green-500/30 hover:-translate-y-1 transition-all duration-300 hover:shadow-xl hover:shadow-green-500/10"
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                  <Icon size={24} className="text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-white font-bold text-base mb-1">{s.title}</h3>
                  <p className="text-stone-400 text-sm">{s.desc}</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-green-500 group-hover:border-green-500 transition-all duration-300">
                  <MessageCircle size={16} className="text-green-400 group-hover:text-white transition-colors" />
                </div>
              </button>
            );
          })}
        </div>

        {/* General WhatsApp CTA */}
        <div className="text-center">
          <button
            onClick={() => openWhatsApp("Hi Mahoriyele! I'd like to make a booking.")}
            className="inline-flex items-center gap-3 bg-green-500 hover:bg-green-400 text-white font-bold px-10 py-4 rounded-full transition-all hover:scale-105 shadow-lg shadow-green-500/30 text-base"
          >
            <MessageCircle size={20} />
            Chat with Us on WhatsApp
          </button>
          <p className="text-stone-500 text-xs mt-3">+27 60 444 1771</p>
        </div>
      </div>
    </section>
  );
}
