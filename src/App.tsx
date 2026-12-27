import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Leaf, ShieldCheck, Globe } from "lucide-react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import ClothingRailHero from "@/components/ui/product-rail-gallery";
import { RAIL_DEMO_ITEMS } from "@/data/rail-items";
import { CategoryGrid } from "./components/CategoryGrid";
import { ProductGrid } from "./components/ProductGrid";
import { LookbookMarquee } from "./components/LookbookMarquee";
import { BagDrawer, type BagLine } from "./components/BagDrawer";
import { Footer } from "./components/Footer";
import type { ClothingItem } from "./data/catalog";

export default function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [bagOpen, setBagOpen] = useState(false);
  const [bagLines, setBagLines] = useState<BagLine[]>([]);

  const bagCount = bagLines.reduce((sum, l) => sum + l.quantity, 0);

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

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#171614]">
      <Navbar
        bagCount={bagCount}
        onOpenBag={() => setBagOpen(true)}
        onSelectCategory={setActiveCategory}
      />

      <main>
        <Hero />
        <ClothingRailHero
          items={RAIL_DEMO_ITEMS}
          hanger="none"
          eyebrow="Interactive Showroom · Ten pieces on the rail"
          heading="Handle the edit, right on the rail."
          caption="Brush along the rail, slide a hanger, or lift any piece to inspect front and back in 3D."
          autoplay
          className="border-b border-black/[0.07]"
          action={
            <a
              href="#collection"
              className="rounded-full bg-[#171614] px-6 py-2.5 text-[13px] font-medium text-[#FAF9F6] shadow-sm outline-none transition-[transform,box-shadow] hover:-translate-y-px hover:shadow-md focus-visible:ring-2 focus-visible:ring-[#171614] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF9F6]"
            >
              Shop the edit
            </a>
          }
        />
        <CategoryGrid onPickCategory={setActiveCategory} />
        <LookbookMarquee />
        <ProductGrid
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onAddToBag={addToBag}
        />

        {/* Editorial Craft & Story Split */}
        <section
          id="story"
          className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-20 border-t border-black/[0.07]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-6 relative aspect-[4/3] sm:aspect-[5/4] overflow-hidden rounded-3xl bg-[#F2F1EE]"
            >
              <img
                src="/images/accessories.jpg"
                alt="Folded oatmeal merino knitwear and structured leather tote on travertine"
                className="h-full w-full object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="lg:col-span-6 space-y-6 lg:pl-6"
            >
              <p className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#6C6A65]">
                Our Philosophy
              </p>
              <h2 className="font-serif-editorial text-[42px] sm:text-[52px] leading-[1.02] text-[#171614]">
                Fewer pieces, <br />
                <span className="italic">cut to stay.</span>
              </h2>
              <p className="max-w-lg text-[15px] leading-relaxed text-[#5C5A55]">
                Every SOLEN garment begins at family-owned mills across northern Italy, Portugal, and Belgium. We skip fleeting micro-trends in favor of heavyweight drape, unhurried tailoring, and palettes that effortlessly pair year after year.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3">
                {[
                  { icon: Leaf, title: "GOTS Organic", text: "Certified natural fibers" },
                  { icon: ShieldCheck, title: "Built to Last", text: "2-year seam guarantee" },
                  { icon: Globe, title: "Carbon Neutral", text: "All global parcels" },
                ].map((pillar) => {
                  const Icon = pillar.icon;
                  return (
                    <div
                      key={pillar.title}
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
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />

      <BagDrawer
        open={bagOpen}
        onClose={() => setBagOpen(false)}
        lines={bagLines}
        onUpdateQty={updateQty}
        onRemove={removeLine}
      />
    </div>
  );
}
