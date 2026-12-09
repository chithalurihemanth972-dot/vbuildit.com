import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, GraduationCap, Heart, Star, Store, User } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { CONFIG } from '../../config';
import { whatsappLink } from '../../lib/whatsapp';
import { WhatsAppIcon } from '../WhatsAppIcon';

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
});

/* Mini previews: a quick taste of each service's look, drawn in CSS so the home page stays light. */

const ProjectsArt = () => (
  <div className="flex h-full flex-col justify-between bg-panel p-4">
    <div className="rounded-lg bg-white/10 p-2.5 font-mono text-[10px] leading-relaxed">
      <span className="text-lime">def</span> <span className="text-white">predict</span>
      <span className="text-white/50">(data):</span>
      <br />
      <span className="pl-3 text-white/50">model</span> <span className="text-lime">=</span>{' '}
      <span className="text-[#7cc4f0]">train</span>
      <span className="text-white/50">()</span>
    </div>
    <div className="flex flex-wrap gap-1">
      {['Code', 'Report', 'PPT', 'Viva'].map((t) => (
        <span key={t} className="rounded-full bg-lime px-2 py-0.5 text-[10px] font-bold text-ink">
          {t}
        </span>
      ))}
    </div>
  </div>
);

const WeddingArt = () => (
  <div
    className="relative flex h-full flex-col items-center justify-center overflow-hidden"
    style={{ background: 'radial-gradient(120% 90% at 50% 0%, #5a1030 0%, #2a0716 60%, #12030a 100%)' }}
  >
    {[
      ['12%', '18%', '-20deg'],
      ['80%', '12%', '35deg'],
      ['70%', '70%', '-50deg'],
      ['18%', '72%', '15deg'],
    ].map(([left, top, rot]) => (
      <span
        key={left + top}
        className="absolute h-3 w-2 rounded-[60%_60%_60%_0] bg-[#d81b60]/80"
        style={{ left, top, transform: `rotate(${rot})` }}
      />
    ))}
    <span className="text-[9px] font-bold uppercase tracking-[0.4em] text-[#d4af6a]">Save the date</span>
    <span className="gold-foil px-2 font-vows text-[40px] leading-[1.1]">Ravi &amp; Priya</span>
    <span className="font-serif text-xs italic text-[#f7e7c6]/70">14 · Feb · 2027</span>
  </div>
);

const PortfolioArt = () => (
  <div className="relative h-full overflow-hidden bg-[#07080a] p-4">
    <span
      className="absolute -right-6 -top-4 h-32 w-32 rounded-full blur-[2px]"
      style={{ background: 'radial-gradient(circle at 35% 35%, #b4f07c 0%, #2dd4bf 35%, #7c5cfa 70%, transparent 72%)' }}
    />
    <span className="absolute -right-6 -top-4 h-32 w-32 rounded-full bg-[#7c5cfa]/40 blur-2xl" />
    <span className="relative inline-flex items-center gap-1.5 rounded-full border border-white/15 px-2 py-0.5 text-[9px] font-semibold text-white/80">
      <span className="h-1.5 w-1.5 rounded-full bg-lime" /> Available for work
    </span>
    <p className="relative mt-3 text-[19px] font-extrabold leading-[1] tracking-tight text-white">
      I craft <span className="font-serif font-semibold italic text-lime">digital</span>
      <br />
      worlds.
    </p>
  </div>
);

const BusinessArt = () => (
  <div
    className="relative h-full overflow-hidden bg-white p-4"
    style={{
      backgroundImage: 'linear-gradient(#eef2f7 1px, transparent 1px), linear-gradient(90deg, #eef2f7 1px, transparent 1px)',
      backgroundSize: '16px 16px',
    }}
  >
    <div className="relative rounded-lg border border-[#e2e8f0] bg-white p-2.5 shadow-sm">
      <span className="block text-[9px] font-semibold text-[#64748b]">Revenue</span>
      <span className="flex items-baseline gap-1.5">
        <span className="text-base font-extrabold tracking-tight text-[#0f172a]">₹4.82L</span>
        <span className="text-[9px] font-bold text-[#16a34a]">↑ 12.4%</span>
      </span>
      <span className="mt-1.5 flex h-10 items-end gap-1">
        {[35, 50, 42, 62, 55, 78, 70, 92].map((h, i) => (
          <span key={i} className="flex-1 rounded-t bg-gradient-to-t from-[#7c3aed] to-[#2563eb]" style={{ height: `${h}%`, opacity: 0.45 + i * 0.07 }} />
        ))}
      </span>
    </div>
  </div>
);

type Offer = { word: string; name: string; line: string; to: string; icon: LucideIcon; art: ReactNode };

const OFFERS: Offer[] = [
  { word: 'final-year project', name: 'Final-year projects', line: 'Code, report, PPT & viva prep in under a week.', to: '/projects', icon: GraduationCap, art: <ProjectsArt /> },
  { word: 'wedding website', name: 'Wedding websites', line: 'Your story, events & RSVP in one beautiful link.', to: '/wedding-websites', icon: Heart, art: <WeddingArt /> },
  { word: 'portfolio', name: 'Portfolios', line: 'A personal site that makes recruiters stop scrolling.', to: '/portfolio-websites', icon: User, art: <PortfolioArt /> },
  { word: 'business website', name: 'Business websites', line: 'Modern, SaaS-style sites that bring enquiries.', to: '/business-websites', icon: Store, art: <BusinessArt /> },
];

export const Hero = () => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();

  // cycle through what we build; stops while a card is hovered, and for reduced motion
  useEffect(() => {
    if (paused || reduce) return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % OFFERS.length), 2600);
    return () => window.clearInterval(id);
  }, [paused, reduce]);

  return (
    <section className="relative overflow-hidden">
      {/* soft brand glows behind the headline */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[900px] -translate-x-1/2 rounded-full bg-lime/30 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-10 text-center md:pb-24 md:pt-16">
        <motion.p {...rise(0)} className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-3.5 py-1.5 text-xs font-bold">
          <span className="h-2 w-2 rounded-full bg-forest" /> Projects · Websites · Portfolios
        </motion.p>

        <motion.h1 {...rise(0.05)} className="display mt-6 text-[13vw] sm:text-7xl lg:text-[96px]">
          We build your
          {/* the rotating word is decoration; screen readers get the whole list once */}
          <span className="sr-only"> final-year projects, wedding websites, portfolios and business websites.</span>
          <span className="relative block h-[1.05em] overflow-hidden" aria-hidden="true">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={OFFERS[active].word}
                initial={{ y: '100%' }}
                animate={{ y: '0%' }}
                exit={{ y: '-100%' }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="block whitespace-nowrap text-[10.5vw] text-forest sm:text-7xl lg:text-[96px]"
              >
                {OFFERS[active].word}.
              </motion.span>
            </AnimatePresence>
          </span>
        </motion.h1>

        <motion.p {...rise(0.15)} className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted">
          Final-year projects for students, and stunning websites for weddings, personal brands and businesses. Tell us
          what you need and the price comes to you on WhatsApp.
        </motion.p>

        <motion.div {...rise(0.2)} className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn bg-wa text-white hover:brightness-95">
            <WhatsAppIcon size={18} /> Chat on WhatsApp
          </a>
          <Link to="/quote" className="btn btn-ink">
            Get a free quote <ArrowRight size={16} />
          </Link>
        </motion.div>

        <p className="mt-5 flex items-center justify-center gap-2 text-sm">
          <span className="flex text-forest" aria-hidden="true">
            {Array.from({ length: 5 }, (_, i) => (
              <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
            ))}
          </span>
          <span>
            <strong>{CONFIG.stats.rating}</strong> <span className="text-muted">from {CONFIG.stats.students} happy clients</span>
          </span>
        </p>

        <motion.ul
          {...rise(0.3)}
          onMouseLeave={() => setPaused(false)}
          className="mt-12 grid gap-4 text-left sm:grid-cols-2 lg:grid-cols-4"
          aria-label="What we build"
        >
          {OFFERS.map((o, i) => {
            const on = i === active;
            return (
              <li key={o.to}>
                <Link
                  to={o.to}
                  onMouseEnter={() => {
                    setPaused(true);
                    setActive(i);
                  }}
                  onFocus={() => setActive(i)}
                  className={`group flex h-full flex-col overflow-hidden rounded-3xl border bg-white transition-all duration-300 ${
                    on ? '-translate-y-1.5 border-ink shadow-[0_24px_50px_-28px_rgba(13,68,64,0.6)]' : 'border-line'
                  }`}
                >
                  <div className="h-36 overflow-hidden border-b border-line">
                    <div className="h-full transition-transform duration-500 group-hover:scale-105">{o.art}</div>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <span className="flex items-center justify-between">
                      <span className={`flex h-9 w-9 items-center justify-center rounded-xl transition-colors ${on ? 'bg-lime text-ink' : 'bg-paper text-forest'}`}>
                        <o.icon size={17} />
                      </span>
                      <span className={`flex h-8 w-8 items-center justify-center rounded-full border transition-colors ${on ? 'border-ink bg-ink text-white' : 'border-line'}`}>
                        <ArrowUpRight size={15} />
                      </span>
                    </span>
                    <span className="display mt-4 block text-2xl">{o.name}</span>
                    <span className="mt-1.5 block text-sm leading-relaxed text-muted">{o.line}</span>
                  </div>
                </Link>
              </li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
};
