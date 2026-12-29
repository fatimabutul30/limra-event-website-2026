import { useEffect, useState } from 'react';
import { Check, Copy, MessageCircle, X } from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../config/siteConfig';

interface WhatsAppWidgetProps {
  previewMessage: string | null;
  onClosePreview: () => void;
  onOpenPreview: (message?: string) => void;
}

export function WhatsAppWidget({
  previewMessage,
  onClosePreview,
  onOpenPreview,
}: WhatsAppWidgetProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!previewMessage) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClosePreview();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [previewMessage, onClosePreview]);

  const handleCopy = async () => {
    if (!previewMessage) return;
    try {
      await navigator.clipboard.writeText(previewMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      {/* Floating WhatsApp Button (compact single icon, respects mobile viewport cap) */}
      {SITE_CONFIG.contact.isWhatsAppConfigured ? (
        <a
          href={buildWhatsAppUrl(SITE_CONFIG.contact.defaultWhatsAppMessage)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Enquire with LIMRA on WhatsApp"
          className="fixed bottom-5 right-5 z-40 inline-flex h-13 w-13 items-center justify-center rounded-full border border-[#e7c98f]/60 bg-[#121215] text-[#e7c98f] shadow-[0_12px_32px_rgba(0,0,0,0.65)] transition-transform duration-200 hover:scale-105 hover:bg-[#d4af6a] hover:text-[#0a0a0b] sm:bottom-7 sm:right-7"
        >
          <MessageCircle className="h-6 w-6" aria-hidden="true" />
        </a>
      ) : (
        <button
          type="button"
          onClick={() => onOpenPreview()}
          aria-label="Open LIMRA WhatsApp enquiry message"
          className="fixed bottom-5 right-5 z-40 inline-flex h-13 w-13 cursor-pointer items-center justify-center rounded-full border border-[#e7c98f]/60 bg-[#121215] text-[#e7c98f] shadow-[0_12px_32px_rgba(0,0,0,0.65)] transition-transform duration-200 hover:scale-105 hover:bg-[#d4af6a] hover:text-[#0a0a0b] sm:bottom-7 sm:right-7"
        >
          <MessageCircle className="h-6 w-6" aria-hidden="true" />
        </button>
      )}

      {/* Placeholder Configuration / Message Preview Modal */}
      {previewMessage !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="whatsapp-modal-title"
          className="fixed inset-0 z-[85] flex items-center justify-center bg-[#050506]/85 p-4 backdrop-blur-sm"
          onClick={onClosePreview}
        >
          <div
            className="w-full max-w-lg rounded-sm border border-[#d4af6a]/30 bg-[#141417] p-6 luxury-shadow sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[0.75rem] font-medium tracking-[0.06em] text-[#d4af6a]">
                  WhatsApp Enquiry
                </p>
                <h3
                  id="whatsapp-modal-title"
                  className="mt-1 font-display text-[1.75rem] font-medium text-[#f5f1e8]"
                >
                  {SITE_CONFIG.businessName} Pre-filled Message
                </h3>
              </div>
              <button
                type="button"
                aria-label="Close WhatsApp modal"
                onClick={onClosePreview}
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-[#f5f1e8]/18 text-[#f5f1e8] hover:border-[#d4af6a] hover:text-[#e7c98f]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-3 text-[0.875rem] leading-[1.6] text-[#b8b0a1]">
              A placeholder WhatsApp number is currently configured. To enable one-tap WhatsApp
              launching, update{' '}
              <code className="font-mono text-[0.8rem] text-[#e7c98f]">
                contact.whatsappDigits
              </code>{' '}
              and set{' '}
              <code className="font-mono text-[0.8rem] text-[#e7c98f]">
                isWhatsAppConfigured: true
              </code>{' '}
              in <code className="font-mono text-[0.8rem] text-[#e7c98f]">src/config/siteConfig.ts</code>.
            </p>

            <pre className="mt-4 whitespace-pre-wrap rounded-sm border border-[#f5f1e8]/12 bg-[#0b0b0d] p-4 font-sans text-[0.875rem] leading-[1.6] text-[#f5f1e8]/90">
              {previewMessage}
            </pre>

            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#d4af6a] px-5 py-2.5 text-[0.875rem] font-semibold text-[#0a0a0b] transition-colors hover:bg-[#e7c98f]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    Message Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    Copy Message
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={onClosePreview}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-sm border border-[#f5f1e8]/20 px-5 py-2.5 text-[0.875rem] font-medium text-[#f5f1e8] hover:border-[#d4af6a]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
