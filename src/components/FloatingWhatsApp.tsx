import Image from "next/image";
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
      className="group fixed right-5 bottom-5 z-50 flex items-center gap-2.5 rounded-full border border-[#25D366]/45 bg-[#14161b] py-2 pr-4 pl-2 text-sm font-bold text-[#F4F2EE] shadow-[0_12px_36px_rgba(0,0,0,0.65)] transition hover:scale-[1.03] hover:border-[#25D366]"
    >
      <div className="relative h-9 w-9 overflow-hidden rounded-full border border-[#25D366]/70">
        <Image
          src="/images/dev-avatar.jpg"
          alt="Chat Developer"
          fill
          sizes="36px"
          className="object-cover object-top"
        />
      </div>
      <div className="hidden flex-col text-left sm:flex">
        <span className="flex items-center gap-1.5 text-xs font-bold text-[#F4F2EE]">
          <WhatsAppIcon className="h-3.5 w-3.5 text-[#25D366]" />
          Chat Developer
        </span>
        <span className="font-mono text-[10px] font-normal text-zinc-400">
          {siteConfig.whatsappDisplay}
        </span>
      </div>
      <WhatsAppIcon className="h-5 w-5 text-[#25D366] sm:hidden" />
    </a>
  );
}
