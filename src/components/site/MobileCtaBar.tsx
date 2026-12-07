import { Link } from 'react-router-dom';
import { whatsappLink } from '../../lib/whatsapp';
import { WhatsAppIcon } from '../WhatsAppIcon';

/** Always-visible actions on phones, where most students browse. */
export const MobileCtaBar = () => (
  <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-line bg-paper/95 p-3 backdrop-blur-md md:hidden">
    <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
      <WhatsAppIcon size={18} className="text-wa" /> WhatsApp
    </a>
    <Link to="/quote" className="btn btn-lime">
      Get a quote
    </Link>
  </div>
);
