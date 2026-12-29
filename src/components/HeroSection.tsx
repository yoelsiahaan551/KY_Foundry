"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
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
    loading: () => (
      <div className="flex h-[510px] w-full flex-col items-center justify-center rounded-[2rem] border border-[#26282e] bg-[#141519]">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#2c2f38] border-t-[#E5A93C]" />
        <p className="mt-3 font-mono text-xs text-zinc-400">
          Memuat karakter 3D developer...
        </p>
      </div>
    ),
  }
);

const TRUST_STATS = [
  { value: "60+", label: "Project Selesai" },
  { value: "60 FPS", label: "Map Anti-Lag" },
  { value: "< 10 mnt", label: "Respon WhatsApp" },
  { value: "100%", label: "Harga Transparan" },
];

export function HeroSection() {
  const consultWaUrl = buildWhatsAppUrl(
    formatGeneralConsultMessage(
      "Konsultasi Jasa Pembuatan Map Roblox / Website"
    )
  );

  return (
    <section className="relative overflow-hidden pt-10 pb-20 sm:pt-14 lg:pt-16 lg:pb-24">
      {/* Clean subtle architectural grid (no neon purple/cyan AI blobs) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-studio-grid [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-80 w-80 rounded-full bg-[#E5A93C]/[0.07] blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Crisp Editorial Copy */}
          <div className="lg:col-span-6">
            {/* Direct Developer Badge with Real Avatar Thumbnail */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#282a32] bg-[#14151a] py-1.5 pr-4 pl-1.5">
              <div className="relative h-7 w-7 overflow-hidden rounded-full border border-[#3a3d48]">
                <Image
                  src="/images/dev-avatar.jpg"
                  alt="Avatar Developer YokaLoop"
                  fill
                  sizes="28px"
                  className="object-cover object-top"
                  priority
                />
              </div>
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#25D366]" />
              </span>
              <span className="text-xs font-medium text-zinc-300">
                Open Slot • Langsung sama Developer
              </span>
            </div>

            <h1 className="mt-6 font-display text-4xl leading-[1.07] font-bold tracking-tight text-[#F4F2EE] sm:text-5xl lg:text-[3.35rem]">
              Jasa Buat{" "}
              <span className="underline decoration-[#E5A93C] decoration-[3px] underline-offset-8">
                Map Roblox
              </span>{" "}
              & Website Modern Kualitas Studio.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400">
              Dikerjakan langsung dengan detail rapi—mulai dari map Obby,
              Simulator, Roleplay 60 FPS hingga website Next.js yang kencang dan
              gratis deploy di Vercel. Harga sudah tertera jelas, tinggal klik
              paket dan lanjut chat WhatsApp.
            </p>

            {/* Quick honest highlights */}
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-zinc-300">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#E5A93C]" />
                Mulai Rp 250rb
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#E5A93C]" />
                Terima File Utuh (.rbxl / Source Code)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#E5A93C]" />
                WA: {siteConfig.whatsappDisplay}
              </span>
            </div>

            {/* Clean Non-AI CTAs: Crisp Bone-White Primary + Official WhatsApp Green */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#harga"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#F4F2EE] px-6 py-3.5 text-sm font-bold text-[#0C0D10] transition hover:bg-white"
              >
                Lihat Daftar Harga
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={consultWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-2xl border border-[#25D366]/40 bg-[#25D366]/12 px-6 py-3.5 text-sm font-bold text-[#4ade80] transition hover:border-[#25D366] hover:bg-[#25D366] hover:text-[#09120b]"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Chat WA ({siteConfig.whatsappDisplay})
              </a>
            </div>

            {/* Clean Studio Stats */}
            <div className="mt-10 grid grid-cols-2 gap-4 border-t border-[#22242c] pt-7 sm:grid-cols-4">
              {TRUST_STATS.map((stat) => (
                <div key={stat.label}>
                  <div className="font-mono text-xl font-bold text-[#F4F2EE] sm:text-2xl">
                    {stat.value}
                  </div>
                  <div className="mt-0.5 text-xs text-zinc-500">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive 3D Developer Avatar Stage */}
          <div className="lg:col-span-6">
            <DeveloperAvatar3D />
          </div>
        </div>
      </div>
    </section>
  );
}
