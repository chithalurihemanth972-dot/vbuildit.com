import { CONFIG } from '../config';

export const DEFAULT_WHATSAPP_MESSAGE =
  'Hi VBuildIt team, I have a query. I need a project — can you help me?';

/** wa.me link that opens a WhatsApp chat with VBuildIt, message pre-filled. */
export const whatsappLink = (message: string = DEFAULT_WHATSAPP_MESSAGE) =>
  `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(message)}`;

export type QuoteRequest = {
  name: string;
  mobile: string;
  college: string;
  branch: string;
  projectName: string;
  projectDetails: string;
};

/** Quotation request the student sends us on WhatsApp. */
export const quoteMessage = (q: QuoteRequest) =>
  [
    'Hi VBuildIt team, I want a quotation for a project.',
    '',
    `*Name:* ${q.name}`,
    `*Mobile:* ${q.mobile}`,
    `*College:* ${q.college}`,
    `*Branch:* ${q.branch}`,
    '',
    `*Project name:* ${q.projectName}`,
    `*Project details:* ${q.projectDetails.trim() || 'Will share on chat'}`,
  ].join('\n');

/** Message for a student asking about one specific project from the list. */
export const projectInterestMessage = (title: string) =>
  `Hi VBuildIt team, I'm interested in the project "${title}". Can you share the price and details?`;

/** Enquiry from a service page form (wedding, portfolio, business website). */
export const serviceEnquiryMessage = (
  intro: string,
  name: string,
  mobile: string,
  extra: { label: string; value: string }[],
  details: string,
) =>
  [
    intro,
    '',
    `*Name:* ${name}`,
    `*Mobile:* ${mobile}`,
    ...extra.filter((e) => e.value.trim()).map((e) => `*${e.label}:* ${e.value.trim()}`),
    '',
    `*Details:* ${details.trim() || 'Will share on chat'}`,
  ].join('\n');
