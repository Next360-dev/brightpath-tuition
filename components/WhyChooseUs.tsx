"use client";

import { motion } from "framer-motion";

const FEATURES = [
  {
    title: "Structured Learning",
    description:
      "Personalized plans that cover the entire syllabus with time for revisions.",
  },
  {
    title: "Doubt Solving",
    description:
      "Immediate attention to students' questions to ensure continuous progress.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-32 px-6 bg-white relative">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-50">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="0.1" opacity="0.1" />
        </svg>
      </div>

      <div className="container mx-auto max-w-7xl relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Left Image */}
          <motion.div
            className="lg:w-1/2"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img
              src="https://images.pexels.com/photos/5311406/pexels-photo-5311406.jpeg?w=800&h=600&fit=crop"
              className="rounded-xl shadow-2xl w-full"
              alt="Indian tutor helping a student"
            />
          </motion.div>

          {/* Right Content */}
          <motion.div
            className="lg:w-1/2 space-y-10"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="space-y-4">
              <span className="text-brand-purple font-bold tracking-widest uppercase text-sm md:text-base">
                WHY CHOOSE US
              </span>
              <h2 className="font-primary text-3xl sm:text-4xl md:text-6xl font-bold leading-tight break-words">
                What makes us the right choice
              </h2>
              <p className="text-text-secondary text-lg max-w-xl">
                We create a nurturing and inspiring space where children feel
                safe, explore freely, build confidence, and grow through joyful
                everyday learning experiences.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-gray-200 pt-10">
              {FEATURES.map((f) => (
                <div key={f.title} className="space-y-4">
                  <h3 className="font-primary text-2xl font-bold">
                    {f.title}
                  </h3>
                  <p className="text-text-secondary">{f.description}</p>
                </div>
              ))}
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-4 bg-brand-purple text-white pl-8 pr-2 py-2 rounded-full font-bold text-lg hover:bg-black transition-all group"
            >
              <span>Contact us</span>
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="black"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </div>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
