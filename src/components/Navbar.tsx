import { ShoppingBag, Search, Menu, X } from "lucide-react";
import { useState } from "react";

interface NavbarProps {
  bagCount: number;
  onOpenBag: () => void;
  onSelectCategory: (cat: string) => void;
}

export function Navbar({ bagCount, onOpenBag, onSelectCategory }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const jumpTo = (cat: string) => {
    onSelectCategory(cat);
    setMobileOpen(false);
    document.getElementById("collection")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Subtle Announcement Bar */}
      <div className="bg-[#171614] px-4 py-2 text-center text-[11.5px] tracking-[0.06em] uppercase text-[#FAF9F6]/90">
        Autumn / Winter Edit — Complimentary Express Shipping Over ₹2,999
      </div>

      {/* Main Frosted Header */}
      <div className="glass-nav border-b border-black/[0.07]">
        <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden p-1.5 text-[#171614] cursor-pointer"
              aria-label="Toggle navigation"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            <nav className="hidden md:flex items-center gap-7 text-[12.5px] font-medium tracking-[0.04em] uppercase text-[#6C6A65]">
              <a
                href="#newly-launched"
                className="hover:text-[#171614] transition-colors"
              >
                Newly Launched
              </a>
              <button
                type="button"
                onClick={() => jumpTo("All")}
                className="hover:text-[#171614] transition-colors cursor-pointer"
              >
                Shop All
              </button>
              <button
                type="button"
                onClick={() => jumpTo("Outerwear")}
                className="hover:text-[#171614] transition-colors cursor-pointer"
              >
                Outerwear
              </button>
              <a
                href="#story"
                className="hover:text-[#171614] transition-colors"
              >
                Atelier
              </a>
            </nav>
          </div>

          <a
            href="#"
            className="absolute left-1/2 -translate-x-1/2 font-logo text-[26px] tracking-[0.06em] leading-none text-[#171614]"
          >
            SOLEN
          </a>

          <div className="flex items-center gap-4">
            <a
              href="#collection"
              className="hidden sm:inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#6C6A65] hover:text-[#171614] transition-colors"
              aria-label="Search collection"
            >
              <Search className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={onOpenBag}
              className="inline-flex items-center gap-2 rounded-full border border-black/[0.12] bg-white px-3.5 py-1.5 text-[12.5px] font-medium text-[#171614] transition-all hover:border-[#171614] cursor-pointer"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Bag</span>
              <span className="inline-flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-[#171614] px-1 text-[10.5px] text-white tabular-nums">
                {bagCount}
              </span>
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-black/[0.06] bg-[#FAF9F6] px-5 py-4 space-y-3 text-[13.5px] font-medium tracking-[0.03em] uppercase">
            <a href="#newly-launched" onClick={() => setMobileOpen(false)} className="block py-1.5">
              Newly Launched
            </a>
            <button type="button" onClick={() => jumpTo("All")} className="block w-full text-left py-1.5">
              Shop All
            </button>
            <button type="button" onClick={() => jumpTo("Outerwear")} className="block w-full text-left py-1.5">
              Outerwear
            </button>
            <button type="button" onClick={() => jumpTo("Knitwear & Tops")} className="block w-full text-left py-1.5">
              Knitwear & Tops
            </button>
            <button type="button" onClick={() => jumpTo("Trousers")} className="block w-full text-left py-1.5">
              Trousers
            </button>
            <a href="#story" onClick={() => setMobileOpen(false)} className="block py-1.5">
              Atelier Story
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
