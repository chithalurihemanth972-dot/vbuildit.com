import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { whatsappLink } from '../../lib/whatsapp';
import { WhatsAppIcon } from '../WhatsAppIcon';
import { Logo } from './Logo';

const LINKS = [
  { to: '/projects', label: 'Projects' },
  { to: '/#how', label: 'How it works' },
  { to: '/testimonials', label: 'Reviews' },
  { to: '/contact', label: 'Contact' },
];

export const Header = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  // close the mobile menu whenever the route changes
  useEffect(() => setOpen(false), [location.pathname, location.hash]);

  // "/#how" is a section of the home page, so it is never shown as the active page
  const isActive = (to: string) => !to.includes('#') && location.pathname === to;

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              aria-current={isActive(l.to) ? 'page' : undefined}
              className={`relative py-2 text-sm font-semibold transition-colors ${
                isActive(l.to) ? 'text-ink' : 'text-muted hover:text-ink'
              }`}
            >
              {l.label}
              {isActive(l.to) && <span className="absolute inset-x-0 -bottom-0.5 mx-auto h-1 w-1 rounded-full bg-forest" />}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-outline h-10 px-4">
            <WhatsAppIcon size={16} className="text-wa" /> WhatsApp
          </a>
          <Link to="/quote" className="btn btn-ink h-10 px-5">
            Get a quote
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white md:hidden"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-line bg-paper px-5 pb-6 pt-2 md:hidden">
          {LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              aria-current={isActive(l.to) ? 'page' : undefined}
              className={`block border-b border-line py-4 text-lg font-bold ${isActive(l.to) ? 'text-forest' : ''}`}
            >
              {l.label}
            </Link>
          ))}
          <Link to="/quote" className="btn btn-lime mt-5 w-full">
            Get a free quote
          </Link>
        </nav>
      )}
    </header>
  );
};
