"use client";

import Image from "next/image";
import { Wrench, Settings, Battery, Gauge, ShieldCheck, Timer } from "lucide-react";

const services = [
  { icon: Settings, name: "Oil & Filter Change", price: "From R 350", desc: "Full synthetic, semi-synthetic, or conventional oil." },
  { icon: Gauge, name: "Tyre Service", price: "From R 200", desc: "Rotation, balancing, inflation check & replacement." },
  { icon: Wrench, name: "Brake Service", price: "From R 600", desc: "Pad replacement, rotor inspection, brake fluid top-up." },
  { icon: Battery, name: "Battery & Electrical", price: "From R 150", desc: "Testing, replacement, alternator & starter checks." },
  { icon: ShieldCheck, name: "Full Diagnostics", price: "R 300", desc: "OBD-II scan for fault codes & system health check." },
  { icon: Timer, name: "Service Plan Package", price: "From R 1 200", desc: "Complete annual service — fluids, filters, belts & more." },
];

export default function CarService() {
  return (
    <section id="carservice" className="py-24 bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <p className="text-purple-400 font-semibold text-sm tracking-widest uppercase mb-3">
              Certified Mechanics
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-6">
              Expert <span className="text-purple-400">Car Services</span>
            </h2>
            <p className="text-stone-400 text-lg leading-relaxed mb-8">
              While you enjoy a meal or relax by the pool, our certified technicians
              take care of your vehicle. Modern equipment, genuine parts, and
              transparent pricing — every time.
            </p>
            <div className="grid grid-cols-3 gap-4">
              {[
                { value: "12+", label: "Years Experience" },
                { value: "5 000+", label: "Cars Serviced" },
                { value: "100%", label: "Guaranteed" },
              ].map(({ value, label }) => (
                <div key={label} className="glass rounded-2xl p-4 text-center">
                  <p className="text-purple-400 font-black text-xl">{value}</p>
                  <p className="text-stone-400 text-xs mt-1">{label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative h-80 lg:h-96 rounded-3xl overflow-hidden">
            <Image
              src="/carservices.jpg"
              alt="Professional car service"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-950/60 via-transparent" />
          </div>
        </div>

        {/* Services grid */}
        <h3 className="font-display text-3xl font-bold text-white text-center mb-10">
          What We <span className="text-purple-400">Fix</span>
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map(({ icon: Icon, name, price, desc }) => (
            <div
              key={name}
              className="glass rounded-2xl p-6 flex gap-4 hover:-translate-y-1 transition-all hover:border-purple-500/30 border border-transparent"
            >
              <div className="w-11 h-11 rounded-xl bg-purple-500/20 flex items-center justify-center flex-shrink-0">
                <Icon size={20} className="text-purple-400" />
              </div>
              <div>
                <h4 className="text-white font-bold text-sm mb-1">{name}</h4>
                <p className="text-stone-400 text-xs leading-relaxed mb-2">{desc}</p>
                <span className="text-purple-400 font-bold text-sm">{price}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href="#booking"
            className="inline-block bg-purple-600 hover:bg-purple-500 text-white font-bold px-10 py-4 rounded-full transition-all hover:scale-105"
          >
            Book a Service
          </a>
        </div>
      </div>
    </section>
  );
}
