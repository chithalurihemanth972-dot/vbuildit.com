import { lazy, Suspense, useSyncExternalStore } from 'react';
import type { JSX, ReactNode } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Bell,
  CalendarPlus,
  Check,
  Eye,
  FileText,
  Layers,
  LayoutDashboard,
  Menu,
  Search,
  Settings,
  ShoppingBag,
  Star,
  TrendingUp,
  Users,
} from 'lucide-react';
import { ScratchReveal } from './ScratchReveal';

// three.js loads only when a page with a 3D preview opens
const PetalsCanvas = lazy(() => import('./three/PetalsCanvas').then((m) => ({ default: m.PetalsCanvas })));
const BlobCanvas = lazy(() => import('./three/BlobCanvas').then((m) => ({ default: m.BlobCanvas })));

/** True on screens wide enough for the laptop-style previews (Tailwind's sm). */
const WIDE = '(min-width: 640px)';
const useWide = () =>
  useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(WIDE);
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    },
    () => window.matchMedia(WIDE).matches,
    () => true,
  );

/** Phone body around a sample page: on phones we show the site the way a phone shows it. */
const Phone = ({ children, dark }: { children: ReactNode; dark?: boolean }) => (
  <div className="relative w-[300px] rounded-[46px] bg-[#1a1a1d] p-[9px] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)] ring-1 ring-black/40">
    <div className={`relative h-[600px] overflow-hidden rounded-[38px] ${dark ? 'bg-[#07080a] text-white' : 'bg-white'}`}>
      <span className="absolute left-1/2 top-2.5 z-30 h-[22px] w-[86px] -translate-x-1/2 rounded-full bg-black" />
      {children}
    </div>
  </div>
);

/** Browser window frame around a sample page, so visitors see what they would get. */
const Frame = ({ url, dark, children }: { url: string; dark?: boolean; children: ReactNode }) => (
  <div
    className={`w-[560px] overflow-hidden rounded-2xl border shadow-[0_50px_90px_-40px_rgba(0,0,0,0.6)] ${
      dark ? 'border-white/10 bg-[#111114]' : 'border-ink/10 bg-white'
    }`}
  >
    <div className={`flex items-center gap-2 border-b px-3 py-2.5 ${dark ? 'border-white/10 bg-[#18181c]' : 'border-line bg-paper'}`}>
      <span className="flex gap-1.5" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
      </span>
      <span
        className={`mx-auto w-1/2 truncate rounded-md px-2.5 py-1 text-center text-[11px] font-semibold ${
          dark ? 'bg-white/10 text-white/60' : 'bg-white text-muted'
        }`}
      >
        {url}
      </span>
      <span className="w-[42px]" />
    </div>
    {children}
  </div>
);

/** Previews are drawn at 560px and zoomed to fit the screen. */
const Fit = ({ children }: { children: ReactNode }) => (
  <div className="relative [zoom:0.55] min-[400px]:[zoom:0.6] sm:[zoom:0.85] lg:[zoom:0.82] xl:[zoom:1]">{children}</div>
);

/** Small floating notification next to a preview. */
const Toast = ({ className, icon, title, sub }: { className: string; icon: ReactNode; title: string; sub: string }) => (
  <div className={`absolute z-20 flex items-center gap-3 rounded-2xl bg-white p-3 pr-5 shadow-[0_20px_45px_-20px_rgba(0,0,0,0.5)] ${className}`}>
    {icon}
    <span className="leading-tight">
      <span className="block text-sm font-bold text-ink">{title}</span>
      <span className="block text-xs text-muted">{sub}</span>
    </span>
  </div>
);

/* ------------------------------------------------------------------ wedding */

const GOLD = '#d4af6a';

/** Fine gold flourish for the corners of the invite. */
const Corner = ({ className }: { className: string }) => (
  <svg viewBox="0 0 60 60" className={`pointer-events-none absolute h-14 w-14 ${className}`} fill="none" stroke={GOLD} strokeWidth="1" aria-hidden="true">
    <path d="M2 58 V14 Q2 2 14 2 H58" />
    <path d="M8 58 V18 Q8 8 18 8 H58" opacity="0.5" />
    <path d="M14 22 Q22 22 22 14 Q22 22 30 22 Q22 22 22 30 Q22 22 14 22Z" fill={GOLD} stroke="none" />
    <circle cx="36" cy="8" r="1.6" fill={GOLD} stroke="none" />
    <circle cx="8" cy="36" r="1.6" fill={GOLD} stroke="none" />
  </svg>
);

const DATE = [
  { value: '14', size: 'text-[30px]' },
  { value: 'FEB', size: 'text-[22px]' },
  { value: '2027', size: 'text-[19px]' },
];

const EVENTS = [
  { name: 'Haldi', when: 'Feb 12 · 10 AM', note: 'Wear yellow' },
  { name: 'Sangeet', when: 'Feb 13 · 7 PM', note: 'Dance floor opens' },
  { name: 'Muhurtham', when: 'Feb 14 · 9:15 AM', note: 'Taj Krishna' },
];

const WeddingDesktop = () => (
  <Fit>
    <Frame url="ravi-weds-priya.com" dark>
      <div
        className="relative overflow-hidden text-[#f7e7c6]"
        style={{ background: 'radial-gradient(120% 75% at 50% 0%, #5a1030 0%, #2a0716 48%, #12030a 100%)' }}
      >
        <Suspense fallback={null}>
          <PetalsCanvas className="pointer-events-none absolute inset-0 h-full w-full" />
        </Suspense>
        <div className="pointer-events-none absolute inset-3 rounded-[18px] border border-[#d4af6a]/25" />
        <Corner className="left-3 top-3" />
        <Corner className="right-3 top-3 -scale-x-100" />
        <Corner className="bottom-3 left-3 -scale-y-100" />
        <Corner className="bottom-3 right-3 -scale-100" />

        <div className="relative px-10 pb-10 pt-8 text-center">
          <div className="flex items-center justify-between font-serif text-[12px] font-semibold uppercase tracking-[0.25em] text-[#f7e7c6]/70">
            <span className="flex gap-4">
              <span>Story</span>
              <span>Events</span>
            </span>
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d4af6a]/60 font-vows text-xl normal-case tracking-normal text-[#f3d98f]">
              R&amp;P
            </span>
            <span className="flex gap-4">
              <span>Venue</span>
              <span>RSVP</span>
            </span>
          </div>

          <p className="mt-9 text-[11px] font-bold uppercase tracking-[0.55em] text-[#d4af6a]">Save the date</p>
          <p className="gold-foil mt-1 px-4 font-vows text-[88px] leading-[1.05]">Ravi &amp; Priya</p>
          <p className="font-serif text-lg italic text-[#f7e7c6]/80">are tying the knot, and we want you there</p>

          <p className="mt-7 text-[10px] font-bold uppercase tracking-[0.4em] text-[#f7e7c6]/60">✦ Scratch to reveal our date ✦</p>
          <div className="mt-3 flex justify-center gap-4">
            {DATE.map((d) => (
              <ScratchReveal key={d.value}>
                <span className={`gold-foil font-serif font-bold ${d.size}`}>{d.value}</span>
              </ScratchReveal>
            ))}
          </div>
          <p className="mt-3 font-serif text-[15px] italic text-[#f7e7c6]/70">Taj Krishna, Hyderabad</p>

          <div className="mt-7 grid grid-cols-3 gap-3">
            {EVENTS.map((e) => (
              <div key={e.name} className="rounded-2xl border border-[#d4af6a]/25 bg-white/[0.06] px-3 py-4 backdrop-blur-md">
                <p className="font-serif text-[22px] font-semibold leading-none text-[#f3d98f]">{e.name}</p>
                <p className="mt-2 text-[11px] font-bold text-[#f7e7c6]">{e.when}</p>
                <p className="text-[10px] text-[#f7e7c6]/55">{e.note}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex justify-center gap-3">
            <span className="rounded-full bg-gradient-to-r from-[#b8862f] via-[#f6e3a1] to-[#b8862f] px-7 py-3 text-xs font-extrabold uppercase tracking-[0.18em] text-[#3a0a1c]">
              RSVP now
            </span>
            <span className="flex items-center gap-1.5 rounded-full border border-[#d4af6a]/50 px-5 py-3 text-xs font-bold uppercase tracking-[0.15em] text-[#f3d98f]">
              <CalendarPlus size={13} /> Add to calendar
            </span>
          </div>
        </div>
      </div>
    </Frame>

    <Toast
      className="-bottom-6 -left-16 hidden sm:flex"
      icon={
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-wa text-white">
          <Check size={18} strokeWidth={3} />
        </span>
      }
      title="RSVP received"
      sub="Sharma family · 4 guests"
    />
    <Toast
      className="-right-8 -top-7 hidden sm:flex"
      icon={
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#5a1030] text-[#f3d98f]">
          <Eye size={18} />
        </span>
      }
      title="312 guests"
      sub="opened your invite"
    />
  </Fit>
);

/** The invite as guests actually open it: on a phone, from a WhatsApp link. */
const WeddingPhone = () => (
  <Phone dark>
    <div
      className="absolute inset-0 text-[#f7e7c6]"
      style={{ background: 'radial-gradient(130% 70% at 50% 0%, #5a1030 0%, #2a0716 50%, #12030a 100%)' }}
    >
      <Suspense fallback={null}>
        <PetalsCanvas className="pointer-events-none absolute inset-0 h-full w-full" />
      </Suspense>
      <div className="pointer-events-none absolute inset-2.5 rounded-[30px] border border-[#d4af6a]/25" />
      <Corner className="left-2.5 top-2.5 !h-10 !w-10" />
      <Corner className="right-2.5 top-2.5 !h-10 !w-10 -scale-x-100" />

      <div className="relative flex h-full flex-col items-center px-6 pt-12 text-center">
        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#d4af6a]/60 font-vows text-xl text-[#f3d98f]">
          R&amp;P
        </span>
        <p className="mt-5 text-[10px] font-bold uppercase tracking-[0.5em] text-[#d4af6a]">Save the date</p>
        <p className="gold-foil mt-1 px-3 font-vows text-[64px] leading-[0.95]">Ravi</p>
        <p className="font-serif text-2xl italic text-[#d4af6a]">&amp;</p>
        <p className="gold-foil px-3 font-vows text-[64px] leading-[0.95]">Priya</p>
        <p className="mt-2 font-serif text-[15px] italic text-[#f7e7c6]/80">are tying the knot</p>

        <p className="mt-5 text-[9px] font-bold uppercase tracking-[0.35em] text-[#f7e7c6]/60">✦ Scratch to reveal ✦</p>
        <div className="mt-2.5 flex gap-3">
          {DATE.map((d) => (
            <ScratchReveal key={d.value}>
              <span className={`gold-foil font-serif font-bold ${d.size}`}>{d.value}</span>
            </ScratchReveal>
          ))}
        </div>

        <div className="mt-5 w-full space-y-2">
          {EVENTS.map((e) => (
            <div
              key={e.name}
              className="flex items-center justify-between rounded-xl border border-[#d4af6a]/25 bg-white/[0.06] px-3.5 py-2.5 text-left backdrop-blur-md"
            >
              <span className="font-serif text-lg font-semibold leading-none text-[#f3d98f]">{e.name}</span>
              <span className="text-[11px] font-bold">{e.when}</span>
            </div>
          ))}
        </div>

        <span className="mt-4 w-full rounded-full bg-gradient-to-r from-[#b8862f] via-[#f6e3a1] to-[#b8862f] py-3 text-xs font-extrabold uppercase tracking-[0.18em] text-[#3a0a1c]">
          RSVP now
        </span>
      </div>
    </div>
  </Phone>
);

/** Laptop-style preview on wide screens, phone-style on phones. */
const Wedding = () => (useWide() ? <WeddingDesktop /> : <WeddingPhone />);

/* ---------------------------------------------------------------- portfolio */

const SKILLS = ['React', 'Three.js', 'WebGL', 'GSAP', 'Node.js', 'Figma', 'Next.js', 'Blender'];
// a believable year of GitHub activity, fixed so it looks the same on every visit
const CONTRIBUTIONS = Array.from({ length: 56 }, (_, i) => ((i * 37 + (i % 7) * 11) % 10) / 10);
// film grain, the usual creative-dev backdrop
const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)'/%3E%3C/svg%3E\")";

const PortfolioDesktop = () => (
  <Fit>
    <Frame url="ananya.dev" dark>
      <div className="relative overflow-hidden bg-[#07080a] text-white">
        {/* film grain + colour glows, the usual creative-dev backdrop */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay"
          style={{ backgroundImage: GRAIN }}
        />
        <div className="pointer-events-none absolute -right-20 top-10 h-72 w-72 rounded-full bg-[#7c5cfa]/30 blur-3xl" />
        <div className="pointer-events-none absolute right-24 top-48 h-40 w-40 rounded-full bg-lime/20 blur-3xl" />

        <div className="relative flex items-center justify-between px-6 pt-5 text-[12px]">
          <span className="flex items-center gap-1.5 font-extrabold tracking-tight">
            <span className="h-2 w-2 rounded-full bg-lime" /> ananya.dev
          </span>
          <span className="flex gap-5 font-semibold text-white/55">
            <span className="text-white">Work</span>
            <span>About</span>
            <span>Lab</span>
            <span>Contact</span>
          </span>
          <span className="flex items-center gap-1 rounded-full bg-lime px-3.5 py-1.5 font-bold text-ink">
            Let&apos;s talk <ArrowUpRight size={12} />
          </span>
        </div>

        <div className="relative h-[290px] px-6">
          <div className="absolute -right-6 top-0 h-[300px] w-[310px]">
            <Suspense fallback={null}>
              <BlobCanvas className="absolute inset-0 h-full w-full" />
            </Suspense>
            <span className="absolute left-6 top-16 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[10px] font-bold backdrop-blur">
              WebGL
            </span>
            <span className="absolute bottom-16 right-10 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[10px] font-bold backdrop-blur">
              Shaders ✦
            </span>
          </div>

          <div className="relative w-[300px] pt-9">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold text-white/80">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-75 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
              </span>
              Available for work · 2027
            </span>
            <p className="mt-4 text-[42px] font-extrabold leading-[0.98] tracking-[-0.045em]">
              I craft <span className="font-serif font-semibold italic tracking-normal text-lime">digital</span> worlds that feel{' '}
              <span className="bg-gradient-to-r from-[#b4f07c] via-[#7cc4f0] to-[#a78bfa] bg-clip-text font-serif font-semibold italic tracking-normal text-transparent">
                alive.
              </span>
            </p>
            <p className="mt-3 text-[12px] text-white/55">Ananya Kumar · Creative developer · Hyderabad</p>
            <div className="mt-5 flex gap-2 text-[12px] font-bold">
              <span className="flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-ink">
                View work <ArrowRight size={12} />
              </span>
              <span className="flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2">
                Resume <ArrowDown size={12} />
              </span>
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden border-y border-white/10 py-2.5">
          <div className="marquee flex w-max gap-6">
            {[...SKILLS, ...SKILLS].map((s, i) => (
              <span key={i} className="display flex items-center gap-6 text-[18px] text-white/75">
                {s} <span className="text-lime">✦</span>
              </span>
            ))}
          </div>
        </div>

        <div className="relative grid h-[210px] grid-cols-4 grid-rows-2 gap-2 p-4">
          <div
            className="relative col-span-2 row-span-2 overflow-hidden rounded-2xl p-4"
            style={{
              background:
                'radial-gradient(circle at 20% 20%, #7c5cfa 0%, transparent 55%), radial-gradient(circle at 85% 30%, #2dd4bf 0%, transparent 50%), radial-gradient(circle at 50% 100%, #b4f07c 0%, transparent 55%), #15121f',
            }}
          >
            <span className="text-[10px] font-bold uppercase tracking-widest text-white/70">Featured · 2026</span>
            <p className="mt-2 text-[22px] font-extrabold leading-[1.05] tracking-tight">
              Nebula —<br />
              3D product
              <br />
              configurator
            </p>
            <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-ink">
              <ArrowUpRight size={16} />
            </span>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
            <span className="display block text-[34px] leading-none text-lime">48</span>
            <span className="mt-1 block text-[10px] font-semibold text-white/60">projects shipped</span>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
            <div className="grid grid-cols-8 gap-[3px]">
              {CONTRIBUTIONS.slice(0, 32).map((v, i) => (
                <span key={i} className="aspect-square rounded-[2px] bg-lime" style={{ opacity: 0.12 + v * 0.88 }} />
              ))}
            </div>
            <span className="mt-2 flex items-center gap-1 text-[10px] font-bold text-white/70">
              <Star size={10} className="text-lime" fill="currentColor" /> 1.2k on GitHub
            </span>
          </div>

          <div className="col-span-2 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3">
            <span className="flex h-8 items-end gap-[3px]" aria-hidden="true">
              {[0, 0.2, 0.45, 0.1, 0.35].map((d, i) => (
                <span key={i} className="eq-bar h-full w-1.5 rounded-full bg-lime" style={{ animationDelay: `${d}s` }} />
              ))}
            </span>
            <span className="leading-tight">
              <span className="block text-[10px] font-bold uppercase tracking-widest text-white/50">Currently building</span>
              <span className="block text-[13px] font-bold">A WebGL music visualiser</span>
            </span>
          </div>
        </div>
      </div>
    </Frame>

    <Toast
      className="-bottom-6 -left-16 hidden sm:flex"
      icon={
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink text-lime">
          <Eye size={18} />
        </span>
      }
      title="Recruiter viewed your resume"
      sub="2 minutes ago"
    />
    <Toast
      className="-right-8 -top-7 hidden sm:flex"
      icon={
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-lime text-ink">
          <TrendingUp size={18} />
        </span>
      }
      title="2,400 visits"
      sub="this week"
    />
  </Fit>
);

/** The same portfolio as a phone shows it: one column, big type, nothing squeezed. */
const PortfolioPhone = () => (
  <Phone dark>
    <div className="pointer-events-none absolute inset-0 opacity-[0.07] mix-blend-overlay" style={{ backgroundImage: GRAIN }} />
    <div className="pointer-events-none absolute -right-16 top-16 h-56 w-56 rounded-full bg-[#7c5cfa]/35 blur-3xl" />
    <div className="pointer-events-none absolute -left-10 top-64 h-40 w-40 rounded-full bg-lime/15 blur-3xl" />

    <div className="relative flex items-center justify-between px-6 pt-4 text-[11px] font-bold">
      <span>9:41</span>
      <span className="flex items-center gap-1" aria-hidden="true">
        <span className="h-2 w-3 rounded-[2px] bg-white" />
        <span className="h-2 w-5 rounded-[3px] border border-white/80" />
      </span>
    </div>

    <div className="relative flex items-center justify-between px-5 pt-5 text-[13px]">
      <span className="flex items-center gap-1.5 font-extrabold tracking-tight">
        <span className="h-2 w-2 rounded-full bg-lime" /> ananya.dev
      </span>
      <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15">
        <Menu size={14} />
      </span>
    </div>

    <div className="relative mx-auto mt-1 h-[190px] w-[250px]">
      <Suspense fallback={null}>
        <BlobCanvas className="absolute inset-0 h-full w-full" />
      </Suspense>
      <span className="absolute left-1 top-10 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[10px] font-bold backdrop-blur">
        WebGL
      </span>
      <span className="absolute bottom-8 right-0 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[10px] font-bold backdrop-blur">
        Shaders ✦
      </span>
    </div>

    <div className="relative px-5">
      <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-semibold text-white/80">
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime opacity-75 motion-reduce:animate-none" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-lime" />
        </span>
        Available for work
      </span>
      <p className="mt-3 text-[34px] font-extrabold leading-[0.98] tracking-[-0.045em]">
        I craft <span className="font-serif font-semibold italic tracking-normal text-lime">digital</span> worlds that feel{' '}
        <span className="bg-gradient-to-r from-[#b4f07c] via-[#7cc4f0] to-[#a78bfa] bg-clip-text font-serif font-semibold italic tracking-normal text-transparent">
          alive.
        </span>
      </p>
      <p className="mt-2 text-[12px] text-white/55">Creative developer · Hyderabad</p>
      <div className="mt-4 grid grid-cols-2 gap-2 text-[13px] font-bold">
        <span className="flex items-center justify-center gap-1.5 rounded-full bg-white py-2.5 text-ink">
          View work <ArrowRight size={13} />
        </span>
        <span className="flex items-center justify-center gap-1.5 rounded-full border border-white/20 py-2.5">
          Resume <ArrowDown size={13} />
        </span>
      </div>
    </div>

    <div className="relative mt-5 overflow-hidden border-y border-white/10 py-2">
      <div className="marquee flex w-max gap-5">
        {[...SKILLS, ...SKILLS].map((s, i) => (
          <span key={i} className="display flex items-center gap-5 text-[16px] text-white/75">
            {s} <span className="text-lime">✦</span>
          </span>
        ))}
      </div>
    </div>

    <div className="relative grid grid-cols-2 gap-2 p-3">
      <div
        className="relative col-span-2 h-[92px] overflow-hidden rounded-2xl p-3.5"
        style={{
          background:
            'radial-gradient(circle at 15% 20%, #7c5cfa 0%, transparent 55%), radial-gradient(circle at 90% 30%, #2dd4bf 0%, transparent 50%), radial-gradient(circle at 50% 120%, #b4f07c 0%, transparent 55%), #15121f',
        }}
      >
        <span className="text-[9px] font-bold uppercase tracking-widest text-white/70">Featured · 2026</span>
        <p className="mt-1 text-[17px] font-extrabold leading-[1.05] tracking-tight">
          Nebula — 3D product
          <br />
          configurator
        </p>
        <span className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white text-ink">
          <ArrowUpRight size={14} />
        </span>
      </div>
      <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
        <span className="display block text-[30px] leading-none text-lime">48</span>
        <span className="mt-1 block text-[10px] font-semibold text-white/60">projects shipped</span>
      </div>
      <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3">
        <div className="grid grid-cols-8 gap-[3px]">
          {CONTRIBUTIONS.slice(0, 24).map((v, i) => (
            <span key={i} className="aspect-square rounded-[2px] bg-lime" style={{ opacity: 0.12 + v * 0.88 }} />
          ))}
        </div>
        <span className="mt-1.5 flex items-center gap-1 text-[10px] font-bold text-white/70">
          <Star size={10} className="text-lime" fill="currentColor" /> 1.2k on GitHub
        </span>
      </div>
    </div>
  </Phone>
);

/** Laptop-style preview on wide screens, phone-style on phones; only one 3D scene runs. */
const Portfolio = () => (useWide() ? <PortfolioDesktop /> : <PortfolioPhone />);

/* ----------------------------------------------------------------- business */

const REVENUE = [32, 38, 35, 46, 42, 55, 51, 63, 60, 72, 69, 84];

/** Smooth area chart path for the sample dashboard. */
const chartPaths = (values: number[], w: number, h: number) => {
  const max = Math.max(...values) * 1.1;
  const pts = values.map((v, i) => [(i / (values.length - 1)) * w, h - (v / max) * h] as const);
  let line = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const mx = (x0 + x1) / 2;
    line += ` C${mx},${y0} ${mx},${y1} ${x1},${y1}`;
  }
  return { line, area: `${line} L${w},${h} L0,${h} Z`, last: pts[pts.length - 1] };
};

const KPIS = [
  { label: 'Revenue', value: '₹4.82L', change: '+12.4%' },
  { label: 'Orders', value: '1,284', change: '+8.1%' },
  { label: 'Customers', value: '342', change: '+5.2%' },
];

const ORDERS = [
  { id: '#1043', name: 'Kiran Reddy', amount: '₹2,450', status: 'Paid' },
  { id: '#1042', name: 'Meera Shah', amount: '₹980', status: 'Pending' },
  { id: '#1041', name: 'Arjun Teja', amount: '₹5,120', status: 'Paid' },
];

const NAV = [
  { icon: LayoutDashboard, label: 'Overview', active: true },
  { icon: ShoppingBag, label: 'Orders' },
  { icon: Users, label: 'Customers' },
  { icon: FileText, label: 'Invoices' },
  { icon: Settings, label: 'Settings' },
];

const BusinessDesktop = () => {
  const chart = chartPaths(REVENUE, 300, 86);
  return (
    <Fit>
      <Frame url="flowdesk.app">
        <div className="relative overflow-hidden bg-white text-[#0f172a]">
          {/* soft glow and grid behind the hero, the usual SaaS backdrop */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(#e2e8f0 1px, transparent 1px), linear-gradient(90deg, #e2e8f0 1px, transparent 1px)',
              backgroundSize: '28px 28px',
              maskImage: 'radial-gradient(ellipse at 50% 0%, black 20%, transparent 70%)',
              WebkitMaskImage: 'radial-gradient(ellipse at 50% 0%, black 20%, transparent 70%)',
            }}
          />
          <div
            className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[520px] -translate-x-1/2 rounded-full"
            style={{ background: 'radial-gradient(closest-side, rgba(124,58,237,0.28), rgba(37,99,235,0.12), transparent)' }}
          />

          <div className="relative flex items-center justify-between px-6 pt-5">
            <span className="flex items-center gap-2 text-[15px] font-extrabold tracking-tight">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#7c3aed] to-[#2563eb] text-white">
                <Layers size={14} />
              </span>
              Flowdesk
            </span>
            <span className="flex gap-5 text-[12px] font-semibold text-[#475569]">
              <span>Product</span>
              <span>Pricing</span>
              <span>Customers</span>
              <span>Docs</span>
            </span>
            <span className="flex items-center gap-3 text-[12px] font-bold">
              <span className="text-[#475569]">Log in</span>
              <span className="rounded-full bg-[#0f172a] px-3.5 py-1.5 text-white">Start free</span>
            </span>
          </div>

          <div className="relative px-6 pt-8 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#e2e8f0] bg-white/80 py-1 pl-1 pr-3 text-[11px] font-semibold text-[#475569]">
              <span className="rounded-full bg-[#7c3aed] px-2 py-0.5 text-[10px] font-bold text-white">New</span>
              AI invoices are here <ArrowRight size={11} />
            </span>
            <p className="mt-4 text-[38px] font-extrabold leading-[1.05] tracking-[-0.035em]">
              Run your whole business
              <br />
              from{' '}
              <span className="bg-gradient-to-r from-[#7c3aed] to-[#2563eb] bg-clip-text text-transparent">one dashboard.</span>
            </p>
            <p className="mx-auto mt-3 max-w-[380px] text-[13px] leading-relaxed text-[#64748b]">
              Orders, invoices, customers and payments in one place. Built for teams that are growing fast.
            </p>
            <div className="mt-5 flex justify-center gap-2.5 text-[12px] font-bold">
              <span className="rounded-full bg-gradient-to-r from-[#7c3aed] to-[#2563eb] px-5 py-2.5 text-white shadow-[0_8px_20px_-8px_rgba(124,58,237,0.8)]">
                Start free trial
              </span>
              <span className="rounded-full border border-[#e2e8f0] bg-white px-5 py-2.5">Book a demo</span>
            </div>
          </div>

          {/* the product itself, shown right under the headline */}
          <div className="relative mx-6 mt-7 overflow-hidden rounded-t-xl border border-b-0 border-[#e2e8f0] bg-[#f8fafc] shadow-[0_-10px_40px_-20px_rgba(15,23,42,0.35)]">
            <div className="flex">
              <div className="w-[104px] shrink-0 border-r border-[#e2e8f0] bg-white p-2.5">
                {NAV.map(({ icon: Icon, label, active }) => (
                  <span
                    key={label}
                    className={`mb-1 flex items-center gap-2 rounded-md px-2 py-1.5 text-[10px] font-semibold ${
                      active ? 'bg-[#ede9fe] text-[#6d28d9]' : 'text-[#64748b]'
                    }`}
                  >
                    <Icon size={12} /> {label}
                  </span>
                ))}
              </div>

              <div className="flex-1 p-3">
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-bold">Good morning, Ananya</span>
                  <span className="flex items-center gap-2 text-[#94a3b8]">
                    <span className="flex items-center gap-1 rounded-md border border-[#e2e8f0] bg-white px-2 py-1 text-[9px]">
                      <Search size={10} /> Search
                    </span>
                    <Bell size={12} />
                  </span>
                </div>

                <div className="mt-2.5 grid grid-cols-3 gap-2">
                  {KPIS.map((k) => (
                    <div key={k.label} className="rounded-lg border border-[#e2e8f0] bg-white p-2">
                      <span className="block text-[9px] font-semibold text-[#64748b]">{k.label}</span>
                      <span className="block text-[15px] font-extrabold tracking-tight">{k.value}</span>
                      <span className="flex items-center gap-0.5 text-[9px] font-bold text-[#16a34a]">
                        <TrendingUp size={9} /> {k.change}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-2 rounded-lg border border-[#e2e8f0] bg-white p-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold">Revenue</span>
                    <span className="flex gap-1 text-[8px] font-bold text-[#64748b]">
                      <span className="rounded px-1.5 py-0.5">7D</span>
                      <span className="rounded px-1.5 py-0.5">30D</span>
                      <span className="rounded bg-[#ede9fe] px-1.5 py-0.5 text-[#6d28d9]">12M</span>
                    </span>
                  </div>
                  <svg viewBox="0 0 300 90" className="mt-1 h-[78px] w-full overflow-visible" aria-hidden="true">
                    <defs>
                      <linearGradient id="rev-fill" x1="0" x2="0" y1="0" y2="1">
                        <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#7c3aed" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    {[22, 44, 66].map((y) => (
                      <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="#f1f5f9" />
                    ))}
                    <path d={chart.area} fill="url(#rev-fill)" />
                    <path d={chart.line} fill="none" stroke="#7c3aed" strokeWidth="2" />
                    <circle cx={chart.last[0]} cy={chart.last[1]} r="3.5" fill="#fff" stroke="#7c3aed" strokeWidth="2" />
                  </svg>
                </div>

                <div className="mt-2 rounded-lg border border-[#e2e8f0] bg-white px-2.5 py-1.5">
                  {ORDERS.map((o) => (
                    <div key={o.id} className="flex items-center gap-2 border-b border-[#f1f5f9] py-1.5 text-[10px] last:border-0">
                      <span className="w-9 font-bold text-[#94a3b8]">{o.id}</span>
                      <span className="flex-1 font-semibold">{o.name}</span>
                      <span className="font-bold">{o.amount}</span>
                      <span
                        className={`w-[52px] rounded-full py-0.5 text-center text-[9px] font-bold ${
                          o.status === 'Paid' ? 'bg-[#dcfce7] text-[#15803d]' : 'bg-[#fef3c7] text-[#b45309]'
                        }`}
                      >
                        {o.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Frame>

      <Toast
        className="-left-14 bottom-16 hidden sm:flex"
        icon={
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#16a34a] text-white">
            <Check size={18} strokeWidth={3} />
          </span>
        }
        title="Payment received"
        sub="₹2,450 · Kiran Reddy"
      />
      <Toast
        className="-right-10 top-28 hidden sm:flex"
        icon={
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#7c3aed] to-[#2563eb] text-white">
            <TrendingUp size={18} />
          </span>
        }
        title="+12.4% revenue"
        sub="vs last month"
      />
    </Fit>
  );
};

/** The SaaS landing page as a phone shows it, with the product right under the headline. */
const BusinessPhone = () => {
  const chart = chartPaths(REVENUE, 240, 70);
  return (
    <Phone>
      <div className="absolute inset-0 overflow-hidden bg-white text-[#0f172a]">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: 'linear-gradient(#e2e8f0 1px, transparent 1px), linear-gradient(90deg, #e2e8f0 1px, transparent 1px)',
            backgroundSize: '24px 24px',
            maskImage: 'radial-gradient(ellipse at 50% 0%, black 15%, transparent 60%)',
            WebkitMaskImage: 'radial-gradient(ellipse at 50% 0%, black 15%, transparent 60%)',
          }}
        />
        <div
          className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[360px] -translate-x-1/2 rounded-full"
          style={{ background: 'radial-gradient(closest-side, rgba(124,58,237,0.3), rgba(37,99,235,0.12), transparent)' }}
        />

        <div className="relative flex items-center justify-between px-6 pt-4 text-[11px] font-bold">
          <span>9:41</span>
          <span className="flex items-center gap-1" aria-hidden="true">
            <span className="h-2 w-3 rounded-[2px] bg-[#0f172a]" />
            <span className="h-2 w-5 rounded-[3px] border border-[#0f172a]/80" />
          </span>
        </div>

        <div className="relative flex items-center justify-between px-5 pt-5">
          <span className="flex items-center gap-2 text-[15px] font-extrabold tracking-tight">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[#7c3aed] to-[#2563eb] text-white">
              <Layers size={14} />
            </span>
            Flowdesk
          </span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#e2e8f0] bg-white">
            <Menu size={14} />
          </span>
        </div>

        <div className="relative px-5 pt-6 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e2e8f0] bg-white/80 py-1 pl-1 pr-2.5 text-[10px] font-semibold text-[#475569]">
            <span className="rounded-full bg-[#7c3aed] px-1.5 py-0.5 text-[9px] font-bold text-white">New</span>
            AI invoices are here <ArrowRight size={10} />
          </span>
          <p className="mt-3 text-[29px] font-extrabold leading-[1.05] tracking-[-0.035em]">
            Run your business from{' '}
            <span className="bg-gradient-to-r from-[#7c3aed] to-[#2563eb] bg-clip-text text-transparent">one dashboard.</span>
          </p>
          <p className="mt-2.5 text-[12px] leading-relaxed text-[#64748b]">Orders, invoices, customers and payments in one place.</p>
          <span className="mt-4 block rounded-full bg-gradient-to-r from-[#7c3aed] to-[#2563eb] py-3 text-[13px] font-bold text-white shadow-[0_8px_20px_-8px_rgba(124,58,237,0.8)]">
            Start free trial
          </span>
        </div>

        <div className="relative mx-4 mt-5 rounded-2xl border border-[#e2e8f0] bg-[#f8fafc] p-2.5 shadow-[0_-10px_30px_-18px_rgba(15,23,42,0.35)]">
          <div className="grid grid-cols-2 gap-2">
            {KPIS.slice(0, 2).map((k) => (
              <div key={k.label} className="rounded-xl border border-[#e2e8f0] bg-white p-2.5">
                <span className="block text-[10px] font-semibold text-[#64748b]">{k.label}</span>
                <span className="block text-[17px] font-extrabold tracking-tight">{k.value}</span>
                <span className="flex items-center gap-0.5 text-[10px] font-bold text-[#16a34a]">
                  <TrendingUp size={10} /> {k.change}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-2 rounded-xl border border-[#e2e8f0] bg-white p-2.5">
            <span className="text-[11px] font-bold">Revenue · 12 months</span>
            <svg viewBox="0 0 240 74" className="mt-1 h-[64px] w-full overflow-visible" aria-hidden="true">
              <defs>
                <linearGradient id="rev-fill-phone" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#7c3aed" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d={chart.area} fill="url(#rev-fill-phone)" />
              <path d={chart.line} fill="none" stroke="#7c3aed" strokeWidth="2" />
              <circle cx={chart.last[0]} cy={chart.last[1]} r="3.5" fill="#fff" stroke="#7c3aed" strokeWidth="2" />
            </svg>
          </div>
          <div className="mt-2 rounded-xl border border-[#e2e8f0] bg-white px-2.5 py-1">
            {ORDERS.slice(0, 2).map((o) => (
              <div key={o.id} className="flex items-center gap-2 border-b border-[#f1f5f9] py-2 text-[11px] last:border-0">
                <span className="flex-1 font-semibold">{o.name}</span>
                <span className="font-bold">{o.amount}</span>
                <span
                  className={`w-[54px] rounded-full py-0.5 text-center text-[9px] font-bold ${
                    o.status === 'Paid' ? 'bg-[#dcfce7] text-[#15803d]' : 'bg-[#fef3c7] text-[#b45309]'
                  }`}
                >
                  {o.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Phone>
  );
};

/** Laptop-style preview on wide screens, phone-style on phones. */
const Business = () => (useWide() ? <BusinessDesktop /> : <BusinessPhone />);

const PREVIEWS: Record<string, () => JSX.Element> = {
  'wedding-websites': Wedding,
  'portfolio-websites': Portfolio,
  'business-websites': Business,
};

export const SitePreview = ({ slug }: { slug: string }) => {
  const Preview = PREVIEWS[slug];
  return Preview ? <Preview /> : null;
};
