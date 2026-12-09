import { Link } from 'react-router-dom';
import { usePageWhatsApp } from '../../lib/usePageWhatsApp';
import { WhatsAppIcon } from '../WhatsAppIcon';

/** Always-visible actions on phones, where most visitors browse. WhatsApp message follows the page. */
export const MobileCtaBar = () => {
  const { href, quoteTo } = usePageWhatsApp();
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-line bg-paper/95 p-3 backdrop-blur-md md:hidden">
      <a href={href} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
        <WhatsAppIcon size={18} className="text-wa" /> WhatsApp
      </a>
      <Link to={quoteTo} className="btn btn-lime">
        Get a quote
      </Link>
    </div>
  );
};
