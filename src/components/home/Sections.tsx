import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, Code, GraduationCap, Laptop, Presentation, Star, Users } from 'lucide-react';
import type { ComponentType } from 'react';
import { CONFIG } from '../../config';
import { PROJECTS } from '../../data/projects';
import { whatsappLink } from '../../lib/whatsapp';
import { WhatsAppIcon } from '../WhatsAppIcon';
import { OwnIdeaCard, ProjectCard } from './ProjectCard';

const TECH = ['Python', 'React', 'Node.js', 'Java', 'Flutter', 'Django', 'TensorFlow', 'MongoDB'];

export const TechStrip = () => (
  <section aria-label="Technologies we build with" className="border-y border-line bg-white">
    <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-3 px-5 py-6 lg:justify-between">
      <p className="text-sm font-semibold text-muted">We build with</p>
      {TECH.map((t) => (
        <span key={t} className="text-lg font-extrabold tracking-tight text-ink/70">
          {t}
        </span>
      ))}
    </div>
  </section>
);

const STATS: { icon: ComponentType<{ size?: number }>; value: string; label: string }[] = [
  { icon: Users, value: CONFIG.stats.students, label: 'Students helped' },
  { icon: GraduationCap, value: CONFIG.stats.colleges, label: 'Colleges' },
  { icon: Star, value: `${CONFIG.stats.rating}/5`, label: 'Average rating' },
];

const FOLDER = ['Source code', 'Project report', 'PPT deck', 'Viva questions', 'Setup on your laptop'];

export const WhySection = () => (
  <section className="px-5 py-20 md:py-28">
    <div className="mx-auto grid max-w-7xl gap-10 rounded-[28px] bg-panel p-8 text-white md:p-12 lg:grid-cols-[1.15fr_0.9fr_0.75fr] lg:items-center">
      <div>
        <p className="flex items-center gap-2 text-sm font-semibold text-white/70">
          <span className="h-2 w-2 rounded-full bg-lime" /> Why students pick VBuildIt
        </p>
        <h2 className="display mt-5 text-6xl md:text-7xl">
          No stress
          <br />
          in your
          <br />
          <span className="text-lime">final year.</span>
        </h2>
        <p className="mt-5 max-w-sm text-white/70">
          You focus on exams and placements. We build the project, write the documents, and get you ready for the viva.
        </p>
        <Link to="/quote" className="btn btn-white mt-7">
          Get a free quote <ArrowRight size={16} />
        </Link>
      </div>

      <div className="relative mx-auto w-full max-w-xs">
        <div className="rounded-2xl bg-white p-5 text-ink">
          <p className="text-sm font-bold">Your delivery folder</p>
          <ul className="mt-4 space-y-2.5">
            {FOLDER.map((f) => (
              <li key={f} className="flex items-center gap-3 rounded-xl bg-paper px-3 py-2.5 text-sm font-semibold">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-lime">
                  <Check size={12} strokeWidth={3} />
                </span>
                {f}
              </li>
            ))}
          </ul>
        </div>
        <span className="absolute -right-3 -top-4 rotate-3 rounded-full bg-lime px-4 py-2 text-sm font-bold text-ink">
          Ready in &lt; 7 days
        </span>
      </div>

      <ul className="divide-y divide-white/10">
        {STATS.map(({ icon: Icon, value, label }) => (
          <li key={label} className="flex items-center gap-4 py-5 first:pt-0 last:pb-0">
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20">
              <Icon size={20} />
            </span>
            <span>
              <span className="block text-3xl font-extrabold">{value}</span>
              <span className="block text-sm text-white/60">{label}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

const FEATURES = [
  {
    icon: Code,
    title: 'Built for your college',
    copy: 'The project and documents follow your syllabus and your review format, not a copy-paste template.',
  },
  {
    icon: Presentation,
    title: 'Viva-ready documents',
    copy: 'Report, PPT and the questions examiners usually ask, explained in simple words.',
  },
  {
    icon: Laptop,
    title: 'Setup & demo support',
    copy: 'We help you run it on your own laptop and practise the demo before your review.',
  },
];

export const Features = () => (
  <section className="px-5 pb-20 md:pb-28">
    <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_2fr] lg:items-end">
      <div>
        <h2 className="display text-5xl md:text-6xl">
          Everything
          <br />
          you need to
          <br />
          <span className="text-forest">submit.</span>
        </h2>
        <p className="mt-4 max-w-xs text-muted">One team handles the build, the paperwork and your demo.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {FEATURES.map(({ icon: Icon, title, copy }) => (
          <Link
            key={title}
            to="/quote"
            className="group flex flex-col rounded-2xl border border-line bg-white p-6 transition-colors hover:border-ink/30"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-lime/50 text-forest">
              <Icon size={20} />
            </span>
            <h3 className="mt-5 text-lg font-bold">{title}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{copy}</p>
            <span className="mt-6 flex h-9 w-9 items-center justify-center self-end rounded-full border border-line transition-colors group-hover:bg-ink group-hover:text-white">
              <ArrowUpRight size={16} />
            </span>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

export const STEPS = [
  { when: 'Same day', what: 'Fill the quote form or message us on WhatsApp. We reply with a clear price.' },
  { when: 'Day 1', what: 'Confirm your project and features. You get updates directly on WhatsApp.' },
  { when: 'Day 2 – 5', what: 'We build it and share progress screenshots and demo videos.' },
  { when: 'Before day 7', what: 'You receive code, report, PPT, setup help and viva prep.' },
];

export const HowItWorks = () => (
  <section id="how" className="scroll-mt-20 border-y border-line bg-white px-5 py-20 md:py-28">
    <div className="mx-auto max-w-7xl">
      <h2 className="display max-w-3xl text-5xl md:text-6xl">What happens after you request?</h2>
      <ol className="mt-12 grid gap-8 md:grid-cols-4 md:gap-6">
        {STEPS.map((s, i) => (
          <li key={s.when} className="border-t-2 border-ink pt-5">
            <span className="display text-5xl text-forest">{i + 1}</span>
            <p className="mt-3 font-bold">{s.when}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.what}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export const ProjectsPreview = () => {
  const popular = PROJECTS.filter((p) => p.trending).slice(0, 5);
  return (
    <section className="px-5 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="display text-5xl md:text-6xl">Popular projects</h2>
          <Link to="/projects" className="btn btn-outline">
            See all {PROJECTS.length} projects <ArrowRight size={16} />
          </Link>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {popular.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
          <OwnIdeaCard />
        </div>
      </div>
    </section>
  );
};

export const FinalCta = () => (
  <section className="px-5 pb-20 md:pb-28">
    <div className="mx-auto grid max-w-7xl gap-8 rounded-[28px] bg-lime p-8 md:p-14 lg:grid-cols-[1.4fr_1fr] lg:items-end">
      <div>
        <h2 className="display text-5xl md:text-7xl">
          Lock your project
          <br />
          this week.
        </h2>
        <p className="mt-4 max-w-md text-ink/75">
          The quote is free. Tell us your college and branch and we will reply on WhatsApp with the price.
        </p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
        <Link to="/quote" className="btn btn-ink">
          Get a free quote <ArrowRight size={16} />
        </Link>
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-white">
          <WhatsAppIcon size={18} className="text-wa" /> Chat on WhatsApp
        </a>
      </div>
    </div>
  </section>
);
