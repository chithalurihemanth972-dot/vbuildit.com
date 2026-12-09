import React, { useState } from 'react';
import { Mail } from 'lucide-react';
import { CONFIG } from '../config';
import { whatsappLink } from '../lib/whatsapp';
import { WhatsAppIcon } from '../components/WhatsAppIcon';

export const ContactPage = () => {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi VBuildIt team, I have a query.\n\n*Name:* ${name}\n\n${message}`;
    window.open(whatsappLink(text), '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="px-5 py-12 md:py-20">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_440px] lg:items-start">
        <div>
          <h1 className="display text-6xl md:text-8xl">
            Talk to
            <br />
            us.
          </h1>
          <p className="mt-5 max-w-md text-lg text-muted">Questions about a project, price or deadline? WhatsApp is the fastest way to reach us.</p>

          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-line bg-white p-5 transition-colors hover:border-ink/30"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-wa text-white">
                <WhatsAppIcon size={22} />
              </span>
              <span className="mt-4 block font-bold">WhatsApp</span>
              <span className="block text-sm text-muted">{CONFIG.phone}</span>
            </a>
            <a href={`mailto:${CONFIG.email}`} className="rounded-2xl border border-line bg-white p-5 transition-colors hover:border-ink/30">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-lime text-ink">
                <Mail size={20} />
              </span>
              <span className="mt-4 block font-bold">Email</span>
              <span className="block text-sm text-muted">{CONFIG.email}</span>
            </a>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 rounded-3xl border border-line bg-white p-6 shadow-[0_30px_60px_-40px_rgba(0,0,0,0.35)] md:p-8">
          <div>
            <label htmlFor="c-name" className="field-label">Your name</label>
            <input id="c-name" required autoComplete="name" className="field" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div>
            <label htmlFor="c-msg" className="field-label">Your question</label>
            <textarea
              id="c-msg"
              required
              rows={5}
              className="field h-auto resize-none py-3"
              placeholder="Ask about a project, price or deadline"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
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
