import { useEffect, useState } from 'react';
import type { FormEvent, ReactNode } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check, Download, Minus, Plus } from 'lucide-react';
import type { Service } from '../data/services';
import { SERVICE_PROMISES, SERVICES } from '../data/services';
import { Link } from 'react-router-dom';
import { serviceEnquiryMessage, whatsappLink } from '../lib/whatsapp';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { SitePreview } from '../components/services/SitePreview';

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] as const },
});

/** Every WhatsApp button on a service page opens the chat with that service's own message. */
const WaLink = ({ service, className, children }: { service: Service; className: string; children: ReactNode }) => (
  <a href={whatsappLink(service.whatsappMessage)} target="_blank" rel="noopener noreferrer" className={className}>
    {children}
  </a>
);

const Hero = ({ service }: { service: Service }) => {
  const last = service.headline.length - 1;
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-10 md:pt-16 lg:grid-cols-[1fr_1.15fr]">
        <div className="text-center lg:text-left">
          <motion.p {...rise(0)} className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-3.5 py-1.5 text-xs font-bold">
            <service.icon size={14} className="text-forest" /> {service.eyebrow}
          </motion.p>
          <motion.h1 {...rise(0.05)} className="display mt-6 text-[13vw] sm:text-7xl lg:text-[68px] xl:text-[80px]">
            {service.headline.map((line, i) => (
              <span key={line} className={`block ${i === last ? 'text-forest' : ''}`}>
                {line}
              </span>
            ))}
          </motion.h1>
          <motion.p {...rise(0.15)} className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-muted lg:mx-0">
            {service.intro}
          </motion.p>
          <motion.div {...rise(0.2)} className="mt-7 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <WaLink service={service} className="btn bg-wa text-white hover:brightness-95">
              <WhatsAppIcon size={18} /> Chat on WhatsApp
            </WaLink>
            <a href="#enquire" className="btn btn-outline">
              Get a free quote <ArrowRight size={16} />
            </a>
          </motion.div>
          <ul className="mt-7 flex flex-wrap justify-center gap-2 lg:justify-start" aria-label="Made for">
            {service.audience.map((a) => (
              <li key={a} className="rounded-full border border-ink/15 bg-white px-3.5 py-1.5 text-xs font-semibold">
                {a}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative flex justify-center py-6 xl:-mr-8">
          <p
            aria-hidden="true"
            className="display pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center text-[22vw] leading-none text-ink/[0.06] lg:text-[150px]"
          >
            {service.backdrop}
          </p>
          <motion.div {...rise(0.3)} className="relative z-10">
            <SitePreview slug={service.slug} />
          </motion.div>
        </div>
      </div>

      <div className="border-y border-line bg-white">
        <ul className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-3 px-5 py-5 text-sm font-semibold">
          {SERVICE_PROMISES.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-2">
              <Icon size={16} className="text-forest" /> {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

const Features = ({ service }: { service: Service }) => (
  <section className="px-5 py-20 md:py-28">
    <div className="mx-auto max-w-7xl">
      <h2 className="display text-5xl md:text-6xl">
        {service.featuresTitle.map((line, i) => (
          <span key={line} className={`block ${i === service.featuresTitle.length - 1 ? 'text-forest' : ''}`}>
            {line}
          </span>
        ))}
      </h2>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {service.features.map(({ icon: Icon, title, copy }) => (
          <article key={title} className="rounded-2xl border border-line bg-white p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-lime/50 text-forest">
              <Icon size={20} />
            </span>
            <h3 className="mt-5 font-bold">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{copy}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

const Steps = ({ service }: { service: Service }) => (
  <section className="px-5 pb-20 md:pb-28">
    <div className="mx-auto max-w-7xl rounded-[28px] bg-panel p-8 text-white md:p-12">
      <h2 className="display max-w-2xl text-5xl md:text-6xl">
        How it <span className="text-lime">works</span>
      </h2>
      <ol className="mt-12 grid gap-8 md:grid-cols-4 md:gap-6">
        {service.steps.map((s, i) => (
          <li key={s.when} className="border-t-2 border-lime pt-5">
            <span className="display text-5xl text-lime">{i + 1}</span>
            <p className="mt-3 text-sm leading-relaxed text-white/75">{s.what}</p>
          </li>
        ))}
      </ol>
      <WaLink service={service} className="btn btn-lime mt-12">
        <WhatsAppIcon size={18} /> Start on WhatsApp
      </WaLink>
    </div>
  </section>
);

/** This page's own QR code: scanning it opens WhatsApp with the page's message (npm run qr). */
const ServiceQr = ({ service }: { service: Service }) => (
  <div className="mt-10 flex max-w-md items-center gap-5 rounded-2xl border border-line bg-white p-4">
    <div className="relative h-32 w-32 shrink-0">
      <img
        src={`/qr/${service.slug}.svg`}
        alt={`QR code to chat with VBuildIt on WhatsApp about ${service.name.toLowerCase()}`}
        width={128}
        height={128}
        className="h-full w-full"
      />
      <span className="absolute left-1/2 top-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-xl bg-white">
        <WhatsAppIcon size={22} className="text-wa" />
      </span>
    </div>
    <div>
      <p className="font-bold">Scan to chat on WhatsApp</p>
      <p className="mt-1 text-sm text-muted">On a laptop? Scan with your phone. Share it or print it on your cards.</p>
      <a href={`/qr/${service.slug}.png`} download={`vbuildit-${service.slug}-qr.png`} className="btn btn-outline mt-3 h-9 px-4 text-xs">
        <Download size={14} /> Download QR
      </a>
    </div>
  </div>
);

const Enquire = ({ service }: { service: Service }) => {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [extra, setExtra] = useState<Record<string, string>>({});
  const [details, setDetails] = useState('');

  // a new service page starts with an empty form
  useEffect(() => {
    setExtra({});
    setDetails('');
  }, [service.slug]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const text = serviceEnquiryMessage(
      service.whatsappMessage,
      name.trim(),
      mobile.trim(),
      service.fields.map((f) => ({ label: f.label.replace(/\s*\(optional\)$/i, ''), value: extra[f.id] ?? '' })),
      details,
    );
    window.open(whatsappLink(text), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="enquire" className="scroll-mt-20 px-5 pb-20 md:pb-28">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_480px] lg:items-start">
        <div>
          <p className="inline-flex rounded-full bg-lime px-3.5 py-1.5 text-sm font-bold">Free quote</p>
          <h2 className="display mt-6 text-5xl md:text-7xl">{service.formTitle}</h2>
          <p className="mt-5 max-w-md text-lg text-muted">
            Fill this in and WhatsApp opens with everything typed for you. Tap send and we reply with the price and plan.
          </p>
          <ul className="mt-8 space-y-3">
            {['No calls, no follow-ups — just WhatsApp', 'A clear price before we start', 'Changes until you are happy'].map((t) => (
              <li key={t} className="flex items-center gap-3 font-semibold">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-lime">
                  <Check size={13} strokeWidth={3} />
                </span>
                {t}
              </li>
            ))}
          </ul>
          <ServiceQr service={service} />
        </div>

        <form onSubmit={submit} className="space-y-5 rounded-3xl border border-line bg-white p-6 shadow-[0_30px_60px_-40px_rgba(0,0,0,0.35)] md:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="s-name" className="field-label">Your name</label>
              <input id="s-name" required autoComplete="name" className="field" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div>
              <label htmlFor="s-mobile" className="field-label">Mobile number</label>
              <input
                id="s-mobile"
                required
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                pattern="[0-9+\s\-]{10,15}"
                className="field"
                placeholder="98765 43210"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
              />
            </div>
          </div>
          {service.fields.map((f) => (
            <div key={f.id}>
              <label htmlFor={`s-${f.id}`} className="field-label">{f.label}</label>
              <input
                id={`s-${f.id}`}
                type={f.type ?? 'text'}
                required={f.required}
                className="field"
                placeholder={f.placeholder}
                value={extra[f.id] ?? ''}
                onChange={(e) => setExtra((prev) => ({ ...prev, [f.id]: e.target.value }))}
              />
            </div>
          ))}
          <div>
            <label htmlFor="s-details" className="field-label">Anything else? (optional)</label>
            <textarea
              id="s-details"
              rows={3}
              className="field h-auto resize-none py-3"
              placeholder="Features you want, a site you like, your deadline…"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
            />
          </div>
          <button type="submit" className="btn btn-lime h-14 w-full text-base">
            <WhatsAppIcon size={20} /> Send on WhatsApp
          </button>
        </form>
      </div>
    </section>
  );
};

const Faq = ({ service }: { service: Service }) => {
  const [open, setOpen] = useState<number | null>(0);

  useEffect(() => setOpen(0), [service.slug]);

  return (
    <section className="px-5 pb-20 md:pb-28">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2 className="display text-5xl md:text-6xl">
            Questions,
            <br />
            answered.
          </h2>
          <p className="mt-4 text-muted">
            Still unsure?{' '}
            <WaLink service={service} className="font-bold text-ink underline underline-offset-4">
              Ask us on WhatsApp
            </WaLink>
            .
          </p>
        </div>
        <div className="divide-y divide-line rounded-2xl border border-line bg-white">
          {service.faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.question}>
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`sfaq-${i}`}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left font-bold md:p-6"
                  >
                    {f.question}
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${isOpen ? 'bg-lime' : 'bg-paper'}`}>
                      {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                    </span>
                  </button>
                </h3>
                <p id={`sfaq-${i}`} hidden={!isOpen} className="px-5 pb-6 text-sm leading-relaxed text-muted md:px-6">
                  {f.answer}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const OtherServices = ({ service }: { service: Service }) => (
  <section className="px-5 pb-20 md:pb-28">
    <div className="mx-auto max-w-7xl">
      <h2 className="text-sm font-bold uppercase tracking-wider text-muted">We also build</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {SERVICES.filter((s) => s.slug !== service.slug).map((s) => (
          <Link key={s.slug} to={`/${s.slug}`} className="group flex items-center gap-4 rounded-2xl border border-line bg-white p-5 transition-colors hover:border-ink/30">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-lime/50 text-forest">
              <s.icon size={20} />
            </span>
            <span className="flex-1 font-bold">{s.name}</span>
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </Link>
        ))}
        <Link to="/projects" className="group flex items-center gap-4 rounded-2xl border border-line bg-white p-5 transition-colors hover:border-ink/30">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal text-lime display text-lg">P</span>
          <span className="flex-1 font-bold">Final-year projects</span>
          <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  </section>
);

const FinalCta = ({ service }: { service: Service }) => (
  <section className="px-5 pb-20 md:pb-28">
    <div className="mx-auto grid max-w-7xl gap-8 rounded-[28px] bg-lime p-8 md:p-14 lg:grid-cols-[1.4fr_1fr] lg:items-end">
      <div>
        <h2 className="display text-5xl md:text-7xl">
          {service.ctaTitle.map((line) => (
            <span key={line} className="block">{line}</span>
          ))}
        </h2>
        <p className="mt-4 max-w-md text-ink/75">The quote is free. Message us on WhatsApp and we reply with a clear price.</p>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
        <WaLink service={service} className="btn btn-ink">
          <WhatsAppIcon size={18} className="text-wa" /> Chat on WhatsApp
        </WaLink>
        <a href="#enquire" className="btn btn-white">
          Get a free quote <ArrowRight size={16} />
        </a>
      </div>
    </div>
  </section>
);

export const ServicePage = ({ service }: { service: Service }) => {
  // each service page gets its own tab title and description for sharing and search
  useEffect(() => {
    const prevTitle = document.title;
    const meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const prevDesc = meta?.content;
    document.title = service.pageTitle;
    if (meta) meta.content = service.metaDescription;
    return () => {
      document.title = prevTitle;
      if (meta && prevDesc !== undefined) meta.content = prevDesc;
    };
  }, [service]);

  return (
    <>
      <Hero service={service} />
      <Features service={service} />
      <Steps service={service} />
      <Enquire service={service} />
      <Faq service={service} />
      <OtherServices service={service} />
      <FinalCta service={service} />
    </>
  );
};
