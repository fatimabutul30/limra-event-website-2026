import { ArrowRight } from 'lucide-react';
import { MEDIA_ASSETS, SITE_CONFIG } from '../config/siteConfig';
import { ResilientImage } from './ResilientImage';

interface HeroProps {
  onContactClick: () => void;
}

export function Hero({ onContactClick }: HeroProps) {
  return (
    <section
      id="home"
      className="relative flex min-h-[92svh] w-full items-end overflow-hidden bg-[#0a0a0b] pt-[68px] lg:min-h-[100svh] lg:items-center"
    >
      {/* Background cinematic wedding stage photography */}
      <div className="absolute inset-0">
        <ResilientImage
          src={MEDIA_ASSETS.heroStage}
          alt="Luxurious Indian wedding stage illuminated by suspended crystal chandeliers and warm golden lights"
          loading="eager"
          fallbackLabel="LIMRA Event Stage"
          className="h-full w-full object-cover object-center"
        />
        {/* Measured scrim ensuring crisp WCAG contrast across bright chandelier highlights */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0a0a0b] via-[#0a0a0b]/68 to-[#0a0a0b]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0a0a0b]/92 via-[#0a0a0b]/55 to-transparent"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-5 pb-16 pt-24 sm:px-8 sm:pb-20 lg:px-10 lg:py-28">
        <div className="max-w-3xl animate-fade-in">
          <div className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.875rem] tracking-[0.04em] text-[#e7c98f]">
            <span className="font-medium">{SITE_CONFIG.fullTitle}</span>
            <span aria-hidden="true" className="text-[#d4af6a]/50">
              ·
            </span>
            <span className="italic text-[#f5f1e8]/85">{SITE_CONFIG.tagline}</span>
          </div>

          <h1
            className="font-display text-balance text-[clamp(2.5rem,5.2vw,4.5rem)] font-semibold leading-[1.06] tracking-[0.02em] text-[#f5f1e8]"
            style={{ textWrap: 'balance' }}
          >
            LET YOUR CELEBRATIONS{' '}
            <span className="text-[#e7c98f]">SHINE.</span>
          </h1>

          <p className="mt-6 max-w-[58ch] text-[1rem] leading-[1.7] text-[#e8e2d6]/88 sm:text-[1.08rem]">
            Transforming ordinary spaces into extraordinary celebrations with beautiful lighting,
            premium decorative products and creative event decoration.
          </p>

          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href="#products"
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-sm bg-[#d4af6a] px-7 py-3 text-[0.9rem] font-semibold tracking-[0.03em] text-[#0a0a0b] transition-colors duration-200 hover:bg-[#e7c98f]"
            >
              Explore Our Products
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#our-work"
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center whitespace-nowrap rounded-sm border border-[#e7c98f]/45 bg-[#0a0a0b]/45 px-7 py-3 text-[0.9rem] font-medium tracking-[0.02em] text-[#f5f1e8] backdrop-blur-sm transition-colors duration-200 hover:border-[#e7c98f] hover:text-[#e7c98f]"
            >
              View Our Work
            </a>

            <button
              type="button"
              onClick={onContactClick}
              className="inline-flex min-h-[48px] shrink-0 cursor-pointer items-center justify-center whitespace-nowrap px-4 py-3 text-[0.9rem] font-medium tracking-[0.02em] text-[#e7c98f] underline decoration-[#d4af6a]/45 underline-offset-8 transition-colors duration-200 hover:text-[#f5e3ba] hover:decoration-[#f5e3ba]"
            >
              Contact Us
            </button>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-[#f5f1e8]/14 pt-6 text-[0.8125rem] tracking-[0.03em] text-[#b8b0a1]">
            <span>{SITE_CONFIG.location}</span>
            <span aria-hidden="true" className="text-[#d4af6a]/50">
              ·
            </span>
            <span>Lighting, Chandeliers, Cooling &amp; Complete Decoration</span>
          </div>
        </div>
      </div>
    </section>
  );
}
