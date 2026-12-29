/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactSection, EnquiryDraft } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Hero } from './components/Hero';
import { HowItWorksSection } from './components/HowItWorksSection';
import { Navbar } from './components/Navbar';
import { ProductsSection } from './components/ProductsSection';
import { ServicesSection } from './components/ServicesSection';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import { WhyChooseSection } from './components/WhyChooseSection';
import { SITE_CONFIG, buildWhatsAppUrl } from './config/siteConfig';

export default function App() {
  const [enquiryDraft, setEnquiryDraft] = useState<EnquiryDraft | null>(null);
  const [whatsAppPreview, setWhatsAppPreview] = useState<string | null>(null);

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleEnquireProduct = (productLabel: string) => {
    setEnquiryDraft({
      productsRequired: productLabel,
      stamp: Date.now(),
    });
    scrollToContact();
  };

  const handleEnquireService = (serviceName: string, eventType: string) => {
    setEnquiryDraft({
      servicesRequired: serviceName,
      eventType,
      stamp: Date.now(),
    });
    scrollToContact();
  };

  const handleTriggerWhatsApp = (customMessage?: string) => {
    const message = customMessage || SITE_CONFIG.contact.defaultWhatsAppMessage;
    if (SITE_CONFIG.contact.isWhatsAppConfigured) {
      const anchor = document.createElement('a');
      anchor.href = buildWhatsAppUrl(message);
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      anchor.click();
      return;
    }
    setWhatsAppPreview(message);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-[#f5f1e8]">
      <Navbar onEnquireClick={scrollToContact} />

      <main>
        <Hero onContactClick={scrollToContact} />
        <AboutSection />
        <ProductsSection onEnquireProduct={handleEnquireProduct} />
        <ServicesSection onEnquireService={handleEnquireService} />
        <GallerySection />
        <WhyChooseSection />
        <HowItWorksSection />
        <ContactSection
          enquiryDraft={enquiryDraft}
          onTriggerWhatsApp={handleTriggerWhatsApp}
        />
      </main>

      <Footer />

      <WhatsAppWidget
        previewMessage={whatsAppPreview}
        onOpenPreview={handleTriggerWhatsApp}
        onClosePreview={() => setWhatsAppPreview(null)}
      />
    </div>
  );
}
