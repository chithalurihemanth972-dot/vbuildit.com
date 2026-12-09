import { QuoteForm } from '../components/QuoteForm';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { whatsappLink } from '../lib/whatsapp';

const NEXT = [
  'WhatsApp opens with your details and project filled in. Tap send.',
  'We check your project and reply with the price and plan.',
  'Confirm, and we deliver it in less than a week.',
];

export const QuotePage = () => (
  <section className="px-5 py-12 md:py-20">
    <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_520px] lg:items-start">
      <div>
        <p className="inline-flex rounded-full bg-lime px-3.5 py-1.5 text-sm font-bold">Free quote</p>
        <h1 className="display mt-6 text-6xl md:text-8xl">
          Want a
          <br />
          quotation?
        </h1>
        <p className="mt-5 max-w-md text-lg text-muted">Tell us about you and the project you need. No calls, no forms to chase — the price comes to you on WhatsApp.</p>

        <h2 className="mt-10 font-bold">What happens next</h2>
        <ol className="mt-4 space-y-4">
          {NEXT.map((n, i) => (
            <li key={n} className="flex gap-4">
              <span className="display flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink text-lg text-white">{i + 1}</span>
              <span className="pt-1.5 text-muted">{n}</span>
            </li>
          ))}
        </ol>

        <p className="mt-10 text-sm text-muted">
          Prefer to just chat?{' '}
          <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-bold text-ink underline underline-offset-4">
            <WhatsAppIcon size={14} className="text-wa" /> Message us on WhatsApp
          </a>
        </p>
      </div>

      <div className="rounded-3xl border border-line bg-white p-6 shadow-[0_30px_60px_-40px_rgba(0,0,0,0.35)] md:p-8">
        <QuoteForm />
      </div>
    </div>
  </section>
);
