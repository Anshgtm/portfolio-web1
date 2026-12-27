import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) return;
    setSubscribed(true);
    setEmail("");
  }

  return (
    <footer className="border-t border-black/[0.08] bg-[#F2F1EE]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-black/[0.08]">
          <div className="lg:col-span-5 space-y-4">
            <p className="font-serif-editorial text-[34px] leading-none tracking-[0.04em] text-[#171614]">
              SOLEN
            </p>
            <p className="max-w-sm text-[13.5px] leading-relaxed text-[#6C6A65]">
              Receive early access to small-batch drops, private studio sales, and seasonal lookbooks. No noise, sent twice a month.
            </p>

            {subscribed ? (
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[13px] font-medium text-[#171614] border border-black/[0.08]">
                <Check className="h-4 w-4 text-emerald-700" />
                You’re on the list — welcome to SOLEN.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex max-w-sm items-center gap-2 pt-1">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="h-11 flex-1 rounded-full border border-black/[0.12] bg-white px-4 text-[13.5px] text-[#171614] placeholder:text-[#96938C] focus:border-[#171614] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full bg-[#171614] px-5 text-[13px] font-medium text-white hover:bg-[#2F2E2A] transition-colors cursor-pointer"
                >
                  Join
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 text-[13px]">
            <div className="space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#171614]">
                Shop
              </p>
              <ul className="space-y-2 text-[#6C6A65]">
                <li><a href="#collection" className="hover:text-[#171614]">New Arrivals</a></li>
                <li><a href="#categories" className="hover:text-[#171614]">Outerwear</a></li>
                <li><a href="#categories" className="hover:text-[#171614]">Knitwear & Linen</a></li>
                <li><a href="#categories" className="hover:text-[#171614]">Trousers</a></li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#171614]">
                Client Care
              </p>
              <ul className="space-y-2 text-[#6C6A65]">
                <li><a href="#story" className="hover:text-[#171614]">Shipping & Duties</a></li>
                <li><a href="#story" className="hover:text-[#171614]">Returns & Exchanges</a></li>
                <li><a href="#story" className="hover:text-[#171614]">Garment Care Guide</a></li>
                <li><a href="#story" className="hover:text-[#171614]">Size & Fit Chart</a></li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#171614]">
                Studio
              </p>
              <ul className="space-y-2 text-[#6C6A65]">
                <li>Copenhagen • Paris • Tokyo</li>
                <li>care@solenstudio.example</li>
                <li>Mon–Fri, 9:00–18:00 CET</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-2 text-[12px] text-[#6C6A65]">
          <p>© {new Date().getFullYear()} SOLEN Atelier. Crafted for longevity.</p>
          <p>Privacy • Terms • Sustainability Report 2026</p>
        </div>
      </div>
    </footer>
  );
}
