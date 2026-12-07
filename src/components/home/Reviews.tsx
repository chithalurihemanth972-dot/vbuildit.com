import { useState } from 'react';
import { Minus, Plus, Star } from 'lucide-react';
import { FAQS, TESTIMONIALS } from '../../data/testimonials';
import { whatsappLink } from '../../lib/whatsapp';

export const Reviews = () => (
  <section className="px-5 pb-20 md:pb-28">
    <div className="mx-auto max-w-7xl">
      <h2 className="display text-5xl md:text-6xl">What students say</h2>
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {TESTIMONIALS.map((t) => (
          <figure key={t.name} className="flex flex-col rounded-2xl border border-line bg-white p-7 md:p-8">
            <div className="flex gap-0.5 text-forest" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }, (_, i) => (
                <Star key={i} size={16} fill="currentColor" strokeWidth={0} />
              ))}
            </div>
            <blockquote className="mt-4 flex-1 text-lg leading-relaxed">“{t.text}”</blockquote>
            <figcaption className="mt-6 flex items-center gap-3 border-t border-line pt-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-teal text-sm font-bold text-white" aria-hidden="true">
                {t.name.split(' ').map((w) => w[0]).join('')}
              </span>
              <span>
                <span className="block text-sm font-bold">{t.name}</span>
                <span className="block text-xs text-muted">{t.college}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);

export const Faq = () => {
  const [open, setOpen] = useState<number | null>(0);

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
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="font-bold text-ink underline underline-offset-4">
              Ask us on WhatsApp
            </a>
            .
          </p>
        </div>

        <div className="divide-y divide-line rounded-2xl border border-line bg-white">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.question}>
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left font-bold md:p-6"
                  >
                    {f.question}
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${isOpen ? 'bg-lime' : 'bg-paper'}`}>
                      {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                    </span>
                  </button>
                </h3>
                <p id={`faq-${i}`} hidden={!isOpen} className="px-5 pb-6 text-sm leading-relaxed text-muted md:px-6">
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
