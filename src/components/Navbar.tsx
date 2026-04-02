"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Flame } from "lucide-react";

const links = [
  { href: "#services", label: "Services" },
  { href: "#chisanyama", label: "Shisanyama" },
  { href: "#carwash", label: "Car Wash" },
  { href: "#pool", label: "Pool" },
  { href: "#carservice", label: "Car Service" },
  { href: "#gallery", label: "Gallery" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = links.map((l) => l.href.replace("#", ""));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive("#" + e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "glass shadow-lg shadow-black/40 py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <span className="bg-brand-500 rounded-full p-1.5 group-hover:bg-brand-400 transition-colors">
            <Flame size={20} className="text-white" />
          </span>
          <span className="font-display font-bold text-xl tracking-wide">
            <span className="gradient-text">Mahoriyele</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`relative text-sm px-3 py-2 rounded-full font-medium transition-all duration-200 ${
                active === l.href
                  ? "text-brand-400 bg-brand-500/10"
                  : "text-stone-300 hover:text-white hover:bg-white/5"
              }`}
            >
              {l.label}
              {active === l.href && (
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-brand-400 rounded-full" />
              )}
            </Link>
          ))}
          <a
            href="https://wa.me/27604441771?text=Hi%20Mahoriyele!%20I'd%20like%20to%20make%20a%20booking."
            target="_blank"
            rel="noopener noreferrer"
            className="ml-3 bg-brand-500 hover:bg-brand-400 text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-all hover:scale-105 fire-glow"
          >
            Book Now
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          className="lg:hidden text-stone-200 hover:text-brand-400 transition-colors p-1"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="glass mx-4 mt-2 rounded-2xl p-5 space-y-1 border border-white/10">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`block font-medium py-2.5 px-3 rounded-xl transition-colors text-sm ${
                active === l.href
                  ? "text-brand-400 bg-brand-500/10"
                  : "text-stone-200 hover:text-brand-400 hover:bg-white/5"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <a
            href="https://wa.me/27604441771?text=Hi%20Mahoriyele!%20I'd%20like%20to%20make%20a%20booking."
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="block mt-3 bg-brand-500 text-white text-center font-semibold py-3 rounded-full text-sm hover:bg-brand-400 transition-colors"
          >
            Book Now
          </a>
        </div>
      </div>
    </header>
  );
}
