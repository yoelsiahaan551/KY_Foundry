export const siteConfig = {
  brandName: process.env.NEXT_PUBLIC_BRAND_NAME || "YokaLoop",
  tagline: "Studio Jasa Pembuatan Map Roblox & Website Modern",
  description:
    "Jasa pembuatan map Roblox berkualitas studio (Obby, Simulator, Roleplay, Lobby) dan website modern berbasis Next.js. Harga transparan, proses cepat, konsultasi langsung via WhatsApp.",
  whatsappNumber: (
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "6285772281007"
  ).replace(/\D/g, ""),
  whatsappDisplay: "0857-7228-1007",
  responseTime: "Rata-rata balas < 10 menit",
  operatingHours: "Senin – Minggu, 09:00 – 22:00 WIB",
  socials: {
    discord: "https://discord.com",
    instagram: "https://instagram.com",
    roblox: "https://www.roblox.com",
  },
} as const;
