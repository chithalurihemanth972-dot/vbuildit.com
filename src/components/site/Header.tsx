import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { SERVICES } from '../../data/services';
import { usePageWhatsApp } from '../../lib/usePageWhatsApp';
import { WhatsAppIcon } from '../WhatsAppIcon';
import { Logo } from './Logo';

const LINKS = [
  { to: '/projects', label: 'Projects' },
  { to: '/testimonials', label: 'Reviews' },
  { to: '/contact', label: 'Contact' },
];

export const Header = () => {
  const [open, setOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const location = useLocation();
  const { href, quoteTo, service: current } = usePageWhatsApp();

  // close menus whenever the route changes
  useEffect(() => {
    setOpen(false);
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  // close the websites dropdown on outside click or Escape
  useEffect(() => {
    if (!menuOpen) return;
    const onClick = (e: MouseEvent) => {
      if (!menuRef.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  const isActive = (to: string) => location.pathname === to;
  const linkClass = (active: boolean) =>
    `relative py-2 text-sm font-semibold transition-colors ${active ? 'text-ink' : 'text-muted hover:text-ink'}`;
  const dot = <span className="absolute inset-x-0 -bottom-0.5 mx-auto h-1 w-1 rounded-full bg-forest" />;

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          <Link to="/projects" aria-current={isActive('/projects') ? 'page' : undefined} className={linkClass(isActive('/projects'))}>
            Projects
            {isActive('/projects') && dot}
          </Link>

          <div ref={menuRef} className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="websites-menu"
              className={`${linkClass(!!current)} flex items-center gap-1`}
            >
              Websites <ChevronDown size={14} className={`transition-transform ${menuOpen ? 'rotate-180' : ''}`} />
              {current && dot}
            </button>
            {menuOpen && (
              <ul
                id="websites-menu"
                className="absolute left-1/2 top-full mt-3 w-72 -translate-x-1/2 rounded-2xl border border-line bg-white p-2 shadow-[0_24px_50px_-24px_rgba(0,0,0,0.35)]"
              >
                {SERVICES.map((s) => (
                  <li key={s.slug}>
                    <Link
                      to={`/${s.slug}`}
                      aria-current={current?.slug === s.slug ? 'page' : undefined}
                      className="flex items-center gap-3 rounded-xl p-3 transition-colors hover:bg-paper"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-lime/50 text-forest">
                        <s.icon size={16} />
                      </span>
                      <span className="leading-tight">
                        <span className="block text-sm font-bold">{s.name}</span>
                        <span className="block text-xs text-muted">{s.audience.slice(0, 3).join(', ')}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {LINKS.slice(1).map((l) => (
            <Link key={l.to} to={l.to} aria-current={isActive(l.to) ? 'page' : undefined} className={linkClass(isActive(l.to))}>
              {l.label}
              {isActive(l.to) && dot}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <a href={href} target="_blank" rel="noopener noreferrer" className="btn btn-outline h-10 px-4">
            <WhatsAppIcon size={16} className="text-wa" /> WhatsApp
          </a>
          <Link to={quoteTo} className="btn btn-ink h-10 px-5">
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
        <nav id="mobile-menu" aria-label="Mobile" className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-paper px-5 pb-6 pt-2 md:hidden">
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
          <p className="pt-5 text-xs font-bold uppercase tracking-wider text-muted">Websites we build</p>
          <div className="mt-3 grid gap-2">
            {SERVICES.map((s) => (
              <Link
                key={s.slug}
                to={`/${s.slug}`}
                aria-current={current?.slug === s.slug ? 'page' : undefined}
                className={`flex items-center gap-3 rounded-xl border bg-white p-3 font-bold ${
                  current?.slug === s.slug ? 'border-forest text-forest' : 'border-line'
                }`}
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-lime/50 text-forest">
                  <s.icon size={16} />
                </span>
                {s.name}
              </Link>
            ))}
          </div>
          <Link to={quoteTo} className="btn btn-lime mt-5 w-full">
            Get a free quote
          </Link>
        </nav>
      )}
    </header>
  );
};
