import { HOW_IT_WORKS_STEPS } from '../config/siteConfig';

export function HowItWorksSection() {
  return (
    <section className="bg-[#0a0a0b] py-20 sm:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-[0.8125rem] font-medium tracking-[0.08em] text-[#d4af6a]">
            How It Works
          </p>
          <h2
            className="mt-3 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-medium leading-[1.12] text-[#f5f1e8]"
            style={{ textWrap: 'balance' }}
          >
            From Enquiry to Illuminated Celebration
          </h2>
        </div>

        {/* Horizontal on desktop, vertical timeline on mobile */}
        <ol className="relative mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {/* Desktop horizontal connector hairline */}
          <div
            aria-hidden="true"
            className="gold-hairline pointer-events-none absolute left-0 right-0 top-[26px] hidden h-px lg:block"
          />

          {HOW_IT_WORKS_STEPS.map((step) => (
            <li key={step.number} className="relative flex flex-row gap-5 lg:flex-col lg:gap-6">
              <div className="relative z-10 flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-sm border border-[#d4af6a]/45 bg-[#121215] font-display text-[1.3rem] font-semibold tabular-nums text-[#e7c98f]">
                {step.number}
              </div>

              <div className="pt-1 lg:pt-0">
                <h3 className="font-display text-[1.6rem] font-medium leading-[1.15] text-[#f5f1e8]">
                  {step.title}
                </h3>
                <p className="mt-2.5 max-w-[30ch] text-[0.9rem] leading-[1.65] text-[#b8b0a1]">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
