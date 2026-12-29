import { useEffect, useState } from 'react';
import { ArrowUpRight, ChevronRight, X } from 'lucide-react';
import { PRODUCT_CATEGORIES, ProductCategory } from '../config/siteConfig';
import { ResilientImage } from './ResilientImage';

interface ProductsSectionProps {
  onEnquireProduct: (productLabel: string) => void;
}

export function ProductsSection({ onEnquireProduct }: ProductsSectionProps) {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');
  const [activeCategoryModal, setActiveCategoryModal] = useState<ProductCategory | null>(null);

  useEffect(() => {
    if (!activeCategoryModal) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveCategoryModal(null);
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [activeCategoryModal]);

  const visibleCategories =
    selectedCategoryId === 'all'
      ? PRODUCT_CATEGORIES
      : PRODUCT_CATEGORIES.filter((cat) => cat.id === selectedCategoryId);

  return (
    <section id="products" className="scroll-mt-20 bg-[#0a0a0b] py-20 sm:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-[0.8125rem] font-medium tracking-[0.08em] text-[#d4af6a]">
              Our Products
            </p>
            <h2
              className="mt-3 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-medium leading-[1.12] text-[#f5f1e8]"
              style={{ textWrap: 'balance' }}
            >
              Complete Event Lighting &amp; Decoration Catalogue
            </h2>
            <p className="mt-4 text-[0.98rem] leading-[1.7] text-[#b8b0a1]">
              Browse our five curated collections spanning professional lighting, decorative
              installations, crystal chandeliers, event cooling, and stage decor elements. Contact
              us for pricing and tailored availability.
            </p>
          </div>

          <p className="shrink-0 text-[0.8125rem] tabular-nums text-[#b8b0a1]">
            5 Categories · 40 Catalogue Items
          </p>
        </div>

        {/* Interactive Category Filter Controls */}
        <div
          role="tablist"
          aria-label="Filter product categories"
          className="mt-10 flex gap-2 overflow-x-auto pb-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategoryId === 'all'}
            onClick={() => setSelectedCategoryId('all')}
            className={`min-h-[42px] shrink-0 cursor-pointer whitespace-nowrap rounded-sm border px-4 py-2 text-[0.84rem] font-medium transition-colors duration-200 ${
              selectedCategoryId === 'all'
                ? 'border-[#d4af6a] bg-[#d4af6a] text-[#0a0a0b]'
                : 'border-[#f5f1e8]/14 bg-[#141416] text-[#d7d0c3] hover:border-[#d4af6a]/50 hover:text-[#e7c98f]'
            }`}
          >
            All Collections
          </button>
          {PRODUCT_CATEGORIES.map((category) => {
            const isActive = selectedCategoryId === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategoryId(category.id)}
                className={`min-h-[42px] shrink-0 cursor-pointer whitespace-nowrap rounded-sm border px-4 py-2 text-[0.84rem] font-medium transition-colors duration-200 ${
                  isActive
                    ? 'border-[#d4af6a] bg-[#d4af6a] text-[#0a0a0b]'
                    : 'border-[#f5f1e8]/14 bg-[#141416] text-[#d7d0c3] hover:border-[#d4af6a]/50 hover:text-[#e7c98f]'
                }`}
              >
                {category.shortName}
              </button>
            );
          })}
        </div>

        {/* Product Categories Showcase Grid */}
        <div
          className={`mt-10 grid gap-8 ${
            visibleCategories.length === 1
              ? 'grid-cols-1'
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {visibleCategories.map((category) => {
            const isSingleView = visibleCategories.length === 1;
            const previewItems = isSingleView ? category.items : category.items.slice(0, 5);
            const remainingCount = category.items.length - previewItems.length;

            return (
              <article
                key={category.id}
                className={`luxury-card-hover group flex flex-col overflow-hidden rounded-sm border border-[#d4af6a]/16 bg-[#131316] ${
                  isSingleView ? 'lg:grid lg:grid-cols-12' : ''
                }`}
              >
                {/* Category Photograph */}
                <button
                  type="button"
                  onClick={() => setActiveCategoryModal(category)}
                  aria-label={`View full catalogue for ${category.name}`}
                  className={`relative block cursor-pointer overflow-hidden bg-[#1a1a1e] text-left ${
                    isSingleView ? 'aspect-[4/3] lg:col-span-6 lg:aspect-auto lg:h-full' : 'aspect-[4/3] w-full'
                  }`}
                >
                  <ResilientImage
                    src={category.image}
                    alt={category.imageAlt}
                    fallbackLabel={category.name}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0a0a0b]/75 via-transparent to-transparent"
                  />
                  <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-[0.75rem] tracking-[0.06em] text-[#e7c98f]">
                    <span className="tabular-nums">Collection {category.code}</span>
                    <span className="tabular-nums text-[#f5f1e8]/85">
                      {category.items.length} items
                    </span>
                  </div>
                </button>

                {/* Category Body */}
                <div
                  className={`flex flex-1 flex-col p-6 sm:p-7 ${
                    isSingleView ? 'justify-between lg:col-span-6 lg:p-10' : ''
                  }`}
                >
                  <div>
                    <h3 className="font-display text-[1.65rem] font-medium leading-[1.2] text-[#f5f1e8]">
                      {category.name}
                    </h3>
                    <p className="mt-3 text-[0.9rem] leading-[1.65] text-[#b8b0a1]">
                      {category.description}
                    </p>

                    {/* Clean Item List */}
                    <ul
                      className={`mt-5 border-t border-[#f5f1e8]/10 pt-4 ${
                        isSingleView
                          ? 'grid gap-x-6 gap-y-2.5 sm:grid-cols-2'
                          : 'space-y-2'
                      }`}
                    >
                      {previewItems.map((item) => (
                        <li
                          key={item}
                          className="flex items-center justify-between gap-3 text-[0.875rem] text-[#e2dbd0]"
                        >
                          <span className="truncate">{item}</span>
                          {isSingleView && (
                            <button
                              type="button"
                              onClick={() => onEnquireProduct(item)}
                              className="shrink-0 cursor-pointer text-[0.78rem] font-medium text-[#d4af6a] transition-colors hover:text-[#f5e3ba]"
                            >
                              Enquire
                            </button>
                          )}
                        </li>
                      ))}
                    </ul>

                    {remainingCount > 0 && (
                      <button
                        type="button"
                        onClick={() => setActiveCategoryModal(category)}
                        className="mt-3 inline-flex cursor-pointer items-center gap-1 text-[0.82rem] font-medium text-[#d4af6a] transition-colors hover:text-[#f5e3ba]"
                      >
                        View all {category.items.length} products
                        <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>

                  {/* Card Footer */}
                  <div className="mt-7 flex flex-col gap-3 border-t border-[#f5f1e8]/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                    <span className="text-[0.8125rem] text-[#b8b0a1]">Contact us for pricing</span>

                    <div className="flex items-center gap-2.5">
                      {!isSingleView && (
                        <button
                          type="button"
                          onClick={() => setActiveCategoryModal(category)}
                          className="min-h-[42px] shrink-0 cursor-pointer whitespace-nowrap rounded-sm border border-[#f5f1e8]/20 px-4 py-2 text-[0.8125rem] font-medium text-[#f5f1e8] transition-colors hover:border-[#d4af6a]/60 hover:text-[#e7c98f]"
                        >
                          Details
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onEnquireProduct(category.name)}
                        className="inline-flex min-h-[42px] shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-sm bg-[#d4af6a] px-4 py-2 text-[0.8125rem] font-semibold text-[#0a0a0b] transition-colors hover:bg-[#e7c98f]"
                      >
                        Enquire Now
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Interactive Category Detail Modal */}
      {activeCategoryModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#050506]/88 p-4 backdrop-blur-sm sm:p-6"
          onClick={() => setActiveCategoryModal(null)}
        >
          <div
            className="relative flex max-h-[90svh] w-full max-w-4xl flex-col overflow-hidden rounded-sm border border-[#d4af6a]/30 bg-[#121215] luxury-shadow md:grid md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close product catalogue details"
              onClick={() => setActiveCategoryModal(null)}
              className="absolute right-3 top-3 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm border border-[#f5f1e8]/20 bg-[#0a0a0b]/80 text-[#f5f1e8] transition-colors hover:border-[#d4af6a] hover:text-[#e7c98f]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative h-56 bg-[#18181c] md:col-span-5 md:h-auto">
              <ResilientImage
                src={activeCategoryModal.image}
                alt={activeCategoryModal.imageAlt}
                fallbackLabel={activeCategoryModal.name}
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0a0a0b]/85 via-transparent to-transparent"
              />
              <div className="absolute bottom-4 left-5 right-5">
                <p className="text-[0.75rem] tabular-nums tracking-[0.06em] text-[#e7c98f]">
                  Collection {activeCategoryModal.code} · {activeCategoryModal.items.length} items
                </p>
                <p className="mt-1 text-[0.8125rem] text-[#f5f1e8]/85">Contact us for pricing</p>
              </div>
            </div>

            <div className="flex flex-col overflow-y-auto p-6 sm:p-8 md:col-span-7">
              <h3
                id="product-modal-title"
                className="pr-10 font-display text-[1.9rem] font-medium leading-[1.15] text-[#f5f1e8]"
              >
                {activeCategoryModal.name}
              </h3>
              <p className="mt-3 text-[0.92rem] leading-[1.65] text-[#b8b0a1]">
                {activeCategoryModal.description}
              </p>

              <div className="mt-6 border-t border-[#f5f1e8]/10 pt-4">
                <p className="mb-3 text-[0.78rem] font-medium tracking-[0.06em] text-[#d4af6a]">
                  Available Range
                </p>
                <ul className="divide-y divide-[#f5f1e8]/8">
                  {activeCategoryModal.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center justify-between gap-4 py-2.5 text-[0.9rem] text-[#ece6dc]"
                    >
                      <span>{item}</span>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveCategoryModal(null);
                          onEnquireProduct(item);
                        }}
                        className="shrink-0 cursor-pointer text-[0.8rem] font-medium text-[#d4af6a] transition-colors hover:text-[#f5e3ba]"
                      >
                        Enquire
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-col gap-3 border-t border-[#f5f1e8]/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-[0.8125rem] text-[#b8b0a1]">
                  Pricing shared on enquiry
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const name = activeCategoryModal.name;
                    setActiveCategoryModal(null);
                    onEnquireProduct(name);
                  }}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#d4af6a] px-6 py-2.5 text-[0.875rem] font-semibold text-[#0a0a0b] transition-colors hover:bg-[#e7c98f]"
                >
                  Enquire About Collection
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
