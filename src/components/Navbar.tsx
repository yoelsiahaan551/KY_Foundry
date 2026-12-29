"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl, formatGeneralConsultMessage } from "@/lib/whatsapp";
import { WhatsAppIcon, YokaLoopLogo } from "@/components/icons/BrandMarks";

const NAV_LINKS = [
  { href: "#layanan", label: "Layanan" },
  { href: "#harga", label: "Harga" },
  { href: "#estimator", label: "Custom" },
  { href: "#portofolio", label: "Portofolio" },
  { href: "#alur", label: "Alur Kerja" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const directWaUrl = buildWhatsAppUrl(formatGeneralConsultMessage());

  return (
    <header className="sticky top-0 z-50 border-b border-[#22242b] bg-[#0c0d10]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#" className="group flex shrink-0 items-center gap-2.5">
          <YokaLoopLogo className="h-9 w-9 transition-transform duration-300 group-hover:scale-105" />
          <div className="flex flex-col">
            <span className="font-display text-lg font-bold tracking-tight whitespace-nowrap text-[#F4F2EE]">
              {siteConfig.brandName}
            </span>
            <span className="font-mono text-[10px] tracking-wider whitespace-nowrap text-[#E5A93C] uppercase">
              Roblox & Web Studio
            </span>
          </div>
        </a>

        <nav
          aria-label="Navigasi utama"
          className="hidden items-center gap-1 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-3.5 py-2 text-sm font-medium whitespace-nowrap text-zinc-400 transition-colors hover:bg-white/[0.05] hover:text-[#F4F2EE]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
          <a
            href="#harga"
            className="rounded-xl border border-[#2a2d36] bg-[#16181d] px-3.5 py-2 text-sm font-medium whitespace-nowrap text-[#F4F2EE] transition hover:border-[#3e424e] hover:bg-[#1d2027]"
          >
            Cek Harga
          </a>
          <a
            href={directWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] px-4 py-2 text-sm font-bold whitespace-nowrap text-[#09120b] transition hover:bg-[#2be06f]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Hubungi WA
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
          className="inline-flex items-center justify-center rounded-xl border border-[#2a2d36] bg-[#16181d] p-2 text-zinc-200 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#22242b] bg-[#0f1014]/98 px-4 pt-3 pb-5 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-300 transition hover:bg-white/[0.06] hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <a
              href="#harga"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl border border-[#2a2d36] bg-[#16181d] px-3 py-2.5 text-center text-sm font-semibold text-[#F4F2EE]"
            >
              Lihat Harga
            </a>
            <a
              href={directWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-3 py-2.5 text-sm font-bold text-[#09120b]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Chat WA
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
