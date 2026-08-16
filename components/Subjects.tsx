"use client";

import { motion } from "framer-motion";

const SUBJECTS = [
  {
    name: "Mathematics",
    color: "text-brand-purple",
    description:
      "Basic to advanced techniques, problem-solving, and board exam preparation.",
  },
  {
    name: "Science",
    color: "text-brand-green",
    description:
      "In-depth Physics, Chemistry, Biology, and General Science for all levels.",
  },
  {
    name: "English",
    color: "text-brand-yellow",
    description:
      "Grammar, reading comprehension, writing skills, and spoken English support.",
  },
  {
    name: "Social Studies",
    color: "text-brand-purple",
    description:
      "History, Geography, Civics, and Economics taught through storytelling.",
  },
  {
    name: "Commerce",
    color: "text-brand-green",
    description:
      "Specialized support for Accountancy, Business Studies, and Economics.",
  },
  {
    name: "Foundation",
    color: "text-brand-yellow",
    description:
      "Early learning, homework assistance, and reading/writing development.",
  },
];

export default function Subjects() {
  return (
    <section
      id="subjects"
      className="py-20 md:py-32 px-6 bg-brand-lavender/30 overflow-hidden"
    >
      <div className="container mx-auto max-w-7xl">
        <div
          className="text-center space-y-4 mb-12 md:mb-20"
          data-animation-on-scroll=""
        >
          <span className="text-brand-purple font-bold tracking-widest uppercase text-sm md:text-base">
            SUBJECTS OFFERED
          </span>
          <h2 className="font-primary text-3xl sm:text-4xl md:text-6xl font-bold break-words">
            Comprehensive coverage for all goals
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {SUBJECTS.map((subject, i) => (
            <motion.div
              key={subject.name}
              className="bg-white p-6 md:p-8 rounded-xl shadow-sm space-y-4 group hover:shadow-lg hover:-translate-y-2 transition-all duration-300 cursor-default"
              data-animation-on-scroll=""
              style={{ transitionDelay: `${(i + 1) * 0.1}s` }}
            >
              <h4
                className={`font-primary text-2xl font-bold ${subject.color} group-hover:scale-105 transition-transform origin-left inline-block`}
              >
                {subject.name}
              </h4>
              <p className="text-text-secondary">{subject.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
