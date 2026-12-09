import { useLocation } from 'react-router-dom';
import { findService } from '../data/services';
import { DEFAULT_WHATSAPP_MESSAGE, whatsappLink } from './whatsapp';

/**
 * WhatsApp link for the page being viewed: each service page opens the chat with its
 * own message, every other page with the default one.
 */
export const usePageWhatsApp = () => {
  const { pathname } = useLocation();
  const service = findService(pathname);
  return {
    service,
    href: whatsappLink(service?.whatsappMessage ?? DEFAULT_WHATSAPP_MESSAGE),
    /** where "Get a quote" should go on this page */
    quoteTo: service ? `/${service.slug}#enquire` : '/quote',
  };
};
