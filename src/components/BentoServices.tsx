import {
  Boxes,
  CloudUpload,
  Globe,
  Layers,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { TiltCard } from "@/components/TiltCard";

export function BentoServices() {
  return (
    <section id="layanan" className="relative py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2c2e38] bg-[#15161b] px-3 py-1 font-mono text-xs text-[#E5A93C]">
            <Wrench className="h-3.5 w-3.5" />
            LAYANAN & KEUNGGULAN
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F4F2EE] sm:text-4xl">
            Dua Spesialisasi Utama dalam Satu Studio
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Menggabungkan craft dunia 3D Roblox Studio dengan kecepatan website
            Next.js modern agar game maupun bisnismu tampil jauh lebih solid dan
            dipercaya klien.
          </p>
        </div>

        {/* Asymmetric Tactile 3D Bento Grid */}
        <div className="mt-10 grid gap-4 md:grid-cols-6">
          {/* Big Card 1: Roblox Map */}
          <TiltCard className="studio-card studio-card-hover rounded-3xl p-6 md:col-span-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#E5A93C]/30 bg-[#E5A93C]/10 text-[#E5A93C]">
              <Boxes className="h-5 w-5" />
            </div>
            <h3 className="mt-5 font-display text-xl font-bold text-[#F4F2EE]">
              Jasa Pembuatan Map Roblox
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              Bangun map dari nol sesuai referensi dan genre game kamu—mulai
              dari Obby, Simulator, Tycoon, Roleplay City, hingga Lobby event
              dengan lighting sinematik dan optimasi FPS agar lancar di HP.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {[
                "Obby & Tower",
                "Roleplay City",
                "Simulator / Tycoon",
                "Custom Lighting",
                "Blender 3D Asset",
                "Luau Basic Script",
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-[#2a2d36] bg-[#1b1d23] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </TiltCard>

          {/* Big Card 2: Website Next.js */}
          <TiltCard className="studio-card studio-card-hover rounded-3xl p-6 md:col-span-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.06] text-[#F4F2EE]">
              <Globe className="h-5 w-5" />
            </div>
            <h3 className="mt-5 font-display text-xl font-bold text-[#F4F2EE]">
              Jasa Pembuatan Website Modern
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              Website cepat berbasis Next.js & Tailwind CSS dengan desain clean
              yang tidak pasaran. Cocok untuk web jasa, official website game
              Roblox, toko top-up, company profile, hingga web app custom.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {[
                "Next.js App Router",
                "Landing Page",
                "Elemen 3D Interaktif",
                "Integrasi WhatsApp",
                "SEO Ready",
                "Mobile First",
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-[#2a2d36] bg-[#1b1d23] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </TiltCard>

          {/* Smaller Bento Card 3 */}
          <TiltCard className="studio-card studio-card-hover rounded-3xl p-6 md:col-span-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#2a2d36] bg-[#1b1d23] text-[#25D366]">
              <CloudUpload className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-display text-lg font-bold text-[#F4F2EE]">
              Gratis Deploy di Vercel
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
              Web Next.js langsung kami bantu online-kan di Vercel Hobby gratis
              tanpa biaya sewa server bulanan.
            </p>
          </TiltCard>

          {/* Smaller Bento Card 4 */}
          <TiltCard className="studio-card studio-card-hover rounded-3xl p-6 md:col-span-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#2a2d36] bg-[#1b1d23] text-[#E5A93C]">
              <Layers className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-display text-lg font-bold text-[#F4F2EE]">
              Source File Utuh 100%
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
              Semua project diserahkan penuh: file{" "}
              <code className="rounded bg-white/10 px-1 py-0.5 font-mono text-xs text-zinc-200">
                .rbxl
              </code>{" "}
              untuk Roblox dan full repo GitHub / ZIP untuk website.
            </p>
          </TiltCard>

          {/* Smaller Bento Card 5 */}
          <TiltCard className="studio-card studio-card-hover rounded-3xl p-6 md:col-span-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#2a2d36] bg-[#1b1d23] text-[#F4F2EE]">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-display text-lg font-bold text-[#F4F2EE]">
              Garansi Revisi & Support
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
              Progress rutin dilaporkan langsung lewat WhatsApp. Setiap paket
              termasuk kuota revisi agar hasil pas dengan ekspektasi.
            </p>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}
