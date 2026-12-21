import { useState, useEffect } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface BrandMarkProps {
  logoUrl: string;
  size?: 'sm' | 'md' | 'footer';
  eager?: boolean;
}

export function BrandMark({ logoUrl, size = 'md', eager = false }: BrandMarkProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const trimmedUrl = logoUrl.trim();

  useEffect(() => {
    setImgFailed(false);
  }, [trimmedUrl]);

  if (trimmedUrl && !imgFailed) {
    const heightClass =
      size === 'footer'
        ? 'h-[58px]'
        : size === 'sm'
        ? 'h-[40px]'
        : 'h-[46px]';

    return (
      <img
        src={trimmedUrl}
        alt="Digital Solutions — Ideas Made Useful."
        referrerPolicy="no-referrer"
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={eager ? 'high' : 'auto'}
        onError={() => setImgFailed(true)}
        className={`${heightClass} w-auto max-w-[200px] sm:max-w-[220px] shrink-0 object-contain object-left transition-transform duration-300 group-hover:scale-[1.02]`}
      />
    );
  }

  const boxSize = size === 'sm' ? 'h-9 w-9' : 'h-10 w-10';

  return (
    <span className="flex shrink-0 items-center gap-3">
      <span
        aria-hidden="true"
        className={`${boxSize} flex shrink-0 items-center justify-center rounded-xl bg-peach text-espresso border border-espresso/15 font-display font-bold tracking-tight transition-transform duration-300 group-hover:scale-105 ${
          size === 'sm' ? 'text-sm' : 'text-base'
        }`}
      >
        DS
      </span>
      <span className="font-display text-lg font-bold tracking-tight text-espresso whitespace-nowrap">
        Digital Solutions
      </span>
    </span>
  );
}

interface MediaFrameProps {
  imageUrl: string;
  alt: string;
  placeholderLabel: string;
  placeholderSublabel?: string;
  aspectClass?: string;
  dashed?: boolean;
  className?: string;
  zoomOnHover?: boolean;
  fit?: 'cover' | 'contain';
  eager?: boolean;
  fetchPriority?: 'high' | 'low' | 'auto';
}

export function MediaFrame({
  imageUrl,
  alt,
  placeholderLabel,
  placeholderSublabel,
  aspectClass = 'aspect-[4/3]',
  dashed = false,
  className = '',
  zoomOnHover = true,
  fit = 'contain',
  eager = false,
  fetchPriority = 'auto',
}: MediaFrameProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const trimmedUrl = imageUrl.trim();

  useEffect(() => {
    setImgFailed(false);
  }, [trimmedUrl]);

  const hasImage = Boolean(trimmedUrl) && !imgFailed;

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl bg-cream-soft ${aspectClass} ${
        hasImage
          ? 'border border-divider'
          : dashed
          ? 'border border-dashed border-taupe/40'
          : 'border border-divider'
      } ${className}`}
    >
      {hasImage ? (
        <img
          src={trimmedUrl}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={fetchPriority}
          onError={() => setImgFailed(true)}
          className={`h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            fit === 'contain' ? 'object-contain p-1.5 sm:p-2' : 'object-cover'
          } ${zoomOnHover ? 'group-hover:scale-[1.04]' : ''}`}
        />
      ) : (
        <div
          className={`flex h-full w-full flex-col items-center justify-center px-6 py-8 text-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            zoomOnHover ? 'group-hover:scale-[1.02]' : ''
          }`}
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 20%, #FFE1CF 0%, rgba(255,225,207,0) 58%), radial-gradient(circle at 82% 85%, #F5E6D3 0%, rgba(245,230,211,0) 60%)',
          }}
        >
          <span className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl border border-divider bg-cream text-espresso/75">
            <ImageIcon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
          </span>
          <p className="max-w-[26ch] font-display text-sm font-semibold leading-snug text-espresso">
            {placeholderLabel}
          </p>
          {placeholderSublabel && (
            <p className="mt-1.5 max-w-[30ch] text-xs leading-relaxed text-taupe">
              {placeholderSublabel}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
