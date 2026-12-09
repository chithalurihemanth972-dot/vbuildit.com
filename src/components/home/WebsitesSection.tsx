import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../../data/services';
import { whatsappLink } from '../../lib/whatsapp';
import { WhatsAppIcon } from '../WhatsAppIcon';

/** Home page entry to the wedding, portfolio and business website pages. */
export const WebsitesSection = () => (
  <section className="border-y border-line bg-white px-5 py-20 md:py-28">
    <div className="mx-auto max-w-7xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="display text-5xl md:text-6xl">
          We build
          <br />
          <span className="text-forest">websites too.</span>
        </h2>
        <p className="max-w-sm text-muted">Not a student project? We design websites for weddings, personal portfolios and local businesses.</p>
      </div>
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {SERVICES.map((s) => (
          <article key={s.slug} className="flex flex-col rounded-2xl border border-line bg-paper p-6">
            <Link to={`/${s.slug}`} className="group flex flex-1 flex-col">
              <span className="flex items-start justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-lime text-ink">
                  <s.icon size={22} />
                </span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-white transition-colors group-hover:bg-ink group-hover:text-white">
                  <ArrowUpRight size={16} />
                </span>
              </span>
              <h3 className="display mt-6 text-4xl">{s.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{s.intro}</p>
              <p className="mt-4 text-xs font-semibold text-forest">For {s.audience.slice(0, 3).join(', ').toLowerCase()}</p>
            </Link>
            <a
              href={whatsappLink(s.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 flex items-center justify-center gap-2 rounded-full border border-ink/15 bg-white py-2.5 text-sm font-bold transition-colors hover:border-ink hover:bg-ink hover:text-white"
            >
              <WhatsAppIcon size={16} /> Ask on WhatsApp
            </a>
          </article>
        ))}
      </div>
    </div>
  </section>
);
