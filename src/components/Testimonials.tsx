"use client";

import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Rambo",
    role: "Regular Customer",
    rating: 5,
    text: "The shisanyama here is absolutely incredible. Best braai in town — the peri-peri chicken is to die for. Always come back!",
    avatar: "R",
    color: "from-orange-500 to-red-600",
  },
  {
    name: "Masesi",
    role: "Pool & Dining",
    rating: 5,
    text: "Spent the whole Sunday by the pool and had an amazing meal afterwards. Such a great combination in one place. Highly recommend!",
    avatar: "M",
    color: "from-teal-500 to-emerald-600",
  },
  {
    name: "Shamain",
    role: "Car Wash Client",
    rating: 5,
    text: "Got the full detail — my car looks brand new. While they worked, I grabbed food from the shisanyama. Perfect experience.",
    avatar: "S",
    color: "from-blue-500 to-cyan-600",
  },
  {
    name: "Zanele",
    role: "Car Service Client",
    rating: 5,
    text: "Transparent pricing, no hidden costs. The mechanics explained everything clearly. Will definitely bring my car back.",
    avatar: "Z",
    color: "from-purple-500 to-violet-600",
  },
  {
    name: "Risuna",
    role: "Regular Customer",
    rating: 5,
    text: "Amazing experience every time. The vibes are unmatched — good food, clean pool, and friendly staff. This is my go-to spot!",
    avatar: "R",
    color: "from-pink-500 to-rose-600",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-dark-950 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <p className="text-brand-400 font-semibold text-sm tracking-widest uppercase mb-3">
            What Customers Say
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">
            Loved by <span className="gradient-text">the Community</span>
          </h2>
          <p className="text-stone-400 max-w-md mx-auto">
            Real experiences from our valued customers.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {reviews.map((r, i) => (
            <div
              key={r.name}
              className="glass rounded-3xl p-6 hover:-translate-y-2 transition-all duration-300 hover:shadow-xl border border-white/5 hover:border-white/10 flex flex-col"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              {/* Quote icon */}
              <Quote size={24} className="text-brand-500/40 mb-3" />

              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: r.rating }).map((_, i) => (
                  <Star key={i} size={13} className="text-gold-400 fill-gold-400" />
                ))}
              </div>

              <p className="text-stone-300 text-sm leading-relaxed flex-1 mb-6">
                &ldquo;{r.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${r.color} flex items-center justify-center text-white text-xs font-bold flex-shrink-0 shadow-lg`}>
                  {r.avatar}
                </div>
                <div>
                  <p className="text-white text-sm font-bold">{r.name}</p>
                  <p className="text-stone-500 text-xs">{r.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
