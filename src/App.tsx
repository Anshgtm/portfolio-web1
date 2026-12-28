import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, Leaf, ShieldCheck, Globe } from "lucide-react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { ScrollProgressBar } from "./components/ScrollProgressBar";
import { KineticScrollRibbon } from "./components/KineticScrollRibbon";
import ClothingRailHero from "@/components/ui/product-rail-gallery";
import { RAIL_DEMO_ITEMS } from "@/data/rail-items";
import { CategoryGrid } from "./components/CategoryGrid";
import { NewlyLaunched } from "./components/NewlyLaunched";
import { ProductGrid } from "./components/ProductGrid";
import { LookbookMarquee } from "./components/LookbookMarquee";
import { BagDrawer, type BagLine } from "./components/BagDrawer";
import { CheckoutPage } from "./components/CheckoutPage";
import { Footer } from "./components/Footer";
import type { ClothingItem } from "./data/catalog";

gsap.registerPlugin(ScrollTrigger);

const BAG_STORAGE_KEY = "solen-bag";

function loadSavedBag(): BagLine[] {
  try {
    const raw = window.localStorage.getItem(BAG_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const [route, setRoute] = useState<"home" | "checkout">(() =>
    typeof window !== "undefined" && window.location.pathname === "/checkout"
      ? "checkout"
      : "home"
  );
  const [activeCategory, setActiveCategory] = useState("All");
  const [bagOpen, setBagOpen] = useState(false);
  const [bagLines, setBagLines] = useState<BagLine[]>(() => loadSavedBag());

  const bagCount = bagLines.reduce((sum, l) => sum + l.quantity, 0);

  // Persist shopping bag across reloads and /checkout navigation
  useEffect(() => {
    try {
      window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bagLines));
    } catch {
      // ignore storage quota errors
    }
  }, [bagLines]);

  // Sync browser back/forward buttons between / and /checkout
  useEffect(() => {
    const onPopState = () => {
      setRoute(window.location.pathname === "/checkout" ? "checkout" : "home");
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  function navigate(target: "home" | "checkout") {
    const nextPath = target === "checkout" ? "/checkout" : "/";
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, "", nextPath);
    }
    setBagOpen(false);
    setRoute(target);
    window.scrollTo({ top: 0 });
  }

  useEffect(() => {
    if (route !== "home") return;
    const root = pageRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {
        // Section fade-and-rise reveals
        gsap.utils.toArray<HTMLElement>("[data-gsap-reveal]").forEach((el) => {
          gsap.from(el, {
            y: 36,
            opacity: 0,
            duration: 0.85,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              once: true,
            },
          });
        });

        // Staggered story pillars
        gsap.from("[data-gsap-pillar]", {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.12,
          ease: "power2.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: "#story-pillars",
            start: "top 88%",
            once: true,
          },
        });

        // Scrubbed vertical parallax on Atelier story image
        gsap.fromTo(
          "[data-gsap-story-img]",
          { yPercent: -6, scale: 1.09 },
          {
            yPercent: 6,
            scale: 1.02,
            ease: "none",
            scrollTrigger: {
              trigger: "#story",
              start: "top bottom",
              end: "bottom top",
              scrub: 0.7,
            },
          }
        );
      }, root);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [route]);

  function clearBag() {
    setBagLines([]);
  }

  function addToBag(item: ClothingItem, size: string, color: string) {
    const key = `${item.id}-${size}-${color}`;
    setBagLines((prev) => {
      const existing = prev.find((l) => l.key === key);
      if (existing) {
        return prev.map((l) =>
          l.key === key ? { ...l, quantity: l.quantity + 1 } : l
        );
      }
      return [...prev, { key, item, size, color, quantity: 1 }];
    });
    setBagOpen(true);
  }

  function updateQty(key: string, delta: number) {
    setBagLines((prev) =>
      prev
        .map((l) =>
          l.key === key ? { ...l, quantity: l.quantity + delta } : l
        )
        .filter((l) => l.quantity > 0)
    );
  }

  function removeLine(key: string) {
    setBagLines((prev) => prev.filter((l) => l.key !== key));
  }

  if (route === "checkout") {
    return (
      <CheckoutPage
        lines={bagLines}
        onUpdateQty={updateQty}
        onRemove={removeLine}
        onClearBag={clearBag}
        onBackToStore={() => navigate("home")}
      />
    );
  }

  return (
    <div ref={pageRef} className="min-h-screen bg-[#FAF9F6] text-[#171614]">
      <ScrollProgressBar />
      <Navbar
        bagCount={bagCount}
        onOpenBag={() => setBagOpen(true)}
        onSelectCategory={setActiveCategory}
      />

      <main>
        <Hero />

        <div data-gsap-reveal>
          <ClothingRailHero
            items={RAIL_DEMO_ITEMS}
            hanger="none"
            heading="Handle the edit, right on the rail."
            autoplay
            className="border-b border-black/[0.07]"
            action={
              <a
                href="#newly-launched"
                className="rounded-full bg-[#171614] px-6 py-2.5 text-[13px] font-medium text-[#FAF9F6] shadow-sm outline-none transition-[transform,box-shadow] hover:-translate-y-px hover:shadow-md focus-visible:ring-2 focus-visible:ring-[#171614] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F6]"
              >
                Shop newly launched
              </a>
            }
          />
        </div>

        <div data-gsap-reveal>
          <NewlyLaunched onAddToBag={addToBag} />
        </div>

        {/* Scroll-scrubbed horizontal typography ribbon */}
        <KineticScrollRibbon />

        <div data-gsap-reveal>
          <CategoryGrid onPickCategory={setActiveCategory} />
        </div>

        <LookbookMarquee />

        <div data-gsap-reveal>
          <ProductGrid
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            onAddToBag={addToBag}
          />
        </div>

        {/* Editorial Craft & Story Split with GSAP parallax */}
        <section
          id="story"
          className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-20 border-t border-black/[0.07]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 relative aspect-[4/3] sm:aspect-[5/4] overflow-hidden rounded-3xl bg-[#F2F1EE]">
              <img
                data-gsap-story-img
                src="/images/accessories.jpg"
                alt="Folded oatmeal merino knitwear and structured leather tote on travertine"
                className="h-full w-full object-cover will-change-transform"
              />
            </div>

            <div data-gsap-reveal className="lg:col-span-6 space-y-6 lg:pl-6">
              <h2 className="font-serif-editorial text-[42px] sm:text-[52px] leading-[1.02] text-[#171614]">
                Fewer pieces, <br />
                <span className="italic">cut to stay.</span>
              </h2>

              <div
                id="story-pillars"
                className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3"
              >
                {[
                  { icon: Leaf, title: "GOTS Organic", text: "Certified natural fibers" },
                  { icon: ShieldCheck, title: "Built to Last", text: "2-year seam guarantee" },
                  { icon: Globe, title: "Carbon Neutral", text: "All global parcels" },
                ].map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
                      data-gsap-pillar
                      className="rounded-2xl border border-black/[0.07] bg-white p-4"
                    >
                      <Icon className="h-4 w-4 text-[#171614] mb-2" />
                      <p className="text-[13px] font-semibold text-[#171614]">{pillar.title}</p>
                      <p className="text-[12px] text-[#6C6A65]">{pillar.text}</p>
                    </div>
                  );
                })}
              </div>

              <a
                href="#collection"
                className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#171614] underline underline-offset-4 hover:text-[#6C6A65] transition-colors pt-1"
              >
                Shop the current edit
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      <BagDrawer
        open={bagOpen}
        onClose={() => setBagOpen(false)}
        onCheckout={() => navigate("checkout")}
        lines={bagLines}
        onUpdateQty={updateQty}
        onRemove={removeLine}
      />
    </div>
  );
}
