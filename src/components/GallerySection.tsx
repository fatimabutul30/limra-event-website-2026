import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_CATEGORIES, GALLERY_ITEMS, GalleryCategory } from '../config/siteConfig';
import { ResilientImage } from './ResilientImage';

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    setLightboxIndex(null);
  }, [activeCategory]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [lightboxIndex, filteredItems.length]);

  const activeItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section id="our-work" className="scroll-mt-20 bg-[#0a0a0b] py-20 sm:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-[0.8125rem] font-medium tracking-[0.08em] text-[#d4af6a]">
              Our Work
            </p>
            <h2
              className="mt-3 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-medium leading-[1.12] text-[#f5f1e8]"
              style={{ textWrap: 'balance' }}
            >
              Visual Portfolio &amp; Inspiration Gallery
            </h2>
            <p className="mt-4 text-[0.98rem] leading-[1.7] text-[#b8b0a1]">
              Explore sample event lighting moods, chandeliers, stage setups, and entrance styling.
              Select any photograph to open the full-screen viewer.
            </p>
          </div>
          <p className="max-w-sm text-[0.8125rem] leading-[1.55] text-[#b8b0a1] lg:text-right">
            Sample inspiration imagery displayed for demonstration. Easily replaceable with your own
            event photographs inside{' '}
            <code className="font-mono text-[0.78rem] text-[#e7c98f]">src/config/siteConfig.ts</code>
            .
          </p>
        </div>

        {/* Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter gallery by category"
          className="mt-10 flex gap-2 overflow-x-auto pb-2"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCategory(category)}
                className={`min-h-[40px] shrink-0 cursor-pointer whitespace-nowrap rounded-sm border px-4 py-2 text-[0.82rem] font-medium transition-colors duration-200 ${
                  isSelected
                    ? 'border-[#d4af6a] bg-[#d4af6a] text-[#0a0a0b]'
                    : 'border-[#f5f1e8]/14 bg-[#141416] text-[#d7d0c3] hover:border-[#d4af6a]/50 hover:text-[#e7c98f]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item, idx) => {
            const isWide = activeCategory === 'All' && item.span === 'wide';
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className={`group relative cursor-pointer overflow-hidden rounded-sm border border-[#f5f1e8]/10 bg-[#141416] text-left transition-colors duration-200 hover:border-[#d4af6a]/45 ${
                  isWide ? 'sm:col-span-2 aspect-[16/9]' : 'aspect-[4/3]'
                }`}
              >
                <ResilientImage
                  src={item.image}
                  alt={item.imageAlt}
                  objectPosition={item.objectPosition || 'center center'}
                  fallbackLabel={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0a0a0b]/90 via-[#0a0a0b]/25 to-transparent"
                />

                <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-sm border border-[#f5f1e8]/25 bg-[#0a0a0b]/55 text-[#f5f1e8] opacity-80 transition-opacity group-hover:opacity-100">
                  <Expand className="h-4 w-4" aria-hidden="true" />
                </div>

                <div className="absolute inset-x-0 bottom-0 p-5">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[0.75rem] tracking-[0.04em] text-[#e7c98f]">
                    <span>{item.category}</span>
                    <span aria-hidden="true" className="text-[#d4af6a]/50">
                      ·
                    </span>
                    <span className="text-[#d7d0c3]/85">Sample Image</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-[1.45rem] font-medium leading-[1.2] text-[#f5f1e8]">
                    {item.title}
                  </h3>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Viewing ${activeItem.title}`}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-[#050506]/95 p-4 backdrop-blur-md sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative flex w-full max-w-5xl flex-col overflow-hidden rounded-sm border border-[#d4af6a]/25 bg-[#101013]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header bar */}
            <div className="flex items-center justify-between gap-4 border-b border-[#f5f1e8]/10 px-5 py-3.5">
              <div className="min-w-0">
                <p className="truncate text-[0.75rem] tracking-[0.04em] text-[#e7c98f]">
                  {activeItem.category} · Sample Inspiration Photograph
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <span className="text-[0.8rem] tabular-nums text-[#b8b0a1]">
                  {lightboxIndex + 1} / {filteredItems.length}
                </span>
                <button
                  type="button"
                  aria-label="Close lightbox"
                  onClick={() => setLightboxIndex(null)}
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm border border-[#f5f1e8]/20 text-[#f5f1e8] transition-colors hover:border-[#d4af6a] hover:text-[#e7c98f]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Image viewport */}
            <div className="relative flex max-h-[68svh] min-h-[260px] items-center justify-center bg-[#070708]">
              <ResilientImage
                src={activeItem.image}
                alt={activeItem.imageAlt}
                objectPosition={activeItem.objectPosition || 'center center'}
                fallbackLabel={activeItem.title}
                className="max-h-[68svh] w-full object-contain"
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photograph"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
                      )
                    }
                    className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-sm border border-[#f5f1e8]/25 bg-[#0a0a0b]/75 text-[#f5f1e8] transition-colors hover:border-[#d4af6a] hover:text-[#e7c98f]"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photograph"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredItems.length)
                    }
                    className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-sm border border-[#f5f1e8]/25 bg-[#0a0a0b]/75 text-[#f5f1e8] transition-colors hover:border-[#d4af6a] hover:text-[#e7c98f]"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Caption */}
            <div className="border-t border-[#f5f1e8]/10 px-5 py-4 sm:px-6">
              <h3 className="font-display text-[1.5rem] font-medium text-[#f5f1e8]">
                {activeItem.title}
              </h3>
              <p className="mt-1 text-[0.875rem] leading-[1.6] text-[#b8b0a1]">
                {activeItem.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
