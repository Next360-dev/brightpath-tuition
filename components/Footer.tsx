"use client";

import { MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-black text-white pt-24 pb-12 overflow-hidden relative" id="contact">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 relative z-10">
        {/* Brand */}
        <div className="lg:col-span-4 space-y-8 text-center lg:text-left" data-animation-on-scroll="">
          <div className="flex items-center justify-center lg:justify-start gap-3">
            <div className="w-10 h-10 bg-brand-purple rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xl">B</span>
            </div>
            <span className="font-primary font-bold text-4xl">BrightPath</span>
          </div>
          <p className="text-gray-400 text-lg max-w-sm">
            Quality learning support from experienced tutors, delivered in a
            comfortable and focused environment. Helping students build strong
            foundations.
          </p>
          <div className="space-y-2 text-gray-300">
            <p>
              <strong>Phone:</strong> +91 XXXXX XXXXX
            </p>
            <p>
              <strong>WhatsApp:</strong> +91 XXXXX XXXXX
            </p>
          </div>
        </div>

        {/* Quick Links */}
        <div className="lg:col-span-2 space-y-6" data-animation-on-scroll="">
          <h4 className="font-bold text-xl">Quick Links</h4>
          <ul className="space-y-3 text-gray-400">
            {["Home", "About Us", "Subjects", "Classes", "Pricing"].map((l) => (
              <li key={l}>
                <a href="#" className="hover:text-white transition-colors">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Subjects */}
        <div className="lg:col-span-2 space-y-6" data-animation-on-scroll="">
          <h4 className="font-bold text-xl">Subjects</h4>
          <ul className="space-y-3 text-gray-400">
            {["Mathematics", "Science", "English", "Commerce", "Foundation"].map(
              (s) => (
                <li key={s}>
                  <a href="#" className="hover:text-white transition-colors">
                    {s}
                  </a>
                </li>
              )
            )}
          </ul>
        </div>

        {/* Social + WhatsApp */}
        <div className="lg:col-span-4 space-y-6" data-animation-on-scroll="">
          <h4 className="font-bold text-xl">Follow Us</h4>
          <div className="flex gap-4">
            {["Facebook", "Twitter", "LinkedIn"].map((social) => (
              <a
                key={social}
                href="#"
                className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white transition-all group"
              >
                <span className="text-sm group-hover:text-black">
                  {social[0]}
                </span>
              </a>
            ))}
          </div>
          <div className="pt-6 flex flex-col items-center lg:items-start">
            <h4 className="font-bold text-lg mb-4">Enrollment Query</h4>
            <a
              href="https://wa.me/91XXXXXXXXXX"
              className="bg-brand-green text-black px-6 py-3 rounded-full font-bold flex items-center gap-2 w-fit hover:scale-105 transition-transform"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 relative z-10">
        <p>Copyright &copy; 2024 BrightPath Home Tuition | All Rights Reserved</p>
        <p>Your Path to Academic Excellence</p>
      </div>

      {/* Decorative spinning element */}
      <div className="absolute -bottom-24 -right-12 w-64 h-64 opacity-20 pointer-events-none">
        <svg className="w-full h-full animation-spin-slow" viewBox="0 0 100 100" fill="white">
          <polygon points="50,5 61,40 98,40 68,62 79,97 50,75 21,97 32,62 2,40 39,40" />
        </svg>
      </div>
    </footer>
  );
}
