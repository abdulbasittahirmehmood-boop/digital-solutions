import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail, MessageCircle, PenLine, X } from 'lucide-react';
import type { ContactDetails } from '../types';
import { EASE_LUXURY } from './Reveal';

export type ContactModalMode = 'whatsapp' | 'email' | null;

interface ContactQuickModalProps {
  mode: ContactModalMode;
  contact: ContactDetails;
  onClose: () => void;
}

const WHATSAPP_OPTIONS = [
  {
    id: 'wa-product',
    title: 'Product Inquiry',
    message:
      'Hi Digital Solutions! I have a question about one of your Excel templates before purchasing.',
  },
  {
    id: 'wa-custom',
    title: 'Custom Project / Template',
    message:
      'Hi Digital Solutions! I would like to request a custom Excel template or digital solution for my business.',
  },
  {
    id: 'wa-support',
    title: 'General Support',
    message:
      'Hi Digital Solutions! I need quick assistance regarding a digital product.',
  },
];

const EMAIL_OPTIONS = [
  {
    id: 'em-product',
    title: 'Product Question',
    subject: 'Product Inquiry — Digital Solutions',
    body: 'Hello Digital Solutions,\n\nI am interested in your digital templates and would like to ask a quick question before ordering:\n\n[Write your question here]\n\nThanks!',
    preview:
      'I am interested in your digital templates and would like to ask a quick question before ordering...',
  },
  {
    id: 'em-custom',
    title: 'Custom Work Request',
    subject: 'Custom Solution Request — Digital Solutions',
    body: 'Hello Digital Solutions,\n\nI would like to discuss creating a custom Excel template or digital tool for my needs. Here are a few details:\n\n[Describe your requirements]\n\nBest regards,',
    preview:
      'I would like to discuss creating a custom Excel template or digital tool for my needs...',
  },
  {
    id: 'em-support',
    title: 'Download & Support',
    subject: 'Support Request — Digital Solutions',
    body: 'Hello Digital Solutions,\n\nI need assistance with a digital product download. Here are the details:\n\n[Describe your issue]\n\nThank you!',
    preview:
      'I need assistance with a digital product download. Here are the details...',
  },
];

export function buildWhatsAppHref(baseHref: string, message?: string): string {
  const cleanBase = baseHref.split('?')[0];
  if (!message) return cleanBase;
  return `${cleanBase}?text=${encodeURIComponent(message)}`;
}

export function buildGmailComposeHref(email: string, subject?: string, body?: string): string {
  const params = new URLSearchParams();
  params.set('view', 'cm');
  params.set('fs', '1');
  params.set('to', email.trim());
  if (subject) params.set('su', subject);
  if (body) params.set('body', body);
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export function buildMailtoHref(email: string, subject?: string, body?: string): string {
  const cleanEmail = email.trim();
  if (!subject && !body) return `mailto:${cleanEmail}`;
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const query = params.toString().replace(/\+/g, '%20');
  return `mailto:${cleanEmail}?${query}`;
}

export async function copyTextSafely(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below for restricted iframes
    }
  }
  if (typeof document === 'undefined') return false;
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export function ContactQuickModal({ mode, contact, onClose }: ContactQuickModalProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    if (!mode) {
      setCopiedId(null);
      return;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mode, onClose]);

  const handleCopy = async (id: string, text: string) => {
    const ok = await copyTextSafely(text);
    if (!ok) return;
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 2000);
  };

  const handleOpenWhatsApp = (message?: string) => {
    const url = buildWhatsAppHref(contact.whatsappHref, message);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const isWhatsApp = mode === 'whatsapp';

  return (
    <AnimatePresence>
      {mode && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/60 p-3 sm:p-6 md:bg-espresso/55 md:backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-quick-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.28, ease: EASE_LUXURY }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[85vh] w-[92vw] max-w-lg overflow-y-auto rounded-3xl border border-divider bg-cream p-5 shadow-2xl sm:p-7"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-divider pb-4">
              <div className="flex items-start gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-espresso/15 bg-peach text-espresso">
                  {isWhatsApp ? (
                    <MessageCircle className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
                  ) : (
                    <Mail className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
                  )}
                </span>
                <div>
                  <h2
                    id="contact-quick-modal-title"
                    className="font-display text-xl font-bold leading-tight text-espresso"
                  >
                    {isWhatsApp ? 'Message on WhatsApp' : 'Send an Email'}
                  </h2>
                  <p className="mt-1 text-xs font-medium text-taupe break-all">
                    {isWhatsApp ? contact.whatsappDisplay : contact.email}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close quick message selector"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-divider bg-cream-soft text-espresso transition-all active:scale-95 hover:bg-peach cursor-pointer"
              >
                <X className="h-5 w-5" strokeWidth={1.8} />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-taupe">
              {isWhatsApp
                ? 'Tap a ready-made message to open WhatsApp, or copy it directly:'
                : 'Choose a template to open in Gmail, your default mail app, or copy:'}
            </p>

            {/* Options */}
            <div className="mt-4 flex flex-col gap-3">
              {isWhatsApp
                ? WHATSAPP_OPTIONS.map((option) => {
                    const isCopied = copiedId === option.id;
                    return (
                      <div
                        key={option.id}
                        className="group flex items-start gap-2.5 rounded-2xl border border-divider bg-cream-soft p-3.5 transition-all duration-200 hover:border-espresso/30 hover:bg-peach/35 sm:p-4"
                      >
                        <button
                          type="button"
                          onClick={() => handleOpenWhatsApp(option.message)}
                          className="flex min-h-[44px] flex-1 flex-col text-left cursor-pointer"
                        >
                          <div className="flex items-center gap-1.5">
                            <span className="font-display text-base font-semibold text-espresso">
                              {option.title}
                            </span>
                            <ArrowUpRight
                              className="h-4 w-4 shrink-0 text-taupe transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-espresso"
                              strokeWidth={1.9}
                              aria-hidden="true"
                            />
                          </div>
                          <p className="mt-1.5 text-sm leading-relaxed text-taupe">
                            &ldquo;{option.message}&rdquo;
                          </p>
                        </button>

                        <div className="relative shrink-0">
                          <button
                            type="button"
                            onClick={() => handleCopy(option.id, option.message)}
                            aria-label={isCopied ? 'Copied!' : `Copy ${option.title} message`}
                            title={isCopied ? 'Copied!' : 'Copy message'}
                            className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-all active:scale-95 cursor-pointer ${
                              isCopied
                                ? 'border-espresso/30 bg-peach text-espresso'
                                : 'border-divider bg-cream text-taupe hover:border-espresso/30 hover:bg-peach/60 hover:text-espresso'
                            }`}
                          >
                            {isCopied ? (
                              <Check className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
                            ) : (
                              <Copy className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                            )}
                          </button>
                          {isCopied && (
                            <span
                              role="status"
                              className="pointer-events-none absolute -top-8 right-0 rounded-lg border border-espresso/15 bg-espresso px-2 py-0.5 text-[11px] font-semibold text-cream shadow-md whitespace-nowrap"
                            >
                              Copied!
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })
                : EMAIL_OPTIONS.map((option) => {
                    const isCopied = copiedId === option.id;
                    const copyPayload = `To: ${contact.email}\nSubject: ${option.subject}\n\n${option.body}`;
                    const gmailUrl = buildGmailComposeHref(
                      contact.email,
                      option.subject,
                      option.body
                    );
                    const mailtoUrl = buildMailtoHref(
                      contact.email,
                      option.subject,
                      option.body
                    );

                    return (
                      <div
                        key={option.id}
                        className="rounded-2xl border border-divider bg-cream-soft p-4 transition-all duration-200 hover:border-espresso/25"
                      >
                        <h3 className="font-display text-base font-semibold text-espresso">
                          {option.title}
                        </h3>
                        <p className="mt-1 text-xs font-medium text-espresso/80">
                          Subject: {option.subject}
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-taupe">
                          {option.preview}
                        </p>

                        <div className="mt-3.5 flex flex-wrap items-center gap-2">
                          <a
                            href={gmailUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-espresso/15 bg-peach px-4 py-2 text-xs font-semibold text-espresso transition-all active:scale-[0.98] hover:bg-peach-hover whitespace-nowrap"
                          >
                            <Mail className="h-3.5 w-3.5 shrink-0" strokeWidth={1.9} aria-hidden="true" />
                            <span>Open in Gmail</span>
                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" strokeWidth={1.9} aria-hidden="true" />
                          </a>

                          <a
                            href={mailtoUrl}
                            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-espresso/20 bg-cream px-3.5 py-2 text-xs font-semibold text-espresso transition-all active:scale-[0.98] hover:border-espresso/40 hover:bg-peach/45 whitespace-nowrap"
                          >
                            <span>Default Mail App</span>
                          </a>

                          <button
                            type="button"
                            onClick={() => handleCopy(option.id, copyPayload)}
                            className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all active:scale-[0.98] cursor-pointer whitespace-nowrap ${
                              isCopied
                                ? 'border-espresso/30 bg-espresso text-cream'
                                : 'border-divider bg-cream text-taupe hover:border-espresso/30 hover:bg-peach/45 hover:text-espresso'
                            }`}
                          >
                            {isCopied ? (
                              <>
                                <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={2.2} aria-hidden="true" />
                                <span>Copied!</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5 shrink-0" strokeWidth={1.8} aria-hidden="true" />
                                <span>Copy Email &amp; Text</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    );
                  })}

              {/* 4th Blank / Custom Option */}
              {isWhatsApp ? (
                <button
                  type="button"
                  onClick={() => handleOpenWhatsApp()}
                  className="mt-1 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-espresso/25 bg-cream px-5 py-3 text-sm font-semibold text-espresso transition-all duration-200 active:scale-[0.98] hover:border-espresso hover:bg-peach cursor-pointer"
                >
                  <PenLine className="h-4 w-4 shrink-0" strokeWidth={1.9} aria-hidden="true" />
                  <span>Write Custom Message</span>
                </button>
              ) : (
                <div className="mt-1 flex flex-wrap gap-2">
                  <a
                    href={buildGmailComposeHref(contact.email)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl border border-espresso/25 bg-cream px-4 py-2.5 text-sm font-semibold text-espresso transition-all duration-200 active:scale-[0.98] hover:border-espresso hover:bg-peach whitespace-nowrap"
                  >
                    <PenLine className="h-4 w-4 shrink-0" strokeWidth={1.9} aria-hidden="true" />
                    <span>Blank Email (Gmail)</span>
                  </a>
                  <a
                    href={buildMailtoHref(contact.email)}
                    className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-divider bg-cream-soft px-4 py-2.5 text-sm font-semibold text-espresso transition-all active:scale-[0.98] hover:border-espresso/30 hover:bg-peach/45 whitespace-nowrap"
                  >
                    <span>Mail App</span>
                  </a>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
