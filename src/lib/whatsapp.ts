import { siteConfig } from "@/config/site";

export interface WhatsAppOrderParams {
  packageName: string;
  categoryLabel: string;
  priceDisplay: string;
  clientName?: string;
  projectNotes?: string;
  selectedAddons?: string[];
  estimatedTotal?: string;
}

export function buildWhatsAppUrl(message: string): string {
  const cleanPhone = siteConfig.whatsappNumber || "6285772281007";
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function formatOrderMessage(params: WhatsAppOrderParams): string {
  const lines: string[] = [
    `Halo admin *${siteConfig.brandName}*! 👋`,
    `Saya tertarik untuk memesan jasa berikut:`,
    ``,
    `📦 *Paket:* ${params.packageName}`,
    `🏷️ *Kategori:* ${params.categoryLabel}`,
    `💰 *Harga:* ${params.estimatedTotal || params.priceDisplay}`,
  ];

  if (params.selectedAddons && params.selectedAddons.length > 0) {
    lines.push(`✨ *Tambahan:* ${params.selectedAddons.join(", ")}`);
  }

  if (params.clientName && params.clientName.trim()) {
    lines.push(`👤 *Nama:* ${params.clientName.trim()}`);
  }

  if (params.projectNotes && params.projectNotes.trim()) {
    lines.push(`📝 *Catatan / Konsep:* ${params.projectNotes.trim()}`);
  } else {
    lines.push(
      `📝 *Catatan:* Ingin konsultasi terlebih dahulu mengenai detail konsep & estimasi waktu.`
    );
  }

  lines.push(``, `Mohon infonya untuk langkah selanjutnya ya. Terima kasih!`);

  return lines.join("\n");
}

export function formatGeneralConsultMessage(topic?: string): string {
  if (topic) {
    return `Halo admin *${siteConfig.brandName}*! 👋 Saya ingin konsultasi tentang *${topic}*. Boleh minta info detail dan ketersediaan slot pengerjaan?`;
  }
  return `Halo admin *${siteConfig.brandName}*! 👋 Saya mau tanya-tanya soal jasa pembuatan Map Roblox / Website. Boleh dibantu?`;
}

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}
