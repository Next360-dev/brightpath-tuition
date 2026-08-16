const ITEMS = [
  "Concept clarity",
  "Better exam preparation",
  "Consistent learning habits",
  "Increased confidence",
];

function StarIcon() {
  return (
    <svg
      className="w-8 h-8 md:w-10 md:h-10 animation-spin-slow"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M12 0L14.59 8.41L23 11L14.59 13.59L12 22L9.41 13.59L1 11L9.41 8.41Z" />
    </svg>
  );
}

function MarqueeContent() {
  return (
    <div className="flex items-center gap-12 px-6">
      {ITEMS.map((item, i) => (
        <span key={i} className="flex items-center gap-12">
          <span className="font-primary text-xl md:text-3xl font-semibold">
            {item}
          </span>
          <StarIcon />
        </span>
      ))}
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="bg-brand-green-light py-6 overflow-hidden">
      <div className="flex whitespace-nowrap animate-marquee">
        <MarqueeContent />
        <MarqueeContent />
      </div>
    </div>
  );
}
