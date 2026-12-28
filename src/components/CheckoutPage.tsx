import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CreditCard,
  Lock,
  Minus,
  Plus,
  ShieldCheck,
  Smartphone,
  Tag,
  Trash2,
  Truck,
  Landmark,
  Banknote,
  ShoppingBag,
} from "lucide-react";
import { formatINR } from "../data/catalog";
import type { BagLine } from "./BagDrawer";

interface CheckoutPageProps {
  lines: BagLine[];
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onClearBag: () => void;
  onBackToStore: () => void;
}

type PaymentMethod = "upi" | "card" | "netbanking" | "cod";
type ShippingMethod = "standard" | "express";

const FREE_SHIP_THRESHOLD = 2999;

const INDIAN_STATES = [
  "Delhi",
  "Maharashtra",
  "Karnataka",
  "Tamil Nadu",
  "Telangana",
  "Gujarat",
  "Rajasthan",
  "Uttar Pradesh",
  "West Bengal",
  "Haryana",
  "Punjab",
  "Kerala",
  "Madhya Pradesh",
  "Other",
];

const BANKS = [
  "HDFC Bank",
  "ICICI Bank",
  "State Bank of India",
  "Axis Bank",
  "Kotak Mahindra Bank",
];

interface ConfirmedOrder {
  orderNumber: string;
  email: string;
  name: string;
  address: string;
  city: string;
  state: string;
  pin: string;
  paymentLabel: string;
  deliveryEstimate: string;
  total: number;
  itemCount: number;
}

export function CheckoutPage({
  lines,
  onUpdateQty,
  onRemove,
  onClearBag,
  onBackToStore,
}: CheckoutPageProps) {
  // Contact & shipping fields
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [fullName, setFullName] = useState("");
  const [address, setAddress] = useState("");
  const [apartment, setApartment] = useState("");
  const [city, setCity] = useState("");
  const [stateName, setStateName] = useState("Delhi");
  const [pin, setPin] = useState("");

  // Options
  const [shipping, setShipping] = useState<ShippingMethod>("standard");
  const [payment, setPayment] = useState<PaymentMethod>("upi");
  const [upiId, setUpiId] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [selectedBank, setSelectedBank] = useState(BANKS[0]);

  // Promo
  const [promoInput, setPromoInput] = useState("");
  const [promoApplied, setPromoApplied] = useState<string | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);

  // Form state
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState<ConfirmedOrder | null>(null);

  const subtotal = lines.reduce((sum, l) => sum + l.item.price * l.quantity, 0);
  const itemCount = lines.reduce((sum, l) => sum + l.quantity, 0);
  const discount = promoApplied === "SOLEN10" ? Math.round(subtotal * 0.1) : 0;
  const standardFee = subtotal >= FREE_SHIP_THRESHOLD ? 0 : 199;
  const shippingFee = lines.length === 0 ? 0 : shipping === "express" ? 349 : standardFee;
  const total = Math.max(0, subtotal - discount + shippingFee);
  const includedGst = Math.round((total * 12) / 112);

  function handleApplyPromo(e: React.FormEvent) {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (!code) return;
    if (code === "SOLEN10") {
      setPromoApplied(code);
      setPromoError(null);
      setPromoInput("");
    } else {
      setPromoApplied(null);
      setPromoError("Try code SOLEN10 for 10% off.");
    }
  }

  function validate(): boolean {
    const next: Record<string, string> = {};
    if (!email.trim() || !/^\S+@\S+\.\S+$/.test(email.trim())) {
      next.email = "Enter a valid email address";
    }
    const cleanPhone = phone.replace(/\D/g, "");
    if (cleanPhone.length < 10) {
      next.phone = "Enter a valid 10-digit mobile number";
    }
    if (fullName.trim().length < 2) {
      next.fullName = "Enter the recipient's full name";
    }
    if (address.trim().length < 5) {
      next.address = "Enter your street address";
    }
    if (city.trim().length < 2) {
      next.city = "Enter your city";
    }
    if (!/^\d{6}$/.test(pin.trim())) {
      next.pin = "Enter a valid 6-digit PIN code";
    }
    if (payment === "upi" && upiId.trim() && !upiId.includes("@")) {
      next.upiId = "Enter a valid UPI ID (e.g. name@upi)";
    }
    if (payment === "card") {
      const digits = cardNumber.replace(/\D/g, "");
      if (digits.length < 12) next.cardNumber = "Enter a valid card number";
      if (!/^\d{2}\s*\/\s*\d{2}$/.test(cardExpiry.trim())) next.cardExpiry = "Use MM/YY";
      if (!/^\d{3,4}$/.test(cardCvv.trim())) next.cardCvv = "3–4 digits";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handlePlaceOrder(e: React.FormEvent) {
    e.preventDefault();
    if (!validate() || lines.length === 0) return;
    setSubmitting(true);

    const paymentLabels: Record<PaymentMethod, string> = {
      upi: upiId.trim() ? `UPI (${upiId.trim()})` : "UPI Instant Pay",
      card: `Card ending in ${cardNumber.replace(/\D/g, "").slice(-4) || "••••"}`,
      netbanking: `Net Banking (${selectedBank})`,
      cod: "Cash on Delivery",
    };

    const daysToAdd = shipping === "express" ? 2 : 5;
    const est = new Date(Date.now() + daysToAdd * 86400000).toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
    });

    const randomCode = Math.floor(100000 + Math.random() * 900000);

    window.setTimeout(() => {
      setConfirmed({
        orderNumber: `SOL-${randomCode}`,
        email: email.trim(),
        name: fullName.trim(),
        address: apartment.trim() ? `${address.trim()}, ${apartment.trim()}` : address.trim(),
        city: city.trim(),
        state: stateName,
        pin: pin.trim(),
        paymentLabel: paymentLabels[payment],
        deliveryEstimate: est,
        total,
        itemCount,
      });
      onClearBag();
      setSubmitting(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 650);
  }

  function fieldClass(key: string) {
    return `h-11 w-full rounded-xl border bg-white px-3.5 text-[14px] text-[#171614] placeholder:text-[#96938C] transition-colors focus:outline-none focus:border-[#171614] ${
      errors[key] ? "border-red-500/80" : "border-black/[0.12]"
    }`;
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#171614] flex flex-col">
      {/* Minimal Focused Checkout Header */}
      <header className="sticky top-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-xl border-b border-black/[0.07]">
        <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onBackToStore}
            className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#6C6A65] hover:text-[#171614] transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Back to Store</span>
          </button>

          <button
            type="button"
            onClick={onBackToStore}
            className="absolute left-1/2 -translate-x-1/2 font-logo text-[26px] tracking-[0.06em] leading-none text-[#171614] cursor-pointer"
          >
            SOLEN
          </button>

          <span className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#6C6A65]">
            <Lock className="h-3.5 w-3.5 text-[#171614]" />
            <span className="hidden sm:inline">Secure Checkout</span>
          </span>
        </div>
      </header>

      <main className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Order Confirmed View */}
        {confirmed ? (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-xl rounded-3xl border border-black/[0.08] bg-white p-8 sm:p-10 text-center space-y-6"
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#171614] text-[#FAF9F6]">
              <Check className="h-6 w-6" />
            </div>

            <div className="space-y-2">
              <p className="text-[11.5px] font-medium uppercase tracking-[0.16em] text-[#6C6A65]">
                Order Confirmed · {confirmed.orderNumber}
              </p>
              <h1 className="font-serif-editorial text-[42px] sm:text-[50px] leading-[0.95] text-[#171614]">
                Thank you, {confirmed.name.split(" ")[0]}.
              </h1>
              <p className="text-[13.5px] text-[#6C6A65]">
                Confirmation sent to <span className="font-medium text-[#171614]">{confirmed.email}</span>
              </p>
            </div>

            <div className="rounded-2xl border border-black/[0.07] bg-[#FAF9F6] p-5 text-left text-[13.5px] divide-y divide-black/[0.06]">
              <div className="flex justify-between pb-3">
                <span className="text-[#6C6A65]">Items</span>
                <span className="font-medium text-[#171614] tabular-nums">{confirmed.itemCount}</span>
              </div>
              <div className="flex justify-between gap-4 py-3">
                <span className="text-[#6C6A65] shrink-0">Deliver to</span>
                <span className="font-medium text-[#171614] text-right">
                  {confirmed.address}, {confirmed.city}, {confirmed.state} — {confirmed.pin}
                </span>
              </div>
              <div className="flex justify-between py-3">
                <span className="text-[#6C6A65]">Estimated arrival</span>
                <span className="font-medium text-[#171614]">{confirmed.deliveryEstimate}</span>
              </div>
              <div className="flex justify-between py-3">
                <span className="text-[#6C6A65]">Payment</span>
                <span className="font-medium text-[#171614]">{confirmed.paymentLabel}</span>
              </div>
              <div className="flex justify-between pt-3 text-[15px]">
                <span className="font-semibold text-[#171614]">Total</span>
                <span className="font-semibold tabular-nums text-[#171614]">
                  {formatINR(confirmed.total)}
                </span>
              </div>
            </div>

            <p className="text-[11.5px] text-[#96938C]">
              Demo checkout preview — no real payment was charged.
            </p>

            <button
              type="button"
              onClick={onBackToStore}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#171614] px-8 text-[13.5px] font-medium text-[#FAF9F6] hover:bg-[#2F2E2A] transition-colors cursor-pointer"
            >
              Continue Shopping
              <ArrowRight className="h-4 w-4" />
            </button>
          </motion.div>
        ) : lines.length === 0 ? (
          /* Empty Bag Fallback */
          <div className="mx-auto max-w-md rounded-3xl border border-black/[0.08] bg-white p-10 text-center space-y-5">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F2F1EE] text-[#6C6A65]">
              <ShoppingBag className="h-6 w-6" />
            </div>
            <h1 className="font-serif-editorial text-[36px] leading-none text-[#171614]">
              Your bag is empty
            </h1>
            <button
              type="button"
              onClick={onBackToStore}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#171614] px-7 text-[13px] font-medium text-[#FAF9F6] hover:bg-[#2F2E2A] transition-colors cursor-pointer"
            >
              Explore Collection
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        ) : (
          /* Main Two-Column Checkout */
          <div>
            <div className="mb-8 flex items-end justify-between gap-4 border-b border-black/[0.07] pb-5">
              <h1 className="font-serif-editorial text-[42px] sm:text-[50px] leading-none text-[#171614]">
                Checkout
              </h1>
              <span className="text-[12.5px] font-medium text-[#6C6A65] tabular-nums">
                {itemCount} {itemCount === 1 ? "item" : "items"}
              </span>
            </div>

            <form
              onSubmit={handlePlaceOrder}
              noValidate
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
            >
              {/* Left Column: Details, Delivery, Payment */}
              <div className="lg:col-span-7 space-y-6">
                {/* 1. Contact */}
                <section className="rounded-2xl border border-black/[0.08] bg-white p-5 sm:p-6 space-y-4">
                  <h2 className="font-serif-editorial text-[24px] leading-none text-[#171614]">
                    01 · Contact
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="co-email" className="block text-[12px] font-medium text-[#4C4A45] mb-1.5">
                        Email Address
                      </label>
                      <input
                        id="co-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className={fieldClass("email")}
                      />
                      {errors.email && (
                        <p className="mt-1 text-[11.5px] text-red-600">{errors.email}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="co-phone" className="block text-[12px] font-medium text-[#4C4A45] mb-1.5">
                        Mobile Number
                      </label>
                      <input
                        id="co-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className={fieldClass("phone")}
                      />
                      {errors.phone && (
                        <p className="mt-1 text-[11.5px] text-red-600">{errors.phone}</p>
                      )}
                    </div>
                  </div>
                </section>

                {/* 2. Shipping Address */}
                <section className="rounded-2xl border border-black/[0.08] bg-white p-5 sm:p-6 space-y-4">
                  <h2 className="font-serif-editorial text-[24px] leading-none text-[#171614]">
                    02 · Shipping Address
                  </h2>

                  <div>
                    <label htmlFor="co-name" className="block text-[12px] font-medium text-[#4C4A45] mb-1.5">
                      Full Name
                    </label>
                    <input
                      id="co-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Aarav Mehta"
                      className={fieldClass("fullName")}
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-[11.5px] text-red-600">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="co-address" className="block text-[12px] font-medium text-[#4C4A45] mb-1.5">
                      Street Address
                    </label>
                    <input
                      id="co-address"
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="House / Flat no., Building, Road"
                      className={fieldClass("address")}
                    />
                    {errors.address && (
                      <p className="mt-1 text-[11.5px] text-red-600">{errors.address}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="co-apt" className="block text-[12px] font-medium text-[#4C4A45] mb-1.5">
                      Landmark / Area (Optional)
                    </label>
                    <input
                      id="co-apt"
                      type="text"
                      value={apartment}
                      onChange={(e) => setApartment(e.target.value)}
                      placeholder="Near Metro Station, Sector..."
                      className={fieldClass("apartment")}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="co-city" className="block text-[12px] font-medium text-[#4C4A45] mb-1.5">
                        City
                      </label>
                      <input
                        id="co-city"
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="New Delhi"
                        className={fieldClass("city")}
                      />
                      {errors.city && (
                        <p className="mt-1 text-[11.5px] text-red-600">{errors.city}</p>
                      )}
                    </div>
                    <div>
                      <label htmlFor="co-state" className="block text-[12px] font-medium text-[#4C4A45] mb-1.5">
                        State
                      </label>
                      <select
                        id="co-state"
                        value={stateName}
                        onChange={(e) => setStateName(e.target.value)}
                        className="h-11 w-full rounded-xl border border-black/[0.12] bg-white px-3 text-[14px] text-[#171614] focus:outline-none focus:border-[#171614] cursor-pointer"
                      >
                        {INDIAN_STATES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="co-pin" className="block text-[12px] font-medium text-[#4C4A45] mb-1.5">
                        PIN Code
                      </label>
                      <input
                        id="co-pin"
                        type="text"
                        inputMode="numeric"
                        maxLength={6}
                        value={pin}
                        onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
                        placeholder="110001"
                        className={fieldClass("pin")}
                      />
                      {errors.pin && (
                        <p className="mt-1 text-[11.5px] text-red-600">{errors.pin}</p>
                      )}
                    </div>
                  </div>
                </section>

                {/* 3. Delivery Method */}
                <section className="rounded-2xl border border-black/[0.08] bg-white p-5 sm:p-6 space-y-3">
                  <h2 className="font-serif-editorial text-[24px] leading-none text-[#171614] mb-4">
                    03 · Delivery Method
                  </h2>

                  {[
                    {
                      id: "standard" as const,
                      title: "Standard Express",
                      eta: "4–5 business days",
                      priceLabel: standardFee === 0 ? "Free" : formatINR(standardFee),
                    },
                    {
                      id: "express" as const,
                      title: "Priority Air",
                      eta: "1–2 business days · Delhi, Bangalore & Pune",
                      priceLabel: formatINR(349),
                    },
                  ].map((opt) => {
                    const active = shipping === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setShipping(opt.id)}
                        className={`flex w-full items-center justify-between rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                          active
                            ? "border-[#171614] bg-[#FAF9F6]"
                            : "border-black/[0.09] bg-white hover:border-black/25"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`flex h-4.5 w-4.5 items-center justify-center rounded-full border ${
                              active ? "border-[#171614]" : "border-black/25"
                            }`}
                          >
                            {active && <span className="h-2.5 w-2.5 rounded-full bg-[#171614]" />}
                          </span>
                          <div>
                            <p className="text-[13.5px] font-medium text-[#171614]">{opt.title}</p>
                            <p className="text-[12px] text-[#6C6A65]">{opt.eta}</p>
                          </div>
                        </div>
                        <span className="text-[13.5px] font-semibold tabular-nums text-[#171614]">
                          {opt.priceLabel}
                        </span>
                      </button>
                    );
                  })}
                </section>

                {/* 4. Payment */}
                <section className="rounded-2xl border border-black/[0.08] bg-white p-5 sm:p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="font-serif-editorial text-[24px] leading-none text-[#171614]">
                      04 · Payment
                    </h2>
                    <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#6C6A65]">
                      Encrypted Preview
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      { id: "upi" as const, label: "UPI", icon: Smartphone },
                      { id: "card" as const, label: "Card", icon: CreditCard },
                      { id: "netbanking" as const, label: "Net Bank", icon: Landmark },
                      { id: "cod" as const, label: "COD", icon: Banknote },
                    ].map((opt) => {
                      const Icon = opt.icon;
                      const active = payment === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setPayment(opt.id)}
                          className={`flex flex-col items-center justify-center gap-1.5 rounded-xl border py-3 px-2 text-[12px] font-medium transition-colors cursor-pointer ${
                            active
                              ? "border-[#171614] bg-[#171614] text-[#FAF9F6]"
                              : "border-black/[0.1] bg-[#FAF9F6] text-[#171614] hover:border-black/30"
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                          {opt.label}
                        </button>
                      );
                    })}
                  </div>

                  {payment === "upi" && (
                    <div className="pt-1">
                      <label htmlFor="co-upi" className="block text-[12px] font-medium text-[#4C4A45] mb-1.5">
                        UPI ID (Optional — GPay, PhonePe, Paytm)
                      </label>
                      <input
                        id="co-upi"
                        type="text"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                        placeholder="yourname@okaxis"
                        className={fieldClass("upiId")}
                      />
                      {errors.upiId && (
                        <p className="mt-1 text-[11.5px] text-red-600">{errors.upiId}</p>
                      )}
                    </div>
                  )}

                  {payment === "card" && (
                    <div className="space-y-3 pt-1">
                      <div>
                        <label htmlFor="co-card" className="block text-[12px] font-medium text-[#4C4A45] mb-1.5">
                          Card Number
                        </label>
                        <input
                          id="co-card"
                          type="text"
                          inputMode="numeric"
                          maxLength={19}
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          placeholder="4242 4242 4242 4242"
                          className={fieldClass("cardNumber")}
                        />
                        {errors.cardNumber && (
                          <p className="mt-1 text-[11.5px] text-red-600">{errors.cardNumber}</p>
                        )}
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label htmlFor="co-exp" className="block text-[12px] font-medium text-[#4C4A45] mb-1.5">
                            Expiry
                          </label>
                          <input
                            id="co-exp"
                            type="text"
                            maxLength={5}
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(e.target.value)}
                            placeholder="08/29"
                            className={fieldClass("cardExpiry")}
                          />
                          {errors.cardExpiry && (
                            <p className="mt-1 text-[11.5px] text-red-600">{errors.cardExpiry}</p>
                          )}
                        </div>
                        <div>
                          <label htmlFor="co-cvv" className="block text-[12px] font-medium text-[#4C4A45] mb-1.5">
                            CVV
                          </label>
                          <input
                            id="co-cvv"
                            type="password"
                            inputMode="numeric"
                            maxLength={4}
                            value={cardCvv}
                            onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ""))}
                            placeholder="123"
                            className={fieldClass("cardCvv")}
                          />
                          {errors.cardCvv && (
                            <p className="mt-1 text-[11.5px] text-red-600">{errors.cardCvv}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {payment === "netbanking" && (
                    <div className="pt-1">
                      <label htmlFor="co-bank" className="block text-[12px] font-medium text-[#4C4A45] mb-1.5">
                        Select Bank
                      </label>
                      <select
                        id="co-bank"
                        value={selectedBank}
                        onChange={(e) => setSelectedBank(e.target.value)}
                        className="h-11 w-full rounded-xl border border-black/[0.12] bg-white px-3 text-[14px] text-[#171614] focus:outline-none focus:border-[#171614] cursor-pointer"
                      >
                        {BANKS.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  {payment === "cod" && (
                    <p className="rounded-xl bg-[#FAF9F6] border border-black/[0.06] px-4 py-3 text-[12.5px] text-[#5C5A55]">
                      Pay by cash or UPI at the doorstep upon delivery. Available on all orders under ₹15,000.
                    </p>
                  )}
                </section>
              </div>

              {/* Right Column: Sticky Order Summary */}
              <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-4">
                <div className="rounded-2xl border border-black/[0.08] bg-white p-5 sm:p-6 space-y-5">
                  <div className="flex items-center justify-between">
                    <h2 className="font-serif-editorial text-[24px] leading-none text-[#171614]">
                      Order Summary
                    </h2>
                    <span className="text-[12px] text-[#6C6A65] tabular-nums">
                      {itemCount} {itemCount === 1 ? "piece" : "pieces"}
                    </span>
                  </div>

                  {/* Line items */}
                  <div className="divide-y divide-black/[0.06] max-h-[340px] overflow-y-auto pr-1">
                    {lines.map((line) => (
                      <div key={line.key} className="flex gap-3.5 py-3.5 first:pt-0">
                        <img
                          src={line.item.image}
                          alt={line.item.name}
                          className="h-20 w-16 rounded-xl object-cover bg-[#F2F1EE] shrink-0"
                        />
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <p className="truncate text-[13.5px] font-medium text-[#171614]">
                                {line.item.name}
                              </p>
                              <p className="text-[11.5px] text-[#6C6A65]">
                                {line.color} · Size {line.size}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => onRemove(line.key)}
                              className="text-[#96938C] hover:text-[#171614] cursor-pointer"
                              aria-label={`Remove ${line.item.name}`}
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <div className="flex items-center justify-between pt-2">
                            <div className="inline-flex items-center rounded-full border border-black/[0.1] bg-[#FAF9F6]">
                              <button
                                type="button"
                                onClick={() => onUpdateQty(line.key, -1)}
                                className="flex h-6.5 w-6.5 items-center justify-center rounded-l-full hover:bg-black/5 cursor-pointer"
                                aria-label="Decrease quantity"
                              >
                                <Minus className="h-2.5 w-2.5" />
                              </button>
                              <span className="w-6 text-center text-[11.5px] font-medium tabular-nums">
                                {line.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQty(line.key, 1)}
                                className="flex h-6.5 w-6.5 items-center justify-center rounded-r-full hover:bg-black/5 cursor-pointer"
                                aria-label="Increase quantity"
                              >
                                <Plus className="h-2.5 w-2.5" />
                              </button>
                            </div>
                            <span className="text-[13.5px] font-semibold tabular-nums text-[#171614]">
                              {formatINR(line.item.price * line.quantity)}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Promo code */}
                  <div className="pt-2 border-t border-black/[0.06]">
                    {promoApplied ? (
                      <div className="flex items-center justify-between rounded-xl bg-[#F2F1EE] px-3.5 py-2 text-[12.5px]">
                        <span className="inline-flex items-center gap-1.5 font-medium text-[#171614]">
                          <Tag className="h-3.5 w-3.5" />
                          {promoApplied} applied (10% off)
                        </span>
                        <button
                          type="button"
                          onClick={() => setPromoApplied(null)}
                          className="text-[11.5px] text-[#6C6A65] hover:text-[#171614] cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-1.5">
                        <div className="flex gap-2">
                          <input
                            type="text"
                            value={promoInput}
                            onChange={(e) => setPromoInput(e.target.value)}
                            placeholder="Promo code (try SOLEN10)"
                            className="h-10 flex-1 rounded-full border border-black/[0.12] bg-[#FAF9F6] px-4 text-[12.5px] text-[#171614] placeholder:text-[#96938C] focus:border-[#171614] focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={handleApplyPromo}
                            className="h-10 rounded-full border border-[#171614] px-4 text-[12px] font-medium text-[#171614] hover:bg-[#171614] hover:text-[#FAF9F6] transition-colors cursor-pointer"
                          >
                            Apply
                          </button>
                        </div>
                        {promoError && (
                          <p className="text-[11.5px] text-[#6C6A65] px-1">{promoError}</p>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Totals */}
                  <div className="space-y-2.5 pt-3 border-t border-black/[0.06] text-[13.5px]">
                    <div className="flex justify-between text-[#6C6A65]">
                      <span>Subtotal</span>
                      <span className="tabular-nums text-[#171614]">{formatINR(subtotal)}</span>
                    </div>
                    {discount > 0 && (
                      <div className="flex justify-between text-emerald-700">
                        <span>Discount (SOLEN10)</span>
                        <span className="tabular-nums">−{formatINR(discount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-[#6C6A65]">
                      <span>Shipping</span>
                      <span className="tabular-nums text-[#171614]">
                        {shippingFee === 0 ? "Free" : formatINR(shippingFee)}
                      </span>
                    </div>
                    <div className="flex justify-between items-baseline pt-3 border-t border-black/[0.08]">
                      <div>
                        <span className="text-[15px] font-semibold text-[#171614]">Total</span>
                        <span className="block text-[11px] text-[#96938C]">
                          Incl. {formatINR(includedGst)} GST (12%)
                        </span>
                      </div>
                      <span className="text-[22px] font-semibold tracking-[-0.02em] tabular-nums text-[#171614]">
                        {formatINR(total)}
                      </span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#171614] text-[13.5px] font-medium text-[#FAF9F6] hover:bg-[#2F2E2A] transition-colors disabled:opacity-60 cursor-pointer"
                  >
                    {submitting ? "Placing Order..." : `Place Order · ${formatINR(total)}`}
                    {!submitting && <ArrowRight className="h-4 w-4" />}
                  </button>

                  <p className="text-center text-[11px] text-[#96938C]">
                    Preview checkout · No real card or UPI charge is processed.
                  </p>
                </div>

                {/* Trust mini-row */}
                <div className="grid grid-cols-2 gap-3 text-[12px] text-[#6C6A65]">
                  <div className="flex items-center gap-2 rounded-xl border border-black/[0.07] bg-white px-3.5 py-3">
                    <Truck className="h-4 w-4 text-[#171614] shrink-0" />
                    <span>30-day free returns</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-xl border border-black/[0.07] bg-white px-3.5 py-3">
                    <ShieldCheck className="h-4 w-4 text-[#171614] shrink-0" />
                    <span>2-year seam warranty</span>
                  </div>
                </div>
              </aside>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}
