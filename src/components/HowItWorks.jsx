import React, { useEffect, useRef, useState } from "react";

const STEPS = [
  {
    step: "01",
    title: "Find Your Component",
    description:
      "Browse the component catalog by category or search directly using the part number.",
    icon: "search",
  },
  {
    step: "02",
    title: "Request a Quote",
    description:
      "Submit the required part numbers, quantities, and contact details.",
    icon: "quote",
  },
  {
    step: "03",
    title: "Connect With Our Team",
    description:
      "The team reviews the inquiry and follows up with the next steps.",
    icon: "connect",
  },
];

function StepLineIcon({ name }) {
  const common = {
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.45",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  if (name === "search") {
    return (
      <svg {...common}>
        <rect x="4" y="4" width="11" height="11" rx="2" />
        <path d="M7.5 1v3M11.5 1v3M1 7.5h3M1 11.5h3" />
        <circle cx="16.5" cy="16.5" r="3.5" />
        <path d="M19.2 19.2L22 22" />
      </svg>
    );
  }

  if (name === "quote") {
    return (
      <svg {...common}>
        <path d="M6 3h9l4 4v14H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z" />
        <path d="M14 3v5h5" />
        <path d="M9 12h6M9 16h4" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v9A1.5 1.5 0 0 1 18.5 16H11l-5 4v-4H5.5A1.5 1.5 0 0 1 4 14.5v-9z" />
      <path d="M8.5 9.5h7M8.5 12.5h4.5" />
    </svg>
  );
}

export function HowItWorks() {
  const sectionRef = useRef(null);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (mq?.matches || typeof IntersectionObserver === "undefined") {
      setEntered(true);
      return undefined;
    }

    const node = sectionRef.current;
    if (!node) return undefined;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setEntered(true);
          io.unobserve(node);
        }
      },
      { threshold: 0.2 }
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-white py-16 md:py-24"
      aria-labelledby="how-heading"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="mb-12 max-w-[54ch] md:mb-16">
          <p className="m-0 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-[#1749AD]">
            Process
          </p>
          <h2
            id="how-heading"
            className="m-0 mt-1.5 text-[clamp(1.75rem,3vw,2.35rem)] font-semibold leading-[1.14] tracking-[-0.025em] text-[#0B1929]"
          >
            How It Works
          </h2>
        </div>

        {/* Connected horizontal process on md+; vertical timeline on mobile */}
        <div className="relative">
          {/* Desktop horizontal track line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[28px] right-[28px] top-[28px] hidden h-px bg-[#E2E8F0] md:block"
          />
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute left-[28px] right-[28px] top-[28px] hidden h-[1.5px] origin-left bg-[#1749AD] transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] md:block ${
              entered ? "scale-x-100" : "scale-x-0"
            }`}
          />

          {/* Mobile vertical timeline line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 left-[27px] top-[28px] w-px bg-[#E2E8F0] md:hidden"
          />
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute bottom-6 left-[27px] top-[28px] w-[1.5px] origin-top bg-[#1749AD] transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
              entered ? "scale-y-100" : "scale-y-0"
            }`}
          />

          <ol className="m-0 grid list-none grid-cols-1 gap-10 p-0 md:grid-cols-3 md:gap-12">
            {STEPS.map((item, idx) => (
              <li
                key={item.step}
                className={`relative flex gap-5 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] md:block ${
                  entered ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
                }`}
                style={{ transitionDelay: `${idx * 160}ms` }}
              >
                {/* Node icon sitting cleanly on the connecting line */}
                <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#CBD8EA] bg-white text-[#1749AD] transition-colors duration-300">
                  <StepLineIcon name={item.icon} />
                </div>

                {/* Large editorial numeral + copy directly on white canvas (no heavy card border) */}
                <div className="min-w-0 pt-1 md:mt-7 md:pt-0">
                  <span className="tabular-mono block text-[clamp(2rem,3.4vw,2.65rem)] font-medium leading-none tracking-[-0.04em] text-[#CBD8EA]">
                    {item.step}
                  </span>
                  <h3 className="m-0 mt-3 text-[1.18rem] font-semibold leading-snug tracking-[-0.015em] text-[#0B1929]">
                    {item.title}
                  </h3>
                  <p className="m-0 mt-2 max-w-[34ch] text-[0.92rem] leading-[1.62] text-[#475569]">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
