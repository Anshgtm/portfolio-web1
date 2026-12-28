import { motion } from "framer-motion";
import { Plus, Check } from "lucide-react";
import { useState } from "react";
import { CATEGORIES, PRODUCTS, formatINR, getPriceForSize, type ClothingItem } from "../data/catalog";

interface ProductGridProps {
  activeCategory: string;
  onCategoryChange: (cat: string) => void;
  onAddToBag: (item: ClothingItem, size: string, color: string) => void;
}

export function ProductGrid({
  activeCategory,
  onCategoryChange,
  onAddToBag,
}: ProductGridProps) {
  const [selectedColors, setSelectedColors] = useState<Record<string, number>>({});
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});
  const [addedId, setAddedId] = useState<string | null>(null);

  const visible =
    activeCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  function quickAdd(item: ClothingItem, size: string) {
    const colorIdx = selectedColors[item.id] ?? 0;
    const color = item.colors[colorIdx]?.name ?? item.colors[0].name;
    const sizedItem = { ...item, price: getPriceForSize(item.price, size) };
    setSelectedSizes((prev) => ({ ...prev, [item.id]: size }));
    onAddToBag(sizedItem, size, color);
    setAddedId(`${item.id}-${size}`);
    setTimeout(() => setAddedId(null), 1200);
  }

  return (
    <section
      id="collection"
      className="scroll-mt-28 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-16 border-t border-black/[0.07]"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <p className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#6C6A65]">
            New Arrivals
          </p>
          <h2 className="mt-1.5 font-serif-editorial text-[38px] sm:text-[48px] leading-none text-[#171614]">
            The core collection
          </h2>
        </div>

        {/* Spring Segmented Filter Tabs */}
        <div className="inline-flex items-center gap-1 rounded-full bg-[#EEECE7] p-1 overflow-x-auto max-w-full">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onCategoryChange(cat)}
                className={`relative whitespace-nowrap px-4 py-1.5 text-[12.5px] font-medium rounded-full transition-colors cursor-pointer ${
                  active ? "text-[#171614]" : "text-[#6C6A65] hover:text-[#171614]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="clothing-filter-pill"
                    transition={{ type: "spring", stiffness: 450, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-white shadow-[0_1px_4px_rgba(0,0,0,0.08)]"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-11">
        {visible.map((item) => {
          const activeColorIdx = selectedColors[item.id] ?? 0;
          const activeSize =
            selectedSizes[item.id] ?? item.sizes[Math.min(1, item.sizes.length - 1)];
          const displayPrice = getPriceForSize(item.price, activeSize);
          return (
            <motion.article
              key={item.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="group flex flex-col"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-[#F2F1EE]">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                {item.badge && (
                  <span className="absolute top-3.5 left-3.5 rounded-full bg-[#FAF9F6]/90 backdrop-blur-md px-3 py-1 text-[10.5px] font-medium uppercase tracking-[0.06em] text-[#171614]">
                    {item.badge}
                  </span>
                )}

                {/* Quick Size Bar on Hover */}
                <div className="absolute inset-x-3 bottom-3 rounded-xl bg-white/90 backdrop-blur-lg p-2.5 shadow-sm border border-black/[0.06] opacity-95 md:opacity-0 md:translate-y-2 transition-all duration-300 md:group-hover:opacity-100 md:group-hover:translate-y-0">
                  <p className="text-[10px] font-medium uppercase tracking-[0.08em] text-[#6C6A65] text-center mb-1.5">
                    Quick Add Size
                  </p>
                  <div className="flex flex-wrap justify-center gap-1.5">
                    {item.sizes.map((size) => {
                      const isAdded = addedId === `${item.id}-${size}`;
                      return (
                        <button
                          key={size}
                          type="button"
                          onMouseEnter={() =>
                            setSelectedSizes((prev) => ({ ...prev, [item.id]: size }))
                          }
                          onClick={() => quickAdd(item, size)}
                          className={`inline-flex h-8 min-w-9 items-center justify-center rounded-lg px-2 text-[12px] font-medium transition-all cursor-pointer ${
                            isAdded
                              ? "bg-[#171614] text-white"
                              : activeSize === size
                                ? "bg-[#171614]/90 text-white"
                                : "bg-[#F4F3EF] text-[#171614] hover:bg-[#171614] hover:text-white"
                          }`}
                        >
                          {isAdded ? <Check className="h-3.5 w-3.5" /> : size}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="text-[15.5px] font-medium tracking-[-0.01em] text-[#171614] truncate">
                    {item.name}
                  </h3>
                  <p className="mt-0.5 text-[12.5px] text-[#6C6A65]">{item.material}</p>
                </div>
                <div className="text-right shrink-0">
                  <span className="block text-[15px] font-semibold text-[#171614] tabular-nums leading-tight">
                    {formatINR(displayPrice)}
                  </span>
                  <span className="block text-[10.5px] text-[#96938C]">
                    Size {activeSize}
                  </span>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {item.colors.map((c, idx) => (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() =>
                        setSelectedColors((prev) => ({ ...prev, [item.id]: idx }))
                      }
                      title={c.name}
                      aria-label={`Select color ${c.name}`}
                      className={`h-4.5 w-4.5 rounded-full border transition-all cursor-pointer ${
                        activeColorIdx === idx
                          ? "ring-2 ring-offset-2 ring-[#171614] border-black/15"
                          : "border-black/15 hover:scale-110"
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                  <span className="ml-1 text-[11.5px] text-[#96938C]">
                    {item.colors[activeColorIdx]?.name}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => quickAdd(item, activeSize)}
                  className="inline-flex items-center gap-1 text-[12px] font-medium text-[#171614] hover:underline underline-offset-4 cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add
                </button>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
