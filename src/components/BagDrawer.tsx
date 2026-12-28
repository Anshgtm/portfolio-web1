import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { formatINR, type ClothingItem } from "../data/catalog";

export interface BagLine {
  key: string;
  item: ClothingItem;
  size: string;
  color: string;
  quantity: number;
}

interface BagDrawerProps {
  open: boolean;
  onClose: () => void;
  onCheckout: () => void;
  lines: BagLine[];
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
}

const FREE_SHIP_THRESHOLD = 2999;

export function BagDrawer({
  open,
  onClose,
  onCheckout,
  lines,
  onUpdateQty,
  onRemove,
}: BagDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);
  const subtotal = lines.reduce((sum, l) => sum + l.item.price * l.quantity, 0);
  const remaining = Math.max(0, FREE_SHIP_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIP_THRESHOLD) * 100);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/25 backdrop-blur-[2px]"
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping bag"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 370, damping: 36 }}
            className="fixed right-3 top-3 bottom-3 z-50 flex w-[calc(100vw-24px)] max-w-md flex-col rounded-3xl bg-[#FAF9F6] border border-black/[0.08] shadow-[0_24px_60px_-18px_rgba(0,0,0,0.28)] overflow-hidden"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-black/[0.07]">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-4.5 w-4.5 text-[#171614]" />
                <h2 className="text-[15px] font-semibold tracking-[-0.01em] text-[#171614]">
                  Your Bag ({lines.reduce((a, b) => a + b.quantity, 0)})
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-black/5 cursor-pointer"
                aria-label="Close bag"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {lines.length > 0 && (
              <div className="px-6 py-3 bg-[#F2F1EE]/80 border-b border-black/[0.06]">
                <p className="text-[12px] text-[#4C4A45] mb-2">
                  {remaining === 0
                    ? "You unlocked complimentary express shipping."
                    : `Add ${formatINR(remaining)} more for complimentary express shipping.`}
                </p>
                <div className="h-1.5 w-full rounded-full bg-black/[0.08] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#171614] transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {lines.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <ShoppingBag className="h-8 w-8 text-[#96938C] mb-3" />
                  <p className="font-serif-editorial text-[26px] text-[#171614]">
                    Your bag is empty
                  </p>
                  <p className="mt-1 text-[13px] text-[#6C6A65] max-w-[230px]">
                    Explore our Autumn / Winter edit to build your modular wardrobe.
                  </p>
                </div>
              ) : (
                lines.map((line) => (
                  <div
                    key={line.key}
                    className="flex gap-3.5 pb-4 border-b border-black/[0.06]"
                  >
                    <img
                      src={line.item.image}
                      alt={line.item.name}
                      className="h-24 w-18 rounded-xl object-cover bg-[#F2F1EE] shrink-0"
                    />
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-[13.5px] font-medium text-[#171614] leading-snug">
                            {line.item.name}
                          </p>
                          <button
                            type="button"
                            onClick={() => onRemove(line.key)}
                            className="text-[#96938C] hover:text-[#171614] cursor-pointer"
                            aria-label="Remove item"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <p className="text-[12px] text-[#6C6A65] mt-0.5">
                          {line.color} • Size {line.size}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <div className="inline-flex items-center rounded-full border border-black/[0.1] bg-white">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(line.key, -1)}
                            aria-label="Decrease quantity"
                            className="flex h-7 w-7 items-center justify-center hover:bg-black/5 rounded-l-full cursor-pointer"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-7 text-center text-[12px] font-medium tabular-nums">
                            {line.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(line.key, 1)}
                            aria-label="Increase quantity"
                            className="flex h-7 w-7 items-center justify-center hover:bg-black/5 rounded-r-full cursor-pointer"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <span className="text-[14px] font-semibold tabular-nums text-[#171614]">
                          {formatINR(line.item.price * line.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {lines.length > 0 && (
              <div className="border-t border-black/[0.07] bg-white px-6 py-5 space-y-3">
                <div className="flex items-center justify-between text-[14px]">
                  <span className="text-[#6C6A65]">Subtotal</span>
                  <span className="text-[18px] font-semibold tabular-nums text-[#171614]">
                    {formatINR(subtotal)}
                  </span>
                </div>
                <p className="text-[11.5px] text-[#96938C]">
                  Taxes & express courier rates calculated at checkout.
                </p>
                <button
                  type="button"
                  onClick={onCheckout}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#171614] text-[13.5px] font-medium text-white hover:bg-[#2F2E2A] transition-colors cursor-pointer"
                >
                  Proceed to Checkout
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
