import React, { useState } from 'react';
import { MessageCircle, ArrowUpRight, Check, Copy } from 'lucide-react';
import { SectionContainer } from '../components/layout/SectionContainer';
import { SectionHeading } from '../components/common/SectionHeading';
import { socialConfig } from '../config/social';
import { personalConfig } from '../config/personal';

export const Contact: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(socialConfig.email.handle);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <SectionContainer id="contact">
      <SectionHeading title={personalConfig.contact.heading} />

      <div className="max-w-[700px]">
        <p className="editorial-prose">
          {personalConfig.contact.description}
        </p>

        {socialConfig.whatsapp.isAvailable && (
          <div className="mt-6">
            <a
              href={socialConfig.whatsapp.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={socialConfig.whatsapp.ariaLabel}
              className="inline-flex items-center gap-2.5 px-5 py-2.5 min-h-[44px] rounded-md bg-[#E9EEE7] text-[#263B32] border border-[#263B32]/25 hover:bg-[#263B32] hover:text-[#F7F7F2] hover:border-[#263B32] font-sans text-[15px] font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#263B32] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F7F2]"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>{personalConfig.contact.whatsappCtaLabel}</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </a>
          </div>
        )}

        <div className="mt-7 pt-6 border-t border-[#E5E7E2] flex flex-wrap items-center gap-x-5 gap-y-2 font-sans text-[17px] sm:text-[18px] text-[#737A75]">
          <div className="flex flex-wrap items-center gap-2 max-w-full min-w-0">
            <a
              href={socialConfig.email.url}
              className="editorial-link break-all py-1.5 inline-flex items-center min-h-[40px]"
              aria-label={socialConfig.email.ariaLabel}
            >
              {socialConfig.email.handle}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 text-xs font-sans text-[#737A75] hover:text-[#263B32] transition-colors px-2.5 py-1.5 min-h-[38px] rounded border border-[#E5E7E2] bg-[#E9EEE7]/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#263B32]"
              aria-label="Copy email address to clipboard"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#263B32]" />
                  <span className="text-[#263B32]">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          <a
            href={socialConfig.github.url}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link py-1.5 inline-flex items-center min-h-[40px]"
            aria-label={socialConfig.github.ariaLabel}
          >
            GitHub
          </a>

          <a
            href={socialConfig.linkedin.url}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link py-1.5 inline-flex items-center min-h-[40px]"
            aria-label={socialConfig.linkedin.ariaLabel}
          >
            LinkedIn
          </a>
        </div>
      </div>
    </SectionContainer>
  );
};
