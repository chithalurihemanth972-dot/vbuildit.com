import {
  Briefcase,
  CalendarHeart,
  Camera,
  Clock,
  Download,
  FileText,
  Globe,
  Heart,
  Images,
  Languages,
  LayoutGrid,
  MapPin,
  MessageCircle,
  Search,
  Smartphone,
  Sparkles,
  Store,
  Timer,
  User,
  Video,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
// shared with scripts/generate-qr.mjs, so every QR code opens the same message as the page's buttons
import WHATSAPP from './service-whatsapp.json';

/** One extra input in a service page's enquiry form, sent as a line of the WhatsApp message. */
export type ServiceField = {
  id: string;
  label: string;
  placeholder: string;
  type?: 'text' | 'date';
  required?: boolean;
};

export type Service = {
  slug: string;
  /** short name for menus and cards */
  name: string;
  icon: LucideIcon;
  pageTitle: string;
  metaDescription: string;
  eyebrow: string;
  /** hero headline, one entry per line; the last line is highlighted */
  headline: string[];
  intro: string;
  /** who the page is for, shown as chips under the hero */
  audience: string[];
  /** giant word behind the preview */
  backdrop: string;
  /** message every WhatsApp button on this page opens with */
  whatsappMessage: string;
  featuresTitle: string[];
  features: { icon: LucideIcon; title: string; copy: string }[];
  steps: { when: string; what: string }[];
  faqs: { question: string; answer: string }[];
  formTitle: string;
  fields: ServiceField[];
  ctaTitle: string[];
};

export const SERVICES: Service[] = [
  {
    slug: 'wedding-websites',
    name: 'Wedding websites',
    icon: Heart,
    pageTitle: 'Wedding websites | VBuildIt',
    metaDescription:
      'VBuildIt designs wedding websites with your story, photos, event schedule and venue maps — one link to share with every guest on WhatsApp.',
    eyebrow: 'For couples & families',
    headline: ['Your wedding,', 'one beautiful', 'link.'],
    intro:
      'Your story, photos, every event and the venue map on one website. Share a single link with all your guests on WhatsApp — no more forwarding ten invitation images.',
    audience: ['Couples', 'Families', 'Engagements', 'Receptions'],
    backdrop: 'Forever',
    whatsappMessage: WHATSAPP['wedding-websites'],
    featuresTitle: ['Everything', 'your guests', 'need to know.'],
    features: [
      { icon: Heart, title: 'Your love story', copy: 'How you met, the proposal and the families, told with your own photos.' },
      { icon: CalendarHeart, title: 'All the events', copy: 'Haldi, mehendi, sangeet, wedding and reception with date, time and dress code.' },
      { icon: MapPin, title: 'Venue & directions', copy: 'Google Maps for every venue, so guests reach on time without calling you.' },
      { icon: MessageCircle, title: 'RSVP on WhatsApp', copy: 'Guests confirm with one tap and the reply comes straight to your WhatsApp.' },
      { icon: Images, title: 'Photo gallery', copy: 'Pre-wedding shoot and engagement photos, and wedding photos added later.' },
      { icon: Video, title: 'Live stream & countdown', copy: 'A countdown to the big day and a live stream link for family far away.' },
      { icon: Languages, title: 'Your language', copy: 'Telugu, Hindi, English or a mix — written the way your family speaks.' },
      { icon: Smartphone, title: 'Made for phones', copy: 'Most guests open it from WhatsApp on a phone, so it is designed for phones first.' },
    ],
    steps: [
      { when: 'Step 1', what: 'Message us on WhatsApp with your names, wedding date and the events.' },
      { when: 'Step 2', what: 'Send your photos and story. We agree on the design and price.' },
      { when: 'Step 3', what: 'We share a first version. You ask for changes until it feels right.' },
      { when: 'Step 4', what: 'It goes live with your link, ready to share with every guest.' },
    ],
    faqs: [
      { question: 'Can I get our names in the website link?', answer: 'Yes. We can set up a custom link like yournames.com or use a free link — tell us what you prefer and we will share the options and cost.' },
      { question: 'Can we change details after it goes live?', answer: 'Yes. If a timing or venue changes, message us on WhatsApp and we update it.' },
      { question: 'Do you design the invitation card too?', answer: 'The website can carry your invitation design. Send us your card and we match the colours and style.' },
      { question: 'How do I get the price?', answer: 'Tap any WhatsApp button on this page. Tell us the events and features you want and we reply with a clear price.' },
    ],
    formTitle: 'Plan your wedding website',
    fields: [
      { id: 'couple', label: 'Couple names', placeholder: 'e.g. Ravi & Priya', required: true },
      { id: 'date', label: 'Wedding date', placeholder: '', type: 'date' },
    ],
    ctaTitle: ['Share your big day', 'in one link.'],
  },
  {
    slug: 'portfolio-websites',
    name: 'Portfolio websites',
    icon: User,
    pageTitle: 'Portfolio websites | VBuildIt',
    metaDescription:
      'VBuildIt develops personal portfolio websites for students, developers, designers and creators — your work, resume and contact on one link.',
    eyebrow: 'For students, freelancers & creators',
    headline: ['Your work,', 'online,', 'done right.'],
    intro:
      'A personal website that shows your projects, skills and resume in one place. Put the link on your resume, LinkedIn and Instagram, and let your work speak first.',
    audience: ['Students', 'Developers', 'Designers', 'Photographers', 'Freelancers'],
    backdrop: 'Portfolio',
    whatsappMessage: WHATSAPP['portfolio-websites'],
    featuresTitle: ['Stand out', 'before the', 'interview.'],
    features: [
      { icon: LayoutGrid, title: 'Project showcase', copy: 'Each project with screenshots, what you built, the tech and live or GitHub links.' },
      { icon: Download, title: 'Resume download', copy: 'Recruiters view or download your latest resume in one click.' },
      { icon: User, title: 'About & skills', copy: 'A short, sharp introduction and the skills you want to be hired for.' },
      { icon: MessageCircle, title: 'Contact that works', copy: 'Messages reach you on WhatsApp or email, plus your LinkedIn and GitHub.' },
      { icon: Globe, title: 'Your own name.com', copy: 'A custom domain with your name looks far better than a free link.' },
      { icon: Search, title: 'Found on Google', copy: 'Set up so a search for your name can lead people to your site.' },
      { icon: Camera, title: 'Gallery for creatives', copy: 'Photographers and designers get a clean gallery that puts the work first.' },
      { icon: Smartphone, title: 'Fast on every screen', copy: 'Loads quickly on phones and laptops, the way recruiters actually open it.' },
    ],
    steps: [
      { when: 'Step 1', what: 'Message us on WhatsApp with what you do and who you want to impress.' },
      { when: 'Step 2', what: 'Send your resume, projects and photos. We agree on the design and price.' },
      { when: 'Step 3', what: 'We share a first version. You ask for changes until you love it.' },
      { when: 'Step 4', what: 'It goes live on your link, ready for your resume and LinkedIn.' },
    ],
    faqs: [
      { question: 'I am a student with few projects. Is a portfolio still useful?', answer: 'Yes. Even two or three well-presented projects, your skills and a clean resume make a strong first impression with recruiters.' },
      { question: 'Can I update it myself later?', answer: 'We can set it up so adding a new project is simple, or you can message us and we update it for you.' },
      { question: 'Do you help with the content?', answer: 'Yes. We help you write your introduction and project descriptions in clear, simple words.' },
      { question: 'How do I get the price?', answer: 'Tap any WhatsApp button on this page. Tell us what you do and what you need, and we reply with a clear price.' },
    ],
    formTitle: 'Plan your portfolio',
    fields: [
      { id: 'profession', label: 'What do you do?', placeholder: 'e.g. Final-year CSE student, UI designer', required: true },
      { id: 'links', label: 'LinkedIn / GitHub / Instagram (optional)', placeholder: 'Paste any links' },
    ],
    ctaTitle: ['Let your work', 'speak first.'],
  },
  {
    slug: 'business-websites',
    name: 'Business websites',
    icon: Store,
    pageTitle: 'Business websites | VBuildIt',
    metaDescription:
      'VBuildIt develops websites for startups, SaaS products and growing businesses — modern landing pages, dashboards-style design, and WhatsApp enquiries.',
    eyebrow: 'For startups, SaaS & growing businesses',
    headline: ['Put your', 'business', 'online.'],
    intro:
      'A modern, SaaS-style website that makes your business look like a brand people trust. Clear offer, sharp design, and enquiries straight to your WhatsApp.',
    audience: ['Startups', 'SaaS products', 'Agencies', 'Clinics', 'Restaurants', 'Shops'],
    backdrop: 'Business',
    whatsappMessage: WHATSAPP['business-websites'],
    featuresTitle: ['More customers', 'from your', 'website.'],
    features: [
      { icon: Briefcase, title: 'Services & prices', copy: 'Your products, services or menu laid out clearly, with prices if you want them.' },
      { icon: MessageCircle, title: 'WhatsApp enquiries', copy: 'Customers message you or place an order on WhatsApp with one tap.' },
      { icon: MapPin, title: 'Location & timings', copy: 'Google Maps, opening hours and phone number, so customers walk in.' },
      { icon: Search, title: 'Found on Google', copy: 'Basic search setup so people near you can find your business.' },
      { icon: Images, title: 'Gallery & reviews', copy: 'Photos of your shop, work or food, and what your customers say.' },
      { icon: Globe, title: 'Domain & hosting', copy: 'We set up yourbusiness.com and hosting, so you do not deal with the technical side.' },
      { icon: FileText, title: 'Enquiry forms', copy: 'Booking, appointment or quote forms that send the details straight to you.' },
      { icon: Timer, title: 'Easy updates', copy: 'New offer or price change? Message us and we update the site.' },
    ],
    steps: [
      { when: 'Step 1', what: 'Message us on WhatsApp with your business name and what you sell.' },
      { when: 'Step 2', what: 'Share your logo, photos and services. We agree on the pages and price.' },
      { when: 'Step 3', what: 'We share a first version. You ask for changes until it is right.' },
      { when: 'Step 4', what: 'It goes live on your domain, ready to share with customers.' },
    ],
    faqs: [
      { question: 'I do not have a logo or photos. Can you still build it?', answer: 'Yes. Tell us about your business and we suggest a simple look. Photos from your phone work fine to start.' },
      { question: 'Can customers order or book from the website?', answer: 'Yes. The simplest way is WhatsApp ordering or booking. If you need online payments, tell us and we will plan it with you.' },
      { question: 'Who handles the domain and hosting?', answer: 'We do. We set up the domain and hosting and explain the yearly renewal cost upfront.' },
      { question: 'How do I get the price?', answer: 'Tap any WhatsApp button on this page. Tell us about your business and the pages you need, and we reply with a clear price.' },
    ],
    formTitle: 'Plan your business website',
    fields: [
      { id: 'business', label: 'Business name', placeholder: 'e.g. Flowdesk', required: true },
      { id: 'type', label: 'Type of business & city', placeholder: 'e.g. Billing software, Hyderabad', required: true },
    ],
    ctaTitle: ['Your customers', 'are searching.'],
  },
];

export const findService = (pathname: string) => SERVICES.find((s) => pathname === `/${s.slug}`);

/** Icons for the small "made for" trust line, kept here so pages share them. */
export const SERVICE_PROMISES: { icon: LucideIcon; label: string }[] = [
  { icon: Sparkles, label: 'Custom design' },
  { icon: Smartphone, label: 'Mobile-first' },
  { icon: Clock, label: 'Quick replies on WhatsApp' },
];
