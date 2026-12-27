import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CATEGORY_CARDS } from "../data/catalog";

export function CategoryGrid({
  onPickCategory,
}: {
  onPickCategory: (category: string) => void;
}) {
  function handlePick(filter: string) {
    onPickCategory(filter);
    document.getElementById("collection")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section id="categories" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-20">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#6C6A65]">
            Shop by Category
          </p>
          <h2 className="mt-1.5 font-serif-editorial text-[38px] sm:text-[48px] leading-none text-[#171614]">
            Curated silhouettes
          </h2>
        </div>
        <p className="max-w-sm text-[13.5px] leading-relaxed text-[#6C6A65]">
          Designed as an interchangeable modular uniform — effortless across seasons, palettes, and climates.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {CATEGORY_CARDS.map((card, index) => (
          <motion.button
            key={card.title}
            type="button"
            onClick={() => handlePick(card.filter)}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.48, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="group relative flex flex-col text-left cursor-pointer"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-[#F2F1EE]">
              <img
                src={card.image}
                alt={card.title}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
              />
              <span className="absolute top-3.5 left-3.5 rounded-full bg-white/85 backdrop-blur-md px-3 py-1 text-[11px] font-medium text-[#171614]">
                {card.count}
              </span>
              <span className="absolute bottom-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#171614] opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
            <div className="mt-3.5 space-y-0.5">
              <h3 className="text-[16px] font-medium tracking-[-0.01em] text-[#171614] group-hover:underline underline-offset-4">
                {card.title}
              </h3>
              <p className="text-[12.5px] text-[#6C6A65]">{card.subtitle}</p>
            </div>
          </motion.button>
        ))}
      </div>
    </section>
  );
}
