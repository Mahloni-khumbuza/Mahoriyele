"use client";

import Image from "next/image";
import { Droplets, Clock, CheckCircle2 } from "lucide-react";

const packages = [
  {
    name: "Normal Car",
    price: "R70",
    duration: "",
    color: "border-blue-500/40",
    badge: "bg-blue-500/20 text-blue-300",
    features: ["Exterior wash", "Tyre shine", "Window wipe"],
    popular: false,
  },
  {
    name: "Truck / TLB",
    price: "R150",
    duration: "",
    color: "border-brand-500",
    badge: "bg-brand-500/20 text-brand-300",
    features: ["Full exterior wash", "Tyre shine", "Window wipe"],
    popular: true,
  },
  {
    name: "Taxi",
    price: "R80",
    duration: "",
    color: "border-gold-500/40",
    badge: "bg-gold-500/20 text-gold-400",
    features: ["Exterior wash", "Tyre shine", "Window wipe"],
    popular: false,
  },
];

export default function CarWash() {
  return (
    <section id="carwash" className="py-24 bg-dark-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="relative h-80 lg:h-96 rounded-3xl overflow-hidden order-2 lg:order-1">
            <Image
              src="/carwash.jpeg"
              alt="Professional car wash"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-950/60 via-transparent" />
          </div>
          <div className="order-1 lg:order-2">
            <p className="text-blue-400 font-semibold text-sm tracking-widest uppercase mb-3">
              Spotless Every Time
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-6">
              Professional <span className="text-blue-400">Car Wash</span>
            </h2>
            <p className="text-stone-400 text-lg leading-relaxed mb-8">
              From a 20-minute express wash to a meticulous full-detail session, our
              trained team uses premium eco-friendly products to make your car shine
              inside and out.
            </p>
            <div className="flex flex-wrap gap-4">
              {[
                { icon: Droplets, label: "Eco-friendly products" },
                { icon: Clock, label: "Open 6AM – 8PM" },
                { icon: CheckCircle2, label: "Satisfaction guaranteed" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 glass px-4 py-2 rounded-full text-sm text-stone-300">
                  <Icon size={14} className="text-blue-400" />
                  {label}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Packages */}
        <h3 className="font-display text-3xl font-bold text-white text-center mb-10">
          Wash <span className="text-blue-400">Packages</span>
        </h3>
        <div className="grid md:grid-cols-3 gap-6">
          {packages.map((pkg) => (
            <div
              key={pkg.name}
              className={`relative glass rounded-3xl p-7 border-2 ${pkg.color} transition-all hover:-translate-y-1 hover:shadow-xl`}
            >
              {pkg.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-brand-500 text-white text-xs font-bold px-4 py-1 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}
              <div className="mb-4">
                <span className={`text-xs font-semibold px-3 py-1 rounded-full ${pkg.badge}`}>
                  {pkg.duration}
                </span>
              </div>
              <h4 className="font-display text-xl font-bold text-white mb-1">{pkg.name}</h4>
              <p className="text-3xl font-black text-white mb-6">
                {pkg.price}
              </p>
              <ul className="space-y-2.5 mb-7">
                {pkg.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-stone-300">
                    <CheckCircle2 size={14} className="text-blue-400 mt-0.5 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#booking"
                className="block text-center bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3 rounded-full transition-all hover:scale-105 text-sm"
              >
                Book This Package
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
