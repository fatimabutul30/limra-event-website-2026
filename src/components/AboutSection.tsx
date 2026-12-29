import { MEDIA_ASSETS, SITE_CONFIG } from '../config/siteConfig';
import { ResilientImage } from './ResilientImage';

export function AboutSection() {
  return (
    <section id="about" className="relative scroll-mt-20 bg-[#0e0e10] py-20 sm:py-28">
      <div className="ambient-glow pointer-events-none absolute inset-x-0 top-0 h-64" aria-hidden="true" />

      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <div className="grid items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial visual column */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[340px] overflow-hidden rounded-sm border border-[#d4af6a]/20 bg-[#141416] sm:min-h-[420px]">
              <ResilientImage
                src={MEDIA_ASSETS.chandeliers}
                alt="Ornate crystal chandeliers and gold jhumars reflecting warm champagne lighting"
                fallbackLabel="LIMRA Chandeliers"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0a0a0b]/82 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className="text-[0.8125rem] tracking-[0.04em] text-[#e7c98f]">
                  {SITE_CONFIG.location}
                </p>
                <p className="mt-1 font-display text-[1.4rem] italic text-[#f5f1e8]">
                  {SITE_CONFIG.tagline}
                </p>
              </div>
            </div>
          </div>

          {/* Story & owner introduction column */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-[0.8125rem] font-medium tracking-[0.08em] text-[#d4af6a]">
              About {SITE_CONFIG.businessName}
            </p>

            <h2
              className="mt-3 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.12] text-[#f5f1e8]"
              style={{ textWrap: 'balance' }}
            >
              Driven by Creativity. Inspired by Celebration.
            </h2>

            <p className="mt-6 max-w-[62ch] text-[1rem] leading-[1.8] text-[#d7d0c3]">
              LIMRA is dedicated to making every celebration special through beautiful event
              lighting, decorative products and creative decoration solutions. From elegant
              chandeliers and decorative lights to complete event decoration arrangements, we bring
              style and beauty to every occasion.
            </p>

            <div className="mt-10 border-t border-[#d4af6a]/20 pt-8">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="text-[0.75rem] tracking-[0.08em] text-[#b8b0a1]">Business Owner</p>
                  <p className="mt-1.5 font-display text-[1.8rem] font-medium text-[#e7c98f]">
                    {SITE_CONFIG.ownerName}
                  </p>
                  <p className="mt-1 text-[0.875rem] text-[#b8b0a1]">
                    {SITE_CONFIG.fullTitle}
                  </p>
                </div>

                <div>
                  <p className="text-[0.75rem] tracking-[0.08em] text-[#b8b0a1]">Location</p>
                  <p className="mt-1.5 font-display text-[1.5rem] font-medium text-[#f5f1e8]">
                    {SITE_CONFIG.location}
                  </p>
                  <p className="mt-1 text-[0.875rem] text-[#b8b0a1]">
                    Enquiries welcome for events, lighting &amp; decor requirements.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="gold-hairline mx-auto mt-20 h-px max-w-[1320px] sm:mt-24" aria-hidden="true" />
    </section>
  );
}
