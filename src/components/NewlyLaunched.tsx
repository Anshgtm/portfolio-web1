import { useState } from "react";
import { Check, RotateCw } from "lucide-react";
import { RAIL_DEMO_ITEMS } from "@/data/rail-items";
import { formatINR, getPriceForSize, type ClothingItem } from "@/data/catalog";
import type { RailGarment } from "@/components/ui/product-rail-gallery";

interface NewlyLaunchedProps {
  onAddToBag: (item: ClothingItem, size: string, color: string) => void;
}

const RAIL_SIZES = ["S", "M", "L", "XL"] as const;

function parsePrice(tag?: string): number {
  const num = Number((tag ?? "").replace(/[^0-9.]/g, ""));
  return Number.isFinite(num) && num > 0 ? num : 3990;
}

function toClothingItem(g: RailGarment): ClothingItem {
  const parts = g.name.split("·").map((s) => s.trim());
  const colorName = parts[1] ?? "Signature";
  return {
    id: `rail-${g.id}`,
    name: g.name,
    category: "Knitwear & Tops",
    price: parsePrice(g.tag),
    material: g.details?.[0] ?? "400 gsm fleece",
    badge: "Newly Launched",
    image: g.image ?? "/images/hoodie.jpg",
    colors: [{ name: colorName, hex: g.color ?? "#D8D4CC" }],
    sizes: [...RAIL_SIZES],
  };
}

export function NewlyLaunched({ onAddToBag }: NewlyLaunchedProps) {
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});
  const [addedKey, setAddedKey] = useState<string | null>(null);

  function toggleBack(id: string) {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function handleQuickAdd(garment: RailGarment, size: string) {
    const item = toClothingItem(garment);
    const sizedItem = { ...item, price: getPriceForSize(item.price, size) };
    const color = sizedItem.colors[0].name;
    setSelectedSizes((prev) => ({ ...prev, [garment.id]: size }));
    onAddToBag(sizedItem, size, color);
    setAddedKey(`${garment.id}-${size}`);
    window.setTimeout(() => setAddedKey(null), 1200);
  }

  return (
    <section
      id="newly-launched"
      className="scroll-mt-28 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-20 border-t border-black/[0.07]"
    >
      <div className="mb-10 flex items-end justify-between gap-4">
        <h2 className="font-serif-editorial text-[38px] sm:text-[48px] leading-none text-[#171614]">
          Newly Launched
        </h2>
        <span className="rounded-full bg-[#171614] px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.1em] text-[#FAF9F6]">
          From the Rail
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-4 gap-y-8">
        {RAIL_DEMO_ITEMS.map((garment) => {
          const isBack = Boolean(flippedIds[garment.id]);
          const activeSrc =
            (isBack ? garment.backImage : garment.image) ?? garment.image;
          const colorParts = garment.name.split("·").map((s) => s.trim());
          const shortTitle = colorParts[0];
          const colorLabel = colorParts[1];
          const activeSize = selectedSizes[garment.id] ?? "S";
          const price = getPriceForSize(parsePrice(garment.tag), activeSize);

          return (
            <article key={garment.id} className="group flex flex-col">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-black/[0.06] bg-[#F2F1EE]">
                <img
                  src={activeSrc}
                  alt={garment.name}
                  className="h-full w-full object-contain object-center p-5 transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                />

                <span className="absolute top-3.5 left-3.5 rounded-full bg-white/90 backdrop-blur-md px-3 py-1 text-[10.5px] font-medium uppercase tracking-[0.06em] text-[#171614]">
                  New Launch
                </span>

                {garment.backImage && (
                  <button
                    type="button"
                    onClick={() => toggleBack(garment.id)}
                    aria-label={
                      isBack
                        ? `Show front of ${garment.name}`
                        : `Show back of ${garment.name}`
                    }
                    className="absolute top-3.5 right-3.5 inline-flex items-center gap-1 rounded-full bg-white/90 backdrop-blur-md px-3 py-1 text-[10.5px] font-medium text-[#171614] border border-black/[0.06] hover:bg-[#171614] hover:text-white transition-colors cursor-pointer"
                  >
                    <RotateCw className="h-3 w-3" />
                    {isBack ? "Front" : "Back"}
                  </button>
                )}

                {/* Quick Size Bar */}
                <div className="absolute inset-x-3 bottom-3 rounded-xl bg-white/92 backdrop-blur-lg p-2 border border-black/[0.06] shadow-xs opacity-95 lg:opacity-0 lg:translate-y-1.5 transition-all duration-200 lg:group-hover:opacity-100 lg:group-hover:translate-y-0">
                  <div className="flex items-center justify-center gap-1.5">
                    {RAIL_SIZES.map((size) => {
                      const added = addedKey === `${garment.id}-${size}`;
                      return (
                        <button
                          key={size}
                          type="button"
                          onMouseEnter={() =>
                            setSelectedSizes((prev) => ({ ...prev, [garment.id]: size }))
                          }
                          onClick={() => handleQuickAdd(garment, size)}
                          className={`inline-flex h-8 flex-1 items-center justify-center rounded-lg text-[12px] font-medium transition-colors cursor-pointer ${
                            added
                              ? "bg-[#171614] text-white"
                              : activeSize === size
                                ? "bg-[#171614]/90 text-white"
                                : "bg-[#F4F3EF] text-[#171614] hover:bg-[#171614] hover:text-white"
                          }`}
                        >
                          {added ? <Check className="h-3.5 w-3.5" /> : size}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="text-[16px] font-medium tracking-[-0.01em] text-[#171614] truncate">
                    {shortTitle}
                  </h3>
                  <div className="mt-1 flex items-center gap-2 text-[12.5px] text-[#6C6A65]">
                    {garment.color && (
                      <span
                        className="inline-block h-3 w-3 rounded-full border border-black/15 shrink-0"
                        style={{ backgroundColor: garment.color }}
                      />
                    )}
                    <span>{colorLabel ?? garment.details?.[0]}</span>
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <span className="block text-[15px] font-semibold text-[#171614] tabular-nums leading-tight">
                    {formatINR(price)}
                  </span>
                  <span className="block text-[10.5px] text-[#96938C]">
                    Size {activeSize}
                  </span>
                </div>
              </div>

              {garment.details && garment.details.length > 0 && (
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {garment.details.map((d) => (
                    <span
                      key={d}
                      className="rounded-full bg-[#F2F1EE] px-2.5 py-0.5 text-[11px] font-medium text-[#5C5A55]"
                    >
                      {d}
                    </span>
                  ))}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
