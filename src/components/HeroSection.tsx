"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import {
  ArrowDown,
  ArrowRight,
  Move3d,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl, formatGeneralConsultMessage } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons/BrandMarks";
import type { AvatarViewPreset } from "@/components/DeveloperAvatar3D";

const DeveloperAvatar3D = dynamic(
  () =>
    import("@/components/DeveloperAvatar3D").then(
      (mod) => mod.DeveloperAvatar3D
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full flex-col items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#2c2f38] border-t-[#E5A93C]" />
        <p className="mt-3 font-mono text-xs text-zinc-400">
          Menyiapkan panggung 3D...
        </p>
      </div>
    ),
  }
);

const STUDIO_METRICS = [
  { value: "60+", label: "Project Selesai" },
  { value: "60 FPS", label: "Optimasi Map" },
  { value: "< 10 mnt", label: "Respon WA" },
  { value: "Rp 250rb", label: "Mulai Dari" },
];

export function HeroSection() {
  const [viewPreset, setViewPreset] = useState<AvatarViewPreset>("front");
  const [viewTrigger, setViewTrigger] = useState(0);
  const [autoSpin, setAutoSpin] = useState(true);
  const [resetTrigger, setResetTrigger] = useState(0);

  const consultWaUrl = buildWhatsAppUrl(
    formatGeneralConsultMessage(
      "Konsultasi Jasa Pembuatan Map Roblox / Website"
    )
  );

  const handleViewPreset = (preset: AvatarViewPreset) => {
    setViewPreset(preset);
    setAutoSpin(false);
    setViewTrigger((n) => n + 1);
  };

  const handleReset = () => {
    setViewPreset("front");
    setAutoSpin(true);
    setResetTrigger((n) => n + 1);
  };

  return (
    <section className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-between overflow-hidden border-b border-[#1d1f26] pt-6 pb-8 sm:pt-8">
      {/* Subtle architectural blueprint grid + soft studio spotlight behind centered avatar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-studio-grid [mask-image:radial-gradient(ellipse_at_center,black_38%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(244,242,238,0.08)_0%,rgba(229,169,60,0.04)_42%,transparent_72%)] blur-2xl"
      />

      {/* Top Editorial Status Bar */}
      <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-col items-center justify-center px-4 text-center sm:px-6 lg:px-8">
        <div className="inline-flex items-center gap-2.5 rounded-full border border-[#282a32] bg-[#14151a]/90 py-1.5 pr-4 pl-1.5 backdrop-blur-md">
          <div className="relative h-6 w-6 overflow-hidden rounded-full border border-[#3a3d48]">
            <Image
              src="/images/dev-avatar.jpg"
              alt="Avatar Developer YokaLoop"
              fill
              sizes="24px"
              className="object-cover object-top"
              priority
            />
          </div>
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#25D366]" />
          </span>
          <span className="font-mono text-[11px] font-medium tracking-wide text-zinc-300 uppercase">
            Open Slot • Direct Studio Developer
          </span>
        </div>

        {/* Crisp Centered Super-Title above/framing the 3D Stage */}
        <h1 className="mt-4 max-w-3xl font-display text-3xl leading-[1.06] font-bold tracking-tight text-[#F4F2EE] sm:text-5xl lg:text-[3.35rem]">
          Map{" "}
          <span className="underline decoration-[#E5A93C] decoration-[3px] underline-offset-8">
            Roblox
          </span>{" "}
          & Website Kualitas Studio.
        </h1>
      </div>

      {/* ================= CENTERSTAGE 3D EDITORIAL SHOWCASE ================= */}
      <div className="relative mx-auto mt-2 flex w-full max-w-7xl flex-1 items-center px-4 sm:px-6 lg:px-8">
        {/* Monumental Editorial Typography layered BEHIND the 3D Avatar */}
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

        {/* 3-Column Editorial Grid: Left Copy | CENTER FRAMELESS 3D AVATAR | Right Specs & Controls */}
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
              Mulai dari map Obby, Simulator, Roleplay 60 FPS hingga website
              Next.js cepat yang gratis deploy di Vercel. Harga transparan—klik
              paket, langsung terhubung ke WhatsApp.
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

          {/* CENTER FRAMELESS 3D AVATAR STAGE */}
          <div className="order-1 relative mx-auto h-[380px] w-full max-w-[440px] sm:h-[430px] lg:order-2 lg:col-span-4 lg:h-[465px] lg:max-w-none">
            <DeveloperAvatar3D
              viewPreset={viewPreset}
              viewTrigger={viewTrigger}
              autoSpin={autoSpin}
              resetTrigger={resetTrigger}
            />

            {/* Floating minimal drag cue cleanly clear of the amber floor ring */}
            <div className="pointer-events-none absolute -bottom-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0d0e12]/85 px-3 py-1 font-mono text-[10px] tracking-wide whitespace-nowrap text-zinc-300 backdrop-blur-md">
              <Move3d className="h-3.5 w-3.5 text-[#E5A93C]" />
              Drag untuk putar 360°
            </div>
          </div>

          {/* RIGHT EDITORIAL SPEC & 3D CONTROL COLUMN */}
          <div className="order-3 flex flex-col items-center text-center lg:col-span-4 lg:items-end lg:text-right">
            <span className="font-mono text-[11px] tracking-[0.2em] text-zinc-500 uppercase">
              02 / Spesifikasi Studio
            </span>

            {/* Clean Editorial Metrics Grid */}
            <div className="mt-3 grid w-full max-w-xs grid-cols-2 gap-3">
              {STUDIO_METRICS.map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-[#23252d] bg-[#131419]/85 px-4 py-3 text-left backdrop-blur-sm"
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

            {/* Minimal Interactive 3D Camera Controls */}
            <div className="mt-4 w-full max-w-xs rounded-2xl border border-[#23252d] bg-[#131419]/90 p-3 backdrop-blur-sm">
              <div className="flex items-center justify-between text-[10px] font-mono text-zinc-500 uppercase">
                <span>Kontrol Avatar 3D</span>
                <span className="text-[#E5A93C]">GLB Live</span>
              </div>
              <div className="mt-2.5 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleViewPreset("front")}
                  className={`flex-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                    viewPreset === "front" && !autoSpin
                      ? "bg-[#F4F2EE] text-[#0C0D10]"
                      : "bg-white/[0.04] text-zinc-300 hover:bg-white/[0.09]"
                  }`}
                >
                  Depan
                </button>
                <button
                  type="button"
                  onClick={() => handleViewPreset("back")}
                  className={`flex-1 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                    viewPreset === "back" && !autoSpin
                      ? "bg-[#F4F2EE] text-[#0C0D10]"
                      : "bg-white/[0.04] text-zinc-300 hover:bg-white/[0.09]"
                  }`}
                >
                  Belakang
                </button>
                <button
                  type="button"
                  onClick={() => setAutoSpin((prev) => !prev)}
                  title={autoSpin ? "Jeda putaran" : "Putar otomatis"}
                  className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] p-2 text-zinc-300 transition hover:bg-white/[0.09] hover:text-white"
                >
                  {autoSpin ? (
                    <Pause className="h-3.5 w-3.5" />
                  ) : (
                    <Play className="h-3.5 w-3.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  title="Reset sudut"
                  className="inline-flex items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] p-2 text-zinc-300 transition hover:bg-white/[0.09] hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Subtle Scroll & Contact Strip */}
      <div className="relative z-20 mx-auto mt-5 flex w-full max-w-7xl items-center justify-between px-4 text-xs text-zinc-500 sm:px-6 lg:px-8">
        <span className="font-mono text-[11px]">
          WA Direct: <span className="text-zinc-300">{siteConfig.whatsappDisplay}</span>
        </span>
        <a
          href="#harga"
          className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-400 transition hover:text-[#F4F2EE]"
        >
          Scroll ke Daftar Harga
          <ArrowDown className="h-3.5 w-3.5 text-[#E5A93C]" />
        </a>
        <span className="hidden font-mono text-[11px] sm:inline">
          File .rbxl & Next.js Vercel Ready
        </span>
      </div>
    </section>
  );
}
