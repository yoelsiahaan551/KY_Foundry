"use client";

import { useState } from "react";
import {
  Boxes,
  Calculator,
  Check,
  Clock,
  Globe,
  Package,
  RefreshCw,
  SlidersHorizontal,
  Tag,
} from "lucide-react";
import {
  CATEGORY_TABS,
  PRICING_PACKAGES,
  type PricingPackage,
  type ServiceCategory,
} from "@/data/services";
import {
  buildWhatsAppUrl,
  formatOrderMessage,
  formatRupiah,
} from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons/BrandMarks";
import { OrderWhatsAppModal } from "@/components/OrderWhatsAppModal";
import { TiltCard } from "@/components/TiltCard";

const TAB_ICONS: Record<ServiceCategory, typeof Boxes> = {
  roblox: Boxes,
  web: Globe,
  bundle: Package,
};

type EstimatorScope = "roblox" | "web" | "both";
type EstimatorTier = "basic" | "medium" | "complex";

const ESTIMATOR_BASE: Record<EstimatorScope, Record<EstimatorTier, number>> = {
  roblox: { basic: 250000, medium: 750000, complex: 1800000 },
  web: { basic: 450000, medium: 1250000, complex: 2800000 },
  both: { basic: 600000, medium: 1750000, complex: 4000000 },
};

const ESTIMATOR_EXTRAS = [
  { id: "script", label: "Custom Script Luau / Interaksi", price: 250000 },
  { id: "blender", label: "Aset 3D Custom Blender", price: 200000 },
  { id: "domain", label: "Setup Domain + SEO Pro", price: 150000 },
  { id: "express", label: "Prioritas Express (-40% waktu)", price: 200000 },
];

export function PricingSection() {
  const [activeCategory, setActiveCategory] =
    useState<ServiceCategory>("roblox");
  const [modalPackage, setModalPackage] = useState<PricingPackage | null>(null);

  const [estScope, setEstScope] = useState<EstimatorScope>("roblox");
  const [estTier, setEstTier] = useState<EstimatorTier>("medium");
  const [estExtras, setEstExtras] = useState<string[]>([]);
  const [estBrief, setEstBrief] = useState("");

  const visiblePackages = PRICING_PACKAGES.filter(
    (pkg) => pkg.category === activeCategory
  );

  const toggleExtra = (id: string) => {
    setEstExtras((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedExtraItems = ESTIMATOR_EXTRAS.filter((item) =>
    estExtras.includes(item.id)
  );
  const estimatedPrice =
    ESTIMATOR_BASE[estScope][estTier] +
    selectedExtraItems.reduce((sum, item) => sum + item.price, 0);

  const scopeLabelMap: Record<EstimatorScope, string> = {
    roblox: "Map Roblox Custom",
    web: "Website Next.js Custom",
    both: "Bundling Map Roblox + Website",
  };
  const tierLabelMap: Record<EstimatorTier, string> = {
    basic: "Skala Kecil / Starter",
    medium: "Skala Menengah / Pro",
    complex: "Skala Besar / Full Custom",
  };

  const estimatorWaUrl = buildWhatsAppUrl(
    formatOrderMessage({
      packageName: `Estimasi Custom (${tierLabelMap[estTier]})`,
      categoryLabel: scopeLabelMap[estScope],
      priceDisplay: `Mulai ${formatRupiah(estimatedPrice)}`,
      selectedAddons: selectedExtraItems.map(
        (e) => `${e.label} (+${formatRupiah(e.price)})`
      ),
      projectNotes:
        estBrief.trim() ||
        "Ingin diskusi spesifikasi custom berdasarkan simulasi estimasi di website.",
    })
  );

  return (
    <section id="harga" className="relative py-20">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2c2e38] bg-[#15161b] px-3 py-1 font-mono text-xs text-[#E5A93C]">
            <Tag className="h-3.5 w-3.5" />
            DAFTAR HARGA TRANSPARAN
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F4F2EE] sm:text-4xl">
            Pilih Paket, Klik, Langsung Terhubung ke WhatsApp
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Tidak perlu bingung tanya harga dari nol. Semua rincian paket dan
            estimasi biaya sudah jelas—tinggal klik tombol WhatsApp pada paket
            pilihanmu.
          </p>
        </div>

        {/* Category Switcher Tabs — Crisp Bone White Active Pill */}
        <div className="mt-10 flex justify-center">
          <div
            role="tablist"
            aria-label="Kategori Layanan"
            className="inline-flex flex-wrap justify-center gap-1.5 rounded-2xl border border-[#262830] bg-[#131419] p-1.5"
          >
            {CATEGORY_TABS.map((tab) => {
              const Icon = TAB_ICONS[tab.id];
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveCategory(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                    isActive
                      ? "bg-[#F4F2EE] text-[#0C0D10] shadow-sm"
                      : "text-zinc-400 hover:bg-white/[0.05] hover:text-[#F4F2EE]"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                  {tab.id === "bundle" && (
                    <span
                      className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                        isActive
                          ? "bg-[#0C0D10]/12 text-[#0C0D10]"
                          : "bg-[#E5A93C]/20 text-[#E5A93C]"
                      }`}
                    >
                      -20%
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-4 text-center font-mono text-xs text-zinc-500">
          {CATEGORY_TABS.find((t) => t.id === activeCategory)?.shortDesc}
        </p>

        {/* Rule of 3 Pricing Cards with Tactile 3D Tilt */}
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {visiblePackages.map((pkg) => {
            const directPriceText = `${
              pkg.pricePrefix ? `${pkg.pricePrefix} ` : ""
            }${formatRupiah(pkg.price)}`;

            const instantWaUrl = buildWhatsAppUrl(
              formatOrderMessage({
                packageName: pkg.name,
                categoryLabel: pkg.categoryLabel,
                priceDisplay: directPriceText,
              })
            );

            return (
              <TiltCard
                key={pkg.id}
                maxTilt={4}
                className={`studio-card relative flex flex-col justify-between rounded-3xl p-6 ${
                  pkg.popular
                    ? "border-[#E5A93C]/65 bg-gradient-to-b from-[#1b1c22] to-[#121318] lg:-mt-2 lg:mb-2"
                    : "border-[#25272f]"
                }`}
              >
                <div>
                  {/* Top Badge Row */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] tracking-wider text-zinc-400 uppercase">
                      {pkg.categoryLabel}
                    </span>
                    {pkg.badge && (
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold ${
                          pkg.popular
                            ? "bg-[#E5A93C] text-[#0C0D10]"
                            : "border border-[#343742] bg-[#1e2028] text-zinc-200"
                        }`}
                      >
                        {pkg.badge}
                      </span>
                    )}
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="mt-3 font-display text-2xl font-bold text-[#F4F2EE]">
                    {pkg.name}
                  </h3>
                  <p className="mt-1.5 min-h-[2.5rem] text-xs leading-relaxed text-zinc-400">
                    {pkg.subtitle}
                  </p>

                  {/* Price block */}
                  <div className="mt-5 border-y border-[#24262f] py-4">
                    {pkg.originalPrice && (
                      <div className="font-mono text-xs text-zinc-500 line-through">
                        {formatRupiah(pkg.originalPrice)}
                      </div>
                    )}
                    <div className="flex items-baseline gap-1.5">
                      {pkg.pricePrefix && (
                        <span className="text-xs font-medium text-zinc-400">
                          {pkg.pricePrefix}
                        </span>
                      )}
                      <span className="font-mono text-3xl font-extrabold tracking-tight text-[#F4F2EE]">
                        {formatRupiah(pkg.price)}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-2.5 text-xs text-zinc-300">
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#2a2c35] bg-[#1b1d24] px-2.5 py-1">
                        <Clock className="h-3.5 w-3.5 text-[#E5A93C]" />
                        {pkg.deliveryTime}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#2a2c35] bg-[#1b1d24] px-2.5 py-1">
                        <RefreshCw className="h-3.5 w-3.5 text-zinc-400" />
                        {pkg.revisions}
                      </span>
                    </div>
                  </div>

                  {/* Features list */}
                  <ul className="mt-5 space-y-2.5">
                    {pkg.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-300"
                      >
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            pkg.popular ? "text-[#E5A93C]" : "text-zinc-400"
                          }`}
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Deliverables */}
                  <div className="mt-5 rounded-2xl border border-[#23252d] bg-[#0e0f13] p-3">
                    <div className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
                      Yang Kamu Terima:
                    </div>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {pkg.deliverables.map((item) => (
                        <span
                          key={item}
                          className="rounded-md border border-[#262831] bg-[#171920] px-2 py-0.5 text-[11px] text-zinc-300"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action CTAs */}
                <div className="mt-6 space-y-2.5">
                  <button
                    type="button"
                    onClick={() => setModalPackage(pkg)}
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3.5 text-sm font-bold transition ${
                      pkg.popular
                        ? "bg-[#25D366] text-[#09120b] hover:bg-[#2be06f]"
                        : "border border-[#25D366]/45 bg-[#25D366]/12 text-[#4ade80] hover:bg-[#25D366] hover:text-[#09120b]"
                    }`}
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    Pesan Paket Ini via WA
                  </button>
                  <a
                    href={instantWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-center text-xs font-medium text-zinc-400 transition hover:text-[#F4F2EE]"
                  >
                    Atau chat WA langsung tanpa isi brief →
                  </a>
                </div>
              </TiltCard>
            );
          })}
        </div>

        {/* Interactive Custom Price Estimator */}
        <div
          id="estimator"
          className="studio-card mt-14 overflow-hidden rounded-3xl p-6 sm:p-8"
        >
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#2c2e38] bg-[#1c1e25] px-3 py-1 font-mono text-[11px] text-[#E5A93C]">
                <Calculator className="h-3.5 w-3.5" />
                SIMULASI HARGA CUSTOM
              </div>
              <h3 className="mt-3 font-display text-2xl font-bold text-[#F4F2EE]">
                Punya Konsep Sendiri? Hitung Estimasi Cepat
              </h3>
              <p className="mt-1.5 text-sm text-zinc-400">
                Pilih kebutuhan dan fitur tambahan di bawah, lalu kirim langsung
                rinciannya ke WhatsApp developer untuk diskusi lebih detail.
              </p>

              {/* Step 1: Service Scope */}
              <div className="mt-6">
                <div className="text-xs font-semibold text-zinc-300">
                  1. Pilih Jenis Jasa
                </div>
                <div className="mt-2 grid grid-cols-3 gap-2.5">
                  {(
                    [
                      { id: "roblox", label: "Map Roblox" },
                      { id: "web", label: "Website" },
                      { id: "both", label: "Map + Web" },
                    ] as const
                  ).map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setEstScope(option.id)}
                      className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition sm:text-sm ${
                        estScope === option.id
                          ? "border-[#F4F2EE] bg-[#F4F2EE] text-[#0C0D10]"
                          : "border-[#2a2c35] bg-[#101116] text-zinc-400 hover:border-[#3e414d] hover:text-[#F4F2EE]"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2: Complexity */}
              <div className="mt-5">
                <div className="text-xs font-semibold text-zinc-300">
                  2. Skala & Kompleksitas Project
                </div>
                <div className="mt-2 grid grid-cols-3 gap-2.5">
                  {(
                    [
                      { id: "basic", label: "Starter" },
                      { id: "medium", label: "Pro / Menengah" },
                      { id: "complex", label: "Studio / Besar" },
                    ] as const
                  ).map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setEstTier(option.id)}
                      className={`rounded-xl border px-3 py-2.5 text-xs font-semibold transition sm:text-sm ${
                        estTier === option.id
                          ? "border-[#E5A93C] bg-[#E5A93C]/15 text-[#F0B84D]"
                          : "border-[#2a2c35] bg-[#101116] text-zinc-400 hover:border-[#3e414d] hover:text-[#F4F2EE]"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 3: Optional Extras */}
              <div className="mt-5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-300">
                  <SlidersHorizontal className="h-3.5 w-3.5 text-zinc-400" />
                  3. Fitur Tambahan (Opsional)
                </div>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  {ESTIMATOR_EXTRAS.map((extra) => {
                    const active = estExtras.includes(extra.id);
                    return (
                      <button
                        key={extra.id}
                        type="button"
                        onClick={() => toggleExtra(extra.id)}
                        className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left text-xs transition ${
                          active
                            ? "border-[#25D366]/60 bg-[#25D366]/10 text-[#F4F2EE]"
                            : "border-[#2a2c35] bg-[#101116] text-zinc-300 hover:border-[#3e414d]"
                        }`}
                      >
                        <span className="font-medium">{extra.label}</span>
                        <span className="shrink-0 font-mono text-[11px] text-[#E5A93C]">
                          +{formatRupiah(extra.price)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right summary panel */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#262831] bg-[#0e0f13] p-5 lg:col-span-5">
              <div>
                <div className="font-mono text-[11px] tracking-wider text-zinc-500 uppercase">
                  Estimasi Biaya Project
                </div>
                <div className="mt-2 font-mono text-3xl font-extrabold text-[#F4F2EE] sm:text-4xl">
                  {formatRupiah(estimatedPrice)}
                </div>
                <p className="mt-1 text-xs text-zinc-400">
                  *Estimasi awal, harga final tetap fleksibel mengikuti detail
                  referensi kamu di WhatsApp.
                </p>

                <div className="mt-5 space-y-2 border-t border-[#22242c] pt-4 text-xs text-zinc-300">
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Layanan</span>
                    <span className="font-semibold text-[#F4F2EE]">
                      {scopeLabelMap[estScope]}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Skala</span>
                    <span className="font-semibold text-[#F4F2EE]">
                      {tierLabelMap[estTier]}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Tambahan</span>
                    <span className="font-semibold text-[#E5A93C]">
                      {selectedExtraItems.length > 0
                        ? `${selectedExtraItems.length} item`
                        : "Tidak ada"}
                    </span>
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="estimator-brief"
                    className="block text-xs font-medium text-zinc-300"
                  >
                    Catatan singkat (opsional)
                  </label>
                  <input
                    id="estimator-brief"
                    type="text"
                    value={estBrief}
                    onChange={(e) => setEstBrief(e.target.value)}
                    placeholder="Misal: Tema anime simulator + web showcase"
                    className="mt-1.5 w-full rounded-xl border border-[#2a2c35] bg-[#14161c] px-3 py-2 text-xs text-[#F4F2EE] placeholder:text-zinc-500 focus:border-[#E5A93C] focus:outline-none"
                  />
                </div>
              </div>

              <a
                href={estimatorWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#25D366] px-5 py-3.5 text-sm font-bold text-[#09120b] transition hover:bg-[#2be06f]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Kirim Estimasi ke WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      <OrderWhatsAppModal
        selectedPackage={modalPackage}
        onClose={() => setModalPackage(null)}
      />
    </section>
  );
}
