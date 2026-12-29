import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl, formatGeneralConsultMessage } from "@/lib/whatsapp";
import { WhatsAppIcon, YokaLoopLogo } from "@/components/icons/BrandMarks";

export function Footer() {
  const waUrl = buildWhatsAppUrl(formatGeneralConsultMessage());
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#1e2027] bg-[#08090b]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <a href="#" className="inline-flex items-center gap-2.5">
              <YokaLoopLogo className="h-9 w-9" />
              <div>
                <div className="font-display text-lg font-bold text-[#F4F2EE]">
                  {siteConfig.brandName}
                </div>
                <div className="font-mono text-[10px] tracking-wider text-[#E5A93C] uppercase">
                  Roblox & Web Studio
                </div>
              </div>
            </a>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-zinc-400">
              {siteConfig.description}
            </p>
            <div className="mt-4 font-mono text-xs text-zinc-500">
              Jam Operasional: {siteConfig.operatingHours}
            </div>
          </div>

          <div>
            <h3 className="font-mono text-xs font-bold tracking-wider text-[#F4F2EE] uppercase">
              Navigasi
            </h3>
            <ul className="mt-3 space-y-2 text-xs text-zinc-400">
              <li>
                <a href="#layanan" className="hover:text-[#F4F2EE]">
                  Layanan & Keunggulan
                </a>
              </li>
              <li>
                <a href="#harga" className="hover:text-[#F4F2EE]">
                  Daftar Harga Paket
                </a>
              </li>
              <li>
                <a href="#estimator" className="hover:text-[#F4F2EE]">
                  Simulasi Harga Custom
                </a>
              </li>
              <li>
                <a href="#portofolio" className="hover:text-[#F4F2EE]">
                  Portofolio Showcase
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#F4F2EE]">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs font-bold tracking-wider text-[#F4F2EE] uppercase">
              Kontak Cepat
            </h3>
            <p className="mt-3 text-xs text-zinc-400">
              WhatsApp Developer:{" "}
              <span className="font-mono text-zinc-200">
                {siteConfig.whatsappDisplay}
              </span>
            </p>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3.5 inline-flex items-center gap-2 rounded-xl border border-[#25D366]/40 bg-[#25D366]/12 px-4 py-2.5 text-xs font-bold text-[#4ade80] transition hover:bg-[#25D366] hover:text-[#09120b]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp {siteConfig.brandName}
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#1c1e25] pt-6 text-xs text-zinc-500 sm:flex-row">
          <p>
            © {currentYear} {siteConfig.brandName}. Dibangun dengan Next.js,
            Three.js & Tailwind CSS — Siap Deploy Gratis di Vercel.
          </p>
          <p className="font-mono text-[11px] text-zinc-500">
            WA: {siteConfig.whatsappDisplay}
          </p>
        </div>
      </div>
    </footer>
  );
}
