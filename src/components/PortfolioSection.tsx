"use client";

import { useState } from "react";
import { ArrowUpRight, Clock, Layers } from "lucide-react";
import { PORTFOLIO_ITEMS } from "@/data/services";
import { buildWhatsAppUrl, formatGeneralConsultMessage } from "@/lib/whatsapp";
import { ShowcaseVisual } from "@/components/ShowcaseVisual";
import { WhatsAppIcon } from "@/components/icons/BrandMarks";
import { TiltCard } from "@/components/TiltCard";

type PortfolioFilter = "all" | "roblox" | "web";

export function PortfolioSection() {
  const [filter, setFilter] = useState<PortfolioFilter>("all");

  const items =
    filter === "all"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === filter);

  return (
    <section id="portofolio" className="relative py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2c2e38] bg-[#15161b] px-3 py-1 font-mono text-xs text-[#E5A93C]">
              <Layers className="h-3.5 w-3.5" />
              SHOWCASE & REFERENSI KARYA
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F4F2EE] sm:text-4xl">
              Contoh Konsep Map Roblox & Website
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-400 sm:text-base">
              Punya inspirasi dari salah satu style di bawah? Klik langsung
              tombol WhatsApp pada kartu untuk request konsep serupa.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="inline-flex self-start rounded-xl border border-[#262831] bg-[#131419] p-1">
            {(
              [
                { id: "all", label: "Semua" },
                { id: "roblox", label: "Map Roblox" },
                { id: "web", label: "Website" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                  filter === tab.id
                    ? "bg-[#F4F2EE] text-[#0C0D10]"
                    : "text-zinc-400 hover:text-[#F4F2EE]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Grid with Subtle 3D Tilt */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => {
            const waUrl = buildWhatsAppUrl(
              formatGeneralConsultMessage(
                `Konsep ${item.category === "roblox" ? "Map Roblox" : "Website"} seperti "${item.title}"`
              )
            );

            return (
              <TiltCard
                key={item.id}
                maxTilt={4}
                className="studio-card studio-card-hover group flex flex-col overflow-hidden rounded-3xl"
              >
                <div className="relative overflow-hidden border-b border-[#24262f]">
                  <div className="transition-transform duration-500 group-hover:scale-[1.03]">
                    <ShowcaseVisual variant={item.visualVariant} />
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span
                        className={`rounded-md px-2 py-0.5 font-mono font-semibold ${
                          item.category === "roblox"
                            ? "bg-[#E5A93C]/15 text-[#E5A93C]"
                            : "bg-white/10 text-[#F4F2EE]"
                        }`}
                      >
                        {item.category === "roblox" ? "MAP ROBLOX" : "WEBSITE"}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-zinc-400">
                        <Clock className="h-3 w-3" />
                        {item.buildTime}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-lg font-bold text-[#F4F2EE]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                      {item.subtitle}
                    </p>

                    <div className="mt-3 font-mono text-[11px] font-medium text-[#25D366]">
                      ✦ {item.metric}
                    </div>

                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-[#282a33] bg-[#1a1c22] px-2 py-0.5 text-[10px] text-zinc-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center justify-between rounded-xl border border-[#2a2d36] bg-[#1a1c22] px-3.5 py-2.5 text-xs font-semibold text-zinc-200 transition hover:border-[#25D366]/60 hover:bg-[#25D366]/15 hover:text-[#4ade80]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <WhatsAppIcon className="h-3.5 w-3.5 text-[#25D366]" />
                      Mau konsep seperti ini?
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
