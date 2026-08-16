"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "#" },
  { label: "About", href: "#about" },
  { label: "Subjects", href: "#subjects" },
  { label: "Classes", href: "#programs" },
  { label: "Pricing", href: "#pricing" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-[100] px-6 py-4">
      <nav className="max-w-7xl mx-auto bg-white/80 backdrop-blur-md rounded-full px-6 py-3 flex items-center justify-between border border-neutral-200 shadow-sm">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2 md:gap-3">
          <div className="w-8 h-8 md:w-10 md:h-10 bg-brand-purple rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-lg md:text-xl">B</span>
          </div>
          <span className="font-primary font-bold text-xl md:text-2xl tracking-tight">
            BrightPath
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8 font-medium">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="hover:text-brand-purple transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-2 md:gap-4">
          <a
            href="#contact"
            className="hidden md:flex bg-brand-purple text-white px-6 py-2.5 rounded-full font-semibold hover:bg-black transition-all"
          >
            Book Consultation
          </a>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-text-primary"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="absolute top-20 left-6 right-6 bg-white rounded-2xl shadow-2xl border border-neutral-100 p-6 lg:hidden z-[101]">
          <div className="flex flex-col gap-4 font-medium text-lg text-center">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 border-b border-neutral-50 hover:text-brand-purple"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2">
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="block bg-brand-purple text-white py-4 rounded-full font-bold shadow-lg"
              >
                Book Consultation
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
