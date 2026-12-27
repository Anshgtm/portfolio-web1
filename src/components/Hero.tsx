import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const HERO_VIDEOS = [
  { src: "/videos/sweaters-rack.mp4", label: "Knitwear rack" },
  { src: "/videos/hand-clothes.mp4", label: "Fabric close-up" },
  { src: "/videos/hangers-closeup.mp4", label: "Garments on hangers" },
] as const;

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgWrapRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const [activeClip, setActiveClip] = useState(0);

  // Cycle smoothly across the 3 close-up clothing videos
  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveClip((prev) => (prev + 1) % HERO_VIDEOS.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, []);

  // Ensure the active clip plays cleanly from start on switch
  useEffect(() => {
    const active = videoRefs.current[activeClip];
    if (active) {
      active.currentTime = 0;
      const playPromise = active.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {});
      }
    }
  }, [activeClip]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        gsap.from("[data-hero-item]", {
          y: 26,
          opacity: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform",
        });

        if (bgWrapRef.current) {
          gsap.to(bgWrapRef.current, {
            yPercent: 14,
            scale: 1.06,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }

        if (contentRef.current) {
          gsap.to(contentRef.current, {
            y: -48,
            opacity: 0.2,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "bottom top",
              scrub: 0.5,
            },
          });
        }
      }, section);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-[78vh] lg:min-h-[84vh] flex items-center justify-center overflow-hidden bg-[#EAE6DF]"
    >
      {/* Looping close-up clothing video reel with scroll parallax */}
      <div
        ref={bgWrapRef}
        className="absolute inset-0 h-full w-full will-change-transform"
      >
        {HERO_VIDEOS.map((clip, idx) => (
          <video
            key={clip.src}
            ref={(el) => {
              videoRefs.current[idx] = el;
            }}
            src={clip.src}
            poster="/images/hero.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-label={clip.label}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms] ease-in-out ${
              idx === activeClip ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>

      {/* Soft centered editorial light scrim for crisp text readability */}
      <div aria-hidden className="absolute inset-0 bg-[#FAF9F6]/58" />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#FAF9F6]/85 to-transparent"
      />

      <div
        ref={contentRef}
        className="relative mx-auto flex w-full max-w-7xl items-center justify-center px-4 sm:px-6 lg:px-10 py-14 sm:py-20 will-change-transform"
      >
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center space-y-6">
          <h1
            data-hero-item
            className="font-jersey text-[64px] sm:text-[88px] lg:text-[104px] leading-[0.88] tracking-[0.01em] text-[#171614]"
          >
            Form follows stillness.
          </h1>

          <div
            data-hero-item
            className="flex flex-wrap items-center justify-center gap-3.5 pt-2"
          >
            <a
              href="#collection"
              className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-[#171614] px-7 text-[13.5px] font-medium tracking-[0.02em] text-[#FAF9F6] transition-all hover:bg-[#2F2E2A] active:scale-[0.98]"
            >
              Explore Collection
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#categories"
              className="inline-flex h-12 items-center rounded-full border border-[#171614]/25 bg-white/75 backdrop-blur-md px-6 text-[13.5px] font-medium tracking-[0.02em] text-[#171614] transition-all hover:border-[#171614] hover:bg-white"
            >
              Shop by Category
            </a>
          </div>

          <div
            data-hero-item
            className="pt-4 flex flex-wrap items-center justify-center gap-8 border-t border-black/[0.12] w-full max-w-md text-center text-[12px]"
          >
            <div>
              <p className="font-semibold text-[#171614]">100% Traceable</p>
              <p className="text-[#4C4A45]">European mills</p>
            </div>
            <div>
              <p className="font-semibold text-[#171614]">Free Returns</p>
              <p className="text-[#4C4A45]">30-day fitting window</p>
            </div>
            <div>
              <p className="font-semibold text-[#171614]">Small Batches</p>
              <p className="text-[#4C4A45]">Zero overproduction</p>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle clip switcher dots */}
      <div
        className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2"
        role="group"
        aria-label="Hero video reel"
      >
        {HERO_VIDEOS.map((clip, idx) => (
          <button
            key={clip.src}
            type="button"
            onClick={() => setActiveClip(idx)}
            aria-label={`Play ${clip.label}`}
            aria-pressed={idx === activeClip}
            className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
              idx === activeClip
                ? "w-7 bg-[#171614]"
                : "w-1.5 bg-[#171614]/30 hover:bg-[#171614]/60"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
