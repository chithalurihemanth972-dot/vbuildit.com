import { Link } from 'react-router-dom';
import { CONFIG } from '../../config';
import { whatsappLink } from '../../lib/whatsapp';
import { Logo } from './Logo';

export const Footer = () => (
  <footer className="border-t border-line">
    <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
      <div>
        <Logo />
        <p className="mt-4 max-w-xs text-sm text-muted">
          Final-year software projects for engineering students, delivered in less than a week.
        </p>
      </div>

      <div>
        <h2 className="text-sm font-bold">Pages</h2>
        <ul className="mt-4 space-y-2.5 text-sm text-muted">
          <li><Link to="/projects" className="hover:text-ink">Projects</Link></li>
          <li><Link to="/quote" className="hover:text-ink">Get a quote</Link></li>
          <li><Link to="/testimonials" className="hover:text-ink">Reviews & FAQ</Link></li>
          <li><Link to="/contact" className="hover:text-ink">Contact</Link></li>
        </ul>
      </div>

      <div>
        <h2 className="text-sm font-bold">Talk to us</h2>
        <ul className="mt-4 space-y-2.5 text-sm text-muted">
          <li>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
              WhatsApp {CONFIG.phone}
            </a>
          </li>
          <li><a href={`mailto:${CONFIG.email}`} className="hover:text-ink">{CONFIG.email}</a></li>
        </ul>
      </div>
    </div>
    <p className="border-t border-line px-5 py-6 text-center text-xs text-muted">
      © {new Date().getFullYear()} {CONFIG.brandName}. All rights reserved.
    </p>
  </footer>
);
