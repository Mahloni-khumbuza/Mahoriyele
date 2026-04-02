import Link from "next/link";
import { Flame, MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-dark-950 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="bg-brand-500 rounded-full p-1.5">
                <Flame size={18} className="text-white" />
              </span>
              <span className="font-display font-bold text-xl gradient-text">Mahoriyele</span>
            </div>
            <p className="text-stone-400 text-sm leading-relaxed max-w-xs mb-6">
              Your ultimate lifestyle destination — authentic shisanyama, professional car
              wash, refreshing pool, and expert car services, all in one place.
            </p>

            {/* Contact details */}
            <div className="space-y-2.5 mb-6">
              <a href="https://maps.google.com/?q=MR64+JG+Ka-Mapayeni+South+Africa" target="_blank" rel="noopener noreferrer" className="flex items-start gap-2.5 text-stone-400 hover:text-brand-400 transition-colors text-sm">
                <MapPin size={14} className="text-brand-400 mt-0.5 flex-shrink-0" />
                MR64+JG, Ka-Mapayeni, 0826, South Africa
              </a>
              <a href="tel:+27742503466" className="flex items-center gap-2.5 text-stone-400 hover:text-brand-400 transition-colors text-sm">
                <Phone size={14} className="text-brand-400 flex-shrink-0" />
                074 250 3466
              </a>
              <a href="mailto:mahoriyelecomplex@gmail.com" className="flex items-center gap-2.5 text-stone-400 hover:text-brand-400 transition-colors text-sm">
                <Mail size={14} className="text-brand-400 flex-shrink-0" />
                mahoriyelecomplex@gmail.com
              </a>
              <div className="flex items-center gap-2.5 text-stone-400 text-sm">
                <Clock size={14} className="text-brand-400 flex-shrink-0" />
                Mon – Sun: 6:00 AM – 11:00 PM
              </div>
            </div>

            {/* Social links */}
            <div className="flex gap-3">
              {[
                { icon: Facebook, label: "Facebook", color: "hover:bg-blue-600/20 hover:border-blue-500/40 hover:text-blue-400" },
                { icon: Instagram, label: "Instagram", color: "hover:bg-pink-600/20 hover:border-pink-500/40 hover:text-pink-400" },
                { icon: Twitter, label: "Twitter", color: "hover:bg-sky-600/20 hover:border-sky-500/40 hover:text-sky-400" },
              ].map(({ icon: Icon, label, color }) => (
                <button
                  key={label}
                  aria-label={label}
                  className={`w-9 h-9 glass rounded-full flex items-center justify-center text-stone-400 border border-white/10 transition-all ${color}`}
                >
                  <Icon size={15} />
                </button>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h5 className="text-white font-bold text-xs mb-5 uppercase tracking-widest">Services</h5>
            <ul className="space-y-3">
              {[
                { label: "Shisanyama", href: "#chisanyama" },
                { label: "Car Wash", href: "#carwash" },
                { label: "Swimming Pool", href: "#pool" },
                { label: "Car Services", href: "#carservice" },
              ].map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className="text-stone-400 hover:text-brand-400 text-sm transition-colors flex items-center gap-2 group">
                    <span className="w-1 h-1 rounded-full bg-brand-500/50 group-hover:bg-brand-400 transition-colors" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="text-white font-bold text-xs mb-5 uppercase tracking-widest">Quick Links</h5>
            <ul className="space-y-3">
              {[
                { label: "Book Online", href: "#booking" },
                { label: "Gallery", href: "#gallery" },
                { label: "Testimonials", href: "#testimonials" },
                { label: "Contact Us", href: "#contact" },
              ].map(({ label, href }) => (
                <li key={label}>
                  <Link href={href} className="text-stone-400 hover:text-brand-400 text-sm transition-colors flex items-center gap-2 group">
                    <span className="w-1 h-1 rounded-full bg-brand-500/50 group-hover:bg-brand-400 transition-colors" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-stone-500 text-xs">
            &copy; {new Date().getFullYear()} Mahoriyele Complex. All rights reserved.
          </p>
          <p className="text-stone-600 text-xs">
            Ka-Mapayeni, Limpopo · South Africa
          </p>
        </div>
      </div>
    </footer>
  );
}
