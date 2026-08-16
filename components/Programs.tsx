"use client";

import { motion } from "framer-motion";

const PROGRAMS = [
  {
    number: "01",
    title: "Primary & Middle School",
    description:
      "Foundation learning support, concept building, and homework assistance for students from Class 1 to 8 across all boards.",
    badge: "Class 1 – 8 (CBSE/ICSE/State)",
    linkText: "Discuss academic goals",
    image:
      "https://images.pexels.com/photos/35558791/pexels-photo-35558791.jpeg?w=800&h=600&fit=crop",
    alt: "Indian primary school students",
    bg: "bg-brand-green-light",
    reverse: false,
  },
  {
    number: "02",
    title: "Secondary & Senior Secondary",
    description:
      "Intensive board exam preparation, advanced subject coaching, and performance-focused learning strategies.",
    badge: "Class 9 – 12 (All Boards)",
    linkText: "Start board prep",
    image:
      "https://images.pexels.com/photos/8500290/pexels-photo-8500290.jpeg?w=800&h=600&fit=crop",
    alt: "Indian high school student studying",
    bg: "bg-brand-lavender",
    reverse: true,
  },
];

export default function Programs() {
  return (
    <section id="programs" className="py-32 px-6">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end gap-6 md:gap-8 mb-12 md:mb-20 text-center md:text-left">
          <div className="space-y-4 w-full" data-animation-on-scroll="">
            <span className="text-brand-purple font-bold tracking-widest uppercase text-sm md:text-base">
              OUR CLASSES
            </span>
            <h2 className="font-primary text-3xl sm:text-4xl md:text-6xl font-bold leading-tight break-words">
              Support for every grade
            </h2>
          </div>
          <a
            href="#contact"
            className="bg-brand-purple text-white px-8 py-4 rounded-full font-bold hover:bg-black transition-all whitespace-nowrap"
            data-animation-on-scroll=""
          >
            Enquire for your grade
          </a>
        </div>

        {/* Program Cards */}
        <div className="space-y-12">
          {PROGRAMS.map((program) => (
            <motion.div
              key={program.number}
              className={`${program.bg} rounded-xl overflow-hidden group`}
              data-animation-on-scroll=""
            >
              <div
                className={`flex flex-col ${
                  program.reverse ? "lg:flex-row-reverse" : "lg:flex-row"
                }`}
              >
                <div className="p-8 md:p-12 lg:w-1/2 flex flex-col justify-between">
                  <div className="w-12 h-12 md:w-16 md:h-16 bg-white rounded-full flex items-center justify-center font-primary text-xl md:text-2xl font-bold mb-8 md:mb-12">
                    {program.number}
                  </div>
                  <div className="space-y-6">
                    <h3 className="font-primary text-2xl sm:text-3xl md:text-4xl font-bold">
                      {program.title}
                    </h3>
                    <p className="text-text-secondary text-base md:text-lg">
                      {program.description}
                    </p>
                    <div className="inline-block bg-white px-6 py-2 rounded-full font-bold text-sm">
                      {program.badge}
                    </div>
                  </div>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 mt-12 font-bold border-b border-black pb-1 hover:gap-4 transition-all"
                  >
                    {program.linkText}
                    <svg
                      className="w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </a>
                </div>
                <div className="lg:w-1/2 h-[400px] lg:h-auto">
                  <img
                    src={program.image}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    alt={program.alt}
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
