"use client";

import { useEffect, useState } from "react";
import { Check, ExternalLink, PlusCircle, X } from "lucide-react";
import { ADDON_OPTIONS, type PricingPackage } from "@/data/services";
import {
  buildWhatsAppUrl,
  formatOrderMessage,
  formatRupiah,
} from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons/BrandMarks";

interface OrderWhatsAppModalProps {
  selectedPackage: PricingPackage | null;
  onClose: () => void;
}

export function OrderWhatsAppModal({
  selectedPackage,
  onClose,
}: OrderWhatsAppModalProps) {
  const [clientName, setClientName] = useState("");
  const [projectNotes, setProjectNotes] = useState("");
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);

  useEffect(() => {
    setSelectedAddonIds([]);
    setProjectNotes("");
  }, [selectedPackage?.id]);

  useEffect(() => {
    if (!selectedPackage) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedPackage, onClose]);

  if (!selectedPackage) return null;

  const relevantAddons = ADDON_OPTIONS.filter(
    (addon) =>
      addon.category === "all" ||
      addon.category === selectedPackage.category ||
      selectedPackage.category === "bundle"
  );

  const activeAddons = relevantAddons.filter((addon) =>
    selectedAddonIds.includes(addon.id)
  );
  const addonTotal = activeAddons.reduce((sum, item) => sum + item.price, 0);
  const grandTotal = selectedPackage.price + addonTotal;

  const priceLabel = `${
    selectedPackage.pricePrefix ? `${selectedPackage.pricePrefix} ` : ""
  }${formatRupiah(grandTotal)}`;

  const previewMessage = formatOrderMessage({
    packageName: selectedPackage.name,
    categoryLabel: selectedPackage.categoryLabel,
    priceDisplay: formatRupiah(selectedPackage.price),
    estimatedTotal: priceLabel,
    clientName,
    projectNotes,
    selectedAddons: activeAddons.map(
      (a) => `${a.label} (+${formatRupiah(a.price)})`
    ),
  });

  const waUrl = buildWhatsAppUrl(previewMessage);

  const toggleAddon = (id: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-modal-title"
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-3xl border border-[#2c2f3a] bg-[#131419] shadow-[0_32px_100px_rgba(0,0,0,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex-1 overflow-y-auto p-6 pb-4">
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal pesanan"
            className="absolute top-5 right-5 z-10 rounded-xl border border-[#2a2d36] bg-[#1b1d24] p-2 text-zinc-400 transition hover:bg-[#252832] hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#25D366]/30 bg-[#25D366]/10 px-3 py-1 font-mono text-[11px] text-[#4ade80]">
            <WhatsAppIcon className="h-3.5 w-3.5 text-[#25D366]" />
            ORDER CEPAT VIA WHATSAPP
          </div>

          <h3
            id="order-modal-title"
            className="mt-3 font-display text-2xl font-bold text-[#F4F2EE]"
          >
            {selectedPackage.name}
          </h3>
          <p className="mt-1 text-sm text-zinc-400">
            {selectedPackage.categoryLabel} • Estimasi {selectedPackage.deliveryTime}
          </p>

          <div className="mt-5 space-y-4">
            <div>
              <label
                htmlFor="order-client-name"
                className="block text-xs font-medium text-zinc-300"
              >
                Nama / Username Kamu{" "}
                <span className="text-zinc-500">(opsional)</span>
              </label>
              <input
                id="order-client-name"
                type="text"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="Contoh: Raka / @raka_dev"
                className="mt-1.5 w-full rounded-xl border border-[#2a2c35] bg-[#0d0e12] px-3.5 py-2.5 text-sm text-[#F4F2EE] placeholder:text-zinc-500 focus:border-[#E5A93C] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="order-project-notes"
                className="block text-xs font-medium text-zinc-300"
              >
                Konsep / Tema Singkat{" "}
                <span className="text-zinc-500">(opsional)</span>
              </label>
              <textarea
                id="order-project-notes"
                rows={2}
                value={projectNotes}
                onChange={(e) => setProjectNotes(e.target.value)}
                placeholder={
                  selectedPackage.category === "roblox"
                    ? "Contoh: Map Roleplay kota Indonesia, ada dealer & cafe"
                    : "Contoh: Web jasa top-up game dark mode dengan katalog harga & tombol WA"
                }
                className="mt-1.5 w-full rounded-xl border border-[#2a2c35] bg-[#0d0e12] px-3.5 py-2.5 text-sm text-[#F4F2EE] placeholder:text-zinc-500 focus:border-[#E5A93C] focus:outline-none"
              />
            </div>

            {/* Optional Add-ons */}
            <div>
              <div className="flex items-center gap-1.5 text-xs font-medium text-zinc-300">
                <PlusCircle className="h-3.5 w-3.5 text-[#E5A93C]" />
                Tambah Fitur Ekstra{" "}
                <span className="text-zinc-500">(opsional)</span>
              </div>
              <div className="mt-2 space-y-2">
                {relevantAddons.map((addon) => {
                  const checked = selectedAddonIds.includes(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      onClick={() => toggleAddon(addon.id)}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl border p-3 text-left transition ${
                        checked
                          ? "border-[#E5A93C]/60 bg-[#E5A93C]/10"
                          : "border-[#262831] bg-[#0f1014] hover:border-[#383b47]"
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        <span
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                            checked
                              ? "border-[#E5A93C] bg-[#E5A93C] text-[#0C0D10]"
                              : "border-zinc-600 bg-black/40"
                          }`}
                        >
                          {checked && <Check className="h-3 w-3 stroke-[3]" />}
                        </span>
                        <div>
                          <div className="text-xs font-semibold text-[#F4F2EE]">
                            {addon.label}
                          </div>
                          <div className="text-[11px] text-zinc-400">
                            {addon.description}
                          </div>
                        </div>
                      </div>
                      <span className="shrink-0 font-mono text-xs font-semibold text-[#E5A93C]">
                        +{formatRupiah(addon.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live WhatsApp Message Preview */}
            <div className="rounded-2xl border border-[#262831] bg-[#0c0d11] p-3.5">
              <div className="mb-1.5 flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-wider text-zinc-500 uppercase">
                  Pratinjau Pesan WhatsApp
                </span>
                <span className="font-mono text-xs font-bold text-[#E5A93C]">
                  Total: {priceLabel}
                </span>
              </div>
              <pre className="max-h-32 overflow-y-auto font-sans text-xs leading-relaxed whitespace-pre-wrap text-zinc-300">
                {previewMessage}
              </pre>
            </div>
          </div>
        </div>

        {/* Sticky Submit CTA Footer */}
        <div className="flex flex-col gap-2.5 border-t border-[#24262f] bg-[#101116] px-6 py-4 sm:flex-row">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2.5 rounded-2xl bg-[#25D366] px-5 py-3.5 text-sm font-bold text-[#09120b] transition hover:bg-[#2be06f]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Lanjut Kirim ke WhatsApp
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            onClick={onClose}
            className="rounded-2xl border border-[#2a2c35] bg-[#191b22] px-5 py-3.5 text-sm font-semibold text-zinc-300 transition hover:bg-[#23262f] hover:text-white"
          >
            Batal
          </button>
        </div>
      </div>
    </div>
  );
}
