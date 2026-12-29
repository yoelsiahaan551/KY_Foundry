import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl, formatGeneralConsultMessage } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons/BrandMarks";

export function FloatingWhatsApp() {
  const waUrl = buildWhatsAppUrl(formatGeneralConsultMessage());

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Hubungi ${siteConfig.brandName} via WhatsApp (${siteConfig.whatsappDisplay})`}
      className="group fixed right-5 bottom-5 z-50 flex items-center gap-2.5 rounded-full border border-[#25D366]/45 bg-[#14161b] py-2 pr-4 pl-2.5 text-sm font-bold text-[#F4F2EE] shadow-[0_12px_36px_rgba(0,0,0,0.65)] transition hover:scale-[1.03] hover:border-[#25D366]"
    >
      <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-[#25D366] text-[#09120b]">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-30" />
        <WhatsAppIcon className="relative h-5 w-5" />
      </span>
      <div className="hidden flex-col text-left sm:flex">
        <span className="text-xs font-bold text-[#F4F2EE]">Chat Developer</span>
        <span className="font-mono text-[10px] font-normal text-zinc-400">
          {siteConfig.whatsappDisplay}
        </span>
      </div>
    </a>
  );
}
