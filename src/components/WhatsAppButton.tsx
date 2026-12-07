import { whatsappLink } from '../lib/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

/** Floating "Have a query?" WhatsApp button (desktop; phones get MobileCtaBar). */
export const WhatsAppButton = () => (
  <a
    href={whatsappLink()}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Have a query? Chat with VBuildIt on WhatsApp"
    className="fixed bottom-6 right-6 z-40 hidden items-center gap-2.5 rounded-full bg-wa py-2.5 pl-3 pr-5 text-white shadow-[0_10px_30px_-10px_rgba(37,211,102,0.8)] transition-transform hover:-translate-y-0.5 md:flex"
  >
    <WhatsAppIcon size={28} />
    <span className="text-left leading-tight">
      <span className="block text-sm font-bold">Have a query?</span>
      <span className="block text-xs font-semibold opacity-90">Chat on WhatsApp</span>
    </span>
  </a>
);
