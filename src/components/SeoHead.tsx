import { useEffect } from 'react';
import type { FaqItem, PageId, StoreProduct } from '../types';

interface SeoHeadProps {
  currentPage: PageId;
  activeProduct: StoreProduct | null;
  faqItems: FaqItem[];
}

const DEFAULT_TITLE =
  'Digital Solutions — Practical Digital Tools & Excel Templates | Ideas Made Useful.';
const DEFAULT_DESCRIPTION =
  'Explore practical digital tools, automated Excel templates, and creative digital solutions designed to simplify everyday business and work. Instant digital downloads.';

function parseNumericPrice(priceStr: string): string | null {
  const cleaned = priceStr.replace(/,/g, '').match(/\d+(\.\d+)?/);
  return cleaned ? cleaned[0] : null;
}

function setMetaContent(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attribute, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertJsonLd(id: string, data: Record<string, unknown> | null) {
  const existing = document.getElementById(id);
  if (!data) {
    if (existing) existing.remove();
    return;
  }
  const script = (existing as HTMLScriptElement | null) ?? document.createElement('script');
  script.id = id;
  script.type = 'application/ld+json';
  script.textContent = JSON.stringify(data);
  if (!existing) {
    document.head.appendChild(script);
  }
}

export function SeoHead({ currentPage, activeProduct, faqItems }: SeoHeadProps) {
  useEffect(() => {
    let title = DEFAULT_TITLE;
    let description = DEFAULT_DESCRIPTION;

    switch (currentPage) {
      case 'shop':
        title = 'Shop Digital Tools & Excel Templates | Digital Solutions';
        description =
          'Browse practical digital tools and automated Excel templates built for everyday work and delivered instantly via Gumroad.';
        break;
      case 'product':
        if (activeProduct) {
          title = `${activeProduct.title} | Digital Solutions`;
          description = activeProduct.shortDescription || DEFAULT_DESCRIPTION;
        } else {
          title = 'Product Details | Digital Solutions';
        }
        break;
      case 'gallery':
        title = 'Creative Gallery & Product Previews | Digital Solutions';
        description =
          'Explore product previews and creative digital portfolio work crafted by Digital Solutions.';
        break;
      case 'about':
        title = 'About Digital Solutions — Ideas Made Useful.';
        description =
          'Learn how Digital Solutions builds practical, straightforward digital tools and Excel templates for everyday efficiency.';
        break;
      case 'faq':
        title = 'Frequently Asked Questions | Digital Solutions';
        description =
          'Direct answers about instant digital downloads, Gumroad checkout, file formats, and support at Digital Solutions.';
        break;
      case 'contact':
        title = 'Contact Digital Solutions — WhatsApp & Email';
        description =
          'Get in touch with Digital Solutions via email or WhatsApp for questions about digital tools, templates, or downloads.';
        break;
      default:
        title = DEFAULT_TITLE;
        description = DEFAULT_DESCRIPTION;
        break;
    }

    document.title = title;
    setMetaContent('meta[name="description"]', 'name', 'description', description);
    setMetaContent('meta[property="og:title"]', 'property', 'og:title', title);
    setMetaContent('meta[property="og:description"]', 'property', 'og:description', description);
    setMetaContent('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMetaContent('meta[name="twitter:description"]', 'name', 'twitter:description', description);

    if (typeof window !== 'undefined') {
      const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
      setMetaContent('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
      let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', canonicalUrl);
    }
  }, [currentPage, activeProduct]);

  useEffect(() => {
    const shouldShowFaqSchema = currentPage === 'faq' || currentPage === 'home';
    if (!shouldShowFaqSchema || faqItems.length === 0) {
      upsertJsonLd('jsonld-faq', null);
      return;
    }

    const visibleFaqs = currentPage === 'home' ? faqItems.slice(0, 3) : faqItems;
    upsertJsonLd('jsonld-faq', {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: visibleFaqs.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    });
  }, [currentPage, faqItems]);

  useEffect(() => {
    if (currentPage !== 'product' || !activeProduct) {
      upsertJsonLd('jsonld-product', null);
      return;
    }

    const numericPrice = parseNumericPrice(activeProduct.price);
    const primaryImage = activeProduct.images[0] ?? activeProduct.imageUrl;
    const validGumroadUrl =
      activeProduct.gumroadLink && activeProduct.gumroadLink !== '#'
        ? activeProduct.gumroadLink
        : undefined;

    const productSchema: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: activeProduct.title,
      description: activeProduct.shortDescription || activeProduct.fullDescription,
      category: activeProduct.category,
      brand: {
        '@type': 'Brand',
        name: 'Digital Solutions',
      },
    };

    if (primaryImage) {
      productSchema.image = activeProduct.images.length > 0 ? activeProduct.images : primaryImage;
    }

    if (numericPrice !== null) {
      productSchema.offers = {
        '@type': 'Offer',
        price: numericPrice,
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        ...(validGumroadUrl ? { url: validGumroadUrl } : {}),
      };
    } else if (validGumroadUrl) {
      productSchema.offers = {
        '@type': 'Offer',
        availability: 'https://schema.org/InStock',
        url: validGumroadUrl,
      };
    }

    upsertJsonLd('jsonld-product', productSchema);
  }, [currentPage, activeProduct]);

  return null;
}
