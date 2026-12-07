import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Check, PackageCheck, Star } from 'lucide-react';
import { CONFIG } from '../../config';
import { PhoneMockup } from './PhoneMockup';

const DELIVERABLES = ['Source code', 'Project report', 'PPT', 'Viva prep'];

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export const Hero = () => (
  <section className="relative overflow-hidden">
    <div className="mx-auto max-w-7xl px-5 pt-10 md:pt-14">
      <div className="grid items-start gap-8 lg:grid-cols-[170px_1fr_270px]">
        <p className="hidden items-center gap-3 pt-4 text-sm font-semibold text-muted lg:flex">
          For final-year students <span className="h-px w-8 bg-ink/30" />
        </p>

        <p className="-mb-4 flex justify-center lg:hidden">
          <span className="rounded-full border border-ink/15 bg-white px-3.5 py-1.5 text-xs font-bold">For final-year students</span>
        </p>

        <motion.h1 {...rise(0)} className="display text-center text-[13.5vw] sm:text-7xl lg:text-[86px]">
          Your final-year
          <br />
          project, built
          <br />
          <span className="text-forest">in under a week.</span>
        </motion.h1>

        <motion.div {...rise(0.15)} className="mx-auto max-w-sm text-center lg:mx-0 lg:pt-4 lg:text-left">
          <p className="text-[15px] leading-relaxed text-muted">
            Share your name, college and branch. We send a clear price on WhatsApp, build your project, and hand it over
            ready to submit.
          </p>
          <Link to="/quote" className="btn btn-lime mt-5">
            Get a free quote <ArrowRight size={16} />
          </Link>
          <ul className="mt-4 flex justify-center gap-5 text-xs font-semibold text-muted lg:justify-start">
            <li className="flex items-center gap-1.5"><Check size={14} className="text-forest" /> Lowest price</li>
            <li className="flex items-center gap-1.5"><Check size={14} className="text-forest" /> Delivered in &lt; 7 days</li>
          </ul>
          <p className="mt-5 flex items-center justify-center gap-2 border-t border-line pt-4 text-sm lg:justify-start">
            <span className="flex text-forest" aria-hidden="true">
              {Array.from({ length: 5 }, (_, i) => (
                <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
              ))}
            </span>
            <span>
              <strong>{CONFIG.stats.rating}</strong> <span className="text-muted">from {CONFIG.stats.students} students</span>
            </span>
          </p>
        </motion.div>
      </div>

      <ul className="mt-8 flex flex-wrap justify-center gap-2 lg:justify-start" aria-label="Included with every project">
        {DELIVERABLES.map((d) => (
          <li key={d} className="rounded-full border border-ink/15 bg-white px-3.5 py-1.5 text-xs font-semibold">
            {d}
          </li>
        ))}
      </ul>
    </div>

    {/* Giant word behind the phone, like a stage backdrop */}
    <div className="relative mt-4 flex justify-center pb-14 pt-6 md:mt-0">
      <p
        aria-hidden="true"
        className="display pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center text-[24vw] leading-none text-ink xl:text-[330px]"
      >
        Projects
      </p>

      <motion.div {...rise(0.3)} className="relative z-10">
        <PhoneMockup />

        <div className="absolute -left-48 top-44 hidden items-center gap-2.5 rounded-2xl bg-white p-3 pr-4 shadow-[0_18px_40px_-20px_rgba(0,0,0,0.45)] sm:flex">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-lime text-ink">
            <PackageCheck size={18} />
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-bold">Project delivered</span>
            <span className="block text-xs text-muted">Day 6 of 7</span>
          </span>
        </div>

        <p className="absolute -right-36 top-6 hidden rotate-[-6deg] font-script text-3xl leading-none text-forest md:block">
          your idea,
          <br />
          our build
          <svg viewBox="0 0 80 50" className="mt-1 h-10 w-16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
            <path d="M70 4 C 60 30, 35 42, 8 40" />
            <path d="M18 32 L 8 40 L 19 47" />
          </svg>
        </p>
      </motion.div>

      <div className="absolute bottom-10 left-1/2 h-8 w-80 -translate-x-1/2 rounded-[50%] bg-ink/20 blur-xl" aria-hidden="true" />
    </div>
  </section>
);
