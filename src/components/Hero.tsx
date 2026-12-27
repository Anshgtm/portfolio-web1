import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative w-full min-h-[78vh] lg:min-h-[84vh] flex items-end lg:items-center overflow-hidden bg-[#EAE6DF]">
      {/* Campaign Photography */}
      <img
        src="/images/hero.jpg"
        alt="SOLEN Autumn Winter campaign editorial in sunlit concrete courtyard"
        className="absolute inset-0 h-full w-full object-cover object-[center_28%]"
      />

      {/* Soft editorial light scrim for crisp readability */}
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-[#FAF9F6]/90 via-[#FAF9F6]/50 to-transparent lg:from-[#FAF9F6]/85 lg:via-[#FAF9F6]/32 lg:to-transparent"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#FAF9F6]/90 via-[#FAF9F6]/20 to-transparent lg:hidden"
      />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-10 py-14 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-xl space-y-6"
        >
          <p className="inline-flex items-center gap-2 text-[11.5px] font-medium uppercase tracking-[0.16em] text-[#4C4A45]">
            <span className="h-[1px] w-7 bg-[#171614]" />
            Collection 04 — Autumn / Winter
          </p>

          <h1 className="font-serif-editorial text-[52px] sm:text-[70px] lg:text-[82px] leading-[0.95] tracking-[-0.02em] text-[#171614]">
            Form follows <span className="italic">stillness.</span>
          </h1>

          <p className="max-w-md text-[15px] sm:text-[16px] leading-relaxed text-[#42403B]">
            Architectural wardrobe essentials tailored in recycled Italian wool, 480 GSM organic cotton, and washed Belgian linen.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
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

          <div className="pt-4 flex flex-wrap gap-8 border-t border-black/[0.1] max-w-md text-[12px]">
            <div>
              <p className="font-semibold text-[#171614]">100% Traceable</p>
              <p className="text-[#6C6A65]">European mills</p>
            </div>
            <div>
              <p className="font-semibold text-[#171614]">Free Returns</p>
              <p className="text-[#6C6A65]">30-day fitting window</p>
            </div>
            <div>
              <p className="font-semibold text-[#171614]">Small Batches</p>
              <p className="text-[#6C6A65]">Zero overproduction</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
