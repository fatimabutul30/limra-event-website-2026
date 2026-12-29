import {
  CalendarHeart,
  Eye,
  LampCeiling,
  Layers,
  Lightbulb,
  Palette,
  SunMedium,
  Wind,
} from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '../config/siteConfig';

const ICONS = [
  Lightbulb,
  SunMedium,
  LampCeiling,
  Wind,
  Palette,
  CalendarHeart,
  Eye,
  Layers,
];

export function WhyChooseSection() {
  return (
    <section className="relative bg-[#0e0e10] py-20 sm:py-28">
      <div className="gold-hairline mx-auto mb-20 h-px max-w-[1320px]" aria-hidden="true" />

      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <p className="text-[0.8125rem] font-medium tracking-[0.08em] text-[#d4af6a]">
            Why Choose LIMRA
          </p>
          <h2
            className="mt-3 font-display text-[clamp(2rem,3.6vw,3.15rem)] font-medium leading-[1.12] text-[#f5f1e8]"
            style={{ textWrap: 'balance' }}
          >
            Lighting, Chandeliers, Cooling &amp; Decor Under One Roof
          </h2>
          <p className="mt-4 text-[0.98rem] leading-[1.7] text-[#b8b0a1]">
            Designed to simplify event planning by bringing essential lighting equipment,
            decorative fixtures, cooling support, and thoughtful styling together in one place.
          </p>
        </div>

        {/* Hairline architectural grid */}
        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-[#d4af6a]/16 bg-[#d4af6a]/14 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = ICONS[idx] || Layers;
            return (
              <div
                key={item.number}
                className="flex flex-col justify-between bg-[#121215] p-6 transition-colors duration-200 hover:bg-[#17171b] sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between text-[#d4af6a]">
                    <Icon className="h-5 w-5 stroke-[1.5]" aria-hidden="true" />
                    <span className="text-[0.75rem] tabular-nums tracking-[0.06em] text-[#b8b0a1]">
                      {item.number}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-[1.4rem] font-medium leading-[1.22] text-[#f5f1e8]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[0.875rem] leading-[1.65] text-[#b8b0a1]">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
