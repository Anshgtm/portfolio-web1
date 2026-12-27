import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ROW_TOP = [
  "Italian Virgin Wool",
  "480 GSM Organic Cotton",
  "Washed Belgian Linen",
  "Small-Batch Tailoring",
  "Traceable Mills",
];

const ROW_BOTTOM = [
  "Delhi",
  "Bangalore",
  "Pune",
  "Autumn / Winter 26",
  "Modular Wardrobe",
];

export function KineticScrollRibbon() {
  const wrapRef = useRef<HTMLElement | null>(null);
  const topTrackRef = useRef<HTMLDivElement | null>(null);
  const bottomTrackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        if (topTrackRef.current) {
          gsap.fromTo(
            topTrackRef.current,
            { xPercent: -4 },
            {
              xPercent: -22,
              ease: "none",
              scrollTrigger: {
                trigger: wrap,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.9,
              },
            }
          );
        }

        if (bottomTrackRef.current) {
          gsap.fromTo(
            bottomTrackRef.current,
            { xPercent: -18 },
            {
              xPercent: -2,
              ease: "none",
              scrollTrigger: {
                trigger: wrap,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.9,
              },
            }
          );
        }
      }, wrap);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={wrapRef}
      aria-label="Material craftsmanship highlights"
      className="relative w-full overflow-hidden border-y border-black/[0.07] bg-[#F4F3EF] py-10 sm:py-12 select-none"
    >
      <div className="space-y-3">
        <div
          ref={topTrackRef}
          className="flex w-max items-center gap-8 sm:gap-12 will-change-transform"
        >
          {[...ROW_TOP, ...ROW_TOP, ...ROW_TOP].map((label, i) => (
            <span
              key={`top-${i}`}
              className="flex items-center gap-8 sm:gap-12 whitespace-nowrap font-serif-editorial text-[34px] sm:text-[50px] leading-none text-[#171614]"
            >
              <span>{label}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#171614]/30" />
            </span>
          ))}
        </div>

        <div
          ref={bottomTrackRef}
          className="flex w-max items-center gap-8 sm:gap-12 will-change-transform"
        >
          {[...ROW_BOTTOM, ...ROW_BOTTOM, ...ROW_BOTTOM].map((label, i) => (
            <span
              key={`bot-${i}`}
              className="flex items-center gap-8 sm:gap-12 whitespace-nowrap text-[13px] sm:text-[14.5px] font-medium uppercase tracking-[0.22em] text-[#6C6A65]"
            >
              <span>{label}</span>
              <span className="h-[1px] w-8 bg-[#171614]/25" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
