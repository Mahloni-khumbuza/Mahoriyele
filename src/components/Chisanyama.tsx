"use client";

import Image from "next/image";
import { Flame, Clock, Users } from "lucide-react";

const menuItems = [
  { category: "Meat (per kg)", items: [
    { name: "T Bone", weight: "/kg", price: "" },
    { name: "Brisket", weight: "/kg", price: "" },
    { name: "Pork", weight: "/kg", price: "" },
    { name: "Chakalaka Wors", weight: "/kg", price: "" },
    { name: "Boere Wors", weight: "/kg", price: "" },
    { name: "Wings", weight: "/kg", price: "" },
  ]},
  { category: "Chicken", items: [
    { name: "Full Chicken (with sides)", weight: "", price: "R120" },
    { name: "Half Chicken", weight: "", price: "R60" },
    { name: "Quarter Chicken", weight: "", price: "R35" },
  ]},
  { category: "Sides & Extras", items: [
    { name: "Sides (Chakalaka/Beetroot/Cabbage)", weight: "", price: "R10" },
    { name: "Archa", weight: "", price: "R5" },
    { name: "Pap", weight: "", price: "R10" },
  ]},
];

export default function Chisanyama() {
  return (
    <section id="chisanyama" className="py-24 bg-gradient-to-b from-dark-900 to-dark-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <p className="text-brand-400 font-semibold text-sm tracking-widest uppercase mb-3">
              Open Fire Grill
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-6">
              Authentic <span className="gradient-text">Shisanyama</span>
            </h2>
            <p className="text-stone-400 text-lg leading-relaxed mb-8">
              Shisanyama — meaning &ldquo;place of meat&rdquo; — is our beating heart. We grill over real
              wood coals, seasoning with generations-old recipes that fill the air with
              irresistible smoky aromas.
            </p>
            <div className="flex flex-wrap gap-4">
              {[
                { icon: Flame, label: "Wood-fire grilled" },
                { icon: Clock, label: "Mon–Sun 8:00AM – 9:00PM" },
                { icon: Users, label: "Group bookings welcome" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 glass px-4 py-2 rounded-full text-sm text-stone-300">
                  <Icon size={14} className="text-brand-400" />
                  {label}
                </div>
              ))}
            </div>
          </div>
          <div className="relative h-80 lg:h-96 rounded-3xl overflow-hidden fire-glow">
            <Image
              src="/shisanyama.jpg"
              alt="Shisanyama grilled meats"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-950/70 via-transparent" />
            <div className="absolute bottom-4 left-4">
              <span className="glass px-4 py-2 rounded-full text-sm font-bold text-brand-300">
                Grilled fresh daily
              </span>
            </div>
          </div>
        </div>

        {/* Menu */}
        <div>
          <h3 className="font-display text-3xl font-bold text-white text-center mb-10">
            Our <span className="gradient-text">Menu</span>
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {menuItems.map((cat) => (
              <div key={cat.category} className="glass rounded-3xl p-6">
                <h4 className="text-brand-400 font-bold text-xs tracking-widest uppercase mb-4">
                  {cat.category}
                </h4>
                <div className="space-y-3">
                  {cat.items.map((item) => (
                    <div key={item.name} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                      <div>
                        <p className="text-white text-sm font-medium">{item.name}</p>
                        {item.weight && (
                          <p className="text-stone-500 text-xs">{item.weight}</p>
                        )}
                      </div>
                      <span className="text-brand-400 font-bold text-sm">{item.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Delivery note */}
        <div className="mt-10 glass rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <p className="text-white font-semibold">
            📦 Place your order above <span className="text-brand-400">R200</span> and we&apos;ll braai and deliver to your doorstep
          </p>
          <p className="text-stone-400 text-sm whitespace-nowrap">
            Under R200 — transport fee <span className="text-brand-400 font-bold">R15</span>
          </p>
        </div>
      </div>
    </section>
  );
}
