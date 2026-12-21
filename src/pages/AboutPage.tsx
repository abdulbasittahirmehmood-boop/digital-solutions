import { ArrowRight } from 'lucide-react';
import type { PageId } from '../types';
import { SplitHeading } from '../components/SplitHeading';
import { Reveal } from '../components/Reveal';

interface AboutPageProps {
  onNavigate: (page: PageId) => void;
}

const OFFERINGS = [
  {
    index: '01',
    title: 'Practical Digital Products',
    description:
      'Focused downloadable resources built to solve concrete problems without unnecessary complexity or bloated files.',
  },
  {
    index: '02',
    title: 'Creative Showcase & Work',
    description:
      'A curated gallery documenting visual concepts, product previews, and creative experiments in one clear space.',
  },
  {
    index: '03',
    title: 'Straightforward Digital Delivery',
    description:
      'Every product purchase routes cleanly through Gumroad so customers receive immediate, dependable file access.',
  },
];

const VALUES = [
  {
    title: 'Clarity Over Clutter',
    description:
      'Good digital work removes friction. We favor direct communication, clean layouts, and files that are easy to understand at first glance.',
  },
  {
    title: 'Usefulness First',
    description:
      'Every release is guided by our tagline—Ideas Made Useful. Aesthetic care matters, but practical utility leads every decision.',
  },
  {
    title: 'Honest Presentation',
    description:
      'No exaggerated promises, fabricated reviews, or fake urgency. We let the work itself explain what is included and who it serves.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10 lg:py-20">
      {/* Intro */}
      <Reveal>
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-taupe">About the Brand</p>
          <SplitHeading
            as="h1"
            immediate
            text="Ideas Made Useful."
            className="mt-2 text-4xl font-bold tracking-tight text-espresso sm:text-5xl"
          />
          <p className="mt-5 text-base leading-relaxed text-taupe sm:text-lg">
            Digital Solutions is a digital storefront and creative studio offering practical Excel templates, business trackers, and digital tools designed for everyday efficiency. Everything is clearly structured, straightforward to use, and delivered instantly through Gumroad.
          </p>
        </div>
      </Reveal>

      {/* Mission & Vision */}
      <section className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
        <Reveal>
          <div className="h-full rounded-3xl border border-divider bg-cream-soft p-8 sm:p-10">
            <p className="text-sm font-medium text-taupe">Mission</p>
            <h2 className="mt-2 font-display text-2xl font-bold text-espresso sm:text-3xl">
              Turn thoughtful ideas into ready-to-use digital tools.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-taupe">
              Our goal is to deliver clean, structured resources that help individuals and creators spend less time setting things up and more time focusing on meaningful work.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="h-full rounded-3xl border border-espresso/15 bg-peach/70 p-8 sm:p-10">
            <p className="text-sm font-medium text-espresso/75">Vision</p>
            <h2 className="mt-2 font-display text-2xl font-bold text-espresso sm:text-3xl">
              A calm, dependable home for practical digital craft.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-espresso-soft">
              We aim to grow a focused library of products and portfolio showcases shaped by feedback, steady refinement, and lasting everyday relevance.
            </p>
          </div>
        </Reveal>
      </section>

      {/* What Digital Solutions Offers */}
      <section className="mt-20 border-t border-divider pt-16">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-taupe">What We Offer</p>
            <SplitHeading
              as="h2"
              text="Focused Digital Essentials"
              className="mt-2 text-3xl font-bold tracking-tight text-espresso sm:text-4xl"
            />
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {OFFERINGS.map((item, idx) => (
            <Reveal key={item.index} delay={idx * 0.06}>
              <div className="flex h-full flex-col rounded-3xl border border-divider bg-cream-soft p-7">
                <span className="font-display text-sm font-semibold text-taupe tabular-nums">
                  {item.index}.
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold text-espresso">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-taupe">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Brand Values */}
      <section className="mt-20 border-t border-divider pt-16">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-taupe">Guiding Principles</p>
            <SplitHeading
              as="h2"
              text="Brand Values"
              className="mt-2 text-3xl font-bold tracking-tight text-espresso sm:text-4xl"
            />
          </div>
        </Reveal>

        <div className="mt-10 divide-y divide-divider border-y border-divider">
          {VALUES.map((value, idx) => (
            <Reveal key={value.title} delay={idx * 0.05}>
              <div className="grid grid-cols-1 gap-3 py-7 md:grid-cols-12 md:gap-8">
                <h3 className="font-display text-xl font-semibold text-espresso md:col-span-4">
                  {value.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-taupe md:col-span-8">
                  {value.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="mt-20">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 rounded-[32px] border border-divider bg-cream-soft px-7 py-10 sm:px-12 sm:py-12 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl font-bold tracking-tight text-espresso sm:text-3xl">
                Have a question or want to discuss a project?
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-taupe sm:text-[15px]">
                Reach out directly via WhatsApp, email, or the contact form.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-peach px-7 py-3 text-sm font-semibold text-espresso border border-espresso/15 transition-colors hover:bg-peach-hover cursor-pointer whitespace-nowrap"
              >
                <span>Get in Touch</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('shop')}
                className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-espresso/20 bg-cream px-7 py-3 text-sm font-semibold text-espresso transition-colors hover:bg-peach/45 cursor-pointer whitespace-nowrap"
              >
                Explore Shop
              </button>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
