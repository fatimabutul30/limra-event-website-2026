import { FormEvent, useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Info,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {
  EVENT_TYPE_OPTIONS,
  SITE_CONFIG,
  buildWhatsAppUrl,
} from '../config/siteConfig';

export interface EnquiryDraft {
  eventType?: string;
  productsRequired?: string;
  servicesRequired?: string;
  stamp?: number;
}

interface ContactSectionProps {
  enquiryDraft: EnquiryDraft | null;
  onTriggerWhatsApp: (customMessage?: string) => void;
}

interface FormValues {
  customerName: string;
  mobileNumber: string;
  eventType: string;
  eventDate: string;
  productsRequired: string;
  servicesRequired: string;
  message: string;
}

interface FormErrors {
  customerName?: string;
  mobileNumber?: string;
  eventType?: string;
}

const INITIAL_VALUES: FormValues = {
  customerName: '',
  mobileNumber: '',
  eventType: '',
  eventDate: '',
  productsRequired: '',
  servicesRequired: '',
  message: '',
};

export function ContactSection({
  enquiryDraft,
  onTriggerWhatsApp,
}: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!enquiryDraft) return;
    setValues((prev) => ({
      ...prev,
      eventType: enquiryDraft.eventType || prev.eventType,
      productsRequired: enquiryDraft.productsRequired
        ? prev.productsRequired && !prev.productsRequired.includes(enquiryDraft.productsRequired)
          ? `${prev.productsRequired}, ${enquiryDraft.productsRequired}`
          : enquiryDraft.productsRequired
        : prev.productsRequired,
      servicesRequired: enquiryDraft.servicesRequired
        ? prev.servicesRequired && !prev.servicesRequired.includes(enquiryDraft.servicesRequired)
          ? `${prev.servicesRequired}, ${enquiryDraft.servicesRequired}`
          : enquiryDraft.servicesRequired
        : prev.servicesRequired,
    }));
    setSubmittedSummary(null);
  }, [enquiryDraft]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!values.customerName.trim() || values.customerName.trim().length < 2) {
      next.customerName = 'Please enter your name.';
    }
    const digitsOnly = values.mobileNumber.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      next.mobileNumber = 'Please enter a valid 10-digit mobile number.';
    }
    if (!values.eventType.trim()) {
      next.eventType = 'Please select an event type.';
    }
    return next;
  };

  const composeEnquiryMessage = (data: FormValues): string => {
    const lines = [
      `Hello ${SITE_CONFIG.businessName}, I would like to enquire about your event lighting and decoration services.`,
      '',
      `Name: ${data.customerName.trim()}`,
      `Mobile: ${data.mobileNumber.trim()}`,
      `Event Type: ${data.eventType.trim()}`,
    ];
    if (data.eventDate) lines.push(`Event Date: ${data.eventDate}`);
    if (data.productsRequired.trim())
      lines.push(`Products Required: ${data.productsRequired.trim()}`);
    if (data.servicesRequired.trim())
      lines.push(`Services Required: ${data.servicesRequired.trim()}`);
    if (data.message.trim()) lines.push(`Message: ${data.message.trim()}`);
    return lines.join('\n');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    setSubmittedSummary(composeEnquiryMessage(values));
    setCopied(false);
  };

  const handleCopySummary = async () => {
    if (!submittedSummary) return;
    try {
      await navigator.clipboard.writeText(submittedSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  const inputClass =
    'mt-2 w-full rounded-sm border border-[#f5f1e8]/16 bg-[#0d0d10] px-4 py-3 text-[0.92rem] text-[#f5f1e8] placeholder-[#8c8578] transition-colors focus:border-[#d4af6a] focus:outline-none';

  return (
    <section id="contact" className="relative scroll-mt-20 bg-[#0e0e10] py-20 sm:py-28">
      <div className="gold-hairline mx-auto mb-20 h-px max-w-[1320px]" aria-hidden="true" />

      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Contact Information Column */}
          <div className="lg:col-span-5">
            <p className="text-[0.8125rem] font-medium tracking-[0.08em] text-[#d4af6a]">
              Contact &amp; Enquiry
            </p>
            <h2
              className="mt-3 font-display text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.12] text-[#f5f1e8]"
              style={{ textWrap: 'balance' }}
            >
              Plan Your Celebration With {SITE_CONFIG.businessName}
            </h2>
            <p className="mt-4 text-[0.96rem] leading-[1.7] text-[#b8b0a1]">
              Share your event date, preferred lighting equipment, chandeliers, cooling needs, or
              decoration requirements. We will gladly share pricing and details upon enquiry.
            </p>

            {/* Contact Details List */}
            <div className="mt-9 space-y-6 border-t border-[#d4af6a]/20 pt-8">
              <div className="flex items-start gap-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#d4af6a]" aria-hidden="true" />
                <div>
                  <p className="text-[0.78rem] tracking-[0.06em] text-[#b8b0a1]">Location</p>
                  <p className="mt-1 text-[1rem] font-medium text-[#f5f1e8]">
                    {SITE_CONFIG.location}
                  </p>
                </div>
              </div>

              {SITE_CONFIG.contact.isPhoneConfigured && (
                <div className="flex items-start gap-4">
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-[#d4af6a]" aria-hidden="true" />
                  <div>
                    <p className="text-[0.78rem] tracking-[0.06em] text-[#b8b0a1]">Phone Number</p>
                    <a
                      href={`tel:${SITE_CONFIG.contact.phoneHref}`}
                      className="mt-1 block text-[1rem] font-medium tabular-nums text-[#f5f1e8] transition-colors hover:text-[#e7c98f]"
                    >
                      {SITE_CONFIG.contact.phoneDisplay}
                    </a>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-4">
                <MessageCircle
                  className="mt-1 h-5 w-5 shrink-0 text-[#d4af6a]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[0.78rem] tracking-[0.06em] text-[#b8b0a1]">
                    WhatsApp Enquiries Only
                  </p>
                  <a
                    href={buildWhatsAppUrl(SITE_CONFIG.contact.defaultWhatsAppMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block text-[1rem] font-medium tabular-nums text-[#f5f1e8] transition-colors hover:text-[#e7c98f]"
                  >
                    {SITE_CONFIG.contact.whatsappDisplay}
                  </a>
                  <p className="mt-1 text-[0.8rem] text-[#b8b0a1]">
                    Message us directly on WhatsApp for pricing and availability.
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Action Buttons */}
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => onTriggerWhatsApp()}
                className="inline-flex min-h-[48px] flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-sm bg-[#d4af6a] px-5 py-3 text-[0.875rem] font-semibold text-[#0a0a0b] transition-colors hover:bg-[#e7c98f]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Chat on WhatsApp
              </button>

              {SITE_CONFIG.contact.isPhoneConfigured && (
                <a
                  href={`tel:${SITE_CONFIG.contact.phoneHref}`}
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-[#e7c98f]/45 px-5 py-3 text-[0.875rem] font-medium text-[#f5f1e8] transition-colors hover:border-[#e7c98f] hover:text-[#e7c98f]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call Now
                </a>
              )}
            </div>
          </div>

          {/* Enquiry Form Column */}
          <div className="lg:col-span-7">
            <div className="rounded-sm border border-[#d4af6a]/20 bg-[#141417] p-6 sm:p-9">
              {submittedSummary ? (
                <div className="space-y-6">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-[#d4af6a]/45 bg-[#d4af6a]/15 text-[#e7c98f]">
                      <Check className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-[1.8rem] font-medium leading-[1.15] text-[#f5f1e8]">
                        Your Enquiry Is Ready to Send
                      </h3>
                      <p className="mt-2 text-[0.9rem] leading-[1.6] text-[#b8b0a1]">
                        Your details passed validation and have been formatted below. Because this
                        website runs without a backend server, nothing has been transmitted
                        automatically — please send your enquiry via WhatsApp or copy the summary.
                      </p>
                    </div>
                  </div>

                  <pre className="whitespace-pre-wrap rounded-sm border border-[#f5f1e8]/12 bg-[#0b0b0d] p-4 font-sans text-[0.875rem] leading-[1.65] text-[#e8e2d6]">
                    {submittedSummary}
                  </pre>

                  <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    {SITE_CONFIG.contact.isWhatsAppConfigured ? (
                      <a
                        href={buildWhatsAppUrl(submittedSummary)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-[#d4af6a] px-6 py-2.5 text-[0.875rem] font-semibold text-[#0a0a0b] transition-colors hover:bg-[#e7c98f]"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        Send via WhatsApp
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onTriggerWhatsApp(submittedSummary)}
                        className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#d4af6a] px-6 py-2.5 text-[0.875rem] font-semibold text-[#0a0a0b] transition-colors hover:bg-[#e7c98f]"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        Open WhatsApp Preview
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-sm border border-[#f5f1e8]/22 px-5 py-2.5 text-[0.875rem] font-medium text-[#f5f1e8] transition-colors hover:border-[#d4af6a] hover:text-[#e7c98f]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-[#e7c98f]" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          Copy Enquiry Summary
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => setSubmittedSummary(null)}
                      className="inline-flex min-h-[46px] cursor-pointer items-center justify-center px-4 py-2.5 text-[0.875rem] font-medium text-[#b8b0a1] transition-colors hover:text-[#f5f1e8]"
                    >
                      Edit Details
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="customerName"
                        className="block text-[0.82rem] font-medium text-[#e2dbd0]"
                      >
                        Customer Name <span className="text-[#d4af6a]">*</span>
                      </label>
                      <input
                        id="customerName"
                        type="text"
                        autoComplete="name"
                        value={values.customerName}
                        onChange={(e) => {
                          setValues({ ...values, customerName: e.target.value });
                          if (errors.customerName) setErrors({ ...errors, customerName: undefined });
                        }}
                        placeholder="Enter your full name"
                        className={inputClass}
                        aria-invalid={Boolean(errors.customerName)}
                      />
                      {errors.customerName && (
                        <p role="alert" className="mt-1.5 text-[0.8rem] text-[#f0a58a]">
                          {errors.customerName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="mobileNumber"
                        className="block text-[0.82rem] font-medium text-[#e2dbd0]"
                      >
                        Mobile Number <span className="text-[#d4af6a]">*</span>
                      </label>
                      <input
                        id="mobileNumber"
                        type="tel"
                        autoComplete="tel"
                        value={values.mobileNumber}
                        onChange={(e) => {
                          setValues({ ...values, mobileNumber: e.target.value });
                          if (errors.mobileNumber) setErrors({ ...errors, mobileNumber: undefined });
                        }}
                        placeholder="e.g. +91 98XXXXXXXX"
                        className={`${inputClass} tabular-nums`}
                        aria-invalid={Boolean(errors.mobileNumber)}
                      />
                      {errors.mobileNumber && (
                        <p role="alert" className="mt-1.5 text-[0.8rem] text-[#f0a58a]">
                          {errors.mobileNumber}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="eventType"
                        className="block text-[0.82rem] font-medium text-[#e2dbd0]"
                      >
                        Event Type <span className="text-[#d4af6a]">*</span>
                      </label>
                      <select
                        id="eventType"
                        value={values.eventType}
                        onChange={(e) => {
                          setValues({ ...values, eventType: e.target.value });
                          if (errors.eventType) setErrors({ ...errors, eventType: undefined });
                        }}
                        className={inputClass}
                        aria-invalid={Boolean(errors.eventType)}
                      >
                        <option value="">Select event type</option>
                        {EVENT_TYPE_OPTIONS.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                      {errors.eventType && (
                        <p role="alert" className="mt-1.5 text-[0.8rem] text-[#f0a58a]">
                          {errors.eventType}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="eventDate"
                        className="block text-[0.82rem] font-medium text-[#e2dbd0]"
                      >
                        Event Date
                      </label>
                      <input
                        id="eventDate"
                        type="date"
                        value={values.eventDate}
                        onChange={(e) => setValues({ ...values, eventDate: e.target.value })}
                        className={`${inputClass} tabular-nums [color-scheme:dark]`}
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="productsRequired"
                        className="block text-[0.82rem] font-medium text-[#e2dbd0]"
                      >
                        Products Required
                      </label>
                      <input
                        id="productsRequired"
                        type="text"
                        value={values.productsRequired}
                        onChange={(e) =>
                          setValues({ ...values, productsRequired: e.target.value })
                        }
                        placeholder="e.g. Crystal Chandeliers, Beam Lights"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="servicesRequired"
                        className="block text-[0.82rem] font-medium text-[#e2dbd0]"
                      >
                        Services Required
                      </label>
                      <input
                        id="servicesRequired"
                        type="text"
                        value={values.servicesRequired}
                        onChange={(e) =>
                          setValues({ ...values, servicesRequired: e.target.value })
                        }
                        placeholder="e.g. Wedding Stage Decoration"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-[0.82rem] font-medium text-[#e2dbd0]"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={values.message}
                      onChange={(e) => setValues({ ...values, message: e.target.value })}
                      placeholder="Share venue size, preferred lighting tone, or any specific decoration details..."
                      className={inputClass}
                    />
                  </div>

                  <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="flex items-start gap-2 text-[0.78rem] leading-[1.5] text-[#b8b0a1]">
                      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#d4af6a]" aria-hidden="true" />
                      <span>Prepares a verified enquiry summary to copy or send via WhatsApp.</span>
                    </p>

                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-sm bg-[#d4af6a] px-7 py-3 text-[0.875rem] font-semibold tracking-[0.03em] text-[#0a0a0b] transition-colors hover:bg-[#e7c98f]"
                    >
                      Prepare Enquiry
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
