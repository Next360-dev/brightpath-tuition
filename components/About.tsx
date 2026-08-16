"use client";

import { useEffect, useRef } from "react";

const STATS = [
  { target: 500, suffix: "+", label: "Students supported till date" },
  { target: 15, suffix: "+", label: "Academic subjects covered" },
  { target: 98, suffix: "%", label: "Improvement in student grades" },
  { target: 50, suffix: "+", label: "Experienced subject experts" },
];

const CARDS = [
  {
    bg: "bg-brand-green-light",
    rotation: "md:rotate-[-4deg]",
    icon: "user",
    title: "Individual attention",
    description:
      "Every student gets a tailored learning path focused on their specific strengths and areas for improvement.",
  },
  {
    bg: "",
    rotation: "",
    isImage: true,
  },
  {
    bg: "bg-brand-lavender",
    rotation: "md:rotate-[4deg]",
    icon: "chart",
    title: "Concept clarity",
    description:
      "We focus on building a deep understanding of core subjects rather than just rote memorization.",
  },
];

function Counter({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            let current = 0;
            const step = target / 50;
            const interval = setInterval(() => {
              current += step;
              if (current >= target) {
                el.textContent = String(target);
                clearInterval(interval);
              } else {
                el.textContent = String(Math.floor(current));
              }
            }, 20);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <span className="text-3xl md:text-5xl font-bold font-primary flex items-baseline justify-center lg:justify-start">
      <span ref={ref}>0</span>
      <span>{suffix}</span>
    </span>
  );
}

export default function About() {
  return (
    <section id="about" className="py-32 px-6">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12 mb-24">
          <div className="space-y-4 w-full" data-animation-on-scroll="">
            <span className="text-brand-purple font-bold tracking-widest uppercase text-sm md:text-base">
              ABOUT BRIGHTPATH
            </span>
            <h2 className="font-primary text-3xl sm:text-4xl md:text-6xl font-bold leading-tight max-w-xl break-words">
              One-on-one learning support for students of all levels
            </h2>
          </div>
          <div className="flex -space-x-4 pt-12" data-animation-on-scroll="">
            <div className="w-16 h-16 rounded-full bg-brand-green flex items-center justify-center border-4 border-neutral-background">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="white">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <div className="w-16 h-16 rounded-full bg-brand-purple flex items-center justify-center border-4 border-neutral-background">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="white">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div className="w-16 h-16 rounded-full bg-brand-yellow flex items-center justify-center border-4 border-neutral-background">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="white">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 md:gap-y-12 mb-16 md:mb-24 px-2" data-animation-on-scroll="">
          {STATS.map((stat) => (
            <div key={stat.label} className="space-y-2 text-center lg:text-left">
              <Counter target={stat.target} suffix={stat.suffix} />
              <p className="text-text-secondary text-sm md:text-base">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Tilted Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CARDS.map((card, i) => (
            <div
              key={i}
              className={`${card.bg || ""} p-10 rounded-xl space-y-12 ${card.rotation} hover:rotate-0 transition-transform duration-500`}
              data-animation-on-scroll=""
            >
              {card.isImage ? (
                <div className="rounded-xl overflow-hidden shadow-lg transform translate-y-4">
                  <img
                    src="https://images.pexels.com/photos/18870250/pexels-photo-18870250.jpeg?w=600&h=800&fit=crop"
                    className="w-full h-full object-cover"
                    alt="Indian student learning"
                  />
                </div>
              ) : (
                <>
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm">
                    <svg className="w-8 h-8 text-brand-purple" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={card.icon === "user" ? "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" : "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"} />
                    </svg>
                  </div>
                  <div className="space-y-4">
                    <h3 className="font-primary text-2xl font-bold">
                      {card.title}
                    </h3>
                    <p className="text-text-secondary">{card.description}</p>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
