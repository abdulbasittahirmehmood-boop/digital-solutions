import { Mail, MessageCircle } from 'lucide-react';
import type { ContactDetails, PageId } from '../types';
import { BrandMark } from './BrandMark';

interface FooterProps {
  logoUrl: string;
  contact: ContactDetails;
  onNavigate: (page: PageId) => void;
  onOpenWhatsApp: () => void;
  onOpenEmail: () => void;
}

const FOOTER_LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'shop', label: 'Shop' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'about', label: 'About' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
];

export function Footer({
  logoUrl,
  contact,
  onNavigate,
  onOpenWhatsApp,
  onOpenEmail,
}: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-divider bg-cream-soft">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10 lg:py-16">
        <div className="grid grid-cols-1 gap-10 text-center md:grid-cols-12 md:gap-8 md:text-left">
          {/* Brand */}
          <div className="flex flex-col items-center md:col-span-5 md:items-start">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="group flex min-h-[44px] items-center justify-center md:justify-start cursor-pointer"
              aria-label="Go to Digital Solutions Home"
            >
              <BrandMark logoUrl={logoUrl} size="footer" />
            </button>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-taupe">
              Ideas Made Useful. Practical digital tools, automated Excel templates, and creative digital solutions for everyday work.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="flex flex-col items-center md:col-span-3 md:items-start">
            <h2 className="font-display text-sm font-semibold text-espresso">
              Quick Links
            </h2>
            <ul className="mt-4 grid grid-cols-3 gap-x-6 gap-y-2 sm:grid-cols-6 md:grid-cols-1 md:gap-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="inline-flex min-h-[44px] items-center text-sm text-taupe transition-colors hover:text-espresso active:text-espresso md:min-h-0 cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="flex flex-col items-center md:col-span-4 md:items-start">
            <h2 className="font-display text-sm font-semibold text-espresso">
              Direct Contact
            </h2>
            <div className="mt-4 flex w-full flex-col items-center gap-3 md:items-start">
              <button
                type="button"
                onClick={onOpenWhatsApp}
                className="inline-flex min-h-[46px] w-full max-w-xs sm:w-fit items-center justify-center gap-2.5 rounded-xl bg-peach px-5 py-2.5 text-sm font-semibold text-espresso border border-espresso/15 transition-all active:scale-[0.98] hover:bg-peach-hover whitespace-nowrap cursor-pointer"
              >
                <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.9} aria-hidden="true" />
                <span>WhatsApp: {contact.whatsappDisplay}</span>
              </button>
              <button
                type="button"
                onClick={onOpenEmail}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 text-sm text-taupe transition-colors hover:text-espresso break-all md:justify-start md:min-h-0 cursor-pointer"
              >
                <Mail className="h-4 w-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
                <span>{contact.email}</span>
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-2.5 border-t border-divider pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-taupe">
            &copy; {year} Digital Solutions. All rights reserved.
          </p>
          <p className="text-xs font-medium text-taupe">
            Ideas Made Useful.
          </p>
        </div>
      </div>
    </footer>
  );
}
