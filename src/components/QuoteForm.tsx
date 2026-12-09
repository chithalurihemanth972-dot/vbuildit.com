import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { CONFIG } from '../config';
import { quoteMessage, whatsappLink, type QuoteRequest } from '../lib/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

const BRANCHES = ['CSE', 'ECE', 'EEE', 'IT', 'Mech', 'Civil', 'AI&DS', 'Other'];

const EMPTY: QuoteRequest = { name: '', mobile: '', college: '', branch: '', projectName: '', projectDetails: '' };

/** Collects the student's and project's details, then opens WhatsApp with a ready-to-send quote request. */
export const QuoteForm = () => {
  const [form, setForm] = useState<QuoteRequest>(EMPTY);

  const set =
    (key: keyof QuoteRequest) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm({ ...form, [key]: e.target.value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(whatsappLink(quoteMessage(form)), '_blank', 'noopener,noreferrer');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-7">
      <fieldset className="space-y-4">
        <legend className="mb-4 text-sm font-bold text-forest">About you</legend>

        <div className="grid gap-4 sm:grid-cols-2">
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
        </div>

        <div className="grid gap-4 sm:grid-cols-[1fr_150px]">
          <div>
            <label htmlFor="q-college" className="field-label">College name</label>
            <input id="q-college" required className="field" placeholder="College / university" value={form.college} onChange={set('college')} />
          </div>
          <div>
            <label htmlFor="q-branch" className="field-label">Branch</label>
            <div className="relative">
              <select id="q-branch" required className="field appearance-none pr-10" value={form.branch} onChange={set('branch')}>
                <option value="" disabled>Select</option>
                {BRANCHES.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
              <ChevronDown size={18} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted" />
            </div>
          </div>
        </div>
      </fieldset>

      {/* divider sits on a wrapper: a fieldset's own border gets drawn through its legend */}
      <div className="border-t border-line pt-6">
        <fieldset className="space-y-4">
          <legend className="mb-4 text-sm font-bold text-forest">Your project</legend>

          <div>
            <label htmlFor="q-project" className="field-label">Project name</label>
            <input
              id="q-project"
              required
              className="field"
              placeholder="e.g. Face recognition attendance system"
              value={form.projectName}
              onChange={set('projectName')}
            />
          </div>

          <div>
            <label htmlFor="q-details" className="field-label">
              Project details <span className="font-normal text-muted">(optional)</span>
            </label>
            <textarea
              id="q-details"
              rows={4}
              className="field h-auto resize-none py-3 leading-relaxed"
              placeholder="Features you need, technology you prefer, review date or anything your guide asked for"
              value={form.projectDetails}
              onChange={set('projectDetails')}
            />
          </div>
        </fieldset>
      </div>

      <div>
        <button type="submit" className="btn btn-lime h-14 w-full text-base">
          <WhatsAppIcon size={20} /> Get quote on WhatsApp
        </button>
        <p className="mt-3 text-center text-xs text-muted">
          WhatsApp opens with these details filled in. Tap send and we reply from <span className="whitespace-nowrap">{CONFIG.phone}</span>.
        </p>
      </div>
    </form>
  );
};
