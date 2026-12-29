"use client";

import dynamic from "next/dynamic";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl, formatGeneralConsultMessage } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons/BrandMarks";

const DeveloperAvatar3D = dynamic(
  () =>
    import("@/components/DeveloperAvatar3D").then(
      (mod) => mod.DeveloperAvatar3D
    ),
  {
    ssr: false,
    loading: () => <div className="h-full w-full" aria-hidden="true" />,
  }
);

const STUDIO_METRICS = [
  { value: "60+", label: "Project Selesai" },
  { value: "2–7 Hari", label: "Estimasi Jadi" },
  { value: "< 10 mnt", label: "Respon WA" },
  { value: "Rp 250rb", label: "Mulai Dari" },
];

export function HeroSection() {
  const consultWaUrl = buildWhatsAppUrl(
    formatGeneralConsultMessage(
      "Konsultasi Jasa Pembuatan Map Roblox / Website"
    )
  );

  return (
    <section className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-center overflow-hidden border-b border-[#1d1f26] py-10 sm:py-12">
      {/* Subtle architectural grid + soft studio spotlight behind centered avatar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-studio-grid [mask-image:radial-gradient(ellipse_at_center,black_38%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(244,242,238,0.08)_0%,rgba(229,169,60,0.04)_42%,transparent_72%)] blur-2xl"
      />

      {/* Top Editorial Headline */}
      <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-col items-center justify-center px-4 text-center sm:px-6 lg:px-8">
        <div className="inline-flex items-center gap-2.5 rounded-full border border-[#282a32] bg-[#14151a]/90 px-4 py-1.5 backdrop-blur-md">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#25D366]" />
          </span>
          <span className="font-mono text-[11px] font-medium tracking-wide text-zinc-300 uppercase">
            Open Slot • Direct Studio Developer
          </span>
        </div>

        <h1 className="mt-4 max-w-3xl font-display text-3xl leading-[1.06] font-bold tracking-tight text-[#F4F2EE] sm:text-5xl lg:text-[3.35rem]">
          Map{" "}
          <span className="underline decoration-[#E5A93C] decoration-[3px] underline-offset-8">
            Roblox
          </span>{" "}
          & Website Kualitas Studio.
        </h1>
      </div>

      {/* ================= CENTERSTAGE 3D EDITORIAL SHOWCASE ================= */}
      <div className="relative mx-auto mt-4 flex w-full max-w-7xl items-center px-4 sm:px-6 lg:px-8">
        {/* Monumental Editorial Typography layered behind the 3D Avatar */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 z-0 hidden -translate-y-1/2 flex-col items-center justify-center select-none lg:flex"
        >
          <span className="font-display text-[8.5rem] leading-[0.86] font-bold tracking-[-0.04em] text-[#F4F2EE]/[0.045] xl:text-[10.5rem]">
            {siteConfig.brandName.toUpperCase()}
          </span>
          <span
            className="font-display text-[6.5rem] leading-[0.9] font-bold tracking-[0.06em] text-transparent xl:text-[8.2rem]"
            style={{
              WebkitTextStroke: "1px rgba(244, 242, 238, 0.09)",
            }}
          >
            ROBLOX • WEB
          </span>
        </div>

        {/* 3-Column Editorial Grid: Left Copy | CENTER 3D AVATAR | Right Studio Metrics */}
        <div className="relative z-10 grid w-full items-center gap-6 lg:grid-cols-12 lg:gap-4">
          {/* LEFT EDITORIAL TEXT COLUMN */}
          <div className="order-2 flex flex-col items-center text-center lg:order-1 lg:col-span-4 lg:items-start lg:text-left">
            <span className="font-mono text-[11px] tracking-[0.2em] text-[#E5A93C] uppercase">
              01 / Studio Craft
            </span>
            <h2 className="mt-2.5 font-display text-xl font-bold text-[#F4F2EE] sm:text-2xl">
              Bangun Dunia 3D & Web Siap Closing
            </h2>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-400">
              Mulai dari map Obby, Simulator, Roleplay yang rapi dan detail
              hingga website Next.js cepat yang gratis deploy di Vercel. Harga
              transparan—klik paket, langsung terhubung ke WhatsApp.
            </p>

            {/* Primary CTAs */}
            <div className="mt-6 flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row lg:w-full lg:flex-col xl:flex-row">
              <a
                href="#harga"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F4F2EE] px-5 py-3 text-sm font-bold whitespace-nowrap text-[#0C0D10] transition hover:bg-white"
              >
                Lihat Harga
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={consultWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#25D366]/45 bg-[#25D366]/12 px-5 py-3 text-sm font-bold whitespace-nowrap text-[#4ade80] transition hover:border-[#25D366] hover:bg-[#25D366] hover:text-[#09120b]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Chat WA
              </a>
            </div>
          </div>

          {/* CENTER FRAMELESS 3D AVATAR */}
          <div className="order-1 relative mx-auto h-[380px] w-full max-w-[440px] sm:h-[430px] lg:order-2 lg:col-span-4 lg:h-[470px] lg:max-w-none">
            <DeveloperAvatar3D />
          </div>

          {/* RIGHT CLEAN STUDIO METRICS COLUMN */}
          <div className="order-3 flex flex-col items-center text-center lg:col-span-4 lg:items-end lg:text-right">
            <span className="font-mono text-[11px] tracking-[0.2em] text-zinc-500 uppercase">
              02 / Ringkasan Layanan
            </span>

            <div className="mt-3 grid w-full max-w-xs grid-cols-2 gap-3">
              {STUDIO_METRICS.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-[#23252d] bg-[#131419]/85 px-4 py-3.5 text-left backdrop-blur-sm"
                >
                  <div className="font-mono text-lg font-bold text-[#F4F2EE]">
                    {item.value}
                  </div>
                  <div className="mt-0.5 text-[11px] text-zinc-500">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-4 max-w-xs text-xs leading-relaxed text-zinc-500">
              Terima file utuh{" "}
              <span className="font-mono text-zinc-300">.rbxl</span> &amp;
              source code Next.js, lengkap dengan garansi revisi.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
