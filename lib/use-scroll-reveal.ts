"use client";

import { useEffect } from "react";

export function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const anim = el.getAttribute("data-animation-on-scroll");

            if (anim === "left") {
              el.classList.add("animate-from-left");
              el.classList.add("animate-on-scroll-visible");
            } else if (anim === "right") {
              el.classList.add("animate-from-right");
              el.classList.add("animate-on-scroll-visible");
            } else {
              el.classList.add("animate-on-scroll-visible");
            }

            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll("[data-animation-on-scroll]").forEach((el) => {
      const anim = el.getAttribute("data-animation-on-scroll");

      if (anim === "left") {
        el.classList.add("animate-from-left");
      } else if (anim === "right") {
        el.classList.add("animate-from-right");
      } else {
        el.classList.add("animate-on-scroll-hidden");
      }

      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);
}
