import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { CONFIG } from '../config';
import { quoteMessage, whatsappLink, type QuoteRequest } from '../lib/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

const BRANCHES = ['CSE', 'ECE', 'EEE', 'IT', 'Mech', 'Civil', 'AI&DS', 'Other'];

/** Collects name, mobile, college and branch, then opens WhatsApp with a ready-to-send quote request. */
export const QuoteForm = () => {
  const [form, setForm] = useState<QuoteRequest>({ name: '', mobile: '', college: '', branch: '' });

  const set = (key: keyof QuoteRequest) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm({ ...form, [key]: e.target.value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(whatsappLink(quoteMessage(form)), '_blank', 'noopener,noreferrer');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="q-name" className="field-label">Full name</label>
        <input id="q-name" required autoComplete="name" className="field" placeholder="Your name" value={form.name} onChange={set('name')} />
      </div>

      <div>
        <label htmlFor="q-mobile" className="field-label">Mobile number</label>
        <input
          id="q-mobile"
          required
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          pattern="[0-9]{10}"
          title="Enter a 10-digit mobile number"
          className="field"
          placeholder="10-digit number"
          value={form.mobile}
          onChange={set('mobile')}
        />
      </div>

      <div>
        <label htmlFor="q-college" className="field-label">College name</label>
        <input id="q-college" required className="field" placeholder="College / university" value={form.college} onChange={set('college')} />
      </div>

      <div>
        <label htmlFor="q-branch" className="field-label">Branch</label>
        <div className="relative">
          <select id="q-branch" required className="field appearance-none pr-10" value={form.branch} onChange={set('branch')}>
            <option value="" disabled>Select your branch</option>
            {BRANCHES.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
          <ChevronDown size={18} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted" />
        </div>
      </div>

      <button type="submit" className="btn btn-lime h-14 w-full text-base">
        <WhatsAppIcon size={20} /> Get quote on WhatsApp
      </button>
      <p className="text-center text-xs text-muted">
        WhatsApp opens with these details filled in. Tap send and we reply from {CONFIG.phone}.
      </p>
    </form>
  );
};
