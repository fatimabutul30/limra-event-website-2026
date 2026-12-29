import { ArrowUpRight } from 'lucide-react';
import { EVENT_SERVICES } from '../config/siteConfig';
import { ResilientImage } from './ResilientImage';
import { ServiceVisual } from './ServiceVisual';

interface ServicesSectionProps {
  onEnquireService: (serviceName: string, eventType: string) => void;
}

export function ServicesSection({ onEnquireService }: ServicesSectionProps) {
  return (
    <section id="services" className="relative scroll-mt-20 bg-[#0e0e10] py-20 sm:py-28">
      <div className="gold-hairline mx-auto mb-20 h-px max-w-[1320px]" aria-hidden="true" />

      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-[0.8125rem] font-medium tracking-[0.08em] text-[#d4af6a]">
              Our Services
            </p>
            <h2
              className="mt-3 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-medium leading-[1.12] text-[#f5f1e8]"
              style={{ textWrap: 'balance' }}
            >
              Complete Event Decoration &amp; Lighting Arrangements
            </h2>
            <p className="mt-4 text-[0.98rem] leading-[1.7] text-[#b8b0a1]">
              From intimate family ceremonies to grand evening receptions, every arrangement unites
              purposeful lighting, floral detailing, and disciplined presentation.
            </p>
          </div>
          <p className="shrink-0 text-[0.8125rem] tabular-nums text-[#b8b0a1]">
            13 Event Decoration Services
          </p>
        </div>

        {/* Asymmetric editorial grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {EVENT_SERVICES.map((service) => {
            const spanWide = service.featured;
            return (
              <article
                key={service.id}
                className={`luxury-card-hover group flex flex-col overflow-hidden rounded-sm border border-[#f5f1e8]/10 bg-[#141417] ${
                  spanWide ? 'lg:col-span-2' : ''
                }`}
              >
                <div
                  className={`relative w-full overflow-hidden bg-[#18181c] ${
                    spanWide ? 'aspect-[16/9] sm:aspect-[21/10]' : 'aspect-[16/10]'
                  }`}
                >
                  {service.image ? (
                    <>
                      <ResilientImage
                        src={service.image}
                        alt={service.imageAlt || service.name}
                        objectPosition={service.objectPosition || 'center center'}
                        fallbackLabel={service.name}
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#0a0a0b]/82 via-[#0a0a0b]/18 to-transparent"
                      />
                    </>
                  ) : (
                    <ServiceVisual motif={service.motif || 'special'} title={service.name} />
                  )}

                  <span className="absolute left-4 top-4 text-[0.78rem] font-medium tabular-nums tracking-[0.06em] text-[#e7c98f]">
                    {service.number}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-display text-[1.5rem] font-medium leading-[1.2] text-[#f5f1e8]">
                      {service.name}
                    </h3>
                    <p className="mt-2.5 text-[0.9rem] leading-[1.65] text-[#b8b0a1]">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#f5f1e8]/8 pt-4">
                    <span className="text-[0.78rem] tracking-[0.03em] text-[#b8b0a1]">
                      {service.eventType}
                    </span>
                    <button
                      type="button"
                      onClick={() => onEnquireService(service.name, service.eventType)}
                      className="inline-flex min-h-[38px] cursor-pointer items-center gap-1 whitespace-nowrap text-[0.84rem] font-medium text-[#d4af6a] transition-colors hover:text-[#f5e3ba]"
                    >
                      Enquire
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
