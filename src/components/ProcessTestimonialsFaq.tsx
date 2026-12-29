"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ChevronDown,
  HelpCircle,
  MessageSquareQuote,
  Route,
  Star,
} from "lucide-react";
import { FAQ_ITEMS, PROCESS_STEPS, TESTIMONIALS } from "@/data/services";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl, formatGeneralConsultMessage } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons/BrandMarks";

export function ProcessTestimonialsFaq() {
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const finalWaUrl = buildWhatsAppUrl(
    formatGeneralConsultMessage(
      "Konsultasi Pemilihan Paket Map Roblox / Website"
    )
  );

  return (
    <>
      {/* ================= ALUR KERJA ================= */}
      <section id="alur" className="relative py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2c2e38] bg-[#15161b] px-3 py-1 font-mono text-xs text-[#E5A93C]">
              <Route className="h-3.5 w-3.5" />
              ALUR PEMESANAN
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F4F2EE] sm:text-4xl">
              4 Langkah Simpel dari Chat sampai Jadi
            </h2>
            <p className="mt-2.5 text-sm text-zinc-400 sm:text-base">
              Proses jelas, transparan, dan kamu selalu dapat update progres
              berkala lewat WhatsApp.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="studio-card studio-card-hover relative rounded-3xl p-6"
              >
                <span className="font-mono text-3xl font-extrabold text-[#E5A93C]">
                  {item.step}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-[#F4F2EE]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TESTIMONI ================= */}
      <section className="relative py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2c2e38] bg-[#15161b] px-3 py-1 font-mono text-xs text-[#E5A93C]">
              <MessageSquareQuote className="h-3.5 w-3.5" />
              ULASAN KLIEN
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F4F2EE] sm:text-4xl">
              Dipercaya Creator Roblox & Pemilik Bisnis
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <div
                key={item.id}
                className="studio-card flex flex-col justify-between rounded-3xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1 text-[#E5A93C]">
                      {Array.from({ length: item.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-4 w-4 fill-[#E5A93C] text-[#E5A93C]"
                        />
                      ))}
                    </div>
                    <span className="rounded-md border border-[#2a2c35] bg-[#1a1c22] px-2 py-0.5 font-mono text-[10px] text-zinc-300">
                      {item.service}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-[#22242c] pt-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#323540] bg-[#1d2028] font-mono text-xs font-bold text-[#F4F2EE]">
                    {item.initials}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#F4F2EE]">
                      {item.name}
                    </div>
                    <div className="text-xs text-zinc-400">{item.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section id="faq" className="relative py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2c2e38] bg-[#15161b] px-3 py-1 font-mono text-xs text-[#E5A93C]">
              <HelpCircle className="h-3.5 w-3.5" />
              PERTANYAAN UMUM
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#F4F2EE] sm:text-4xl">
              Sering Ditanyakan Klien
            </h2>
          </div>

          <div className="mt-8 space-y-3">
            {FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div
                  key={faq.question}
                  className="studio-card overflow-hidden rounded-2xl"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="text-sm font-semibold text-[#F4F2EE] sm:text-base">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#E5A93C]" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#22242c] px-5 pt-3 pb-4 text-sm leading-relaxed text-zinc-400">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= FINAL CTA BANNER WITH DEVELOPER IDENTITY ================= */}
      <section className="relative py-16 pb-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="studio-card relative overflow-hidden rounded-[2rem] border-[#2d303a] p-8 text-center sm:p-12">
            <div className="relative flex flex-col items-center">
              <div className="relative h-16 w-16 overflow-hidden rounded-2xl border-2 border-[#E5A93C]/70 shadow-lg">
                <Image
                  src="/images/dev-avatar.jpg"
                  alt="Developer YokaLoop"
                  fill
                  sizes="64px"
                  className="object-cover object-top"
                />
              </div>

              <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#2c2e38] bg-[#1a1c22] px-3 py-1 font-mono text-xs text-[#E5A93C]">
                LANGSUNG CHAT DEVELOPER • {siteConfig.whatsappDisplay}
              </span>
              <h2 className="mt-4 max-w-2xl font-display text-3xl font-bold tracking-tight text-[#F4F2EE] sm:text-4xl">
                Masih Bingung Pilih Paket? Yuk Diskusi Gratis di WhatsApp
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                Ceritakan ide Map Roblox atau Website impianmu—kami bantu
                rekomendasikan paket paling pas beserta estimasi waktu
                pengerjaannya.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <a
                  href={finalWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-[#25D366] px-7 py-4 text-sm font-bold text-[#09120b] transition hover:bg-[#2be06f]"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  Chat WhatsApp Sekarang
                </a>
                <a
                  href="#harga"
                  className="inline-flex items-center justify-center rounded-2xl border border-[#2e313c] bg-[#1b1d24] px-7 py-4 text-sm font-semibold text-[#F4F2EE] transition hover:bg-[#242731]"
                >
                  Bandingkan Paket Harga
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
