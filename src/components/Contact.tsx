"use client";

import { MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter } from "lucide-react";

const info = [
  {
    icon: MapPin,
    label: "Location",
    value: "MR64+JG, Ka-Mapayeni, 0826, Ka-Mapayeni, South Africa",
    color: "text-brand-400",
    href: "https://maps.google.com/?q=MR64%2BJG+Ka-Mapayeni+South+Africa",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+27 11 123 4567",
    color: "text-green-400",
    href: "tel:+27111234567",
  },
  {
    icon: Mail,
    label: "Email",
    value: "mahoriyelecomplex@gmail.com",
    color: "text-blue-400",
    href: "mailto:mahoriyelecomplex@gmail.com",
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Monday – Sunday: 6AM – 11PM",
    color: "text-gold-400",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-dark-900 to-dark-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <p className="text-brand-400 font-semibold text-sm tracking-widest uppercase mb-3">
            Get In Touch
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">
            Find <span className="gradient-text">Us</span>
          </h2>
          <p className="text-stone-400 max-w-md mx-auto">
            We&apos;d love to hear from you. Visit us in person or reach out digitally.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Info cards */}
          <div className="space-y-4">
            {info.map(({ icon: Icon, label, value, color, href }) => (
              <div key={label} className="glass rounded-2xl p-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
                  <Icon size={18} className={color} />
                </div>
                <div>
                  <p className="text-stone-400 text-xs font-medium uppercase tracking-wider mb-0.5">
                    {label}
                  </p>
                  {href ? (
                    <a href={href} className={`font-semibold text-sm ${color} hover:underline`}>
                      {value}
                    </a>
                  ) : (
                    <p className="text-white font-semibold text-sm">{value}</p>
                  )}
                </div>
              </div>
            ))}

            {/* Social */}
            <div className="glass rounded-2xl p-5">
              <p className="text-stone-400 text-xs font-medium uppercase tracking-wider mb-4">
                Follow Us
              </p>
              <div className="flex gap-3">
                {[
                  { icon: Facebook, label: "Facebook", color: "hover:text-blue-400" },
                  { icon: Instagram, label: "Instagram", color: "hover:text-pink-400" },
                  { icon: Twitter, label: "X/Twitter", color: "hover:text-sky-400" },
                ].map(({ icon: Icon, label, color }) => (
                  <button
                    key={label}
                    aria-label={label}
                    className={`w-10 h-10 glass rounded-full flex items-center justify-center text-stone-400 ${color} transition-colors`}
                  >
                    <Icon size={16} />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Map placeholder */}
          <div className="glass rounded-3xl overflow-hidden h-80 lg:h-full min-h-[320px] relative flex items-center justify-center">
            <div className="text-center">
              <MapPin size={48} className="text-brand-500 mx-auto mb-3" />
              <p className="text-white font-bold text-lg mb-1">Mahoriyele</p>
              <p className="text-stone-400 text-sm">Ka-Mapayeni, 0826</p>
              <p className="text-stone-400 text-sm mb-4">South Africa</p>
              <a
                href="https://maps.google.com/?q=MR64%2BJG+Ka-Mapayeni+South+Africa"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-brand-500 hover:bg-brand-400 text-white text-sm font-semibold px-6 py-2.5 rounded-full transition-all hover:scale-105 inline-block"
              >
                Get Directions
              </a>
            </div>
            <div className="absolute inset-0 bg-gradient-to-br from-brand-900/20 to-transparent pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
}
