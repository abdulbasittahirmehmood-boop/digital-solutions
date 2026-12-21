import { useState, type FormEvent } from 'react';
import { Check, CheckCircle2, Copy, Mail, MessageCircle, Send, Clock } from 'lucide-react';
import type { ContactDetails } from '../types';
import {
  buildGmailComposeHref,
  buildMailtoHref,
  buildWhatsAppHref,
  copyTextSafely,
} from '../components/ContactQuickModal';
import { SplitHeading } from '../components/SplitHeading';
import { Reveal } from '../components/Reveal';

interface ContactPageProps {
  contact: ContactDetails;
  onOpenWhatsApp: () => void;
  onOpenEmail: () => void;
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactPage({ contact, onOpenWhatsApp, onOpenEmail }: ContactPageProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedInquiry, setCopiedInquiry] = useState(false);

  const validate = (values: FormState): FormErrors => {
    const next: FormErrors = {};
    if (!values.name.trim()) next.name = 'Please enter your name.';
    if (!values.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!EMAIL_REGEX.test(values.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!values.subject.trim()) next.subject = 'Please add a subject.';
    if (!values.message.trim() || values.message.trim().length < 10) {
      next.message = 'Please enter a message of at least 10 characters.';
    }
    return next;
  };

  const formattedMessage = `Hello Digital Solutions,\nName: ${form.name.trim()}\nEmail: ${form.email.trim()}\nSubject: ${form.subject.trim()}\nMessage: ${form.message.trim()}`;
  const inquiryWhatsAppUrl = buildWhatsAppHref(contact.whatsappHref, formattedMessage);
  const inquiryGmailUrl = buildGmailComposeHref(
    contact.email,
    form.subject.trim(),
    `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
  );
  const inquiryMailtoUrl = buildMailtoHref(
    contact.email,
    form.subject.trim(),
    `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
  );

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    window.open(inquiryWhatsAppUrl, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  const handleCopyInquiry = async () => {
    const ok = await copyTextSafely(formattedMessage);
    if (!ok) return;
    setCopiedInquiry(true);
    window.setTimeout(() => setCopiedInquiry(false), 2000);
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleResetForm = () => {
    setForm({ name: '', email: '', subject: '', message: '' });
    setErrors({});
    setSubmitted(false);
    setCopiedInquiry(false);
  };

  return (
    <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
      <Reveal>
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-taupe">Get in Touch</p>
          <SplitHeading
            as="h1"
            immediate
            text="Contact Digital Solutions"
            className="mt-2 text-4xl font-bold tracking-tight text-espresso sm:text-5xl"
          />
          <p className="mt-4 text-base leading-relaxed text-taupe sm:text-lg">
            Have a question about a digital download, collaboration, or general inquiry? Send a message using the form below or reach out directly via WhatsApp or email.
          </p>
        </div>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Contact Form */}
        <Reveal className="lg:col-span-7">
          <div className="rounded-3xl border border-divider bg-cream-soft p-6 sm:p-8">
            {submitted ? (
              <div className="flex flex-col items-start py-4" role="status">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-peach text-espresso border border-espresso/15">
                  <CheckCircle2 className="h-6 w-6" strokeWidth={1.9} aria-hidden="true" />
                </span>
                <h2 className="mt-5 font-display text-2xl font-bold text-espresso">
                  Inquiry opened in WhatsApp
                </h2>
                <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-taupe sm:text-[15px]">
                  Thank you, <strong className="font-semibold text-espresso">{form.name}</strong>. Your formatted message has been prepared for WhatsApp. If the new tab was blocked by your browser, use the buttons below.
                </p>

                <div className="mt-5 w-full rounded-2xl border border-divider bg-cream p-4">
                  <p className="whitespace-pre-line text-xs leading-relaxed text-espresso/85 sm:text-sm">
                    {formattedMessage}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={inquiryWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-peach px-5 py-2.5 text-sm font-semibold text-espresso border border-espresso/15 transition-all active:scale-[0.98] hover:bg-peach-hover whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.9} aria-hidden="true" />
                    <span>Open WhatsApp Chat</span>
                  </a>

                  <a
                    href={inquiryGmailUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-espresso/25 bg-cream px-5 py-2.5 text-sm font-semibold text-espresso transition-all active:scale-[0.98] hover:border-espresso hover:bg-peach/45 whitespace-nowrap"
                  >
                    <Mail className="h-4 w-4 shrink-0" strokeWidth={1.9} aria-hidden="true" />
                    <span>Send via Gmail Instead</span>
                  </a>

                  <a
                    href={inquiryMailtoUrl}
                    className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-divider bg-cream px-4 py-2.5 text-sm font-semibold text-espresso transition-all active:scale-[0.98] hover:border-espresso/30 hover:bg-peach/45 whitespace-nowrap"
                  >
                    <span>Default Mail App</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyInquiry}
                    className={`inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all active:scale-[0.98] cursor-pointer whitespace-nowrap ${
                      copiedInquiry
                        ? 'border-espresso/30 bg-espresso text-cream'
                        : 'border-divider bg-cream text-taupe hover:border-espresso/30 hover:bg-peach/45 hover:text-espresso'
                    }`}
                  >
                    {copiedInquiry ? (
                      <>
                        <Check className="h-4 w-4 shrink-0" strokeWidth={2.2} aria-hidden="true" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
                        <span>Copy Message</span>
                      </>
                    )}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleResetForm}
                  className="mt-5 inline-flex min-h-[44px] items-center text-sm font-semibold text-espresso underline underline-offset-4 decoration-espresso/30 transition-colors hover:decoration-espresso cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-semibold text-espresso"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.name)}
                      className="mt-2 h-11 w-full rounded-xl border border-divider bg-cream px-4 text-base sm:text-sm text-espresso placeholder:text-taupe/65 focus:border-espresso focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs font-medium text-espresso" role="alert">
                        Error: {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-semibold text-espresso"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className="mt-2 h-11 w-full rounded-xl border border-divider bg-cream px-4 text-base sm:text-sm text-espresso placeholder:text-taupe/65 focus:border-espresso focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs font-medium text-espresso" role="alert">
                        Error: {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-sm font-semibold text-espresso"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => handleChange('subject', e.target.value)}
                    placeholder="What is this regarding?"
                    aria-invalid={Boolean(errors.subject)}
                    className="mt-2 h-11 w-full rounded-xl border border-divider bg-cream px-4 text-base sm:text-sm text-espresso placeholder:text-taupe/65 focus:border-espresso focus:outline-none"
                  />
                  {errors.subject && (
                    <p className="mt-1.5 text-xs font-medium text-espresso" role="alert">
                      Error: {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-semibold text-espresso"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    placeholder="Write your question or project details here..."
                    aria-invalid={Boolean(errors.message)}
                    className="mt-2 w-full rounded-xl border border-divider bg-cream p-4 text-base sm:text-sm text-espresso placeholder:text-taupe/65 focus:border-espresso focus:outline-none resize-y"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs font-medium text-espresso" role="alert">
                      Error: {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-peach px-8 py-3 text-sm font-semibold text-espresso border border-espresso/15 transition-all duration-200 active:scale-[0.98] hover:bg-peach-hover hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
                >
                  <Send className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </Reveal>

        {/* Direct Contact Cards */}
        <Reveal delay={0.08} className="lg:col-span-5">
          <div className="flex flex-col gap-5">
            {/* WhatsApp Card */}
            <div className="rounded-3xl border border-divider bg-cream-soft p-6 sm:p-7">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-peach text-espresso border border-espresso/10">
                <MessageCircle className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
              </span>
              <h2 className="mt-4 font-display text-xl font-semibold text-espresso">
                WhatsApp
              </h2>
              <p className="mt-1.5 font-display text-lg font-bold text-espresso tabular-nums">
                {contact.whatsappDisplay}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-taupe">
                Send a direct message for quick questions about products or downloads.
              </p>
              <button
                type="button"
                onClick={onOpenWhatsApp}
                className="mt-5 inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-peach px-5 py-2.5 text-sm font-semibold text-espresso border border-espresso/15 transition-all active:scale-[0.98] hover:bg-peach-hover whitespace-nowrap cursor-pointer"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </button>
            </div>

            {/* Email Card */}
            <div className="rounded-3xl border border-divider bg-cream-soft p-6 sm:p-7">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-peach text-espresso border border-espresso/10">
                <Mail className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
              </span>
              <h2 className="mt-4 font-display text-xl font-semibold text-espresso">
                Email
              </h2>
              <button
                type="button"
                onClick={onOpenEmail}
                className="mt-1.5 block text-left text-sm font-semibold text-espresso underline underline-offset-4 decoration-espresso/30 transition-colors hover:decoration-espresso break-all cursor-pointer"
              >
                {contact.email}
              </button>
              <p className="mt-2 text-sm leading-relaxed text-taupe">
                Best for detailed inquiries, product feedback, or collaboration notes.
              </p>
              <button
                type="button"
                onClick={onOpenEmail}
                className="mt-5 inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-espresso/20 bg-cream px-5 py-2.5 text-sm font-semibold text-espresso transition-all active:scale-[0.98] hover:border-espresso/40 hover:bg-peach whitespace-nowrap cursor-pointer"
              >
                <Mail className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
                <span>Send Email</span>
              </button>
            </div>

            {/* Response Time Note */}
            <div className="rounded-3xl border border-divider bg-cream p-6">
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-taupe" strokeWidth={1.8} aria-hidden="true" />
                <div>
                  <h3 className="font-display text-sm font-semibold text-espresso">
                    Response Note
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-taupe">
                    Messages are reviewed personally and replied to as soon as availability allows. Exact response times may vary depending on message volume and time zone.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
