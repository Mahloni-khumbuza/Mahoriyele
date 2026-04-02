"use client";

import Image from "next/image";
import { useState } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";

const photos = [
  { src: "/gallery/1.jpeg", alt: "Mahoriyele 1", category: "Shisanyama" },
  { src: "/gallery/2.jpeg", alt: "Mahoriyele 2", category: "Pool" },
  { src: "/gallery/3.jpeg", alt: "Mahoriyele 3", category: "Car Wash" },
  { src: "/gallery/4.jpeg", alt: "Mahoriyele 4", category: "Car Service" },
  { src: "/gallery/5.jpeg", alt: "Mahoriyele 5", category: "Car Service" },
  { src: "/gallery/6.jpeg", alt: "Mahoriyele 6", category: "Shisanyama" },
  { src: "/gallery/7.jpg",  alt: "Mahoriyele 7", category: "Vibes" },
  { src: "/gallery/8.jpeg", alt: "Mahoriyele 8", category: "Vibes" },
  { src: "/gallery/9.jpeg", alt: "Mahoriyele 9", category: "Shisanyama" },
  { src: "/gallery/10.jpeg", alt: "Mahoriyele 10", category: "Pool" },
  { src: "/gallery/11.jpeg", alt: "Mahoriyele 11", category: "Vibes" },
];

const categories = ["All", "Shisanyama", "Pool", "Car Wash", "Car Service", "Vibes"];

export default function Gallery() {
  const [selected, setSelected] = useState<number | null>(null);
  const [filter, setFilter] = useState("All");

  const filtered = filter === "All" ? photos : photos.filter((p) => p.category === filter);

  const prev = () => setSelected((i) => (i === null || i === 0 ? filtered.length - 1 : i - 1));
  const next = () => setSelected((i) => (i === null ? 0 : (i + 1) % filtered.length));

  return (
    <section id="gallery" className="py-24 bg-gradient-to-b from-dark-900 to-dark-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-10">
          <p className="text-brand-400 font-semibold text-sm tracking-widest uppercase mb-3">
            Visual Tour
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">
            Our <span className="gradient-text">Gallery</span>
          </h2>
          <p className="text-stone-400 max-w-md mx-auto">
            A glimpse into the Mahoriyele experience.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                filter === cat
                  ? "bg-brand-500 text-white shadow-lg shadow-brand-500/30 scale-105"
                  : "glass text-stone-300 hover:text-white border border-white/10 hover:border-brand-500/40"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry grid */}
        <div className="columns-2 sm:columns-3 lg:columns-4 gap-3 space-y-3">
          {filtered.map((photo, i) => (
            <div
              key={photo.src}
              onClick={() => setSelected(i)}
              className="relative break-inside-avoid overflow-hidden rounded-2xl cursor-pointer group shadow-md"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={600}
                height={400}
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              {/* Category badge */}
              <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0">
                <span className="bg-brand-500/90 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full">
                  {photo.category}
                </span>
              </div>
              {/* Zoom icon */}
              <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-1 group-hover:translate-y-0">
                <div className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <ZoomIn size={14} className="text-white" />
                </div>
              </div>
              {/* Glow border */}
              <div className="absolute inset-0 rounded-2xl ring-2 ring-brand-500/0 group-hover:ring-brand-500/50 transition-all duration-300" />
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selected !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md"
          onClick={() => setSelected(null)}
        >
          {/* Close */}
          <button
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors z-10"
            onClick={() => setSelected(null)}
          >
            <X size={18} />
          </button>

          {/* Counter */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 glass px-4 py-1.5 rounded-full text-white text-xs font-semibold border border-white/10">
            {selected + 1} / {filtered.length}
          </div>

          {/* Prev */}
          <button
            className="absolute left-4 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors z-10"
            onClick={(e) => { e.stopPropagation(); prev(); }}
          >
            <ChevronLeft size={22} />
          </button>

          {/* Image */}
          <div
            className="relative max-w-5xl max-h-[85vh] w-full px-16"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={filtered[selected].src}
              alt={filtered[selected].alt}
              width={1200}
              height={800}
              className="w-full h-auto max-h-[85vh] object-contain rounded-2xl shadow-2xl"
            />
            {/* Category label */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
              <span className="glass px-4 py-1.5 rounded-full text-white text-xs font-bold border border-white/10">
                {filtered[selected].category}
              </span>
            </div>
          </div>

          {/* Next */}
          <button
            className="absolute right-4 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors z-10"
            onClick={(e) => { e.stopPropagation(); next(); }}
          >
            <ChevronRight size={22} />
          </button>
        </div>
      )}
    </section>
  );
}
