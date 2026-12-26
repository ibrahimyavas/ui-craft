// Ported from MyUILibrary (TermsAndConditionsModal) onto kit tokens.
import * as React from "react";
import { useState, useRef } from "react";
import { X, CheckCircle2 } from "@/lib/icons";

export interface TermsSection {
  id: string;
  title: string;
  content: string;
}

export interface TermsAndConditionsModalProps {
  title?: string;
  sections?: TermsSection[];
  requireScrollToBottom?: boolean;
  standalone?: boolean;
  isOpen?: boolean;
  onAccept?: () => void;
  onCancel?: () => void;
  onClose?: () => void;
  className?: string;
}

export const DEFAULT_TERMS_SECTIONS: TermsSection[] = [
  {
    id: 's-1',
    title: 'Acceptance of Terms',
    content:
      'By accessing and using this website, users agree to comply with and be bound by these Terms of Service. Users who do not agree with these terms should discontinue use of the website immediately.',
  },
  {
    id: 's-2',
    title: 'User Account Responsibilities',
    content:
      "Users are responsible for maintaining the confidentiality of their account credentials. Any activities occurring under a user's account are the sole responsibility of the account holder. Users must notify the website administrators immediately of any unauthorized account access.",
  },
  {
    id: 's-3',
    title: 'Content Usage and Restrictions',
    content:
      'The website and its original content are protected by intellectual property laws. Users may not reproduce, distribute, modify, create derivative works, or commercially exploit any content without explicit written permission from the website owners.',
  },
  {
    id: 's-4',
    title: 'Limitation of Liability',
    content:
      'In no event shall our company or its affiliates be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or related to your use of or inability to use the service.',
  },
  {
    id: 's-5',
    title: 'Modifications to Service',
    content:
      'We reserve the right to modify, suspend, or discontinue the service at any time without notice. We shall not be liable to you or any third party for any modification, suspension, or discontinuance.',
  },
];

export const TermsAndConditionsModal: React.FC<TermsAndConditionsModalProps> = ({
  title = 'Terms & Conditions',
  sections = DEFAULT_TERMS_SECTIONS,
  requireScrollToBottom = true,
  standalone = true,
  isOpen = true,
  onAccept,
  onCancel,
  onClose,
  className = '',
}) => {
  const [hasScrolledToBottom, setHasScrolledToBottom] = useState(!requireScrollToBottom);
  const [isAccepted, setIsAccepted] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
    if (scrollTop + clientHeight >= scrollHeight - 20) {
      setHasScrolledToBottom(true);
    }
  };

  const handleAcceptClick = () => {
    if (requireScrollToBottom && !hasScrolledToBottom) return;
    setIsAccepted(true);
    onAccept?.();
  };

  const content = (
    <div
      className={`w-full max-w-lg mx-auto bg-[#0C1220] text-slate-100 rounded-3xl border border-slate-800/80 shadow-2xl overflow-hidden select-none font-sans flex flex-col ${className}`}
      style={{
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(255, 255, 255, 0.05)',
      }}
    >
      {/* 1. Header with Title & Close Icon */}
      <div className="px-6 py-4 border-b border-slate-800/80 flex items-center justify-between">
        <h3 className="text-sm font-bold text-white tracking-tight">{title}</h3>
        <button
          type="button"
          onClick={onClose}
          className="p-1.5 rounded-lg text-fg-subtle hover:text-white hover:bg-inverse/60 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* 2. Scrollable Body with Terms Sections */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="p-6 space-y-6 max-h-[360px] overflow-y-auto text-xs leading-relaxed scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent relative"
      >
        {sections.map((section) => (
          <div key={section.id} className="space-y-2">
            <h4 className="text-xs font-bold text-white tracking-tight">
              {section.title}
            </h4>
            <p className="text-fg-subtle leading-relaxed font-sans">
              {section.content}
            </p>
          </div>
        ))}

        {/* Bottom subtle spacer */}
        <div className="h-2" />
      </div>

      {/* 3. Footer Toolbar (Cancel, I agree & Scroll Guidance) */}
      <div className="px-6 py-4 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 bg-[#0A0F1A]/80">
        <span className="text-[11px] text-fg-subtle text-center sm:text-left">
          {isAccepted ? (
            <span className="text-emerald-400 font-semibold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> Şartlar kabul edildi.
            </span>
          ) : hasScrolledToBottom ? (
            <span className="text-fg-subtle">Tüm şartlar incelendi.</span>
          ) : (
            'Read all terms before accepting.'
          )}
        </span>

        <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-fg-subtle bg-inverse/80 border border-slate-700/80 hover:bg-inverse-hover hover:text-white transition-all cursor-pointer"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleAcceptClick}
            disabled={requireScrollToBottom && !hasScrolledToBottom}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-xs ${
              isAccepted
                ? 'bg-emerald-600 text-white'
                : hasScrolledToBottom
                ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-500/20 ring-2 ring-blue-500'
                : 'bg-inverse/60 text-fg-muted border border-slate-800 cursor-not-allowed'
            }`}
          >
            {isAccepted ? 'Accepted ✓' : 'I agree'}
          </button>
        </div>
      </div>
    </div>
  );

  if (!isOpen && !standalone) return null;

  if (standalone) {
    return content;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs animate-fade-in">
      {content}
    </div>
  );
};
