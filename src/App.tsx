/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback, lazy, Suspense } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import type { ContactDetails, FaqItem, GalleryItem, PageId, StoreProduct } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { GalleryLightbox } from './components/GalleryCard';
import { ContactQuickModal, type ContactModalMode } from './components/ContactQuickModal';
import { LoadingState } from './components/LoadingState';
import { SeoHead } from './components/SeoHead';
import { EASE_LUXURY } from './components/Reveal';
import { HomePage } from './pages/HomePage';

const ShopPage = lazy(() => import('./pages/ShopPage').then((m) => ({ default: m.ShopPage })));
const ProductDetailsPage = lazy(() =>
  import('./pages/ProductDetailsPage').then((m) => ({ default: m.ProductDetailsPage }))
);
const GalleryPage = lazy(() =>
  import('./pages/GalleryPage').then((m) => ({ default: m.GalleryPage }))
);
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const FaqPage = lazy(() => import('./pages/FaqPage').then((m) => ({ default: m.FaqPage })));

// ============================================================================
// EASY CUSTOMIZATION CONSTANTS — Paste your image URLs & API URL below anytime
// ============================================================================
const BRAND_LOGO_URL = "/assets/logo-horizontal.webp";
const HERO_IMAGE_URL = "/assets/hero-mascot.webp";
const GOOGLE_SHEETS_API_URL =
  "https://script.google.com/macros/s/AKfycbwIaEx_FDCp3TxrDYFbnKAOJjbrqwpHjSPt_3poWH2ABPxqA-NKYdGwqXCz61aRXr8Mlg/exec";
const STORE_CACHE_KEY = 'ds_store_cache_v1';

interface StoreCachePayload {
  products: StoreProduct[];
  gallery: GalleryItem[];
}

function readStoreCache(): StoreCachePayload | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORE_CACHE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    const candidate = parsed as Partial<StoreCachePayload>;
    if (!Array.isArray(candidate.products) || !Array.isArray(candidate.gallery)) {
      return null;
    }
    return {
      products: candidate.products,
      gallery: candidate.gallery,
    };
  } catch {
    return null;
  }
}

function writeStoreCache(payload: StoreCachePayload): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORE_CACHE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota or private browsing errors
  }
}

// ============================================================================
// DIRECT CONTACT DETAILS
// ============================================================================
const CONTACT_INFO: ContactDetails = {
  whatsappDisplay: '0371 6809688',
  whatsappHref: 'https://wa.me/923716809688',
  email: 'abdulbasittahirmehmodd@gmail.com',
  emailHref: 'mailto:abdulbasittahirmehmodd@gmail.com',
};

// ============================================================================
// FREQUENTLY ASKED QUESTIONS (Synced with FAQPage JSON-LD for AEO)
// ============================================================================
const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Downloads & Access',
    question: 'How do I receive my digital product after purchase?',
    answer:
      'Purchases are processed securely through Gumroad. Immediately after checkout, Gumroad displays your download link and emails a receipt containing permanent access to your files.',
  },
  {
    id: 'faq-2',
    category: 'Downloads & Access',
    question: 'What file formats are included with Digital Solutions products?',
    answer:
      'Each product clearly lists its exact file format and delivery details on its Product Details page before purchase, such as automated Excel workbooks (.xlsx) or ready-to-use digital guides.',
  },
  {
    id: 'faq-3',
    category: 'Gumroad & Checkout',
    question: 'Why does the buy button open Gumroad?',
    answer:
      'Digital Solutions uses Gumroad to handle secure payment processing, order receipts, and instant digital delivery in one reliable checkout without requiring a separate account here.',
  },
  {
    id: 'faq-4',
    category: 'Gumroad & Checkout',
    question: 'Can I re-download my purchase again later?',
    answer:
      'Yes. Keep your Gumroad receipt email or create a free Gumroad account using the same email address to access your purchased downloads whenever you need them.',
  },
  {
    id: 'faq-5',
    category: 'Usage & Support',
    question: 'What should I do if I have trouble downloading a file?',
    answer:
      'Check your receipt email folder and browser download settings first. If the issue continues, reach out through the Contact page, email, or WhatsApp and we will help you resolve it.',
  },
  {
    id: 'faq-6',
    category: 'Usage & Support',
    question: 'Can I ask a question before buying a digital tool?',
    answer:
      'Yes. Send your question along with the product title through the Contact page form, WhatsApp (0371 6809688), or email (abdulbasittahirmehmodd@gmail.com) before completing checkout.',
  },
];

// ============================================================================
// GOOGLE SHEETS DATA MAPPING HELPERS
// ============================================================================
type SheetRow = Record<string, unknown>;

function readField(row: SheetRow, candidateKeys: string[]): string {
  for (const key of candidateKeys) {
    if (row[key] !== undefined && row[key] !== null) {
      const value = String(row[key]).trim();
      if (value) return value;
    }
  }
  const normalizedEntries = Object.entries(row).map(([k, v]) => [
    k.toLowerCase().replace(/[\s_-]+/g, ''),
    v,
  ] as const);
  for (const key of candidateKeys) {
    const target = key.toLowerCase().replace(/[\s_-]+/g, '');
    const hit = normalizedEntries.find(([nk]) => nk === target);
    if (hit && hit[1] !== undefined && hit[1] !== null) {
      const value = String(hit[1]).trim();
      if (value) return value;
    }
  }
  return '';
}

function splitPipeList(raw: unknown): string[] {
  if (Array.isArray(raw)) {
    return raw.map((item) => String(item).trim()).filter(Boolean);
  }
  if (raw === undefined || raw === null) return [];
  return String(raw)
    .split('|')
    .map((item) => item.trim())
    .filter(Boolean);
}

function toSafeUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('/')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.href;
    }
  } catch {
    return '';
  }
  return '';
}

function makeSlugId(prefix: string, title: string, index: number): string {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40);
  return slug ? `${prefix}-${slug}-${index + 1}` : `${prefix}-${index + 1}`;
}

function parseImageList(raw: string, maxCount = 3): string[] {
  if (!raw) return [];
  return raw
    .split('|')
    .map((entry) => toSafeUrl(entry))
    .filter(Boolean)
    .slice(0, maxCount);
}

function mapSheetProduct(row: SheetRow, index: number): StoreProduct | null {
  const title = readField(row, ['Title', 'Name', 'ProductTitle']);
  const category = readField(row, ['Category']);
  const shortDescription = readField(row, ['ShortDescription', 'Summary']);
  const fullDescription = readField(row, ['FullDescription', 'Description']);
  const price = readField(row, ['Price']);
  const rawImageField = readField(row, ['ImageURL', 'ImageUrl', 'Images', 'Image']);
  const images = parseImageList(rawImageField, 3);
  const imageUrl = images[0] ?? '';
  const gumroadLink = toSafeUrl(readField(row, ['GumroadLink', 'BuyLink', 'Link']));
  const format = readField(row, ['Format', 'DeliveryFormat']);

  // Skip completely blank rows
  if (!title && !shortDescription && !fullDescription && !price && images.length === 0) {
    return null;
  }

  const rawFeatures = row.Features ?? row.features;
  const rawIncluded = row.WhatsIncluded ?? row.whatsIncluded ?? row["What's Included"];

  const rawId = readField(row, ['ID', 'Id', 'id']);
  return {
    id: rawId || makeSlugId('product', title || 'item', index),
    title: title || 'Untitled Product',
    category: category || 'General',
    shortDescription: shortDescription || fullDescription || '',
    fullDescription: fullDescription || shortDescription || '',
    price: price || 'Price TBD',
    features: splitPipeList(rawFeatures),
    whatsIncluded: splitPipeList(rawIncluded),
    imageUrl,
    images,
    gumroadLink: gumroadLink || '#',
    format: format || undefined,
    isPlaceholder: false,
  };
}

function mapSheetGalleryItem(row: SheetRow, index: number): GalleryItem | null {
  const title = readField(row, ['Title', 'Name']);
  const category = readField(row, ['Category']);
  const details = readField(row, ['Details', 'Description']);
  const imageUrl = toSafeUrl(readField(row, ['ImageURL', 'ImageUrl', 'Image']));

  // Skip completely blank rows
  if (!title && !details && !imageUrl) {
    return null;
  }

  const rawId = readField(row, ['ID', 'Id', 'id']);
  return {
    id: rawId || makeSlugId('gallery', title || 'item', index),
    title: title || 'Untitled Showcase',
    category: category || 'Creative Portfolio',
    details: details || '',
    imageUrl,
    isPlaceholder: false,
  };
}

function getInitialRoute(): { page: PageId; productId: string | null } {
  if (typeof window === 'undefined') return { page: 'home', productId: null };
  const rawHash = window.location.hash.replace(/^#\/?/, '').trim();
  if (!rawHash || rawHash === 'home') return { page: 'home', productId: null };
  if (rawHash.startsWith('product/')) {
    const id = decodeURIComponent(rawHash.slice('product/'.length));
    return { page: 'product', productId: id || null };
  }
  const validPages: PageId[] = ['shop', 'gallery', 'about', 'contact', 'faq'];
  if (validPages.includes(rawHash as PageId)) {
    return { page: rawHash as PageId, productId: null };
  }
  return { page: 'home', productId: null };
}

export default function App() {
  const initialRoute = getInitialRoute();
  const [initialCache] = useState<StoreCachePayload | null>(() => readStoreCache());
  const [currentPage, setCurrentPage] = useState<PageId>(initialRoute.page);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(initialRoute.productId);
  const [shopInitialCategory, setShopInitialCategory] = useState<string>('All');
  const [activeLightboxItem, setActiveLightboxItem] = useState<GalleryItem | null>(null);
  const [contactModalMode, setContactModalMode] = useState<ContactModalMode>(null);

  const [storeProducts, setStoreProducts] = useState<StoreProduct[]>(() => initialCache?.products ?? []);
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>(() => initialCache?.gallery ?? []);
  const [isLoadingData, setIsLoadingData] = useState<boolean>(() => initialCache === null);

  useEffect(() => {
    const controller = new AbortController();
    const hasInitialCache = initialCache !== null;
    let cachedSignature = hasInitialCache ? JSON.stringify(initialCache) : '';

    async function loadSheetsData() {
      if (!hasInitialCache) {
        setIsLoadingData(true);
      }
      try {
        const response = await fetch(GOOGLE_SHEETS_API_URL, {
          signal: controller.signal,
          redirect: 'follow',
        });
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const payload: unknown = await response.json();
        const data = (payload && typeof payload === 'object' ? payload : {}) as {
          products?: unknown;
          gallery?: unknown;
        };

        const rawProducts = Array.isArray(data.products) ? [...data.products].reverse() : [];
        const rawGallery = Array.isArray(data.gallery) ? [...data.gallery].reverse() : [];

        const liveProducts = rawProducts
          .filter((row): row is SheetRow => Boolean(row) && typeof row === 'object')
          .map((row, index) => mapSheetProduct(row, index))
          .filter((item): item is StoreProduct => item !== null);

        const liveGallery = rawGallery
          .filter((row): row is SheetRow => Boolean(row) && typeof row === 'object')
          .map((row, index) => mapSheetGalleryItem(row, index))
          .filter((item): item is GalleryItem => item !== null);

        const freshPayload: StoreCachePayload = {
          products: liveProducts,
          gallery: liveGallery,
        };
        const freshSignature = JSON.stringify(freshPayload);

        if (freshSignature !== cachedSignature) {
          cachedSignature = freshSignature;
          setStoreProducts(liveProducts);
          setGalleryItems(liveGallery);
          writeStoreCache(freshPayload);
        }
      } catch (err) {
        if ((err as Error).name !== 'AbortError' && !hasInitialCache) {
          setStoreProducts([]);
          setGalleryItems([]);
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoadingData(false);
        }
      }
    }

    loadSheetsData();
    return () => controller.abort();
  }, [initialCache]);

  const selectedProduct =
    storeProducts.find((p) => p.id === selectedProductId) ?? storeProducts[0] ?? null;

  const navigate = useCallback((page: PageId, productId: string | null = null) => {
    setCurrentPage(page);
    setSelectedProductId(productId);
    if (page !== 'shop') {
      setShopInitialCategory('All');
    }
    const hashValue =
      page === 'product' && productId ? `#/product/${encodeURIComponent(productId)}` : `#/${page}`;
    if (window.location.hash !== hashValue) {
      window.history.pushState(null, '', hashValue);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleBrowseCategory = useCallback((category: string) => {
    setShopInitialCategory(category);
    setCurrentPage('shop');
    if (window.location.hash !== '#/shop') {
      window.history.pushState(null, '', '#/shop');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleViewProduct = useCallback(
    (product: StoreProduct) => {
      navigate('product', product.id);
    },
    [navigate]
  );

  useEffect(() => {
    const handleHashChange = () => {
      const next = getInitialRoute();
      setCurrentPage(next.page);
      setSelectedProductId(next.productId);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <SeoHead
        currentPage={currentPage}
        activeProduct={currentPage === 'product' && !isLoadingData ? selectedProduct : null}
        faqItems={FAQ_ITEMS}
      />
      <div className="flex min-h-screen flex-col bg-cream text-espresso font-body selection:bg-peach selection:text-espresso">
        <Navbar
          logoUrl={BRAND_LOGO_URL}
          currentPage={currentPage}
          onNavigate={(page) => navigate(page)}
        />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage === 'product' ? `product-${selectedProduct?.id ?? 'none'}` : currentPage}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: EASE_LUXURY }}
            >
              {currentPage === 'home' && (
                <HomePage
                  heroImageUrl={HERO_IMAGE_URL}
                  products={storeProducts}
                  galleryItems={galleryItems}
                  faqItems={FAQ_ITEMS}
                  isLoading={isLoadingData}
                  onNavigate={(page) => navigate(page)}
                  onBrowseCategory={handleBrowseCategory}
                  onViewProduct={handleViewProduct}
                  onSelectGalleryItem={setActiveLightboxItem}
                />
              )}

              <Suspense fallback={null}>
                {currentPage === 'shop' && (
                  <ShopPage
                    products={storeProducts}
                    isLoading={isLoadingData}
                    initialCategory={shopInitialCategory}
                    onViewProduct={handleViewProduct}
                  />
                )}

                {currentPage === 'product' && isLoadingData && (
                  <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
                    <LoadingState label="Loading product details..." cardCount={1} />
                  </div>
                )}

                {currentPage === 'product' && !isLoadingData && selectedProduct && (
                  <ProductDetailsPage
                    product={selectedProduct}
                    allProducts={storeProducts}
                    onBackToShop={() => navigate('shop')}
                    onViewProduct={handleViewProduct}
                  />
                )}

                {currentPage === 'product' && !isLoadingData && !selectedProduct && (
                  <ShopPage
                    products={storeProducts}
                    isLoading={false}
                    initialCategory="All"
                    onViewProduct={handleViewProduct}
                  />
                )}

                {currentPage === 'gallery' && (
                  <GalleryPage
                    items={galleryItems}
                    isLoading={isLoadingData}
                    onSelectItem={setActiveLightboxItem}
                  />
                )}

                {currentPage === 'about' && (
                  <AboutPage onNavigate={(page) => navigate(page)} />
                )}

                {currentPage === 'contact' && (
                  <ContactPage
                    contact={CONTACT_INFO}
                    onOpenWhatsApp={() => setContactModalMode('whatsapp')}
                    onOpenEmail={() => setContactModalMode('email')}
                  />
                )}

                {currentPage === 'faq' && (
                  <FaqPage items={FAQ_ITEMS} onNavigate={(page) => navigate(page)} />
                )}
              </Suspense>
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer
          logoUrl={BRAND_LOGO_URL}
          contact={CONTACT_INFO}
          onNavigate={(page) => navigate(page)}
          onOpenWhatsApp={() => setContactModalMode('whatsapp')}
          onOpenEmail={() => setContactModalMode('email')}
        />

        <GalleryLightbox
          item={activeLightboxItem}
          onClose={() => setActiveLightboxItem(null)}
        />

        <ContactQuickModal
          mode={contactModalMode}
          contact={CONTACT_INFO}
          onClose={() => setContactModalMode(null)}
        />
      </div>
    </MotionConfig>
  );
}
