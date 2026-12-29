import { EVENT_SERVICES, PRODUCT_CATEGORIES, SITE_CONFIG } from '../config/siteConfig';

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Services', href: '#services' },
  { label: 'Our Work', href: '#our-work' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const featuredServices = EVENT_SERVICES.slice(0, 6);

  return (
    <footer className="border-t border-[#d4af6a]/20 bg-[#080809] text-[#b8b0a1]">
      <div className="mx-auto max-w-[1320px] px-5 pb-12 pt-16 sm:px-8 lg:px-10 lg:pt-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              className="font-display text-[2rem] font-semibold tracking-[0.16em] text-[#e7c98f]"
            >
              {SITE_CONFIG.businessName}
            </a>
            <p className="mt-1 text-[0.9rem] font-medium text-[#f5f1e8]/90">
              {SITE_CONFIG.fullTitle}
            </p>
            <p className="mt-3 font-display text-[1.25rem] italic text-[#d4af6a]">
              “{SITE_CONFIG.tagline}”
            </p>

            <div className="mt-6 space-y-1.5 text-[0.875rem] leading-[1.6]">
              <p>
                <span className="text-[#f5f1e8]/80">Business Owner:</span> {SITE_CONFIG.ownerName}
              </p>
              <p>
                <span className="text-[#f5f1e8]/80">Location:</span> {SITE_CONFIG.location}
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-[0.8rem] font-semibold tracking-[0.06em] text-[#e7c98f]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-[0.875rem]">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="transition-colors hover:text-[#e7c98f]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Categories */}
          <div className="lg:col-span-3">
            <h3 className="text-[0.8rem] font-semibold tracking-[0.06em] text-[#e7c98f]">
              Products
            </h3>
            <ul className="mt-4 space-y-2.5 text-[0.875rem]">
              {PRODUCT_CATEGORIES.map((category) => (
                <li key={category.id}>
                  <a
                    href="#products"
                    className="transition-colors hover:text-[#e7c98f]"
                  >
                    {category.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services & Contact Placeholders */}
          <div className="lg:col-span-3">
            <h3 className="text-[0.8rem] font-semibold tracking-[0.06em] text-[#e7c98f]">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-[0.875rem]">
              {featuredServices.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="transition-colors hover:text-[#e7c98f]"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-7 border-t border-[#f5f1e8]/10 pt-5 text-[0.84rem] space-y-1.5">
              {SITE_CONFIG.contact.isPhoneConfigured && (
                <p className="tabular-nums text-[#f5f1e8]/85">{SITE_CONFIG.contact.phoneDisplay}</p>
              )}
              <p className="text-[#f5f1e8]/85">
                WhatsApp:{' '}
                <a
                  href={`https://wa.me/${SITE_CONFIG.contact.whatsappDigits}?text=${encodeURIComponent(
                    SITE_CONFIG.contact.defaultWhatsAppMessage
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tabular-nums text-[#e7c98f] transition-colors hover:text-[#f5e3ba]"
                >
                  {SITE_CONFIG.contact.whatsappDisplay}
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom quiet bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-[#f5f1e8]/10 pt-7 text-[0.8125rem] sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[#b8b0a1]">
            © {new Date().getFullYear()} {SITE_CONFIG.fullTitle}. {SITE_CONFIG.location}.
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            {SITE_CONFIG.socialLinks.map((social, idx) => (
              <span key={social.label} className="inline-flex items-center gap-4">
                {social.url ? (
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#e7c98f]"
                  >
                    {social.label}
                  </a>
                ) : (
                  <span className="text-[#8c8578]" title="Add your social profile link in siteConfig.ts">
                    {social.label} (Placeholder)
                  </span>
                )}
                {idx < SITE_CONFIG.socialLinks.length - 1 && (
                  <span aria-hidden="true" className="text-[#d4af6a]/30">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
