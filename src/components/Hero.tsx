"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowDown, Star, MapPin, Clock, ChevronRight } from "lucide-react";

const slides = ["/pool.jpg", "/shisanyama.jpg", "/carwash.jpeg"];

export default function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Slideshow backgrounds */}
      {slides.map((src, i) => (
        <div
          key={src}
          className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000"
          style={{
            backgroundImage: `url('${src}')`,
            opacity: i === current ? 1 : 0,
          }}
        />
      ))}

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-dark-950 z-10" />

      {/* Animated orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-600/20 rounded-full blur-3xl animate-float z-10" />
      <div className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-gold-500/10 rounded-full blur-3xl animate-float z-10" style={{ animationDelay: "3s" }} />

      {/* Slide indicators */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-1 rounded-full transition-all duration-300 ${i === current ? "w-8 bg-brand-400" : "w-2 bg-white/30"}`}
          />
        ))}
      </div>

      <div className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-8 animate-fade-in border border-brand-500/30">
          <Star size={12} className="text-gold-400 fill-gold-400" />
          <span className="text-xs font-semibold text-stone-200 tracking-widest uppercase">
            Premium Lifestyle Destination · Ka-Mapayeni
          </span>
          <Star size={12} className="text-gold-400 fill-gold-400" />
        </div>

        {/* Headline */}
        <h1 className="font-display text-6xl sm:text-7xl lg:text-9xl font-bold leading-none mb-6 animate-slide-up">
          <span className="block text-white">Welcome to</span>
          <span className="block gradient-text">Mahoriyele</span>
        </h1>

        <p className="text-stone-300 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Shisanyama · Car Wash · Swimming Pool · Car Services
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <Link
            href="#booking"
            className="group bg-brand-500 hover:bg-brand-400 text-white font-bold px-10 py-4 rounded-full text-base transition-all hover:scale-105 fire-glow flex items-center gap-2 min-w-[200px] justify-center"
          >
            Book Now
            <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="#services"
            className="glass border border-white/20 hover:border-brand-400/60 text-white font-semibold px-10 py-4 rounded-full text-base transition-all hover:scale-105 min-w-[200px] text-center"
          >
            Explore Services
          </Link>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
          {[
            { icon: Star, value: "4.9★", label: "Rating" },
            { icon: MapPin, value: "1 Stop", label: "Destination" },
            { icon: Clock, value: "6AM–11PM", label: "Open Daily" },
          ].map(({ icon: Icon, value, label }) => (
            <div key={label} className="glass rounded-2xl px-6 py-3 flex items-center gap-3 border border-white/10">
              <Icon size={16} className="text-brand-400" />
              <div className="text-left">
                <p className="text-white font-bold text-sm">{value}</p>
                <p className="text-stone-400 text-xs">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <ArrowDown size={20} className="text-brand-400" />
      </div>
    </section>
  );
}
